import { MAX_QUESTIONS } from './constants.js';

/**
 * Validates question data structure
 * @param {Object} question - Question object to validate
 * @returns {Boolean} - True if valid
 * @throws {Error} - If validation fails
 */
export function validateQuestion(question) {
  if (!question.id || typeof question.id !== 'number') {
    throw new Error('Question must have numeric id');
  }
  if (!question.question || question.question.length < 10) {
    throw new Error('Question text must be at least 10 characters');
  }
  if (!Array.isArray(question.options) || question.options.length !== 4) {
    throw new Error('Question must have exactly 4 options');
  }

  const correctCount = question.options.filter(opt => opt.isCorrect).length;
  if (correctCount !== 1) {
    throw new Error('Question must have exactly one correct answer');
  }

  return true;
}

/**
 * Calculates quiz score percentage
 * @param {Number} score - Number of correct answers (0-10)
 * @returns {Number} - Percentage (0-100)
 */
export function calculatePercentage(score) {
  return Math.round((score / MAX_QUESTIONS) * 100);
}

/**
 * Gets encouraging message based on score
 * @param {Number} score - Number of correct answers (0-10)
 * @returns {String} - Encouraging message
 */
export function getEncouragingMessage(score) {
  if (score === 10) return "¡Perfecto! ¡Eres un genio! 🎉";
  if (score >= 8) return "¡Excelente trabajo! 🌟";
  if (score >= 6) return "¡Buen trabajo! 👍";
  if (score >= 4) return "¡No está mal! Sigue practicando 💪";
  return "¡Inténtalo de nuevo! Puedes mejorar 🚀";
}
