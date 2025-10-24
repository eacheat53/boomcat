import React from 'react';
import './Card.css';

interface CardProps {
  card: {
    id: string;
    name: string;
    type: string;
    description: string;
  };
  onClick?: () => void;
  isHidden?: boolean;
  isSelected?: boolean;
}

const Card: React.FC<CardProps> = ({ card, onClick, isHidden = false, isSelected = false }) => {
  if (isHidden) {
    return (
      <div className={`card card-hidden ${isSelected ? 'selected' : ''}`} onClick={onClick}>
        <div className="card-back">
          <span className="card-back-pattern">?</span>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`card card-visible ${isSelected ? 'selected' : ''} card-type-${card.type}`} 
      onClick={onClick}
    >
      <div className="card-front">
        <h3 className="card-name">{card.name}</h3>
        <div className="card-type">{card.type}</div>
        <p className="card-description">{card.description}</p>
      </div>
    </div>
  );
};

export default Card;