# Project Constitution: Trivia Quiz Game

**Version**: 1.0.0
**Ratified**: 2025-11-13
**Status**: Active

---

## Purpose

This constitution establishes the core principles, technical standards, and architectural decisions that govern the development of the Trivia Quiz Game. All code, features, and decisions must align with these principles.

---

## Core Principles

### 1. Mobile-First Design

**Principle**: The application must be fully functional and optimized for mobile devices first, then enhanced for larger screens.

**Rationale**: The target use case is "casual entertainment during breaks" - most users will access the game on mobile devices during commutes, lunch breaks, or idle moments.

**Rules**:
- Minimum supported width: 320px (iPhone SE)
- Touch targets must be at least 44x44px
- All features must work with touch interactions (no mouse-only features)
- Test on mobile viewports first, desktop second
- Use Tailwind's mobile-first breakpoints (`sm:`, `md:`, `lg:`)

**Validation**: Every feature must be tested at 320px, 768px, and 1920px widths before being considered complete.

---

### 2. Simplicity Over Features

**Principle**: Keep the codebase simple and focused. Resist feature creep. Every addition must justify its complexity.

**Rationale**: The game's value is in quick, accessible fun - not feature richness. A simple codebase is easier to maintain, debug, and extend.

**Rules**:
- No feature is added unless it directly supports one of the three user stories
- Remove code that isn't being used
- Prefer built-in solutions over external libraries
- No "nice to have" features in the initial release
- Question complexity before convenience

**Validation**: Before adding any feature, answer: "Does this directly support a documented user story?"

---

### 3. Clean Code

**Principle**: Code must be readable, consistent, and self-documenting.

**Rationale**: This is a learning project and a portfolio piece. Code quality reflects professionalism and makes future maintenance easier.

**Rules**:
- **Naming Conventions**:
  - `camelCase` for variables and functions
  - `PascalCase` for React components
  - `UPPER_SNAKE_CASE` for constants
- **File Naming**:
  - Components: `ComponentName.jsx` (PascalCase)
  - Utilities: `helpers.js`, `constants.js` (lowercase)
  - Pages: `StartPage.jsx`, `QuizPage.jsx` (PascalCase)
- **Comments**: Write comments only when "why" isn't obvious from the code
- **Consistency**: Use ESLint/Prettier if available, maintain consistent spacing and formatting

**Validation**: All code should pass a "read aloud" test - if you can't explain what it does in plain language, simplify it.

---

### 4. Small Components

**Principle**: Every React component must be under 150 lines of code (excluding imports and whitespace).

**Rationale**: Small components are easier to understand, test, and reuse. They encourage proper separation of concerns.

**Rules**:
- Maximum 150 lines per component file
- If a component grows beyond 150 lines, refactor it into smaller pieces
- Each component should have a single, clear responsibility
- Prefer composition over complexity

**Validation**: Use `wc -l ComponentName.jsx` to verify line count.

---

### 5. Simple Props Interface

**Principle**: Component props should be simple, predictable, and shallow (avoid deep prop drilling).

**Rationale**: Complex prop chains make components hard to use and maintain. Shallow prop structures keep the component API clean.

**Rules**:
- Maximum prop depth: 2 levels (App → Page → Component)
- Prefer primitive props (strings, numbers, booleans) over complex objects when possible
- Pass callbacks rather than complex state objects
- If more than 5 props, consider restructuring

**Example**:
```jsx
// Good
<AnswerButton text="Paris" onClick={handleAnswer} isCorrect={true} />

// Bad (too deep)
<AnswerButton option={question.options[0]} state={gameState} config={appConfig} />
```

**Validation**: If prop drilling goes deeper than 2 levels, use component composition or context (sparingly).

---

### 6. Performance Budget

**Principle**: The production bundle must be under 100KB (gzipped) to ensure fast loading on slow networks.

**Rationale**: The target audience includes users on 3G connections. Large bundles create a poor first impression and exclude users with limited bandwidth.

**Rules**:
- Total bundle size (JS + CSS + HTML): <100KB gzipped
- Load time on 3G: <2 seconds
- No heavy dependencies unless absolutely necessary (e.g., React is justified, Lodash is not)
- Tree-shake unused code
- Use dynamic imports only if bundle exceeds budget

**Validation**: Run `npm run build` and verify gzipped output is under 100KB.

---

### 7. UX Consistency

