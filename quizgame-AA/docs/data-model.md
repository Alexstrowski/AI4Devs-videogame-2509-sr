# Data Model: Trivia Quiz Game

**Feature**: 001-trivia-quiz
**Date**: 2025-11-13
**Phase**: 1 - Design & Contracts

## Overview

This document defines the data structures for the Trivia Quiz Game. Since the application is client-side only with no persistence, all data exists in-memory as JavaScript objects and React state.

## Entity Definitions

### Question

Represents a single trivia question with multiple-choice answers.

**Structure**:
```javascript
{
  id: Number,                    // Unique identifier (1-10)
  question: String,              // Question text (Spanish)
  options: Array<AnswerOption>   // Exactly 4 answer options
}
```

**Fields**:
| Field | Type | Required | Constraints | Description |
|-------|------|----------|-------------|-------------|
| `id` | Number | Yes | 1-10, unique | Sequential question identifier |
| `question` | String | Yes | 10-200 chars | Question text displayed to user |
| `options` | Array | Yes | Length = 4 | Four answer options (one correct) |

**Example**:
```javascript
{
  id: 1,
  question: "¿Cuál es la capital de Francia?",
  options: [
    { id: 'a', text: "Londres", isCorrect: false },
    { id: 'b', text: "París", isCorrect: true },
    { id: 'c', text: "Berlín", isCorrect: false },
    { id: 'd', text: "Madrid", isCorrect: false }
  ]
}
```

**Validation Rules**:
- Exactly one option must have `isCorrect: true`
- All options must have unique `id` values within question
- `question` text must not be empty
- Question IDs must be sequential (1, 2, 3... 10)

---

### AnswerOption

Represents a single answer choice for a question.

**Structure**:
```javascript
{
  id: String,        // Option identifier ('a', 'b', 'c', 'd')
  text: String,      // Answer text (Spanish)
  isCorrect: Boolean // True if correct answer
}
```

**Fields**:
| Field | Type | Required | Constraints | Description |
|-------|------|----------|-------------|-------------|
| `id` | String | Yes | 'a', 'b', 'c', 'd' | Option letter for identification |
| `text` | String | Yes | 5-100 chars | Answer text displayed on button |
| `isCorrect` | Boolean | Yes | - | True if this is the correct answer |

**Validation Rules**:
- Each question must have exactly one `isCorrect: true` option
- Option IDs must be unique within a question
- `text` must not be empty

---

### QuizSession (React State)

Represents the current quiz session state. Exists only in React component state.

**Structure**:
```javascript
{
  gameState: String,              // 'start' | 'quiz' | 'results'
  currentQuestionIndex: Number,   // 0-9 (current question)
  score: Number,                  // 0-10 (number of correct answers)
  userAnswers: Array<UserAnswer>, // User's answer history
  timeLeft: Number                // 0-15 (seconds remaining for current question)
}
```

**Fields**:
| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| `gameState` | String | Yes | 'start' | Current screen state |
| `currentQuestionIndex` | Number | Yes | 0 | Index of current question (0-9) |
| `score` | Number | Yes | 0 | Number of correctly answered questions |
| `userAnswers` | Array | Yes | [] | History of user's selected answers |
| `timeLeft` | Number | No | 15 | Seconds remaining (only in 'quiz' state) |

**State Transitions**:
```
'start' → 'quiz'      (User clicks "Start Quiz")
'quiz' → 'quiz'       (User answers question, advances to next)
'quiz' → 'results'    (User answers 10th question)
'results' → 'start'   (User clicks "Play Again")
```

**Validation Rules**:
- `gameState` must be one of: 'start', 'quiz', 'results'
- `currentQuestionIndex` must be 0-9 when `gameState === 'quiz'`
- `score` must be 0-10
- `userAnswers.length` must equal `currentQuestionIndex + 1` during quiz
- `timeLeft` must be 0-15 when `gameState === 'quiz'`

---

### UserAnswer

Represents a user's answer to a specific question.

**Structure**:
```javascript
{
  questionId: Number,    // ID of answered question (1-10)
  selectedOptionId: String, // ID of selected option ('a'-'d')
  isCorrect: Boolean,    // True if answer was correct
  timeSpent: Number      // Seconds elapsed before answer (0-15)
}
```

