# 🎮 Skybound Adventure - Getting Started

## Quick Setup (30 seconds)

### Windows Users:
1. Double-click **`start-server.bat`**
2. Open browser to **http://localhost:8000**
3. Enjoy! 🎉

### Mac/Linux Users:
1. Open terminal in this directory
2. Run: `bash start-server.sh`
3. Open browser to **http://localhost:8000**
4. Enjoy! 🎉

---

## Game Controls

| Key | Action |
|-----|--------|
| **A** or **←** | Move Left |
| **D** or **→** | Move Right |
| **SPACE** or **↑** | Jump (hold for higher) |
| **P** or **ESC** | Pause/Resume |
| **R** | Restart Level (when paused) |
| **M** | Main Menu (when paused/game over) |

---

## Troubleshooting

### Port 8000 already in use?
- Edit `server.py` or `server.js` and change `PORT = 8000` to another number (e.g., 3000, 8080)
- Or use Python's built-in server on a different port:
  ```bash
  python -m http.server 9000
  ```

### Server won't start?
Make sure you have either **Python 3** or **Node.js** installed:
- Python: `python --version`
- Node.js: `node --version`

### Game won't load?
- Try hard-refreshing the browser: **Ctrl+Shift+R** (Windows) or **Cmd+Shift+R** (Mac)
- Check browser console for errors: **F12** → **Console** tab

### Performance issues?
- Make sure you're using a modern browser (Chrome, Firefox, Safari, Edge)
- Close other browser tabs/applications
- Try fullscreen mode by pressing **F11**

---

## Project Files

```
platformer/
├── index.html              # Game entry point
├── style.css               # Game styling
├── README.md               # Full documentation
├── start-server.bat        # Auto-start server (Windows)
├── start-server.sh         # Auto-start server (Mac/Linux)
├── server.py               # Python server
├── server.js               # Node.js server
├── src/                    # Game engine & systems
│   ├── game.js             # Main game loop
│   ├── engine.js           # Rendering engine
│   ├── physics.js          # Physics simulation
│   ├── collision.js        # Collision detection
│   ├── input.js            # Input handling
│   ├── camera.js           # Camera system
│   ├── audio.js            # Sound effects & music
│   ├── ui.js               # UI rendering
│   ├── levelManager.js     # Level loading
│   └── saveSystem.js       # Save/load system
├── entities/               # Game objects
│   ├── Player.js           # Player character
│   ├── Enemy.js            # Ground enemies
│   ├── FlyingEnemy.js      # Flying enemies
│   ├── BossEnemy.js        # Final boss
│   ├── Platform.js         # Platforms
│   ├── Coin.js             # Collectibles
│   ├── Crystal.js          # Bonus items
│   └── Checkpoint.js       # Checkpoint system
├── levels/                 # Level data
├── assets/                 # Game assets
│   ├── images/             # Sprites & graphics
│   ├── audio/              # Sound files
│   └── fonts/              # Custom fonts
└── docs/                   # Documentation
    └── game-design.md      # Game design doc
```

---

## Game Overview

**Skybound Adventure** is a 2D platformer featuring:
- 🎮 3 unique levels with increasing difficulty
- 👾 Multiple enemy types (ground & flying)
- 💰 Collectible coins and crystals
- 🏁 Checkpoint system with 3 lives
- 🎯 Final boss battle with Volcano Guardian
- 🎵 Original soundtrack and sound effects
- 💾 Save/load game progress

---

## Tips & Tricks

✨ **Pro Tips:**
- Jump on enemies to defeat them (gains +20 points)
- Collect crystals for +50 points (better than coins)
- Find hidden areas for bonus items
- Save at checkpoints frequently
- Use momentum for longer jumps
- Hold jump button for variable jump height

🎯 **Boss Strategy:**
- Jump on the Volcano Guardian 5 times to win
- Watch for its attack patterns
- Use the platforms to your advantage
- Don't get hit - you only have 3 lives total!

---

**Good luck and have fun! 🚀**
