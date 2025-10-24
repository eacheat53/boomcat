import { contextBridge, ipcRenderer } from 'electron';

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // Game creation
  createNewGame: (playerNames: string[]) => ipcRenderer.invoke('game:new', playerNames),
  joinGame: (gameId: string, playerName: string) => ipcRenderer.invoke('game:join', gameId, playerName),
  
  // Player actions
  drawCard: (gameId: string, playerId: string) => ipcRenderer.invoke('game:draw', gameId, playerId),
  playCard: (gameId: string, playerId: string, cardId: string, targetPlayerId?: string) => 
    ipcRenderer.invoke('game:play', gameId, playerId, cardId, targetPlayerId),
  endTurn: (gameId: string, playerId: string) => ipcRenderer.invoke('game:end-turn', gameId, playerId),
  
  // Game state and settings
  getGameState: (gameId: string, playerId: string) => ipcRenderer.invoke('game:get-state', gameId, playerId),
  updateGameSettings: (gameId: string, settings: { globalVisibility?: boolean }) => 
    ipcRenderer.invoke('game:update-settings', gameId, settings),
  setTimeoutConfig: (gameId: string, timeoutDuration: number) => 
    ipcRenderer.invoke('game:set-timeout-config', gameId, timeoutDuration),
});

export {};