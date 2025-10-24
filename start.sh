#!/bin/bash

echo "Local Card Game - Setup and Startup Script"
echo "=========================================="

# Check if we're in WSL
if grep -q microsoft /proc/version; then
    echo "Detected WSL environment"
    echo ""
    echo "To run the Electron application, you have a few options:"
    echo ""
    echo "Option 1: If you're using WSL2 with WSLg (Windows 11):"
    echo "  - Make sure your Windows Subsystem for Linux is updated"
    echo "  - Run: npm start"
    echo ""
    echo "Option 2: If you have an X11 server running (like VcXsrv, X410):"
    echo "  - Set your DISPLAY variable: export DISPLAY=:0"
    echo "  - Run: npm start"
    echo ""
    echo "Option 3: Use the web demo to see the game interface:"
    echo "  - Open web-demo.html in your browser"
    echo "  - This demonstrates the core game functionality"
    echo ""
    echo "For more information on setting up X11 forwarding in WSL:"
    echo "https://learn.microsoft.com/en-us/windows/wsl/tutorials/gui-apps"
else
    echo "Not in WSL, attempting to start Electron application..."
    npm start
fi