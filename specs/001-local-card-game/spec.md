# Feature Specification: Local Card Game

**Feature Branch**: `001-local-card-game`  
**Created**: 2025-10-25  
**Status**: Draft  
**Input**: User description: "这个卡牌游戏目前只面向本地运行，4名玩家依次在这台电脑上操作，有一个是否开启全局显示的功能，默认关闭，此时只有出牌人的卡牌被显示出来，防止游戏其他玩家看牌。有一个简单的css绘制棋盘和卡牌（只画框和写名称即可）。具体游戏规则在@/home/eacheat/projects/boomcat/游戏规则.txt"

## User Scenarios & Testing *(mandatory)*

<!--
  IMPORTANT: User stories should be PRIORITIZED as user journeys ordered by importance.
  Each user story/journey must be INDEPENDENTLY TESTABLE - meaning if you implement just ONE of them,
  you should still have a viable MVP (Minimum Viable Product) that delivers value.
  
  Assign priorities (P1, P2, P3, etc.) to each story, where P1 is the most critical.
  Think of each story as a standalone slice of functionality that can be:
  - Developed independently
  - Tested independently
  - Deployed independently
  - Demonstrated to users independently
-->

### User Story 1 - Local Multiplayer Game Session (Priority: P1)

Players can start a local game session with 4 players taking turns sequentially on a single computer, with a simple UI showing the game board and cards using CSS-only styling. Players should be able to see their own cards and the active player's cards (when privacy mode is disabled).

**Why this priority**: This is the core functionality that enables the basic gameplay experience. Without this, the entire game concept fails to deliver value.

**Independent Test**: A single game session with 4 players can be completed from start to finish, with each player taking their turn and seeing the appropriate card visibility based on the privacy setting.

**Acceptance Scenarios**:

1. **Given** a newly started local card game with 4 players, **When** the first player begins their turn, **Then** they can see their own cards and the game board.
2. **Given** a game in progress with privacy mode enabled, **When** it's not a player's turn, **Then** they can only see their own cards and not other players' cards.
3. **Given** a game in progress with privacy mode disabled, **When** any player's turn begins, **Then** all other players can see that player's cards.
4. **Given** a completed game session, **When** a winner is determined according to the game rules, **Then** the game properly ends and declares the winner.

---

### User Story 2 - Card Visibility Toggle (Priority: P2)

