import { GameState } from '../../models/game-state';
import { Player } from '../../models/player';
import { Card } from '../../models/card';
import { Turn } from '../../models/turn';

export class RuleEnforcer {
  /**
   * Validate if a player move is valid according to game rules
   * @param gameState The current game state
   * @param playerId The ID of the player making the move
   * @param cardId The ID of the card being played
   * @param targetPlayerId Optional target player for targeted cards
   * @returns True if the move is valid, false otherwise
   */
  validatePlayerMove(
    gameState: GameState,
    playerId: string,
    cardId: string,
    targetPlayerId?: string
  ): boolean {
    // Check if it's the player's turn
    if (gameState.gameBoard.currentPlayerId !== playerId) {
      console.log(`It's not player ${playerId}'s turn`);
      return false;
    }

    // Find the player making the move
    const player = gameState.players.find(p => p.id === playerId);
    if (!player) {
      console.log(`Player ${playerId} not found in game`);
      return false;
    }

    // Check if player has the card in their hand
    const card = player.hand.find(c => c.id === cardId);
    if (!card) {
      console.log(`Player ${playerId} doesn't have card ${cardId}`);
      return false;
    }

    // Validate targeted card if applicable
    if (targetPlayerId) {
      const targetPlayer = gameState.players.find(p => p.id === targetPlayerId);
      if (!targetPlayer) {
        console.log(`Target player ${targetPlayerId} not found in game`);
        return false;
      }

      // Additional validation for specific card types that require targeting
      if (card.type === 'swap' || card.type === 'demand') {
        // These cards require a valid target
        // Additional validation could be added here based on game rules
      }
    }

    // Validate special card effects based on game rules
    // (More complex validation would go here based on the game rules file)

    return true;
  }

  /**
   * Validate the number of players in the game
   * @param players The array of players
   * @returns True if the number of players is valid (exactly 4), false otherwise
   */
  validatePlayerCount(players: Player[]): boolean {
    return players.length === 4;
  }

  /**
   * Validate 4-player game requirement specifically for game setup
   * @param playerNames Array of player names
   * @returns True if exactly 4 players are provided, false otherwise
   */
  validateFourPlayers(playerNames: string[]): boolean {
    return playerNames.length === 4 && playerNames.every(name => name.trim() !== '');
  }

  /**
   * Validate that a player name is not empty
   * @param playerName The name of the player
   * @returns True if the name is valid, false otherwise
   */
  validatePlayerName(playerName: string): boolean {
    return playerName.trim().length > 0;
  }

  /**
   * Validate card placement in the deck (for bomb placement, etc.)
   * @param position The position in the deck (0-indexed)
   * @param deckSize The size of the deck
   * @returns True if the position is valid (within top 5 positions), false otherwise
   */
  validateCardPlacementPosition(position: number, deckSize: number): boolean {
    // Position should be in the top 5 cards (0-4) or within the deck size, whichever is smaller
    const maxValidPosition = Math.min(4, deckSize); // Top 5 positions (0-indexed: 0-4)
    return position >= 0 && position <= maxValidPosition;
  }

  /**
   * Validate if a game is over based on game rules
   * @param gameState The current game state
   * @returns True if the game is over, false otherwise
   */
  validateGameEnd(gameState: GameState): boolean {
    // Check if there's only one player left (all other players eliminated)
    // This is a simplified check - actual game rules would be more complex
    const activePlayers = gameState.players.filter(player => 
      player.hand.length > 0 // Player still has cards
    );
    
    return activePlayers.length <= 1;
  }

  /**
   * Determine the winner of the game based on game rules
   * @param gameState The current game state
   * @returns The ID of the winning player, or null if no winner yet
   */
  determineWinner(gameState: GameState): string | null {
    // In many card games, the winner is the last player standing
    // or the first player to meet certain conditions
    if (this.validateGameEnd(gameState)) {
      // Find the remaining player with cards
      const remainingPlayers = gameState.players.filter(player => 
        player.hand.length > 0
      );
      
      if (remainingPlayers.length === 1) {
        return remainingPlayers[0].id;
      }
    }
    
    return gameState.winnerId; // Return any pre-determined winner
  }
}