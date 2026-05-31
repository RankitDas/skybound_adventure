# Skybound Adventure

A 2D side-scrolling platformer built with pure HTML5 Canvas and JavaScript.

## Quick Start

### Option 1: Auto-Start Server (Recommended)

**Windows:**
```bash
start-server.bat
```

**macOS/Linux:**
```bash
bash start-server.sh
```

The server will automatically start on `http://localhost:8000` and auto-detect Python or Node.js.

### Option 2: Manual Server Start

**Using Python:**
```bash
python server.py
```

**Using Node.js:**
```bash
node server.js
```

**Using built-in Python HTTP server:**
```bash
python -m http.server 8000
```

Then navigate to `http://localhost:8000` in your browser.

### Option 3: Direct Browser
Open `index.html` directly in your browser (no server needed, though a local server is recommended for best performance).

## Controls

| Key | Action |
|-----|--------|
| A / Left Arrow | Move left |
| D / Right Arrow | Move right |
| Space / Up Arrow | Jump / Double jump |
| Escape / P | Pause |
| R | Restart (when paused) |
| M | Main menu (when paused / game over) |

Hold jump for higher jumps (variable jump height).

## Gameplay

- **Collect coins** (+10 points) and crystals (+50 points)
- **Defeat enemies** by jumping on them (+20 points)
- **Complete levels** (+500 bonus) to progress
- **Defeat the Volcano Guardian** (boss) with 5 stomps to win
- **3 lives** — respawn at checkpoints upon death
- **Hidden areas** reward exploration

## Levels

1. **Grasslands** — Tutorial level with basic enemies and simple jumps
2. **Cave System** — Moving platforms, flying enemies, tighter platforming
3. **Volcano Fortress** — Traps, moving platforms, and the final boss battle

## Project Structure

```
/src/          Core engine (physics, collision, camera, input, audio, save system)
/entities/     Game entity classes (Player, Enemy, Boss, Coin, Crystal, etc.)
/levels/       Level data (JSON format)
/docs/         Design documentation
index.html     Entry point
style.css      Styling
```

## Technical Details

- Canvas resolution: 960x540
- Tile size: 48px
- Level dimensions: 120 tiles wide x 12 tiles tall
- Target: 60 FPS
- All art is procedurally generated (pixel art drawn via Canvas API)
- All audio is synthesized via Web Audio API (no external audio files)
- Local storage for high scores and save data
