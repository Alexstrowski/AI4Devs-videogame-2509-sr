# Tasks: Trivia Quiz Game

**Input**: Design documents from `/specs/001-trivia-quiz/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md

**Tests**: No automated tests requested (manual testing per constitution: simplicity over features)

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, at repository root `quizgame-AA/`
- Paths shown below use quizgame-AA/ as root directory

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Initialize Vite + React project in quizgame-AA/ using npm create vite with React template
- [ ] T002 [P] Install Tailwind CSS dependencies (tailwindcss, postcss, autoprefixer) via npm
- [ ] T003 [P] Install shadcn/ui via npx shadcn-ui@latest init with configuration: No TypeScript, Default style, Slate color, CSS variables
- [ ] T004 Configure Tailwind in quizgame-AA/tailwind.config.js with content paths, custom colors (correct: green-500, incorrect: red-500)
- [ ] T005 [P] Configure PostCSS in quizgame-AA/postcss.config.js with tailwindcss and autoprefixer plugins
- [ ] T006 [P] Configure Vite in quizgame-AA/vite.config.js with path aliases (@/), build target es2015, minify terser
- [ ] T007 Update quizgame-AA/src/index.css with Tailwind directives (@tailwind base/components/utilities)
- [ ] T008 Create directory structure: src/components/, src/components/ui/, src/pages/, src/data/, src/utils/
- [ ] T009 [P] Install shadcn/ui Button component via npx shadcn-ui@latest add button
- [ ] T010 [P] Install shadcn/ui Card component via npx shadcn-ui@latest add card

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T011 [P] Create constants file quizgame-AA/src/utils/constants.js with TIMER_DURATION=15, MAX_QUESTIONS=10, FEEDBACK_DELAY=1500, GAME_STATES object
- [ ] T012 [P] Create questions data file quizgame-AA/src/data/questions.js with export QUESTIONS array containing 10 trivia questions (per data-model.md sample data)
- [ ] T013 [P] Create helper functions file quizgame-AA/src/utils/helpers.js with validateQuestion, calculatePercentage, getEncouragingMessage functions
- [ ] T014 Create App skeleton in quizgame-AA/src/App.jsx with gameState, score state management and conditional page rendering (start/quiz/results)
- [ ] T015 Update quizgame-AA/src/main.jsx to import App and render with React 18 createRoot

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Core Quiz Flow (Priority: P1) 🎯 MVP

**Goal**: Implement the essential quiz gameplay - questions, timer, feedback, scoring

**Independent Test**: Start quiz session, answer questions (correct and incorrect), let timer expire on one question, complete all 10 questions to verify core mechanics work end-to-end

### Implementation for User Story 1

- [ ] T016 [P] [US1] Create Timer component in quizgame-AA/src/components/Timer.jsx with useRef + setInterval pattern, countdown from duration prop, onExpire callback
- [ ] T017 [P] [US1] Create ProgressIndicator component in quizgame-AA/src/components/ProgressIndicator.jsx displaying "Question X/10" with aria-label
- [ ] T018 [P] [US1] Create AnswerButton component in quizgame-AA/src/components/AnswerButton.jsx with green/red feedback states, disabled state, onClick handler
- [ ] T019 [US1] Create QuestionCard component in quizgame-AA/src/components/QuestionCard.jsx rendering question text and ProgressIndicator (depends on T017)
- [ ] T020 [US1] Create QuizPage in quizgame-AA/src/pages/QuizPage.jsx orchestrating quiz flow: render Timer, QuestionCard, 4 AnswerButtons, handle answer selection, timer expiration, auto-advance logic (depends on T016, T017, T018, T019)
- [ ] T021 [US1] Implement answer selection logic in QuizPage: stop timer, show green/red feedback, wait FEEDBACK_DELAY, increment score if correct, advance to next question
- [ ] T022 [US1] Implement timer expiration logic in QuizPage: mark answer as incorrect, wait FEEDBACK_DELAY, advance to next question
- [ ] T023 [US1] Implement quiz completion logic in QuizPage: detect 10th question answered, call onComplete callback with final score
- [ ] T024 [US1] Add rapid-click prevention in QuizPage: disable all answer buttons after first selection until next question loads
- [ ] T025 [US1] Add aria-live="polite" to Timer component for screen reader accessibility
- [ ] T026 [US1] Integrate QuizPage into App.jsx gameState='quiz' rendering with onComplete handler updating score state

**Checkpoint**: At this point, User Story 1 (core quiz gameplay) should be fully functional and testable independently

---

## Phase 4: User Story 2 - Start Screen (Priority: P2)

**Goal**: Implement welcoming entry point with clear call-to-action to begin quiz

**Independent Test**: Load application and verify start screen displays with prominent "Start Quiz" button that transitions to quiz on click

### Implementation for User Story 2

- [ ] T027 [P] [US2] Create StartPage component in quizgame-AA/src/pages/StartPage.jsx with welcome message, game description, and "Start Quiz" shadcn/ui Button
- [ ] T028 [US2] Style StartPage with Tailwind utilities: centered layout, colorful gradient background (bg-gradient-to-br from-blue-500 to-purple-600), fun typography
- [ ] T029 [US2] Add mobile-responsive design to StartPage: test at 320px, 768px, 1920px widths using Tailwind breakpoints
- [ ] T030 [US2] Integrate StartPage into App.jsx gameState='start' rendering with onStart handler calling setGameState('quiz')

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently (start → quiz flow complete)

---

## Phase 5: User Story 3 - Results and Restart (Priority: P3)

**Goal**: Display final score with encouraging message and enable quiz restart

**Independent Test**: Complete full quiz session and verify results screen shows correct percentage, encouraging message, and "Play Again" button restarts quiz

### Implementation for User Story 3

- [ ] T031 [P] [US3] Create ResultsPage component in quizgame-AA/src/pages/ResultsPage.jsx displaying score, percentage, encouraging message using helpers.getEncouragingMessage()
- [ ] T032 [US3] Style ResultsPage with Tailwind utilities: large score display, colorful celebratory style, shadcn/ui Card container
- [ ] T033 [US3] Add "Play Again" shadcn/ui Button to ResultsPage calling onRestart prop handler
- [ ] T034 [US3] Implement score percentage calculation in ResultsPage using helpers.calculatePercentage(score)
- [ ] T035 [US3] Add conditional encouraging messages in ResultsPage based on score ranges (10=perfect, 8-9=excellent, 6-7=good, 4-5=not bad, 0-3=try again)
- [ ] T036 [US3] Integrate ResultsPage into App.jsx gameState='results' rendering with onRestart handler resetting all state to defaults
- [ ] T037 [US3] Verify restart logic in App.jsx: reset gameState='start', score=0, currentQuestionIndex=0

**Checkpoint**: All user stories should now be independently functional (complete game loop: start → quiz → results → restart)

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T038 [P] Add mobile-first responsive design verification across all pages: test 320px (mobile), 768px (tablet), 1920px (desktop)
- [ ] T039 [P] Add keyboard navigation support: ensure all buttons focusable, Enter/Space trigger actions
- [ ] T040 [P] Verify color contrast accessibility: green/red feedback meets WCAG 2.1 AA standards
- [ ] T041 Create index.html with proper meta viewport tag for mobile, title "Trivia Quiz Game"
- [ ] T042 [P] Optimize bundle size: run npm run build, verify gzipped output <100KB, audit unused Tailwind classes
- [ ] T043 [P] Add browser refresh handling: verify App.jsx initializes with gameState='start' on every page load
- [ ] T044 Manual testing: Execute quickstart.md manual test plan (10 test scenarios)
- [ ] T045 Performance validation: Run Lighthouse audit, verify Performance >90, Accessibility >95, load time <2s on 3G

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-5)**: All depend on Foundational phase completion
  - User stories can proceed in parallel (if multiple developers)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Phase 6)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - No dependencies on other stories (StartPage is independent)
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - No dependencies on other stories (ResultsPage is independent)

**Key Independence**: Each user story can be developed and tested independently. QuizPage doesn't need StartPage or ResultsPage to function.

### Within Each User Story

**User Story 1 (Core Quiz Flow)**:
1. T016-T019: Create all components in parallel [P]
2. T020-T023: Build QuizPage using components (sequential)
3. T024-T026: Add enhancements and integration (sequential)

**User Story 2 (Start Screen)**:
1. T027: Create StartPage
2. T028-T029: Style and responsive design (parallel [P])
3. T030: Integrate with App.jsx

**User Story 3 (Results)**:
1. T031-T032: Create and style ResultsPage (parallel [P])
2. T033-T035: Add features (sequential, depends on T031)
3. T036-T037: Integrate and verify restart (sequential)

### Parallel Opportunities

- **Setup Phase**: T002, T003, T005, T006, T009, T010 can all run in parallel
- **Foundational Phase**: T011, T012, T013 can run in parallel
- **User Story 1**: T016, T017, T018 can run in parallel (different components)
- **User Story 2**: T028, T029 can run in parallel
- **User Story 3**: T031, T032 can run in parallel
- **Polish Phase**: T038, T039, T040, T042, T043 can run in parallel
- **Across User Stories**: After Foundational completes, US1, US2, US3 can all be developed in parallel by different team members

---

## Parallel Example: User Story 1 Components

```bash
# Launch all component creation tasks for User Story 1 together:
Task T016: "Create Timer component in quizgame-AA/src/components/Timer.jsx"
Task T017: "Create ProgressIndicator component in quizgame-AA/src/components/ProgressIndicator.jsx"
Task T018: "Create AnswerButton component in quizgame-AA/src/components/AnswerButton.jsx"

