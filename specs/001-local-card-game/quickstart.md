# Quickstart Guide: Local Card Game

## Setup

1. **Prerequisites**: 
   - Node.js v18+ (if using Electron/React stack)
   - Or Python 3.9+ (if using Python GUI stack)
   - npm or pip for package management

2. **Installation**:
   ```bash
   # Clone the repository
   git clone <repo-url>
   cd <repo-directory>
   
   # Install dependencies
   npm install  # For Electron/React
   # OR
   pip install -r requirements.txt  # For Python
   ```

3. **Running the application**:
   ```bash
   npm start  # For Electron/React
   # OR
   python main.py  # For Python
   ```

## Starting a Game

1. Launch the application
2. Enter player names for all 4 positions (or have players enter their names in turn)
3. Configure game settings (global visibility toggle)
4. Begin the game - the first player will be selected automatically

## Gameplay

1. **Turn Flow**:
   - Current player can see their cards and (optionally) other players' cards
   - Player selects a card to play from their hand
   - If no action is taken within 20 seconds, the game will draw a card by default
   - After playing a card, the turn passes to the next player in sequence

2. **Card Visibility**:
   - Game starts with global visibility OFF (only current player's cards visible)
   - Use the visibility toggle to change this setting

3. **Timeouts**:
   - Each player has 20 seconds to act before a default action occurs
   - Timeouts are configurable in the application settings

## Configuration

- To change the timeout duration: Modify the `TIMEOUT_DURATION` constant in the main application file
- To change card visibility default: Modify the `GLOBAL_VISIBILITY_DEFAULT` constant in the game settings