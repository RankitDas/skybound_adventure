@echo off
REM Start Skybound Adventure Game Server on Windows

echo.
echo ========================================
echo   Skybound Adventure - Local Server
echo ========================================
echo.

REM Check if Python is available
python --version >nul 2>&1
if errorlevel 1 (
    echo Python not found. Trying node.js...
    node --version >nul 2>&1
    if errorlevel 1 (
        echo Error: Neither Python nor Node.js found!
        echo Please install one of them to run the server.
        echo.
        pause
        exit /b 1
    )
    echo Starting server with Node.js...
    node server.js
) else (
    echo Starting server with Python...
    python server.py
)
