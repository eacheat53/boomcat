import React from 'react';
import Card from './Card';
import { Card as CardType } from '../../models/card';

interface PlayerHandProps {
  cards: CardType[];
  onCardSelect?: (card: CardType) => void;
  playerId: string;
  isCurrentPlayer: boolean;
}

const PlayerHand: React.FC<PlayerHandProps> = ({ cards, onCardSelect, playerId, isCurrentPlayer }) => {
  const handleCardClick = (card: CardType) => {
    if (onCardSelect && isCurrentPlayer) {
      onCardSelect(card);
    }
  };

  return (
    <div className="player-hand">
      <h3>Player {playerId}'s Hand {isCurrentPlayer && '(Your Turn)'}</h3>
      <div className="cards-container">
        {cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            onClick={() => handleCardClick(card)}
            isHidden={!isCurrentPlayer}
          />
        ))}
      </div>
    </div>
  );
};

export default PlayerHand;