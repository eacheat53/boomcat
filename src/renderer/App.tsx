import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import GameSetup from './pages/GameSetup';
import GameScreen from './pages/GameScreen';
import { GameState } from '../models/game-state';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [gameId, setGameId] = useState<string | null>(null);

  const handleGameStart = async (playerNames: string[]) => {
    try {
      // Call the main process to create a new game
      const result = await (window as any).electronAPI.createNewGame(playerNames);
      
      if (result.success) {
        setGameState(result.gameState);
        setGameId(result.gameId);
      } else {
        alert(`Error starting game: ${result.error}`);
      }
    } catch (error) {
      console.error('Error starting game:', error);
      alert('Error starting game');
    }
  };

  const handleEndTurn = async () => {
    if (!gameId || !gameState) return;

    try {
      const result = await (window as any).electronAPI.endTurn(gameId, gameState.gameBoard.currentPlayerId);
      
      if (result.success) {
        setGameState(result.updatedGameState);
      } else {
        alert(`Error ending turn: ${result.error}`);
      }
    } catch (error) {
      console.error('Error ending turn:', error);
      alert('Error ending turn');
    }
  };

  const handlePlayCard = async (cardId: string, targetPlayerId?: string) => {
    if (!gameId || !gameState) return;

    try {
      const result = await (window as any).electronAPI.playCard(
        gameId, 
        gameState.gameBoard.currentPlayerId, 
        cardId, 
        targetPlayerId
      );
      
      if (result.success) {
        setGameState(result.updatedGameState);
      } else {
        alert(`Error playing card: ${result.error}`);
      }
    } catch (error) {
      console.error('Error playing card:', error);
      alert('Error playing card');
    }
  };

  // On component mount, try to load any saved game state
  useEffect(() => {
    const loadGame = async () => {
      // In a real implementation, we might load the most recent game or present options
    };
    loadGame();
  }, []);

  if (!gameState) {
    return <GameSetup onGameStart={handleGameStart} />;
  }

  return (
    <GameScreen 
      gameState={gameState} 
      onEndTurn={handleEndTurn} 
      onPlayCard={handlePlayCard} 
    />
  );
};

// Render the app
const container = document.getElementById('root');
if (container) {
  const root = ReactDOM.createRoot(container);
  root.render(<App />);
}

export default App;