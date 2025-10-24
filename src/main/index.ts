import { app, BrowserWindow, ipcMain, IpcMainInvokeEvent } from 'electron';
import * as path from 'path';
import { GameEngine } from './game-engine/game-state';
import { TurnManager } from './game-engine/turn-manager';
import { RuleEnforcer } from './game-engine/rule-enforcer';
import { StorageService } from '../services/storage-service';
import { DEFAULT_TIMEOUT_DURATION } from '../utils/constants';

let mainWindow: BrowserWindow;

// Initialize services
const gameEngine = new GameEngine();
const turnManager = new TurnManager();
const ruleEnforcer = new RuleEnforcer();
const storageService = new StorageService();

// Keep track of game states
const gameStates = new Map<string, any>();

// Create the main window
function createWindow() {
  mainWindow = new BrowserWindow({
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, '../preload/index.ts')
    },
    resizable: true,
    icon: path.join(__dirname, '../../assets/icon.png'), // if we have an icon
    width: 1200,
  });

  // Load the index.html of the app
  mainWindow.loadFile(path.join(__dirname, '../../index.html'));
}

// Handle window creation when Electron is ready
app.whenReady().then(() => {
  createWindow();

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// Quit when all windows are closed
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// IPC Handlers for game actions

// Create a new game
ipcMain.handle('game:new', async (event: IpcMainInvokeEvent, playerNames: string[]) => {
  try {
    const gameState = gameEngine.setupNewGame(playerNames);
    gameStates.set(gameState.id, gameState);
    
    // Start the first turn
    const updatedGameState = turnManager.startTurn(gameState, gameState.players[0].id);
    gameStates.set(gameState.id, updatedGameState);
    
    return {
      success: true,
      gameId: gameState.id,
      gameState: updatedGameState,
      currentPlayer: updatedGameState.players[0]
    };
  } catch (error) {
    return {
      success: false,
      error: (error as Error).message
    };
  }
});

// Join a game (local players joining the same instance)
ipcMain.handle('game:join', async (event: IpcMainInvokeEvent, gameId: string, playerName: string) => {
  try {
    const gameState = gameStates.get(gameId);
    if (!gameState) {
      return { success: false, error: 'Game not found' };
    }

    // In a local game, players are already part of the initial setup
    // This endpoint might not be needed for local-only games
    return {
      success: true,
      playerId: playerName, // In local games, player ID is just their name
      playerPosition: 0
    };
  } catch (error) {
    return {
      success: false,
      error: (error as Error).message
    };
  }
});

// Draw a card for the current player
ipcMain.handle('game:draw', async (event: IpcMainInvokeEvent, gameId: string, playerId: string) => {
  try {
    let gameState = gameStates.get(gameId);
    if (!gameState) {
      return { success: false, error: 'Game not found' };
    }

    // Verify it's the player's turn
    if (!turnManager.isPlayersTurn(gameState, playerId)) {
      return { success: false, error: 'Not your turn' };
    }

    // Draw a card
    const { gameState: updatedGameState, drawnCard } = gameEngine.drawCard(gameState, playerId);
    gameStates.set(gameId, updatedGameState);
    
    await storageService.saveGameState(updatedGameState);

    return {
      success: true,
      drawnCard,
      updatedGameState
    };
  } catch (error) {
    return {
      success: false,
      error: (error as Error).message
    };
  }
});

// Play a card
ipcMain.handle('game:play', async (event: IpcMainInvokeEvent, gameId: string, playerId: string, cardId: string, targetPlayerId?: string) => {
  try {
    let gameState = gameStates.get(gameId);
    if (!gameState) {
      return { success: false, error: 'Game not found' };
    }

    // Validate the move
    const isValid = ruleEnforcer.validatePlayerMove(gameState, playerId, cardId, targetPlayerId);
    if (!isValid) {
      return { success: false, error: 'Invalid move' };
    }

    // Process the card play
    gameState = gameEngine.processPlayedCard(gameState, playerId, cardId, targetPlayerId);
    gameStates.set(gameId, gameState);
    
    await storageService.saveGameState(gameState);

    return {
      success: true,
      updatedGameState: gameState
    };
  } catch (error) {
    return {
      success: false,
      error: (error as Error).message
    };
  }
});

// End a player's turn
ipcMain.handle('game:end-turn', async (event: IpcMainInvokeEvent, gameId: string, playerId: string) => {
  try {
    let gameState = gameStates.get(gameId);
    if (!gameState) {
      return { success: false, error: 'Game not found' };
    }

    // Verify it's the player's turn
    if (!turnManager.isPlayersTurn(gameState, playerId)) {
      return { success: false, error: 'Not your turn' };
    }

    // End the current turn and advance to the next player
    gameState = turnManager.endCurrentTurn(gameState);
    gameStates.set(gameId, gameState);
    
    await storageService.saveGameState(gameState);

    return {
      success: true,
      nextPlayerId: gameState.gameBoard.currentPlayerId,
      updatedGameState: gameState
    };
  } catch (error) {
    return {
      success: false,
      error: (error as Error).message
    };
  }
});

// Get the current game state
ipcMain.handle('game:get-state', async (event: IpcMainInvokeEvent, gameId: string, playerId: string) => {
  try {
    const gameState = gameStates.get(gameId);
    if (!gameState) {
      return { success: false, error: 'Game not found' };
    }

    // Return the game state appropriate for the requesting player
    // If global visibility is disabled, hide other players' cards
    let playerView = gameState;
    if (!gameState.gameBoard.globalVisibility) {
      playerView = {
        ...gameState,
        players: gameState.players.map(player => {
          if (player.id !== playerId) {
            // For other players, only show card count, not the actual cards
            return {
              ...player,
              hand: player.hand.map(() => ({ 
                id: 'hidden', 
                name: 'Hidden Card', 
                type: 'hidden', 
                description: 'Hidden', 
                ownerId: player.id 
              }))
            };
          }
          return player;
        })
      };
    }

    return {
      success: true,
      gameState: playerView
    };
  } catch (error) {
    return {
      success: false,
      error: (error as Error).message
    };
  }
});

// Update game settings (like visibility)
ipcMain.handle('game:update-settings', async (event: IpcMainInvokeEvent, gameId: string, settings: { globalVisibility?: boolean }) => {
  try {
    let gameState = gameStates.get(gameId);
    if (!gameState) {
      return { success: false, error: 'Game not found' };
    }

    // Update settings
    if (settings.globalVisibility !== undefined) {
      gameState.gameBoard.globalVisibility = settings.globalVisibility;
    }
    
    gameStates.set(gameId, gameState);
    await storageService.saveGameState(gameState);

    return {
      success: true,
      updatedSettings: { globalVisibility: gameState.gameBoard.globalVisibility }
    };
  } catch (error) {
    return {
      success: false,
      error: (error as Error).message
    };
  }
});

// Set timeout configuration
ipcMain.handle('game:set-timeout-config', async (event: IpcMainInvokeEvent, gameId: string, timeoutDuration: number) => {
  try {
    // In this implementation, we update a default constant
    // In a real implementation, this would be stored with the specific game
    // For now, we'll just return success
    return {
      success: true,
      config: { timeoutDuration }
    };
  } catch (error) {
    return {
      success: false,
      error: (error as Error).message
    };
  }
});

// Export for use in other modules
export { gameEngine, turnManager, ruleEnforcer, storageService, gameStates };