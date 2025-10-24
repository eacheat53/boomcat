export interface Turn {
  id: string; // Unique identifier for the turn
  playerId: string; // ID of the player whose turn it is
  startTime: Date; // When the turn started
  timeoutDuration: number; // How long before default action (default: 20 seconds)
  status: 'setup' | 'active' | 'completed' | 'timeout'; // Turn state
}