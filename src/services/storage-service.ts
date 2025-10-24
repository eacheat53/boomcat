import { GameState } from '../models/game-state';
import * as fs from 'fs';
import * as path from 'path';

export class StorageService {
  private gameStatesDir: string;

  constructor() {
    // Create a directory for storing game states
    this.gameStatesDir = path.join(__dirname, '../../game-states');
    if (!fs.existsSync(this.gameStatesDir)) {
      fs.mkdirSync(this.gameStatesDir, { recursive: true });
    }
  }

  /**
   * Save game state to a JSON file
   * @param gameState The game state to save
   * @returns Promise that resolves when the save is complete
   */
  async saveGameState(gameState: GameState): Promise<void> {
    const filePath = path.join(this.gameStatesDir, `${gameState.id}.json`);
    const gameStateJson = JSON.stringify(gameState, null, 2);
    await fs.promises.writeFile(filePath, gameStateJson, 'utf8');
  }

  /**
   * Load game state from a JSON file
   * @param gameId The ID of the game to load
   * @returns The loaded game state or null if not found
   */
  async loadGameState(gameId: string): Promise<GameState | null> {
    const filePath = path.join(this.gameStatesDir, `${gameId}.json`);
    
    try {
      const gameStateJson = await fs.promises.readFile(filePath, 'utf8');
      return JSON.parse(gameStateJson) as GameState;
    } catch (error) {
      // If file doesn't exist, return null
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
        return null;
      }
      throw error;
    }
  }

  /**
   * Delete a saved game state
   * @param gameId The ID of the game to delete
   * @returns Promise that resolves when deletion is complete
   */
  async deleteGameState(gameId: string): Promise<void> {
    const filePath = path.join(this.gameStatesDir, `${gameId}.json`);
    try {
      await fs.promises.unlink(filePath);
    } catch (error) {
      // If file doesn't exist, ignore the error
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
        throw error;
      }
    }
  }

  /**
   * List all saved game IDs
   * @returns Array of game IDs
   */
  async listGameStates(): Promise<string[]> {
    const files = await fs.promises.readdir(this.gameStatesDir);
    return files
      .filter(file => file.endsWith('.json'))
      .map(file => file.replace('.json', ''));
  }
}