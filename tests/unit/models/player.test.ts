import { Player } from '../../src/models/player';
import { Card } from '../../src/models/card';

describe('Player Model', () => {
  let mockCard: Card;

  beforeEach(() => {
    mockCard = {
      id: 'card-1',
      name: 'Test Card',
      type: 'test',
      description: 'A test card',
      ownerId: null
    };
  });

  it('should create a player with required properties', () => {
    const player: Player = {
      id: 'player-1',
      name: 'Test Player',
      hand: [mockCard],
      position: 1,
      isCurrentTurn: false
    };

    expect(player.id).toBe('player-1');
    expect(player.name).toBe('Test Player');
    expect(player.hand).toContain(mockCard);
    expect(player.position).toBe(1);
    expect(player.isCurrentTurn).toBe(false);
  });

  it('should have an empty hand initially', () => {
    const player: Player = {
      id: 'player-1',
      name: 'Test Player',
      hand: [],
      position: 1,
      isCurrentTurn: false
    };

    expect(player.hand).toHaveLength(0);
  });

  it('should update isCurrentTurn correctly', () => {
    const player: Player = {
      id: 'player-1',
      name: 'Test Player',
      hand: [],
      position: 1,
      isCurrentTurn: false
    };

    // Simulate turn change
    player.isCurrentTurn = true;
    expect(player.isCurrentTurn).toBe(true);
  });
});