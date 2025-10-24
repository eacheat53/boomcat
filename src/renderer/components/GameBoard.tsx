import React from 'react';
import './GameBoard.css';

interface GameBoardProps {
  deckSize: number;
  playedCards: any[]; // Will be Card[] once we import the type
  playerPositions: { id: string; name: string; cardCount: number }[];
  globalVisibility: boolean;
}

const GameBoard: React.FC<GameBoardProps> = ({ 
  deckSize, 
  playedCards, 
  playerPositions, 
  globalVisibility 
}) => {
  return (
    <div className="game-board">
      <div className="center-area">
        <div className="deck-area">
          <div className="deck-count">Deck: {deckSize} cards</div>
          <div className="deck-pile">🂠</div>
        </div>
        <div className="played-cards-area">
          {playedCards.length > 0 ? (
            <div className="last-played">Last played: {playedCards[playedCards.length - 1].name}</div>
          ) : (
            <div className="empty-played-area">Played Cards</div>
          )}
        </div>
      </div>
      
      <div className="player-areas">
        {playerPositions.map((player, index) => (
          <div key={player.id} className={`player-position position-${index}`}>
            <div className="player-info">
              <div className="player-name">{player.name}</div>
              <div className="player-cards-count">{player.cardCount} cards</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GameBoard;