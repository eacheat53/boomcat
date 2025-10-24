import { GameState } from '../../src/models/game-state';
import { Player } from '../../src/models/player';
import { GameBoard } from '../../src/models/game-board';
import { Turn } from '../../src/models/turn';
import { Card } from '../../src/models/card';

describe('GameState Model', () => {
  let mockPlayer: Player;
  let mockCard: Card;
  let mockTurn: Turn;

  beforeEach(() => {
    mockCard = {
      id: 'card-1',
      name: 'Test Card',
      type: 'test',
      description: 'A test card',
      ownerId: null
    };

    mockPlayer = {
      id: 'player-1',
      name: 'Test Player',
      hand: [mockCard],
      position: 1,
      isCurrentTurn: false
    };

    mockTurn = {
      id: 'turn-1',
      playerId: 'player-1',
      startTime: new Date(),
      timeoutDuration: 20000,
      status: 'active'
    };
  });

  it('should create a game state with required properties', () => {
    const gameBoard: GameBoard = {
      id: 'board-1',
      deck: [mockCard],
      playedCards: [],
      globalVisibility: false,
      gameStatus: 'setup',
      currentPlayerId: 'player-1',
      roundNumber: 1
    };

    const gameState: GameState = {
      id: 'game-1',
      players: [mockPlayer],
      gameBoard: gameBoard,
      turnHistory: [mockTurn],
      winnerId: null,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    expect(gameState.id).toBe('game-1');
    expect(gameState.players).toContain(mockPlayer);
    expect(gameState.gameBoard).toBe(gameBoard);
    expect(gameState.turnHistory).toContain(mockTurn);
    expect(gameState.winnerId).toBeNull();
    expect(gameState.createdAt).toBeInstanceOf(Date);
    expect(gameState.updatedAt).toBeInstanceOf(Date);
  });

  it('should initialize with no winner', () => {
    const gameBoard: GameBoard = {
      id: 'board-1',
      deck: [mockCard],
      playedCards: [],
      globalVisibility: false,
      gameStatus: 'setup',
      currentPlayerId: 'player-1',
      roundNumber: 1
    };

    const gameState: GameState = {
      id: 'game-2',
      players: [mockPlayer],
      gameBoard: gameBoard,
      turnHistory: [],
      winnerId: null,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    expect(gameState.winnerId).toBeNull();
  });
});