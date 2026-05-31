#!/bin/bash

# Start Skybound Adventure Game Server on macOS/Linux

echo ""
echo "========================================"
echo "   Skybound Adventure - Local Server"
echo "========================================"
echo ""

# Try Python first
if command -v python3 &> /dev/null; then
    echo "Starting server with Python 3..."
    python3 server.py
elif command -v python &> /dev/null; then
    echo "Starting server with Python..."
    python server.py
elif command -v node &> /dev/null; then
    echo "Starting server with Node.js..."
    node server.js
else
    echo "Error: Neither Python nor Node.js found!"
    echo "Please install one of them to run the server."
    exit 1
fi
