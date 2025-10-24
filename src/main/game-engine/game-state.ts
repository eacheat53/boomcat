import { GameState } from '../../models/game-state';
import { Card } from '../../models/card';
import { Player } from '../../models/player';

export class GameEngine {
  /**
   * Initialize a new game state
   * @returns A new game state ready for play
   */
  initializeGameState(): GameState {
    return {
      id: this.generateId(),
      players: [], // Will be populated when players join
      gameBoard: {
        id: this.generateId(),
        deck: [], // Will be populated with shuffled cards
        playedCards: [],
        globalVisibility: false,
        gameStatus: 'setup',
        currentPlayerId: '',
        roundNumber: 1
      },
      turnHistory: [],
      winnerId: null,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  /**
   * Set up a new game with 4 players
   * @param playerNames The names of the 4 players
   * @returns A new game state ready for play
   */
  setupNewGame(playerNames: string[]): GameState {
    if (playerNames.length !== 4) {
      throw new Error('Exactly 4 players are required to start a game');
    }

    const gameState = this.initializeGameState();
    
    // Create player objects
    gameState.players = playerNames.map((name, index) => ({
      id: this.generateId(),
      name: name,
      hand: [], // Will be populated with initial cards
      position: index + 1,
      isCurrentTurn: false
    }));

    // Create and shuffle the deck
    const deck = this.shuffleDeck(this.createGameDeck());
    gameState.gameBoard.deck = deck;

    // Deal initial cards to players (typically 5-7 cards each depending on the game)
    for (let i = 0; i < 5; i++) { // Deal 5 cards to each player
      gameState.players.forEach(player => {
        if (gameState.gameBoard.deck.length > 0) {
          const card = gameState.gameBoard.deck.shift();
          if (card) {
            // Set the card's owner to the player
            card.ownerId = player.id;
            player.hand.push(card);
          }
        }
      });
    }

    // Set the first player's turn
    if (gameState.players.length > 0) {
      gameState.players[0].isCurrentTurn = true;
      gameState.gameBoard.currentPlayerId = gameState.players[0].id;
    }

    gameState.gameBoard.gameStatus = 'in-progress';
    gameState.updatedAt = new Date();

    return gameState;
  }

  /**
   * Create a deck of cards based on game rules
   * @returns Array of cards for the game deck
   */
  createGameDeck(): Card[] {
    // This is a simplified deck - in a real implementation, 
    // this would follow the specific game rules in the game rules file
    const deck: Card[] = [];
    
    // Add bomb cards
    for (let i = 0; i < 5; i++) {
      deck.push({
        id: this.generateId(),
        name: 'Bomb',
        type: 'bomb',
        description: 'Explodes if not defused',
        ownerId: null
      });
    }
    
    // Add defuse cards
    for (let i = 0; i < 8; i++) {
      deck.push({
        id: this.generateId(),
        name: 'Defuse',
        type: 'defuse',
        description: 'Defuse a bomb',
        ownerId: null
      });
    }
    
    // Add swap cards
    for (let i = 0; i < 3; i++) {
      deck.push({
        id: this.generateId(),
        name: 'Swap',
        type: 'swap',
        description: 'Swap hands with another player',
        ownerId: null
      });
    }
    
    // Add other card types as needed based on game rules
    for (let i = 0; i < 5; i++) {
      deck.push({
        id: this.generateId(),
        name: 'Demand',
        type: 'demand',
        description: 'Demand a card from another player',
        ownerId: null
      });
    }
    
    for (let i = 0; i < 6; i++) {
      deck.push({
        id: this.generateId(),
        name: 'Pass',
        type: 'pass',
        description: 'Skip your turn',
        ownerId: null
      });
    }
    
    for (let i = 0; i < 7; i++) {
      deck.push({
        id: this.generateId(),
        name: 'Reverse',
        type: 'reverse',
        description: 'Change turn direction',
        ownerId: null
      });
    }
    
    for (let i = 0; i < 5; i++) {
      deck.push({
        id: this.generateId(),
        name: 'Shuffle',
        type: 'shuffle',
        description: 'Shuffle the deck',
        ownerId: null
      });
    }
    
    for (let i = 0; i < 4; i++) {
      deck.push({
        id: this.generateId(),
        name: 'Double Pass',
        type: 'double-pass',
        description: 'Must draw two cards',
        ownerId: null
      });
    }
    
    for (let i = 0; i < 4; i++) {
      deck.push({
        id: this.generateId(),
        name: 'Bottom Draw',
        type: 'bottom-draw',
        description: 'Draw from the bottom of the deck',
        ownerId: null
      });
    }
    
    for (let i = 0; i < 5; i++) {
      deck.push({
        id: this.generateId(),
        name: 'Peek',
        type: 'peek',
        description: 'Look at the top 3 cards of the deck',
        ownerId: null
      });
    }
    
    for (let i = 0; i < 5; i++) {
      deck.push({
        id: this.generateId(),
        name: 'Lookahead',
        type: 'lookahead',
        description: 'See next bomb position',
        ownerId: null
      });
    }

    return deck;
  }

  /**
   * Shuffle the deck of cards
   * @param deck The deck to shuffle
   * @returns Shuffled deck
   */
  shuffleDeck(deck: Card[]): Card[] {
    const shuffled = [...deck];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  /**
   * Handle deck exhaustion based on game rules
   * @param gameState The current game state
   * @returns Updated game state after handling deck exhaustion
   */
  handleDeckExhaustion(gameState: GameState): GameState {
    // According to game rules, when deck is exhausted, we need to handle it appropriately
    // This could involve reshuffling played cards into a new deck, ending the game, etc.
    if (gameState.gameBoard.deck.length === 0 && gameState.gameBoard.playedCards.length > 0) {
      // Move played cards back to deck and shuffle
      gameState.gameBoard.deck = this.shuffleDeck([...gameState.gameBoard.playedCards]);
      gameState.gameBoard.playedCards = [];
    }
    // If both deck and playedCards are empty, game continues without drawing capability
    // This would be handled by the game rules in the rule enforcer
    
    return gameState;
  }

  /**
   * Process a card played by a player
   * @param gameState Current game state
   * @param playerId ID of the player playing the card
   * @param cardId ID of the card being played
   * @param targetPlayerId Optional target for the card
   * @returns Updated game state
   */
  processPlayedCard(
    gameState: GameState,
    playerId: string,
    cardId: string,
    targetPlayerId?: string
  ): GameState {
    const player = gameState.players.find(p => p.id === playerId);
    if (!player) {
      throw new Error(`Player ${playerId} not found`);
    }

    // Find the card in the player's hand
    const cardIndex = player.hand.findIndex(c => c.id === cardId);
    if (cardIndex === -1) {
      throw new Error(`Card ${cardId} not found in player ${playerId}'s hand`);
    }

    // Remove the card from player's hand
    const [playedCard] = player.hand.splice(cardIndex, 1);
    
    // Add the card to the played cards
    playedCard.ownerId = null; // Card no longer belongs to a player
    gameState.gameBoard.playedCards.push(playedCard);

    // Handle special card effects
    switch (playedCard.type) {
      case 'bomb':
        // Bomb card has been played, other players need defuse cards
        // This would trigger the bomb handling logic in a real game
        break;
      case 'swap':
        if (targetPlayerId) {
          // Swap hands with the target player
          this.swapHands(gameState, playerId, targetPlayerId);
        }
        break;
      case 'demand':
        if (targetPlayerId) {
          // Demand a card from the target player
          // Implementation would go here
        }
        break;
      // Add more card type handling as needed
    }

    gameState.updatedAt = new Date();
    return gameState;
  }

  /**
   * Swap hands between two players
   * @param gameState Current game state
   * @param playerId1 First player ID
   * @param playerId2 Second player ID
   */
  private swapHands(gameState: GameState, playerId1: string, playerId2: string): void {
    const player1 = gameState.players.find(p => p.id === playerId1);
    const player2 = gameState.players.find(p => p.id === playerId2);

    if (!player1 || !player2) {
      throw new Error('Both players must exist to swap hands');
    }

    // Swap the hands
    const tempHand = [...player1.hand];
    player1.hand = player2.hand.map(card => ({
      ...card,
      ownerId: playerId1
    }));
    player2.hand = tempHand.map(card => ({
      ...card,
      ownerId: playerId2
    }));
  }

  /**
   * Draw a card from the deck for a specific player
   * @param gameState Current game state
   * @param playerId ID of the player drawing the card
   * @returns Updated game state and the drawn card
   */
  drawCard(gameState: GameState, playerId: string): { gameState: GameState; drawnCard: Card | null } {
    const player = gameState.players.find(p => p.id === playerId);
    if (!player) {
      throw new Error(`Player ${playerId} not found`);
    }

    if (gameState.gameBoard.deck.length === 0) {
      // Handle deck exhaustion
      gameState = this.handleDeckExhaustion(gameState);
      
      // After handling exhaustion, if there are still no cards, return null
      if (gameState.gameBoard.deck.length === 0) {
        return { gameState, drawnCard: null };
      }
    }

    // Draw a card from the deck
    const drawnCard = gameState.gameBoard.deck.shift();
    if (drawnCard) {
      // Set the card's owner to the player
      drawnCard.ownerId = playerId;
      // Add the card to the player's hand
      player.hand.push(drawnCard);
    }

    gameState.updatedAt = new Date();
    return { gameState, drawnCard: drawnCard || null };
  }

  /**
   * Generate a unique ID
   * @returns A unique identifier string
   */
  private generateId(): string {
    return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
  }
}