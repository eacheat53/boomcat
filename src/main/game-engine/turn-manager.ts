import { Turn } from '../../models/turn';
import { GameState } from '../../models/game-state';
import { DEFAULT_TIMEOUT_DURATION } from '../../utils/constants';

export class TurnManager {
  /**
   * Start a new turn for a player
   * @param gameState Current game state
   * @param playerId ID of the player whose turn it is
   * @returns Updated game state with the turn started
   */
  startTurn(gameState: GameState, playerId: string): GameState {
    // Update previous player's turn status if one exists
    const previousPlayer = gameState.players.find(p => p.isCurrentTurn && p.id !== playerId);
    if (previousPlayer) {
      previousPlayer.isCurrentTurn = false;
    }

    // Set the new player's turn
    const currentPlayer = gameState.players.find(p => p.id === playerId);
    if (currentPlayer) {
      currentPlayer.isCurrentTurn = true;
      gameState.gameBoard.currentPlayerId = playerId;
    } else {
      throw new Error(`Player ${playerId} not found in game`);
    }

    // Create a new turn record
    const newTurn: Turn = {
      id: this.generateId(),
      playerId: playerId,
      startTime: new Date(),
      timeoutDuration: DEFAULT_TIMEOUT_DURATION, // Use default 20 seconds
      status: 'active'
    };

    // Add the turn to history
    gameState.turnHistory.push(newTurn);

    // Update the game status if it's not already in progress
    if (gameState.gameBoard.gameStatus === 'setup') {
      gameState.gameBoard.gameStatus = 'in-progress';
    }

    gameState.updatedAt = new Date();
    return gameState;
  }

  /**
   * End the current player's turn and advance to the next player
   * @param gameState Current game state
   * @returns Updated game state with the next player's turn
   */
  endCurrentTurn(gameState: GameState): GameState {
    if (gameState.players.length === 0) {
      throw new Error('No players in the game');
    }

    // Find the current player who's turn it is
    const currentPlayerIndex = gameState.players.findIndex(p => p.isCurrentTurn);
    if (currentPlayerIndex === -1) {
      throw new Error('No active player found');
    }

    // Update the current turn status to completed
    const currentTurn = gameState.turnHistory[gameState.turnHistory.length - 1];
    if (currentTurn && currentTurn.status === 'active') {
      currentTurn.status = 'completed';
    }

    // Find the next player in sequence
    const nextPlayerIndex = (currentPlayerIndex + 1) % gameState.players.length;
    const nextPlayer = gameState.players[nextPlayerIndex];

    // Update the current player's status
    gameState.players[currentPlayerIndex].isCurrentTurn = false;
    nextPlayer.isCurrentTurn = true;
    gameState.gameBoard.currentPlayerId = nextPlayer.id;

    // If we've completed a full round, increment the round number
    if (nextPlayerIndex === 0) {
      gameState.gameBoard.roundNumber++;
    }

    gameState.updatedAt = new Date();
    return gameState;
  }

  /**
   * Handle a timeout for the current player's turn
   * @param gameState Current game state
   * @returns Updated game state with timeout handling
   */
  handleTurnTimeout(gameState: GameState): GameState {
    // Find the current player who's turn it is
    const currentPlayerIndex = gameState.players.findIndex(p => p.isCurrentTurn);
    if (currentPlayerIndex === -1) {
      throw new Error('No active player found');
    }

    // Update the current turn status to timeout
    const currentTurn = gameState.turnHistory[gameState.turnHistory.length - 1];
    if (currentTurn && currentTurn.status === 'active') {
      currentTurn.status = 'timeout';
    }

    // Perform the default timeout action (typically draw a card)
    this.performDefaultTimeoutAction(gameState);

    // Advance to the next player's turn
    return this.endCurrentTurn(gameState);
  }

  /**
   * Perform the default timeout action (draw a card)
   * @param gameState Current game state
   */
  private performDefaultTimeoutAction(gameState: GameState): void {
    // In this implementation, when a player timeouts, they draw a card
    const currentPlayerIndex = gameState.players.findIndex(p => p.id === gameState.gameBoard.currentPlayerId);
    if (currentPlayerIndex === -1) return;

    // Draw a card from the deck if available
    if (gameState.gameBoard.deck.length > 0) {
      const drawnCard = gameState.gameBoard.deck.shift();
      if (drawnCard) {
        drawnCard.ownerId = gameState.gameBoard.currentPlayerId;
        gameState.players[currentPlayerIndex].hand.push(drawnCard);
      }
    }
  }

  /**
   * Check if it's currently a specific player's turn
   * @param gameState Current game state
   * @param playerId ID of the player to check
   * @returns True if it's the player's turn, false otherwise
   */
  isPlayersTurn(gameState: GameState, playerId: string): boolean {
    const player = gameState.players.find(p => p.id === playerId);
    return !!player && player.isCurrentTurn;
  }

  /**
   * Get the current turn information
   * @param gameState Current game state
   * @returns Current turn or null if no active turn
   */
  getCurrentTurn(gameState: GameState): Turn | null {
    const currentTurn = gameState.turnHistory[gameState.turnHistory.length - 1];
    return currentTurn && currentTurn.status === 'active' ? currentTurn : null;
  }

  /**
   * Check if the current turn has exceeded the timeout duration
   * @param currentTurn The current turn to check
   * @returns True if the turn has timed out, false otherwise
   */
  hasTurnTimedOut(currentTurn: Turn): boolean {
    if (currentTurn.status !== 'active') {
      return currentTurn.status === 'timeout';
    }

    const timeElapsed = Date.now() - currentTurn.startTime.getTime();
    return timeElapsed >= currentTurn.timeoutDuration;
  }

  /**
   * Generate a unique ID
   * @returns A unique identifier string
   */
  private generateId(): string {
    return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
  }

  /**
   * Get the current player's ID
   * @param gameState Current game state
   * @returns The ID of the player whose turn it is
   */
  getCurrentPlayerId(gameState: GameState): string | null {
    return gameState.gameBoard.currentPlayerId || null;
  }

  /**
   * Get the next player's ID after the current player
   * @param gameState Current game state
   * @returns The ID of the next player
   */
  getNextPlayerId(gameState: GameState): string | null {
    if (gameState.players.length === 0) return null;

    const currentPlayerIndex = gameState.players.findIndex(p => p.id === gameState.gameBoard.currentPlayerId);
    if (currentPlayerIndex === -1) return null;

    const nextPlayerIndex = (currentPlayerIndex + 1) % gameState.players.length;
    return gameState.players[nextPlayerIndex].id;
  }
}