Players can toggle the global display setting that controls whether all players' cards are visible or only the active player's cards are shown. The default setting is privacy mode (only active player's cards visible).

**Why this priority**: This is an important feature that directly affects gameplay privacy and fairness. It differentiates this game from other implementations and provides user control.

**Independent Test**: The setting can be toggled on and off, and the card visibility changes appropriately to match the setting in all game states.

**Acceptance Scenarios**:

1. **Given** privacy mode is enabled (default), **When** a player who is not the active player views the game, **Then** they only see their own cards.
2. **Given** privacy mode is disabled, **When** any player views the game, **Then** they can see all players' cards.
3. **Given** a game in progress, **When** the global display setting is changed, **Then** the card visibility updates immediately for all players.

---

### User Story 3 - Visual UI Components (Priority: P3)

The game interface displays visual elements for the game board and cards, showing card names and clear visual separation between game elements.

**Why this priority**: While important for usability, the basic functionality of the card game can work without a polished visual interface. The core logic comes first.

**Independent Test**: All game elements (board, cards, player areas) are displayed with appropriate card names and visual separation.

**Acceptance Scenarios**:

1. **Given** a game is loaded, **When** the UI renders, **Then** visual elements represent the game board and cards with appropriate styling.
2. **Given** a player's hand, **When** it is displayed, **Then** cards are shown with their names and clear visual boundaries.
3. **Given** the game board area, **When** it is displayed, **Then** it contains appropriate locations for the card deck, played cards, and player positions.

---

### Edge Cases

- What happens when all 4 players have disconnected from the game session?
- How does system handle a player attempting to play an invalid card based on game rules?
- What occurs when the card deck is exhausted during gameplay?
- How does the system handle card visibility when a player leaves mid-game?

## Requirements *(mandatory)*

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right functional requirements.
  Ensure requirements align with turn-based card game principles from constitution.
-->

### Functional Requirements

- **FR-001**: System MUST support exactly 4 local players on a single computer taking sequential turns
- **FR-002**: System MUST implement turn-based gameplay flow with clear turn start/end states
- **FR-003**: System MUST enforce card draw mechanics during each turn according to game rules
- **FR-004**: System MUST maintain consistent game state tracking of deck, player hands, and active effects
- **FR-005**: System MUST provide a toggle for global card visibility with privacy mode as default
- **FR-006**: System MUST display cards and game board with appropriate visual styling showing card names and basic frames
- **FR-014**: System MUST support mouse-click-only interaction, with simple interface elements appropriate for local multiplayer gameplay
- **FR-015**: System MUST implement configurable timeout handling (default 20 seconds) with default actions: drawing a card if no action taken, placing bomb at first position if not specified within timeout, and similar default operations for other actions
- **FR-007**: System MUST follow proper round structure with each player taking turns in sequence as defined in game rules
- **FR-008**: System MUST process card effects according to rules defined in @/home/eacheat/projects/boomcat/游戏规则.txt
- **FR-009**: System MUST strictly enforce all player moves according to the game rules file, preventing invalid moves
- **FR-010**: System MUST maintain appropriate card visibility based on the global display setting

*Example of marking unclear requirements:*

- **FR-011**: System MUST handle deck exhaustion according to game rules defined in the game rules file
- **FR-012**: System MUST persist game state to allow resuming after application restart
- **FR-013**: System MUST require players to enter names/usernames to identify themselves in the game session

### Key Entities *(include if feature involves data)*

- **Player**: Participant in the game with a hand of cards, taking turns in sequence
- **Card**: Game element with a name and effect, held in player hands or in the deck
- **Turn**: Represents the current player's turn, with clear start and end states
- **GameBoard**: Visual representation of the game state including player areas, deck, and played cards
- **GameState**: Overall state of the game including turn order, cards in play, and current game status

## Success Criteria *(mandatory)*

<!--
  ACTION REQUIRED: Define measurable success criteria.
  These must be technology-agnostic and measurable.
  Include criteria that verify adherence to turn-based card game principles.
-->

### Measurable Outcomes

- **SC-001**: Four players can successfully complete a game session following turn-based flow without system errors
- **SC-002**: Players can successfully take turns following the sequence defined in game rules
- **SC-003**: The privacy setting correctly controls card visibility (P1: active player only, P2: all players)
- **SC-004**: Game state remains consistent across all players and actions throughout the game
- **SC-005**: All game elements are displayed with appropriate visual representation
- **SC-006**: At least 95% of game moves follow the rules correctly according to the game rules file
- **SC-007**: Game sessions start within 10 seconds of initialization

## Clarifications

### Session 2025-10-25

- Q: Should the game state be persisted to allow resuming after application restart? → A: Yes, game state is saved to a persistent file/database and can be resumed after closing/restarting
- Q: How should players be identified/authenticated in the game? → A: Players must enter names/usernames to identify themselves in the game session
- Q: How should the system handle game rule enforcement? → A: The system strictly enforces all game rules as defined in the game rules file, preventing invalid moves
- Q: What level of accessibility and UI interaction should be implemented? → A: Mouse click operation only, keeping the interface simple without complex accessibility features
- Q: How should the system handle user response time limits and default operations? → A: 20-second timeout for actions: 20 seconds without action defaults to drawing a card, and for bomb removal, if 20 seconds pass without selecting where to place the card in the top 5, it defaults to the first position. Other timeouts should have similar default operations. This 20-second value should be configurable in the code for future modifications.
