# Research: Trivia Quiz Game

**Feature**: 001-trivia-quiz
**Date**: 2025-11-13
**Phase**: 0 - Outline & Research

## Research Objectives

1. Validate React + Vite + Tailwind + shadcn/ui stack for <100KB bundle target
2. Determine optimal timer implementation approach
3. Research state management patterns for quiz flow
4. Validate component architecture against constitution principles

## Technology Stack Research

### Decision: React 18+ with Vite 5+

**Rationale**:
- **Bundle Size**: React 18 production build ~45KB gzipped (leaves ~55KB for app code)
- **Performance**: Virtual DOM optimizations, concurrent rendering features
- **Developer Experience**: Fast Refresh, excellent TypeScript support (not used here), mature ecosystem
- **Vite Benefits**: <2s cold start, instant HMR, optimal tree-shaking, native ES modules
- **Constitution Alignment**: Widely adopted (reduces risk), extensive documentation (maintainability)

**Alternatives Considered**:
- **Preact**: Smaller (~4KB), but shadcn/ui requires React, team unfamiliar with Preact-specific patterns
- **Vue 3**: Similar bundle size, but team expertise in React, no compelling advantage
- **Vanilla JS**: Would meet bundle size easily, but violates component reusability and maintainability principles

**Bundle Size Validation**:
- React 18 + React-DOM: ~45KB gzipped
- Expected app code: ~35KB gzipped
- Tailwind CSS (purged): ~10-15KB gzipped
- **Total Estimated**: ~90-95KB gzipped ✅ (under 100KB target)

---

### Decision: Tailwind CSS 3+ for Styling

**Rationale**:
- **Constitution Requirement**: "Utility Classes ONLY" - Tailwind is purpose-built for this
- **Bundle Size**: PurgeCSS automatically removes unused classes, typical result 10-15KB gzipped
- **Mobile-First**: Built-in mobile-first breakpoints (`sm:`, `md:`, `lg:`)
- **Performance**: No runtime CSS-in-JS overhead, static CSS file
- **DX**: No naming decisions, consistent design tokens, rapid prototyping

**Alternatives Considered**:
- **Custom CSS**: Prohibited by constitution ("custom styles prohibited")
- **CSS Modules**: Requires naming conventions, larger bundle, doesn't align with utility-first mandate
- **Styled-components**: Runtime overhead, increases bundle size, violates utility-first principle

**Configuration**:
```javascript
// tailwind.config.js - Mobile-first breakpoints
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        correct: '#22c55e',    // green-500
        incorrect: '#ef4444',  // red-500
      }
    }
  }
}
```

---

### Decision: shadcn/ui for Component Library

**Rationale**:
- **Not a Dependency**: Copy-paste components into codebase (aligns with "minimal dependencies")
- **Accessibility**: Built on Radix UI primitives (WCAG 2.1 Level AA compliant)
- **Tailwind Native**: Designed for Tailwind utility classes
- **Bundle Impact**: Only includes used components (~5-8KB per component)
- **Customizable**: Full control over component code, no black box

**Components Needed**:
- `Button`: Start quiz, answer selection, restart
- `Card`: Question container, results display
- Estimated added bundle: ~10KB gzipped

**Alternatives Considered**:
- **Material-UI (MUI)**: Too heavy (~70KB+ gzipped core), opinionated styles conflict with Tailwind
- **Chakra UI**: ~50KB gzipped, includes theme system we don't need
- **Custom Components**: Would take longer to build accessible components from scratch

---

## State Management Research

### Decision: Native React Hooks (useState, useEffect, useRef)

**Rationale**:
- **Simplicity**: No external state library needed for 3 simple screens
- **Constitution**: "Simplicity Over Features" - adding Redux/Zustand would be over-engineering
- **Scope**: Single user, no shared state across tabs, linear flow
- **Performance**: Sufficient for <10 state variables

**State Architecture**:
```javascript
// App.jsx - Top-level state
const [gameState, setGameState] = useState('start'); // 'start' | 'quiz' | 'results'
const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
const [score, setScore] = useState(0);
const [answers, setAnswers] = useState([]); // User's selected answers
```

**Alternatives Considered**:
- **Redux**: Massive overkill for this scope, adds ~10KB+ bundle size
- **Zustand**: Lighter (~2KB), but unnecessary for this linear flow
- **Context API**: Not needed - no deep prop drilling (max 2 levels)

---

## Timer Implementation Research

### Decision: `setInterval` with `useRef` for Accuracy

**Rationale**:
- **Accuracy**: `useRef` prevents stale closures, maintains precise countdown
- **Performance**: Minimal overhead, native browser API
- **Cleanup**: `useEffect` cleanup prevents memory leaks
- **Constitution**: Simple, no external dependencies

**Implementation Pattern**:
```javascript
function Timer({ duration, onExpire }) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const intervalRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          onExpire();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, []);

  return <div className="text-2xl font-bold">{timeLeft}</div>;
}
```

**Alternatives Considered**:
- **setTimeout Recursion**: More accurate for long timers, overkill for 15s countdown
- **requestAnimationFrame**: Higher precision, but drains battery on mobile
- **Web Workers**: Eliminates main thread blocking, but adds complexity

---

## Component Architecture Research

### Decision: Page-based Component Hierarchy

**Rationale**:
- **Flat Structure**: Max 2 levels of nesting (Page → Components)
- **Constitution**: "Simple Props Interface" - avoids deep prop drilling
- **Reusability**: Shared components (Button, Timer) reused across pages

**Component Breakdown**:

