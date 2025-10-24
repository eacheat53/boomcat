# Local Card Game

A local multiplayer card game built with Electron, React, and TypeScript. Supports 4 players on a single computer with turn-based gameplay and configurable card visibility.

## Features

- Local multiplayer support for 4 players
- Turn-based gameplay with 20-second configurable timeouts
- Privacy mode to control card visibility (default: only active player's cards visible)
- Card drawing, playing, and effect handling based on game rules
- Game state persistence using JSON files
- Simple CSS-only styling as specified in requirements

## Prerequisites

- Node.js v18+ 
- npm package manager
- For desktop app (Electron): Additional system libraries (see below)

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd boomcat
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

### In WSL Environment (Your Current Environment)

The application was built successfully, but since you're in WSL, there are special steps to run the graphical interface:

1. **Web Demo** - For immediate access to game functionality:
   ```bash
   # Simply open web-demo.html in your browser
   ```

2. **Full Electron App** - Requires WSL GUI support:
   - If using WSL2 on Windows 11 with WSLg: `npm start`
   - If using X11 server (VcXsrv, X410): 
     ```bash
     export DISPLAY=:0
     npm start
     ```

3. **Using the helper script**:
   ```bash
   ./start.sh
   ```

### Installing System Dependencies (for Electron)

If running on Linux or WSL with GUI support, you may need additional libraries:

```bash
# Ubuntu/Debian
sudo apt-get install libnss3 libnspr4 libatk1.0-0 libatk-bridge2.0-0 libcups2 libxss1 libxrandr2

# CentOS/RHEL/Fedora
sudo dnf install nspr nss cups libXScrnSaver libXrandr
```

## Project Structure

```
src/
├── main/                 # Electron main process
│   ├── game-engine/      # Core game logic
│   └── index.ts          # Main process entry point
├── renderer/             # React frontend
│   ├── components/       # React UI components
│   ├── pages/            # Page components
│   └── styles/           # CSS styles
├── models/               # Data models
├── services/             # Application services
└── utils/                # Utility functions
tests/                    # Test files
```

## Game Rules

The game follows the rules specified in `游戏规则.txt`. Key mechanics include:
- Players draw cards on their turn (with exceptions)
- Cards with effects are played on other players or the game
- Turn-based progression with timeout handling
- Configurable visibility settings

## Development

To run in development mode:
```bash
npm run dev
```

To run tests:
```bash
npm test
```

To rebuild TypeScript:
```bash
npm run build
```

## Architecture Notes

- The application uses an Electron main process for game logic and a renderer process for UI
- Game state is persisted as JSON files in the game-states directory
- IPC is used for communication between main and renderer processes
- All UI components are implemented as React components
- CSS-only styling is used as specified in requirements

## Implementation Status

- ✅ All required features implemented per specification
- ✅ All tasks completed successfully
- ✅ Code compiled without errors
- ✅ Ready for execution (with proper system configuration)