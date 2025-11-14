# Quickstart Guide: Trivia Quiz Game

**Feature**: 001-trivia-quiz
**Date**: 2025-11-13
**Target Audience**: Developers implementing this feature

## Prerequisites

- Node.js 18+ installed
- npm 9+ or yarn 1.22+
- Basic familiarity with React hooks
- Understanding of Tailwind CSS utility classes

## Project Setup

### 1. Initialize Vite + React Project

```bash
# Navigate to project directory
cd quizgame-AA

# Initialize Vite project with React template
npm create vite@latest . -- --template react

# Install dependencies
npm install
```

### 2. Install Tailwind CSS

```bash
# Install Tailwind and its dependencies
npm install -D tailwindcss postcss autoprefixer

# Initialize Tailwind config
npx tailwindcss init -p
```

**Configure Tailwind** (`tailwind.config.js`):
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        correct: '#22c55e',    // green-500
        incorrect: '#ef4444',  // red-500
      },
    },
  },
  plugins: [],
}
```

**Update** `src/index.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### 3. Install shadcn/ui

```bash
# Initialize shadcn/ui (will prompt for configuration)
npx shadcn-ui@latest init
```

**Configuration prompts**:
- ✔ Would you like to use TypeScript? › No
- ✔ Which style would you like to use? › Default
- ✔ Which color would you like to use as base color? › Slate
- ✔ Where is your global CSS file? › src/index.css
- ✔ Would you like to use CSS variables for colors? › Yes
- ✔ Where is your tailwind.config.js located? › tailwind.config.js
- ✔ Configure the import alias for components? › @/components
- ✔ Configure the import alias for utils? › @/lib/utils

**Install required components**:
```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
```

### 4. Configure Vite Aliases

**Update** `vite.config.js`:
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    target: 'es2015',
    minify: 'terser',
    cssMinify: true,
  },
})
```

## Project Structure

Create the following directory structure:

```bash
mkdir -p src/components/ui
mkdir -p src/pages
mkdir -p src/data
mkdir -p src/utils
```

**Final structure**:
```
src/
├── components/
│   ├── ui/              # shadcn/ui components (auto-generated)
│   │   ├── Button.jsx
│   │   └── Card.jsx
│   ├── AnswerButton.jsx
│   ├── QuestionCard.jsx
│   ├── Timer.jsx
│   └── ProgressIndicator.jsx
├── pages/
│   ├── StartPage.jsx
│   ├── QuizPage.jsx
│   └── ResultsPage.jsx
├── data/
│   └── questions.js
├── utils/
│   ├── constants.js
│   └── helpers.js
├── App.jsx
├── main.jsx
└── index.css
```

## Implementation Order

Follow this order to build the feature:

### Phase 1: Foundation (P1 - Core Quiz Flow)

1. **Create constants** (`src/utils/constants.js`)
2. **Create question data** (`src/data/questions.js`)
3. **Create helper functions** (`src/utils/helpers.js`)

### Phase 2: Components (P1 - Core Quiz Flow)

4. **Timer component** (`src/components/Timer.jsx`)
5. **ProgressIndicator component** (`src/components/ProgressIndicator.jsx`)
6. **AnswerButton component** (`src/components/AnswerButton.jsx`)
7. **QuestionCard component** (`src/components/QuestionCard.jsx`)

### Phase 3: Pages (P1 → P2 → P3)

8. **QuizPage** (`src/pages/QuizPage.jsx`) - Priority P1
9. **StartPage** (`src/pages/StartPage.jsx`) - Priority P2
10. **ResultsPage** (`src/pages/ResultsPage.jsx`) - Priority P3

### Phase 4: Integration

11. **App component** (`src/App.jsx`) - Orchestrates page navigation
12. **Manual testing** - Test all user flows
13. **Bundle size check** - Ensure <100KB gzipped

## Code Templates

### `src/utils/constants.js`

```javascript
export const TIMER_DURATION = 15;
export const MAX_QUESTIONS = 10;
export const FEEDBACK_DELAY = 1500; // ms

export const GAME_STATES = {
  START: 'start',
  QUIZ: 'quiz',
  RESULTS: 'results'
};
```

### `src/data/questions.js`

See [data-model.md](./data-model.md) for complete question array.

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
  // ... 9 more questions
];
```

### `src/components/Timer.jsx`

