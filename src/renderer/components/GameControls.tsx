import React from 'react';
import { Player } from '../../models/player';

interface GameControlsProps {
  isCurrentPlayer: boolean;
  selectedCard: any; // Would be Card | null with proper import
  targetPlayer: string | null;
  onEndTurn: () => void;
  onPlayCard: () => void;
  onTargetPlayerChange: (playerId: string) => void;
  players: Player[];
  gameStatus: 'setup' | 'in-progress' | 'completed';
}

const GameControls: React.FC<GameControlsProps> = ({
  isCurrentPlayer,
  selectedCard,
  targetPlayer,
  onEndTurn,
  onPlayCard,
  onTargetPlayerChange,
  players,
  gameStatus
}) => {
  if (gameStatus === 'completed') {
    return (
      <div className="game-controls game-over">
        <h3>Game Over!</h3>
      </div>
    );
  }

  if (!isCurrentPlayer) {
    return (
      <div className="game-controls waiting">
        <h3>Waiting for other player...</h3>
      </div>
    );
  }

  return (
    <div className="game-controls">
      <div className="control-actions">
        {selectedCard && players.length > 0 && (
          <div className="target-selection">
            <label htmlFor="target-player">Select Target Player:</label>
            <select
              id="target-player"
              value={targetPlayer || ''}
              onChange={(e) => onTargetPlayerChange(e.target.value)}
            >
              <option value="">No target</option>
              {players.map(player => (
                <option key={player.id} value={player.id}>
                  {player.name}
                </option>
              ))}
            </select>
          </div>
        )}
        
        <div className="action-buttons">
          <button 
            onClick={onPlayCard}
            disabled={!selectedCard}
          >
            Play Selected Card
          </button>
          
          <button onClick={onEndTurn}>
            End Turn
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameControls;