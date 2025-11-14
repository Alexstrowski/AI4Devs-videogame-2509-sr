import { useState } from 'react';
import { GAME_STATES } from './utils/constants.js';
import StartPage from './pages/StartPage.jsx';
import QuizPage from './pages/QuizPage.jsx';
import ResultsPage from './pages/ResultsPage.jsx';

function App() {
  const [gameState, setGameState] = useState(GAME_STATES.START);
  const [score, setScore] = useState(0);

  const handleStartQuiz = () => {
    setGameState(GAME_STATES.QUIZ);
    setScore(0);
  };

  const handleQuizComplete = (finalScore) => {
    setScore(finalScore);
    setGameState(GAME_STATES.RESULTS);
  };

  const handleRestart = () => {
    setGameState(GAME_STATES.START);
    setScore(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      {gameState === GAME_STATES.START && (
        <StartPage onStart={handleStartQuiz} />
      )}

      {gameState === GAME_STATES.QUIZ && (
        <QuizPage onComplete={handleQuizComplete} />
      )}

      {gameState === GAME_STATES.RESULTS && (
        <ResultsPage score={score} onRestart={handleRestart} />
      )}
    </div>
  );
}

export default App;