# These can execute simultaneously since they're different files with no interdependencies
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup → Project initialized with Vite + React + Tailwind + shadcn/ui
2. Complete Phase 2: Foundational → Constants, questions data, helpers ready
3. Complete Phase 3: User Story 1 → Core quiz gameplay functional
4. **STOP and VALIDATE**: Test quiz flow end-to-end independently
5. Can deploy/demo MVP at this point (technically playable without start screen or results)

### Incremental Delivery

1. **Foundation** → Setup + Foundational phases complete (T001-T015)
2. **MVP Release** → Add US1 → Test independently → Deploy/Demo (T016-T026)
3. **Enhanced Entry** → Add US2 → Test independently → Deploy/Demo (T027-T030)
4. **Complete Loop** → Add US3 → Test independently → Deploy/Demo (T031-T037)
5. **Production Ready** → Add Polish → Final validation → Deploy (T038-T045)

Each delivery adds value without breaking previous functionality.

### Parallel Team Strategy

With multiple developers:

1. **All Developers**: Complete Setup + Foundational together (T001-T015)
2. **Once Foundational is done**:
   - **Developer A**: User Story 1 (T016-T026) - Core quiz gameplay
   - **Developer B**: User Story 2 (T027-T030) - Start screen
   - **Developer C**: User Story 3 (T031-T037) - Results screen
