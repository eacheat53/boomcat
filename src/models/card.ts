export interface Card {
  id: string;
  name: string; // Name of the card (as specified in game rules)
  type: string; // Type of card (e.g., "bomb", "defuse", "skip", "peek", "lookahead", etc.)
  description: string; // Description of the card's effect
  ownerId: string | null; // ID of player who owns this card, or null if in deck
}