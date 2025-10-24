---
\ndescription: "Task list template for feature implementation"\n---
\n# Tasks: Local Card Game

**Input**: Design documents from `/specs/001-local-card-game/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: The examples below include test tasks. Tests are OPTIONAL - only include them if explicitly requested in the feature specification.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- **Web app**: `backend/src/`, `frontend/src/`
- **Mobile**: `api/src/`, `ios/src/` or `android/src/`
- Paths shown below assume single project - adjust based on plan.md structure

<!-- 
  ============================================================================
  IMPORTANT: The tasks below are SAMPLE TASKS for illustration purposes only.
  
  The /speckit.tasks command MUST replace these with actual tasks based on:
  - User stories from spec.md (with their priorities P1, P2, P3...)
  - Feature requirements from plan.md
  - Entities from data-model.md
  - Endpoints from contracts/
  
  Tasks MUST be organized by user story so each story can be:
  - Implemented independently
  - Tested independently
  - Delivered as an MVP increment
  
  DO NOT keep these sample tasks in the generated tasks.md file.
  ============================================================================
-->

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Initialize Electron project with TypeScript support
- [x] T002 Create project structure as per implementation plan (src/main/, src/renderer/, src/preload/, tests/)
- [x] T003 [P] Configure TypeScript compiler options in tsconfig.json
- [x] T004 [P] Install Electron, React, and related dependencies
- [x] T005 [P] Set up package.json with build and start scripts

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T006 Create base data model files for Player, Card, Turn, GameBoard, and GameState in src/models/
- [x] T007 [P] Create storage service for JSON persistence in src/services/storage-service.ts
- [x] T008 [P] Create timeout service for handling player action timeouts in src/services/timeout-service.ts
- [x] T008a [P] Enhance timeout service for configurable default actions (draw card, bomb placement) in src/services/timeout-service.ts
- [x] T009 [P] Create constants file with timeout duration and visibility defaults in src/utils/constants.ts
- [x] T010 Create game engine base structure in src/main/game-engine/
- [x] T010a Implement deck management and exhaustion handling in src/main/game-engine/
- [x] T011 Implement rule enforcer service in src/main/game-engine/rule-enforcer.ts

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Local Multiplayer Game Session (Priority: P1) 🎯 MVP

**Goal**: Players can start a local game session with 4 players taking turns sequentially on a single computer, with a simple UI showing the game board and cards. Players should be able to see their own cards and the active player's cards (when privacy mode is disabled).

**Independent Test**: A single game session with 4 players can be completed from start to finish, with each player taking their turn and seeing the appropriate card visibility based on the privacy setting.

### Tests for User Story 1 (OPTIONAL - only if tests requested) ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T012 [P] [US1] Unit test for Player model in tests/unit/models/player.test.ts
- [x] T013 [P] [US1] Unit test for Card model in tests/unit/models/card.test.ts
- [x] T014 [P] [US1] Unit test for GameState model in tests/unit/models/game-state.test.ts
- [x] T015 [P] [US1] Contract test for POST /api/game/new endpoint in tests/contract/api-contracts/
- [x] T016 [P] [US1] Integration test for complete game flow in tests/integration/game-flow/

### Implementation for User Story 1

- [x] T017 [P] [US1] Create Player model in src/models/player.ts
- [x] T018 [P] [US1] Create Card model in src/models/card.ts 
- [x] T019 [P] [US1] Create Turn model in src/models/turn.ts
- [x] T020 [P] [US1] Create GameBoard model in src/models/game-board.ts
- [x] T021 [US1] Create GameState model in src/models/game-state.ts (depends on T017, T018, T019, T020)
- [x] T022 [US1] Implement game engine logic in src/main/game-engine/game-state.ts
- [x] T023 [US1] Implement turn manager logic with clear start/end states and proper round structure in src/main/game-engine/turn-manager.ts
- [x] T024 [US1] Implement draw card functionality in src/main/game-engine/
- [x] T024a [US1] Implement card effects processing according to game rules file in src/main/game-engine/rule-enforcer.ts
- [x] T025 [US1] Implement end turn functionality in src/main/game-engine/
- [x] T026 [US1] Create game setup UI component in src/renderer/pages/GameSetup.tsx
- [x] T027 [US1] Create basic game screen UI component in src/renderer/pages/GameScreen.tsx
- [x] T028 [US1] Create card visualization component in src/renderer/components/Card.tsx
- [x] T029 [US1] Create player hand component in src/renderer/components/PlayerHand.tsx
- [x] T030 [US1] Create game board component in src/renderer/components/GameBoard.tsx
- [x] T031 [US1] Create game controls component in src/renderer/components/GameControls.tsx
- [x] T032 [US1] Create main game API endpoints in src/main/index.ts (new game, join game, draw card, play card, end turn)
- [x] T033 [US1] Integrate basic game state persistence with storage service
- [x] T034 [US1] Implement 4-player validation in rule enforcer
- [x] T035 [US1] Add player name requirement validation in game setup

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Card Visibility Toggle (Priority: P2)

**Goal**: Players can toggle the global display setting that controls whether all players' cards are visible or only the active player's cards are shown. The default setting is privacy mode (only active player's cards visible).

**Independent Test**: The setting can be toggled on and off, and the card visibility changes appropriately to match the setting in all game states.

### Tests for User Story 2 (OPTIONAL - only if tests requested) ⚠️

- [x] T036 [P] [US2] Unit test for visibility toggle logic in tests/unit/services/
- [x] T037 [P] [US2] Contract test for PUT /api/game/{gameId}/settings endpoint in tests/contract/api-contracts/

### Implementation for User Story 2

- [x] T038 [P] [US2] Update GameBoard model to include globalVisibility property in src/models/game-board.ts
- [x] T039 [US2] Modify game state service to handle visibility toggling in src/services/
- [x] T040 [US2] Create visibility toggle UI component in src/renderer/components/GameControls.tsx
- [x] T041 [US2] Implement card visibility logic in frontend components based on game settings
- [x] T042 [US2] Add API endpoint for updating game settings in src/main/index.ts
- [x] T043 [US2] Add default privacy mode configuration in src/utils/constants.ts

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Visual UI Components (Priority: P3)

**Goal**: The game interface displays visual elements for the game board and cards, showing card names and clear visual separation between game elements.

**Independent Test**: All game elements (board, cards, player areas) are displayed with appropriate card names and visual separation.

### Tests for User Story 3 (OPTIONAL - only if tests requested) ⚠️

- [x] T044 [P] [US3] Unit test for UI components in tests/unit/components/
- [x] T045 [P] [US3] Visual styling tests in tests/unit/

### Implementation for User Story 3

- [x] T046 [P] [US3] Create base CSS styling in src/renderer/styles/components.css
- [x] T047 [P] [US3] Create game board CSS styling in src/renderer/styles/game.css
- [x] T048 [US3] Update Card component with proper CSS styling based on requirements
- [x] T049 [US3] Update GameBoard component with proper CSS styling
- [x] T050 [US3] Update PlayerHand component with proper CSS styling
- [x] T051 [US3] Add CSS-only card frames and names as required
- [x] T052 [US3] Implement mouse-click-only interaction functionality in UI components

**Checkpoint**: All user stories should now be independently functional

---

[Add more user story phases as needed, following the same pattern]

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T053 [P] Documentation updates in docs/
- [x] T054 Code cleanup and refactoring
- [x] T055 Performance optimization across all stories
- [x] T056 [P] Additional unit tests (if requested) in tests/unit/
- [x] T057 Security hardening
- [x] T058 Run quickstart.md validation

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - May integrate with US1 but should be independently testable
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - May integrate with US1/US2 but should be independently testable

### Within Each User Story

- Tests (if included) MUST be written and FAIL before implementation
- Models before services
- Services before endpoints
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- All tests for a user story marked [P] can run in parallel
- Models within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together (if tests requested):
Task: "Unit test for Player model in tests/unit/models/player.test.ts"
Task: "Unit test for Card model in tests/unit/models/card.test.ts"

# Launch all models for User Story 1 together:
Task: "Create Player model in src/models/player.ts"
Task: "Create Card model in src/models/card.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
- Ensure all implementations adhere to turn-based card game principles from constitution

## Updated Task Summary

The following tasks were added as part of remediation:
- T008a: Enhanced timeout service for configurable default actions
- T010a: Deck management and exhaustion handling
- T024a: Card effects processing according to game rules file