# Data Model: Local Card Game

## Entities

### Player
- `id`: string - Unique identifier for the player
- `name`: string - Player's chosen name/username
- `hand`: Card[] - Array of cards currently held by the player
- `position`: number - Player's position in turn order (1-4)
- `isCurrentTurn`: boolean - Whether it's currently this player's turn

### Card
- `id`: string - Unique identifier for the card
- `name`: string - Name of the card (as specified in game rules)
- `type`: string - Type of card (e.g., "bomb", "defuse", "skip", "peek", "lookahead", etc.)
- `description`: string - Description of the card's effect
- `ownerId`: string - ID of player who owns this card, or null if in deck

### Turn
- `id`: string - Unique identifier for the turn
- `playerId`: string - ID of the player whose turn it is
- `startTime`: Date - When the turn started
- `timeoutDuration`: number - How long before default action (default: 20 seconds)
- `status`: string - Turn state ("active", "completed", "timeout")

### GameBoard
- `id`: string - Unique identifier for the game board
- `deck`: Card[] - Array of cards in the deck order
- `playedCards`: Card[] - Cards that have been played during the game
- `globalVisibility`: boolean - Whether all player cards are visible (default: false)
- `gameStatus`: string - Current game state ("setup", "in-progress", "completed")
- `currentPlayerId`: string - ID of player whose turn it currently is
- `roundNumber`: number - Current round number

### GameState
- `id`: string - Unique identifier for the game state
- `players`: Player[] - Array of all players in the game
- `gameBoard`: GameBoard - The current game board state
- `turnHistory`: Turn[] - History of all turns taken in the game
- `winnerId`: string - ID of the winning player (when game is completed)
- `createdAt`: Date - When the game was created
- `updatedAt`: Date - When the game state was last updated

## Relationships
- A GameBoard contains multiple Players
- A GameBoard contains multiple Cards (in deck and played cards)
- A Player holds multiple Cards in their hand
- A Turn belongs to one Player
- A GameState contains one GameBoard and multiple Players and Turns

## Validation Rules
- Each game must have exactly 4 players
- Each player's turn must follow sequential order based on their position
- Card moves must be validated against the game rules file
- Game state must be persisted to file when updated
- Cards in deck must maintain order until drawn or moved by card effects
- Player hands must not exceed maximum size as defined by game rules

## State Transitions

### Turn State Transitions
- `setup` → `active` (when a player's turn begins)
- `active` → `completed` (when player completes valid action)
- `active` → `timeout` (when timeout duration expires)
- `timeout` → `completed` (with default action applied)

### Game State Transitions
- `setup` → `in-progress` (when first turn begins)
- `in-progress` → `in-progress` (during normal gameplay)
- `in-progress` → `completed` (when win condition is met)