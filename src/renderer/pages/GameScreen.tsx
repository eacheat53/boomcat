import React, { useState, useEffect } from 'react';
import PlayerHand from '../components/PlayerHand';
import GameBoard from '../components/GameBoard';
import GameControls from '../components/GameControls';
import { Player } from '../../models/player';
import { Card } from '../../models/card';
import { GameBoard as GameBoardType } from '../../models/game-board';
import { GameState } from '../../models/game-state';

interface GameScreenProps {
  gameState: GameState;
  onEndTurn: () => void;
  onPlayCard: (cardId: string, targetPlayerId?: string) => void;
}

const GameScreen: React.FC<GameScreenProps> = ({ gameState, onEndTurn, onPlayCard }) => {
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);
  const [targetPlayer, setTargetPlayer] = useState<string | null>(null);

  const currentPlayer = gameState.players.find(p => p.id === gameState.gameBoard.currentPlayerId);
  const isCurrentPlayer = currentPlayer?.id === 'current-player-id'; // This would be the actual logged-in player's ID

  const handleCardSelect = (card: Card) => {
    if (isCurrentPlayer) {
      setSelectedCard(card);
    }
  };

  const handlePlayCard = () => {
    if (selectedCard) {
      onPlayCard(selectedCard.id, targetPlayer || undefined);
      setSelectedCard(null);
      setTargetPlayer(null);
    }
  };

  // For demo purposes, creating mock data
  const playerPositions = gameState.players.map(player => ({
    id: player.id,
    name: player.name,
    cardCount: player.hand.length
  }));

  return (
    <div className="game-screen">
      <div className="game-header">
        <h1>Local Card Game</h1>
        <div className="game-info">
          <span>Round: {gameState.gameBoard.roundNumber}</span>
          <span>Current Player: {currentPlayer?.name || 'Unknown'}</span>
        </div>
      </div>
      
      <GameBoard 
        deckSize={gameState.gameBoard.deck.length}
        playedCards={gameState.gameBoard.playedCards}
        playerPositions={playerPositions}
        globalVisibility={gameState.gameBoard.globalVisibility}
      />
      
      {currentPlayer && (
        <PlayerHand 
          cards={currentPlayer.hand}
          onCardSelect={handleCardSelect}
          playerId={currentPlayer.id}
          isCurrentPlayer={isCurrentPlayer}
        />
      )}
      
      <GameControls 
        isCurrentPlayer={isCurrentPlayer}
        selectedCard={selectedCard}
        targetPlayer={targetPlayer}
        onEndTurn={onEndTurn}
        onPlayCard={handlePlayCard}
        onTargetPlayerChange={setTargetPlayer}
        players={gameState.players.filter(p => p.id !== currentPlayer?.id)}
        gameStatus={gameState.gameBoard.gameStatus}
      />
    </div>
  );
};

export default GameScreen;