**Fields**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `questionId` | Number | Yes | Which question was answered (1-10) |
| `selectedOptionId` | String | Yes | Which option user selected ('a'-'d') |
| `isCorrect` | Boolean | Yes | Whether the selected answer was correct |
| `timeSpent` | Number | Yes | How many seconds elapsed (0-15) |

**Example**:
```javascript
{
  questionId: 1,
  selectedOptionId: 'b',
  isCorrect: true,
  timeSpent: 8  // User took 8 seconds to answer
}
```

**Validation Rules**:
- `questionId` must exist in QUESTIONS array
- `selectedOptionId` must be one of: 'a', 'b', 'c', 'd'
- `timeSpent` must be 0-15

---

## Data Relationships

```
QuizSession
  ├── currentQuestionIndex → QUESTIONS[index]
  └── userAnswers[]
        └── UserAnswer
              ├── questionId → Question.id
              └── selectedOptionId → AnswerOption.id
```

**Relationships**:
- `QuizSession.currentQuestionIndex` references `QUESTIONS` array index
- `UserAnswer.questionId` references `Question.id`
- `UserAnswer.selectedOptionId` references `AnswerOption.id` within that question
- `QuizSession.score` is computed from `userAnswers.filter(a => a.isCorrect).length`

---

## Constants

Application-wide constants defined in `src/utils/constants.js`:

```javascript
export const TIMER_DURATION = 15;      // Seconds per question
export const MAX_QUESTIONS = 10;       // Total questions per quiz
export const FEEDBACK_DELAY = 1500;    // Milliseconds to show answer feedback before advancing
export const GAME_STATES = {
  START: 'start',
  QUIZ: 'quiz',
  RESULTS: 'results'
};
```

---

## Data Flow

### 1. Application Initialization
```
User opens app
  → App.jsx renders StartPage
  → gameState = 'start'
```

### 2. Quiz Start
```
User clicks "Start Quiz"
  → setGameState('quiz')
  → setCurrentQuestionIndex(0)
  → setScore(0)
  → setUserAnswers([])
  → setTimeLeft(15)
  → App.jsx renders QuizPage
```

### 3. Answer Selection
```
User clicks answer button
  → Stop timer
  → Determine if answer is correct
  → Create UserAnswer object
  → Update userAnswers array
  → Update score if correct
  → Show feedback (green/red) for 1.5s
  → if currentQuestionIndex < 9:
      → Increment currentQuestionIndex
      → Reset timeLeft to 15
    else:
      → setGameState('results')
```

### 4. Timer Expiration
```
Timer reaches 0
  → Create UserAnswer with selectedOptionId = null
  → Mark as incorrect
  → Update userAnswers array
  → if currentQuestionIndex < 9:
      → Increment currentQuestionIndex
      → Reset timeLeft to 15
    else:
      → setGameState('results')
```

### 5. Results Display
```
Quiz completes (10 questions answered)
  → setGameState('results')
  → App.jsx renders ResultsPage
  → Calculate percentage: (score / 10) * 100
  → Display score + encouraging message
```

### 6. Restart
```
User clicks "Play Again"
  → setGameState('start')
  → Reset all state variables
  → App.jsx renders StartPage
```

---

## Storage Strategy

**No Persistence**: Per constitution, data is **not** persisted.

**Implications**:
- Browser refresh returns user to start screen (all progress lost)
- Closing tab/navigating away loses all state
- No localStorage, sessionStorage, cookies, or IndexedDB
- Questions array is imported from static file on every load

**Data Lifecycle**:
```
Page Load → Initialize state → User plays → State updates → User leaves → State destroyed
```

---

## Sample Questions Data

**File**: `src/data/questions.js`