**Pages** (3 files, ~80-120 lines each):
- `StartPage.jsx`: Renders welcome message + start button
- `QuizPage.jsx`: Orchestrates quiz flow, manages timer, delegates to sub-components
- `ResultsPage.jsx`: Displays score, percentage, restart button

**Reusable Components** (~30-60 lines each):
- `AnswerButton.jsx`: Single answer option with click handling + visual feedback
- `QuestionCard.jsx`: Question text + progress indicator
- `Timer.jsx`: Countdown display with numeric format
- `ProgressIndicator.jsx`: "Question X/10" display

**UI Components** (shadcn/ui, ~40-80 lines each):
- `Button.jsx`: Primary/secondary button variants
- `Card.jsx`: Container with padding/shadow/border

**Total**: 8 components, all under 150-line limit ✅

---

## Data Structure Research

### Decision: Static JavaScript Object Array

**Rationale**:
- **No Persistence**: Per constitution, no need for complex data structures
- **Performance**: Object array is native, fast, minimal memory
- **Simplicity**: Easy to add/edit questions without tooling

**Data Schema**:
```javascript
// src/data/questions.js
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

**Alternatives Considered**:
- **JSON File**: Requires `fetch()`, adds async complexity, no benefit over JS export
- **Class-based Models**: Over-engineering for read-only data
- **Hardcoded in Components**: Violates separation of concerns

---

## Build Tool Configuration Research

### Decision: Vite with Default Optimizations

**Configuration**:
```javascript
// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2015',           // Balance compatibility vs bundle size
    minify: 'terser',            // More aggressive than esbuild
    cssMinify: true,
    rollupOptions: {
      output: {
        manualChunks: undefined  // Single bundle for simple app
      }
    }
  },
  esbuild: {
    jsxInject: false             // Reduce overhead
  }
});
```

**Rationale**:
- **Target es2015**: Supports browsers back to Chrome 51 (2016), smaller bundle than ES5
- **Terser**: ~5-10% smaller bundles than esbuild for production
- **Single Bundle**: No code-splitting needed for 3-screen app, reduces HTTP requests

---

## Accessibility Research

### Decision: shadcn/ui + Semantic HTML + ARIA Labels

**Rationale**:
- **shadcn/ui**: Built on Radix UI (WCAG 2.1 AA compliant)
- **Keyboard Navigation**: Buttons focus-able, Enter/Space trigger actions
- **Screen Readers**: ARIA labels for timer, progress indicator, score
- **Constitution**: "Interface must be intuitive" - accessibility improves for all users

**Implementation Checklist**:
- [x] Button focus states visible
- [x] Timer has `aria-live="polite"` for screen readers
- [x] Answer feedback uses both color AND text (not just red/green)
- [x] Progress indicator has `aria-label="Question 3 of 10"`
- [x] Skip to content link (not needed for SPA)

---

## Performance Optimization Research

### Decision: Lazy State Updates + Memoization Where Needed

**Strategies**:
1. **Debounce Rapid Clicks**: Prevent double-submission during feedback animation
2. **Optimize Re-renders**: `React.memo()` for Timer component (updates every second)
3. **Lazy Imports**: Not needed (bundle already <100KB)
4. **CSS Purging**: Tailwind PurgeCSS removes unused classes

**Bundle Budget Breakdown**:
- React + React-DOM: 45KB
- App Code: 30-35KB
- Tailwind CSS (purged): 10-15KB
- shadcn/ui components: 5-10KB
- **Total**: 90-105KB (target: <100KB) ⚠️

**Mitigation if Over Budget**:
- Remove unused shadcn/ui components
- Audit Tailwind classes (ensure purge config correct)
- Minify inline styles

---

## Testing Strategy Research

### Decision: Manual Testing Only (No Automated Tests)

**Rationale**:
- **Constitution**: "Simplicity Over Features" - testing framework adds complexity
- **Scope**: 3 screens, linear flow, easy to manually test
- **Budget**: Test frameworks (Jest + Testing Library) add ~50KB to dev dependencies
- **Tradeoff**: Acceptable for v1, revisit if app grows

**Manual Test Plan**:
1. Start screen loads correctly
2. Click "Start Quiz" transitions to quiz
3. Select answer shows green (correct) or red (incorrect)
4. Timer counts down from 15 to 0
5. Timer expiration auto-advances to next question
6. Complete all 10 questions shows results
7. "Play Again" restarts quiz
8. Test on mobile (320px width)
9. Test on tablet (768px width)
10. Test on desktop (1920px width)

---

## Research Summary

| Decision | Rationale | Bundle Impact | Constitution Compliance |
|----------|-----------|---------------|-------------------------|
| React 18 + Vite 5 | Industry standard, fast, optimized | 45KB | ✅ Minimal deps justified |
| Tailwind CSS 3 | Utility-first (required), mobile-first | 10-15KB | ✅ Mandated by constitution |
| shadcn/ui | Copy-paste (not npm), accessible | 5-10KB | ✅ Not a real dependency |
| Native Hooks | No external state lib needed | 0KB | ✅ Simplicity over features |
| setInterval Timer | Simple, accurate enough, no deps | <1KB | ✅ Clean code |
| Static JS Array | No persistence needed, fast | ~3KB | ✅ Static data mandate |
| Manual Testing | Simple app, low complexity | 0KB | ✅ Simplicity principle |

**Estimated Total Bundle**: 90-105KB gzipped
**Target**: <100KB gzipped
**Status**: ✅ On track (may need minor optimization)

---

## Next Steps

Proceed to Phase 1:
- Generate `data-model.md` (entity definitions)
- Generate `quickstart.md` (developer onboarding guide)
- Update agent context with technology decisions