3. **Integration**: Developers integrate independently tested stories into App.jsx
4. **Final Polish**: All developers collaborate on Phase 6 (T038-T045)

**Timeline Estimate** (single developer):
- Phase 1-2: 2-3 hours (setup + foundation)
- Phase 3 (US1): 4-6 hours (core quiz mechanics)
- Phase 4 (US2): 1-2 hours (start screen)
- Phase 5 (US3): 2-3 hours (results + restart)
- Phase 6: 2-3 hours (polish + testing)
- **Total**: 11-17 hours

**Timeline Estimate** (3 developers in parallel):
- Phase 1-2: 2-3 hours (setup + foundation, done together)
- Phase 3-5: 4-6 hours (US1, US2, US3 in parallel, wait for longest)
- Phase 6: 2-3 hours (polish + testing together)
- **Total**: 8-12 hours

---

## Notes

- [P] tasks = different files, no dependencies, can execute in parallel
- [Story] label maps task to specific user story for traceability
- Each user story is independently completable and testable
- No automated tests - manual testing per constitution (simplicity principle)
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence

---

## Constitution Compliance Checklist

Before marking tasks complete, verify:

- [ ] All components are functional components (.jsx files, PascalCase naming)
- [ ] All components are under 150 lines of code (excluding comments)
- [ ] No prop drilling beyond 2 levels (App → Page → Component max)
- [ ] Only Tailwind utility classes used (no custom CSS)
- [ ] camelCase for variables/functions, PascalCase for components, UPPER_SNAKE_CASE for constants
- [ ] No localStorage, sessionStorage, or cookies used
- [ ] Questions are hardcoded in src/data/questions.js
- [ ] Bundle size <100KB gzipped (verify with npm run build)
- [ ] Mobile-first design (320px min width functional)
- [ ] Load time <2s on 3G (verify with Lighthouse)

---

## Task Summary

**Total Tasks**: 45
- **Setup**: 10 tasks (T001-T010)
- **Foundational**: 5 tasks (T011-T015)
- **User Story 1 (P1)**: 11 tasks (T016-T026)
- **User Story 2 (P2)**: 4 tasks (T027-T030)
- **User Story 3 (P3)**: 7 tasks (T031-T037)
- **Polish**: 8 tasks (T038-T045)

**Parallel Opportunities**: 18 tasks marked [P] can execute in parallel
**Critical Path**: Setup → Foundational → Longest User Story (US1: 11 tasks)
**Minimum MVP**: Tasks T001-T026 (31 tasks) delivers playable quiz without start/results screens
