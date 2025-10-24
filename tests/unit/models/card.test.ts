import { Card } from '../../src/models/card';

describe('Card Model', () => {
  it('should create a card with required properties', () => {
    const card: Card = {
      id: 'card-1',
      name: 'Bomb',
      type: 'bomb',
      description: 'Explodes if not defused',
      ownerId: null
    };

    expect(card.id).toBe('card-1');
    expect(card.name).toBe('Bomb');
    expect(card.type).toBe('bomb');
    expect(card.description).toBe('Explodes if not defused');
    expect(card.ownerId).toBeNull();
  });

  it('should allow card to have an owner', () => {
    const card: Card = {
      id: 'card-2',
      name: 'Defuse',
      type: 'defuse',
      description: 'Defuses a bomb',
      ownerId: 'player-1'
    };

    expect(card.ownerId).toBe('player-1');
  });

  it('should allow card to be in a deck (no owner)', () => {
    const card: Card = {
      id: 'card-3',
      name: 'Skip',
      type: 'skip',
      description: 'Skip your turn',
      ownerId: null
    };

    expect(card.ownerId).toBeNull();
  });
});