# Local Card Game Documentation

## Overview
This is a local multiplayer card game that supports 4 players on a single computer. Players take turns sequentially and the game features configurable card visibility settings.

## Features
- Local multiplayer support for 4 players
- Turn-based gameplay with configurable timeouts
- Privacy mode to control card visibility
- Simple CSS-based UI

## Architecture
The application is built as an Electron desktop app with:
- React frontend for the UI
- TypeScript for type safety
- JSON-based persistence for game state
- Separation of concerns between UI, game logic, and services