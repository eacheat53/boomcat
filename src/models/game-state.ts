import { Player } from './player';
import { GameBoard } from './game-board';
import { Turn } from './turn';

export interface GameState {
  id: string; // Unique identifier for the game state
  players: Player[]; // Array of all players in the game
  gameBoard: GameBoard; // The current game board state
  turnHistory: Turn[]; // History of all turns taken in the game
  winnerId: string | null; // ID of the winning player (when game is completed)
  createdAt: Date; // When the game was created
  updatedAt: Date; // When the game state was last updated
}