```javascript
export const QUESTIONS = [
  {
    id: 1,
    question: "¿Cuál es la capital de Francia?",
    options: [
      { id: 'a', text: "Londres", isCorrect: false },
      { id: 'b', text: "París", isCorrect: true },
      { id: 'c', text: "Berlín", isCorrect: false },
      { id: 'd', text: "Madrid", isCorrect: false }
    ]
  },
  {
    id: 2,
    question: "¿Qué planeta es conocido como el planeta rojo?",
    options: [
      { id: 'a', text: "Venus", isCorrect: false },
      { id: 'b', text: "Júpiter", isCorrect: false },
      { id: 'c', text: "Marte", isCorrect: true },
      { id: 'd', text: "Saturno", isCorrect: false }
    ]
  },
  {
    id: 3,
    question: "¿Cuántos continentes hay en la Tierra?",
    options: [
      { id: 'a', text: "5", isCorrect: false },
      { id: 'b', text: "6", isCorrect: false },
      { id: 'c', text: "7", isCorrect: true },
      { id: 'd', text: "8", isCorrect: false }
    ]
  },
  {
    id: 4,
    question: "¿Quién pintó la Mona Lisa?",
    options: [
      { id: 'a', text: "Vincent van Gogh", isCorrect: false },
      { id: 'b', text: "Leonardo da Vinci", isCorrect: true },
      { id: 'c', text: "Pablo Picasso", isCorrect: false },
      { id: 'd', text: "Claude Monet", isCorrect: false }
    ]
  },
  {
    id: 5,
    question: "¿Cuál es el océano más grande del mundo?",
    options: [
      { id: 'a', text: "Atlántico", isCorrect: false },
      { id: 'b', text: "Índico", isCorrect: false },
      { id: 'c', text: "Ártico", isCorrect: false },
      { id: 'd', text: "Pacífico", isCorrect: true }
    ]
  },
  {
    id: 6,
    question: "¿En qué año llegó el hombre a la Luna?",
    options: [
      { id: 'a', text: "1965", isCorrect: false },
      { id: 'b', text: "1969", isCorrect: true },
      { id: 'c', text: "1972", isCorrect: false },
      { id: 'd', text: "1975", isCorrect: false }
    ]
  },
  {
    id: 7,
    question: "¿Cuál es el animal terrestre más rápido?",
    options: [
      { id: 'a', text: "León", isCorrect: false },
      { id: 'b', text: "Guepardo", isCorrect: true },
      { id: 'c', text: "Caballo", isCorrect: false },
      { id: 'd', text: "Antílope", isCorrect: false }
    ]
  },
  {
    id: 8,
    question: "¿Cuántos jugadores hay en un equipo de fútbol?",
    options: [
      { id: 'a', text: "9", isCorrect: false },
      { id: 'b', text: "10", isCorrect: false },
      { id: 'c', text: "11", isCorrect: true },
      { id: 'd', text: "12", isCorrect: false }
    ]
  },
  {
    id: 9,
    question: "¿Qué elemento químico tiene el símbolo 'O'?",
    options: [
      { id: 'a', text: "Oro", isCorrect: false },
      { id: 'b', text: "Oxígeno", isCorrect: true },
      { id: 'c', text: "Osmio", isCorrect: false },
      { id: 'd', text: "Ozono", isCorrect: false }
    ]
  },
  {
    id: 10,
    question: "¿Cuál es el río más largo del mundo?",
    options: [
      { id: 'a', text: "Nilo", isCorrect: true },
      { id: 'b', text: "Amazonas", isCorrect: false },
      { id: 'c', text: "Yangtsé", isCorrect: false },
      { id: 'd', text: "Mississippi", isCorrect: false }
    ]
  }
];
```

---

## Validation Functions

**File**: `src/utils/helpers.js`

```javascript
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
```

---

## Data Model Summary

| Entity | Purpose | Persistence | Validation |
|--------|---------|-------------|------------|
| **Question** | Static quiz questions | Hardcoded JS file | Structure + uniqueness |
| **AnswerOption** | Multiple choice options | Part of Question | One correct per question |
| **QuizSession** | Current game state | React state (in-memory) | State transitions |
| **UserAnswer** | Answer history | React state (in-memory) | References valid IDs |

**Constitution Compliance**:
- ✅ No persistence (in-memory only)
- ✅ Static data (questions.js)
- ✅ Simple structures (plain objects)
- ✅ Client-side only (no backend schemas)
