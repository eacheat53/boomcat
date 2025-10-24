// Timeout duration in milliseconds
export const DEFAULT_TIMEOUT_DURATION = 20000; // 20 seconds

// Default visibility setting (false means only active player's cards visible)
export const DEFAULT_GLOBAL_VISIBILITY = false;

// Number of players in the game
export const PLAYER_COUNT = 4;

// Card types
export const CARD_TYPES = {
  BOMB: 'bomb',
  DEFUSE: 'defuse',
  SKIP: 'skip',
  PEEK: 'peek',
  LOOKAHEAD: 'lookahead',
  SWAP: 'swap',
  DEMAND: 'demand',
  SHUFFLE: 'shuffle',
  PASS: 'pass',
  REVERSE: 'reverse',
  PASS_ON: 'pass-on',
  DOUBLE_PASS: 'double-pass',
  BOTTOM_DRAW: 'bottom-draw'
} as const;

// Game statuses
export const GAME_STATUS = {
  SETUP: 'setup',
  IN_PROGRESS: 'in-progress',
  COMPLETED: 'completed'
} as const;

// Turn statuses
export const TURN_STATUS = {
  SETUP: 'setup',
  ACTIVE: 'active',
  COMPLETED: 'completed',
  TIMEOUT: 'timeout'
} as const;