**Principle**: The user experience must be consistent, predictable, and delightful across all screens and interactions.

**Rationale**: Consistency reduces cognitive load and makes the app feel polished. Users should never be confused about what will happen when they interact with the UI.

**Rules**:
- Use a consistent color palette (defined in Tailwind config)
- Button styles and behaviors must be identical across all screens
- Animations and transitions should have consistent timing
- Feedback must be immediate (<100ms for visual response)
- Error states must be handled gracefully (no broken UI)

**Validation**: Test the full game loop (start → quiz → results → restart) and verify all interactions feel consistent.

---

### 8. Minimal Dependencies

**Principle**: Use as few external dependencies as possible. Justify every addition.

**Rationale**: Every dependency is a potential security vulnerability, maintenance burden, and bundle size increase. The best dependency is no dependency.

**Rules**:
- **Required Dependencies** (justified):
  - `react`, `react-dom`: Core framework (justified by component model)
  - `vite`: Build tool (justified by speed and simplicity)
  - `tailwindcss`, `postcss`, `autoprefixer`: Styling (justified by constitution requirement)
  - `shadcn/ui` components: Not a dependency (copy-paste), justified by accessibility
- **Prohibited Dependencies**:
  - State management libraries (Redux, Zustand, MobX) - use native hooks
  - Utility libraries (Lodash, Ramda) - use native JavaScript
  - Animation libraries - use CSS transitions
  - Date libraries - use native Date API
  - HTTP libraries - use native fetch

**Validation**: Before adding a dependency, ask: "Can I implement this in <50 lines of native code?"

---

## Architectural Decisions

### Client-Side Only

**Decision**: The application runs entirely in the browser with no backend.

**Rationale**: Keeps the project simple, eliminates server costs, and allows hosting on static file servers (GitHub Pages, Netlify, Vercel).

**Implications**:
- No API calls (except potential future analytics)
- No authentication or user accounts
- No database (questions are hardcoded)
- No server-side rendering

---

### No Data Persistence

**Decision**: Quiz state is not saved between sessions. Closing the browser or refreshing the page resets the game.

**Rationale**: Persistence adds complexity (localStorage management, sync issues) without significant value for a 2-3 minute game.

**Implications**:
- Browser refresh returns to start screen
- No progress tracking across sessions
- No high score history
- Simpler state management

---

### Static Question Data

**Decision**: Questions are hardcoded in a JavaScript file, not fetched from an API or database.

**Rationale**: For v1, 10 questions are sufficient. Hardcoding eliminates API complexity and ensures instant load times.

**Implications**:
- Questions are bundled with the app
- To add questions, modify `src/data/questions.js` and redeploy
- No question randomization per session (future enhancement)
- Predictable bundle size

---

### Utility-First CSS (Tailwind)

**Decision**: All styling uses Tailwind utility classes. No custom CSS files (except global resets).

**Rationale**: Enforces consistency, reduces naming decisions, ensures mobile-first design, and eliminates unused CSS via PurgeCSS.

**Implications**:
- No `className="custom-button"` - use `className="px-4 py-2 bg-blue-500 rounded"`
- All design tokens defined in `tailwind.config.js`
- Custom styles are prohibited (exception: global resets in `index.css`)

---

## Governance

### Amendment Process

This constitution can be amended when:
1. A fundamental assumption changes (e.g., new platform requirement)
2. A principle is consistently violated without consequence
3. Team consensus agrees the principle is counterproductive

**Process**:
1. Propose amendment in a document (with rationale)
2. Discuss with stakeholders
3. Update constitution with new version number
4. Announce changes to team

### Principle Conflicts

If two principles conflict:
1. **Mobile-First** and **Performance** take precedence (core value props)
2. **Simplicity** breaks ties between competing solutions
3. Escalate unresolved conflicts to project lead

### Compliance

- All pull requests must align with this constitution
- Code reviewers should cite specific principles when requesting changes
- Non-compliance should be addressed before merge

---

## Summary

This constitution prioritizes:
- **User Experience**: Mobile-first, fast, consistent
- **Code Quality**: Simple, clean, maintainable
- **Performance**: <100KB bundle, <2s load time
- **Sustainability**: Minimal dependencies, no over-engineering

When in doubt, ask: "Does this align with our principles?"

---

**Ratified by**: Project Lead
**Next Review**: After v1.0 release
