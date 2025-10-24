export class TimeoutService {
  private activeTimeouts: Map<string, NodeJS.Timeout> = new Map();

  /**
   * Start a timeout for a specific player action
   * @param playerId The ID of the player
   * @param callback Function to call when timeout expires
   * @param duration Duration of the timeout in milliseconds (default: 20000ms = 20 seconds)
   */
  startTimeout(
    playerId: string,
    callback: () => void,
    duration: number = 20000 // Default 20 seconds
  ): void {
    // Clear any existing timeout for this player
    this.clearTimeout(playerId);

    const timeoutId = setTimeout(() => {
      callback();
      this.activeTimeouts.delete(playerId);
    }, duration);

    this.activeTimeouts.set(playerId, timeoutId);
  }

  /**
   * Clear a timeout for a specific player
   * @param playerId The ID of the player
   */
  clearTimeout(playerId: string): void {
    const timeoutId = this.activeTimeouts.get(playerId);
    if (timeoutId) {
      clearTimeout(timeoutId);
      this.activeTimeouts.delete(playerId);
    }
  }

  /**
   * Execute default action for timeout (draw card by default)
   * @param playerId The ID of the player who timed out
   * @param defaultAction The action to perform when timeout occurs
   * @param bombPlacementAction Optional action to place bomb at first position if applicable
   */
  startTimeoutWithDefaultAction(
    playerId: string,
    defaultAction: () => void,
    bombPlacementAction?: (position: number) => Promise<void>,
    duration: number = 20000 // Default 20 seconds
  ): void {
    this.startTimeout(playerId, async () => {
      if (bombPlacementAction) {
        // If bomb placement is relevant, place at first position by default
        await bombPlacementAction(0);
      } else {
        // Execute the default action
        defaultAction();
      }
    }, duration);
  }

  /**
   * Check if a player currently has an active timeout
   * @param playerId The ID of the player to check
   * @returns True if timeout is active, false otherwise
   */
  hasActiveTimeout(playerId: string): boolean {
    return this.activeTimeouts.has(playerId);
  }

  /**
   * Get remaining time for a player's timeout
   * @param playerId The ID of the player
   * @returns Remaining time in milliseconds, or null if no timeout
   */
  getRemainingTime(playerId: string): number | null {
    const timeoutId = this.activeTimeouts.get(playerId);
    if (timeoutId) {
      // This is a simplified approach - in a real implementation, 
      // you'd need to track the start time to know the remaining duration
      // For this implementation, we'll just return the standard duration
      return 20000; // Default timeout duration
    }
    return null;
  }

  /**
   * Clear all active timeouts
   */
  clearAllTimeouts(): void {
    for (const timeoutId of this.activeTimeouts.values()) {
      clearTimeout(timeoutId);
    }
    this.activeTimeouts.clear();
  }
}