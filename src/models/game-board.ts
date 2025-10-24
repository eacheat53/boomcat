import { Card } from './card';
import { Player } from './player';

export interface GameBoard {
  id: string; // Unique identifier for the game board
  deck: Card[]; // Array of cards in the deck order
  playedCards: Card[]; // Cards that have been played during the game
  globalVisibility: boolean; // Whether all player cards are visible (default: false)
  gameStatus: 'setup' | 'in-progress' | 'completed'; // Current game state
  currentPlayerId: string; // ID of player whose turn it currently is
  roundNumber: number; // Current round number
}