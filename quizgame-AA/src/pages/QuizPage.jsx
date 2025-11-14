import { useState, useEffect } from 'react';
import Timer from '../components/Timer.jsx';
import QuestionCard from '../components/QuestionCard.jsx';
import AnswerButton from '../components/AnswerButton.jsx';
import { QUESTIONS } from '../data/questions.js';
import { TIMER_DURATION, FEEDBACK_DELAY, MAX_QUESTIONS } from '../utils/constants.js';

function QuizPage({ onComplete }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswerLocked, setIsAnswerLocked] = useState(false);
  const [timerActive, setTimerActive] = useState(true);

  const currentQuestion = QUESTIONS[currentQuestionIndex];

  const handleAnswerSelection = (optionId, isCorrect) => {
    if (isAnswerLocked) return; // Prevent rapid clicking

    setSelectedAnswer(optionId);
    setIsAnswerLocked(true);
    setTimerActive(false);

    if (isCorrect) {
      setScore(prev => prev + 1);
    }

    setTimeout(() => {
      advanceToNextQuestion();
    }, FEEDBACK_DELAY);
  };

  const handleTimerExpire = () => {
    if (isAnswerLocked) return; // Already answered

    setIsAnswerLocked(true);
    setSelectedAnswer('expired');

    setTimeout(() => {
      advanceToNextQuestion();
    }, FEEDBACK_DELAY);
  };

  const advanceToNextQuestion = () => {
    if (currentQuestionIndex < MAX_QUESTIONS - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswerLocked(false);
      setTimerActive(true);
    } else {
      onComplete(score + (selectedAnswer && currentQuestion.options.find(opt => opt.id === selectedAnswer)?.isCorrect ? 1 : 0));
    }
  };

  const getFeedbackState = (optionId) => {
    if (!selectedAnswer) return null;

    const option = currentQuestion.options.find(opt => opt.id === optionId);

    if (selectedAnswer === optionId) {
      return option.isCorrect ? 'correct' : 'incorrect';
    }

    return null;
  };

  return (
    <div className="max-w-2xl w-full">
      <div className="flex justify-between items-center mb-6">
        <Timer
          duration={TIMER_DURATION}
          onExpire={handleTimerExpire}
          isActive={timerActive}
          key={currentQuestionIndex}
        />
      </div>

      <QuestionCard
        question={currentQuestion.question}
        currentQuestion={currentQuestionIndex + 1}
        totalQuestions={MAX_QUESTIONS}
      />

      <div className="space-y-3">
        {currentQuestion.options.map(option => (
          <AnswerButton
            key={option.id}
            text={option.text}
            onClick={() => handleAnswerSelection(option.id, option.isCorrect)}
            disabled={isAnswerLocked}
            feedbackState={getFeedbackState(option.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default QuizPage;