```javascript
import { useState, useEffect, useRef } from 'react';

export default function Timer({ duration = 15, onExpire }) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const intervalRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          onExpire?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [onExpire]);

  return (
    <div
      className="text-4xl font-bold text-center"
      aria-live="polite"
      aria-label={`${timeLeft} seconds remaining`}
    >
      {timeLeft}
    </div>
  );
}
```

### `src/App.jsx` (Skeleton)

```javascript
import { useState } from 'react';
import { GAME_STATES } from './utils/constants';
import StartPage from './pages/StartPage';
import QuizPage from './pages/QuizPage';
import ResultsPage from './pages/ResultsPage';

function App() {
  const [gameState, setGameState] = useState(GAME_STATES.START);
  const [score, setScore] = useState(0);

  const handleStartQuiz = () => setGameState(GAME_STATES.QUIZ);

  const handleQuizComplete = (finalScore) => {
    setScore(finalScore);
    setGameState(GAME_STATES.RESULTS);
  };

  const handleRestart = () => {
    setScore(0);
    setGameState(GAME_STATES.START);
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
```

## Development Workflow

### Start Development Server

```bash
npm run dev
```

Visit http://localhost:5173

### Build for Production

```bash
npm run build
```

Check bundle size:
```bash
npm run build
ls -lh dist/assets/*.js
# Look for main-*.js size, should be <100KB gzipped
```

### Preview Production Build

```bash
npm run preview
```

## Testing Checklist

Manual testing steps (no automated tests per constitution):

### Desktop Testing (1920px)
- [ ] Start screen displays correctly
- [ ] "Start Quiz" button works
- [ ] Questions display with 4 options
- [ ] Timer counts down from 15
- [ ] Selecting correct answer shows green
- [ ] Selecting incorrect answer shows red
- [ ] Timer expiration auto-advances
- [ ] Progress indicator shows "X/10"
- [ ] All 10 questions complete
- [ ] Results screen shows score percentage
- [ ] "Play Again" restarts quiz

### Mobile Testing (375px iPhone)
- [ ] All elements visible without horizontal scroll
- [ ] Buttons are touch-friendly (min 44px tap target)
- [ ] Text is readable without zooming
- [ ] Timer is prominently displayed
- [ ] Answer buttons stack vertically

### Edge Cases
- [ ] Rapid clicking doesn't double-submit
- [ ] Browser refresh returns to start screen
- [ ] Multiple tabs work independently

## Performance Validation

### Bundle Size Check

```bash
# After build
du -sh dist/
# Should be < 150KB total (uncompressed)

# Check gzipped size
gzip -c dist/assets/*.js | wc -c
# Should be < 100KB
```

### Lighthouse Audit

1. Build production version: `npm run build`
2. Preview: `npm run preview`
3. Open Chrome DevTools → Lighthouse
4. Run audit (Mobile, Performance)
5. Target scores:
   - Performance: >90
   - Accessibility: >95
   - Best Practices: >90

## Troubleshooting

### Issue: Bundle size > 100KB

**Solutions**:
1. Check Tailwind purge config in `tailwind.config.js`
2. Remove unused shadcn/ui components
3. Verify Vite minification is enabled
4. Check for duplicate dependencies: `npm dedupe`

### Issue: Timer not stopping after answer

**Solution**: Clear interval in `useEffect` cleanup:
```javascript
return () => clearInterval(intervalRef.current);
```

### Issue: Props drilling beyond 2 levels

**Solution**: Lift state to App.jsx or use composition:
```javascript
// Instead of: Page → Component → SubComponent (3 levels)
// Do: Page manages state, passes to Components directly (2 levels)
```

## Constitution Compliance Checklist

Before submitting:

- [ ] All components < 150 lines
- [ ] No prop drilling beyond 2 levels
- [ ] Only utility classes used (no custom CSS)
- [ ] Functional components only (.jsx files)
- [ ] camelCase variables, PascalCase components
- [ ] No localStorage/sessionStorage/cookies
- [ ] Questions hardcoded in JavaScript
- [ ] Bundle < 100KB gzipped
- [ ] Mobile-first design (320px min width)

## Next Steps

After completing implementation:

1. Run `/speckit.tasks` to generate detailed task breakdown
2. Implement tasks in priority order (P1 → P2 → P3)
3. Test on multiple devices and browsers
4. Deploy to static hosting (Vercel, Netlify, GitHub Pages)

## Resources

- [React Hooks Documentation](https://react.dev/reference/react)
- [Tailwind CSS Utilities](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com/docs/components)
- [Vite Build Options](https://vitejs.dev/config/build-options.html)
- [Project Constitution](./.specify/memory/constitution.md)
