import { Card } from './card';

export interface Player {
  id: string;
  name: string;
  hand: Card[]; // Array of cards currently held by the player
  position: number; // Player's position in turn order (1-4)
  isCurrentTurn: boolean; // Whether it's currently this player's turn
}