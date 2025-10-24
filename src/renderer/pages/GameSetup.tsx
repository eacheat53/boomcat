import React, { useState } from 'react';
import './GameSetup.css';

interface GameSetupProps {
  onGameStart: (playerNames: string[]) => void;
}

const GameSetup: React.FC<GameSetupProps> = ({ onGameStart }) => {
  const [playerNames, setPlayerNames] = useState<string[]>(['', '', '', '']);
  const [globalVisibility, setGlobalVisibility] = useState<boolean>(false);

  const handleNameChange = (index: number, name: string) => {
    const updatedNames = [...playerNames];
    updatedNames[index] = name;
    setPlayerNames(updatedNames);
  };

  const handleStartGame = () => {
    if (playerNames.every(name => name.trim() !== '')) {
      onGameStart(playerNames);
    } else {
      alert('Please enter names for all players');
    }
  };

  return (
    <div className="game-setup">
      <h1>Local Card Game Setup</h1>
      
      <div className="player-setup">
        <h2>Enter Player Names</h2>
        {[0, 1, 2, 3].map((index) => (
          <div key={index} className="player-input">
            <label htmlFor={`player-${index}`}>Player {index + 1}:</label>
            <input
              id={`player-${index}`}
              type="text"
              value={playerNames[index]}
              onChange={(e) => handleNameChange(index, e.target.value)}
              placeholder={`Player ${index + 1} name`}
            />
          </div>
        ))}
      </div>
      
      <div className="game-options">
        <div className="option">
          <label htmlFor="global-visibility">
            <input
              id="global-visibility"
              type="checkbox"
              checked={globalVisibility}
              onChange={(e) => setGlobalVisibility(e.target.checked)}
            />
            Enable global card visibility (default: off)
          </label>
        </div>
      </div>
      
      <button className="start-game-btn" onClick={handleStartGame}>
        Start Game
      </button>
    </div>
  );
};

export default GameSetup;