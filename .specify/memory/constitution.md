<!-- 
Sync Impact Report:
- Version change: N/A -> 1.0.0
- Modified principles: N/A (new constitution)
- Added sections: All sections
- Removed sections: N/A
- Templates requiring updates: 
  - .specify/templates/plan-template.md ✅ updated
  - .specify/templates/spec-template.md ⚠ pending review
  - .specify/templates/tasks-template.md ⚠ pending review
- Follow-up TODOs: None
-->
# Boomcat Constitution

## Core Principles

### Turn-Based Gameplay
All game actions occur in distinct turns where players take sequential actions; Each turn has a clear start and end state; Players must complete their designated action (such as drawing a card) before the turn can end.

### Card Draw Mechanics
Each turn, players must draw a card from the deck as a core game action; The draw action is mandatory unless specifically bypassed by card effects like Skip or Pass.

### Target Designation
Cards requiring targeting must clearly specify valid targets; Players must designate specific targets when playing targeted cards; Targeting follows game-defined rules and restrictions.

### Round Structure
Gameplay occurs in rounds with each player taking one turn per round; Rounds continue until a win condition is met; Player actions within rounds follow the established turn order.

### Game State Management
The game state must be consistently tracked including deck order, player hands, and active effects; Game state is updated immediately after each action and before the next player's turn.

## Card Effect Handling

Card effects modify the standard turn-based flow according to their specific rules; Effects like Skip, Reverse, Pass-On, and Double-Pass modify the turn order or number of draws; Effects must be resolved completely before resuming normal turn flow.

## Player Actions

Players must select and play cards during their turn according to game rules; Players may use optional actions like Lookahead, Peek, or Shuffle before drawing; Players cannot take additional actions beyond what is permitted by played cards.

## Governance

Game logic follows traditional turn-based card game patterns; All implementations must preserve turn-based flow, card drawing, target designation, and round progression; Changes to core mechanics require explicit approval and testing.

**Version**: 1.0.0 | **Ratified**: 2025-10-25 | **Last Amended**: 2025-10-25
