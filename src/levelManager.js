var SB = window.SB || {};
SB.LevelManager = {
  T: 48,
  COLS: 120,
  ROWS: 12,
  currentLevel: null,
  currentIndex: 0,
  levels: [
    {
      id: 0,
      name: 'Grasslands',
      width: 120, height: 12, tsize: 48,
      playerStart: { x: 96, y: 344 },
      backgroundColor: '#87CEEB',
      groundColor: '#4CAF50',
      groundLineColor: '#66BB6A',
      skyGradientTop: '#4A90D9',
      skyGradientBottom: '#87CEEB',
      mountainColor: '#5D8B5D',
      hillColor: '#7CB342',
      generateTiles() {
        const T = 48; const W = 120; const H = 12;
        const tiles = new Array(W * H).fill(0);
        for (let x = 0; x < W; x++) {
          for (let r = 8; r < H; r++) tiles[r * W + x] = 1;
        }
        const gaps = [
          { x: 18, w: 2 }, { x: 30, w: 2 }, { x: 42, w: 2 },
          { x: 54, w: 2 }, { x: 66, w: 2 }, { x: 80, w: 2 }
        ];
        for (const g of gaps) {
          for (let x = g.x; x < g.x + g.w; x++) {
            for (let r = 8; r < H; r++) tiles[r * W + x] = 0;
          }
        }
        const plats = [
          { x: 12, y: 8, w: 3 }, { x: 20, y: 7, w: 3 },
          { x: 26, y: 6, w: 2 }, { x: 34, y: 7, w: 4 },
          { x: 40, y: 6, w: 2 }, { x: 46, y: 8, w: 3 },
          { x: 52, y: 7, w: 2 }, { x: 58, y: 6, w: 3 },
          { x: 64, y: 5, w: 2 }, { x: 70, y: 7, w: 3 },
          { x: 76, y: 6, w: 2 }, { x: 82, y: 8, w: 4 },
          { x: 88, y: 6, w: 3 }, { x: 94, y: 7, w: 2 },
          { x: 100, y: 5, w: 3 }, { x: 106, y: 6, w: 2 }
        ];
        for (const p of plats) {
          for (let x = p.x; x < p.x + p.w; x++) tiles[p.y * W + x] = 2;
        }
        const bricks = [
          { x: 14, y: 5, w: 2 }, { x: 36, y: 4, w: 2 },
          { x: 48, y: 5, w: 2 }, { x: 72, y: 4, w: 2 },
          { x: 90, y: 5, w: 2 }, { x: 104, y: 4, w: 2 }
        ];
        for (const b of bricks) {
          for (let x = b.x; x < b.x + b.w; x++) tiles[b.y * W + x] = 3;
        }
        return tiles;
      },
      entities: [],
      getCoins() {
        const positions = [
          [9,7],[10,7],[11,7],[12,7],[13,7],[14,7],[15,7],
          [22,7],[23,7],[24,7],[28,7],[29,7],[32,7],[33,7],
          [38,7],[39,7],[44,7],[45,7],[50,7],[51,7],[56,7],[57,7],
          [60,7],[61,7],[62,7],[68,7],[69,7],[74,7],[75,7],
          [78,7],[79,7],[84,7],[85,7],[86,7],[92,7],[93,7],
          [98,6],[99,6],[102,7],[103,7],[108,7],[109,7],[110,7]
        ];
        return positions.map(([cx, cy]) => ({ x: cx * 48 + 16, y: cy * 48 + 12 }));
      },
      getCrystals() {
        return [
          { x: 40 * 48 + 14, y: 5 * 48 + 10 },
          { x: 80 * 48 + 14, y: 5 * 48 + 10 }
        ];
      },
      getCheckpoints() {
        return [
          { x: 24 * 48 + 16, y: 7 * 48 },
          { x: 55 * 48 + 16, y: 7 * 48 },
          { x: 85 * 48 + 16, y: 7 * 48 }
        ];
      },
      getEnemies() {
        return [
          { x: 12, y: 8, min: 6, max: 16 },
          { x: 28, y: 8, min: 24, max: 32 },
          { x: 44, y: 8, min: 40, max: 48 },
          { x: 58, y: 8, min: 54, max: 62 },
          { x: 72, y: 8, min: 68, max: 76 },
          { x: 88, y: 8, min: 84, max: 92 }
        ];
      },
      getFlyers() { return []; },
      movingPlatforms: [],
      goalTile: { x: 115 * 48, y: 8 * 48 },
      hasBoss: false
    },
    {
      id: 1,
      name: 'Cave System',
      width: 120, height: 12, tsize: 48,
      playerStart: { x: 96, y: 392 },
      backgroundColor: '#1a1a2e',
      groundColor: '#555555',
      groundLineColor: '#666666',
      skyGradientTop: '#0a0a1a',
      skyGradientBottom: '#1a1a2e',
      mountainColor: '#3d3d5c',
      hillColor: '#4a4a6a',
      generateTiles() {
        const W = 120; const H = 12;
        const tiles = new Array(W * H).fill(0);
        for (let x = 0; x < W; x++) {
          for (let r = 9; r < H; r++) tiles[r * W + x] = 1;
        }
        const gaps = [
          { x: 14, w: 2 }, { x: 24, w: 2 }, { x: 34, w: 2 },
          { x: 44, w: 2 }, { x: 54, w: 2 }, { x: 64, w: 2 },
          { x: 74, w: 2 }, { x: 84, w: 2 }, { x: 94, w: 2 },
          { x: 104, w: 2 }
        ];
        for (const g of gaps) {
          for (let x = g.x; x < g.x + g.w; x++) {
            for (let r = 9; r < H; r++) tiles[r * W + x] = 0;
          }
        }
        const plats = [
          { x: 10, y: 7, w: 2 }, { x: 16, y: 6, w: 2 },
          { x: 20, y: 5, w: 3 }, { x: 28, y: 7, w: 2 },
          { x: 32, y: 6, w: 2 }, { x: 38, y: 5, w: 3 },
          { x: 46, y: 7, w: 2 }, { x: 50, y: 6, w: 2 },
          { x: 56, y: 5, w: 3 }, { x: 60, y: 7, w: 2 },
          { x: 68, y: 6, w: 2 }, { x: 72, y: 5, w: 3 },
          { x: 78, y: 7, w: 2 }, { x: 82, y: 6, w: 2 },
          { x: 88, y: 5, w: 3 }, { x: 92, y: 7, w: 2 },
          { x: 98, y: 6, w: 2 }, { x: 102, y: 5, w: 3 },
          { x: 106, y: 7, w: 2 }, { x: 110, y: 6, w: 2 }
        ];
        for (const p of plats) {
          for (let x = p.x; x < p.x + p.w; x++) tiles[p.y * W + x] = 2;
        }
        return tiles;
      },
      entities: [],
      getCoins() {
        const positions = [
          [8,8],[9,8],[14,7],[15,7],[20,6],[21,6],[26,6],[27,6],
          [32,8],[33,8],[38,7],[39,7],[44,6],[45,6],[50,8],[51,8],
          [56,7],[57,7],[62,6],[63,6],[68,7],[69,7],[74,6],[75,6],
          [80,8],[81,8],[86,7],[87,7],[92,6],[93,6],[98,8],[99,8],
          [104,7],[105,7],[110,6],[111,6]
        ];
        return positions.map(([cx, cy]) => ({ x: cx * 48 + 16, y: cy * 48 + 12 }));
      },
      getCrystals() {
        return [
          { x: 35 * 48 + 14, y: 5 * 48 + 10 },
          { x: 70 * 48 + 14, y: 4 * 48 + 10 },
          { x: 105 * 48 + 14, y: 5 * 48 + 10 }
        ];
      },
      getCheckpoints() {
        return [
          { x: 22 * 48 + 16, y: 8 * 48 },
          { x: 50 * 48 + 16, y: 8 * 48 },
          { x: 80 * 48 + 16, y: 8 * 48 }
        ];
      },
      getEnemies() {
        return [
          { x: 14, y: 9, min: 10, max: 18 },
          { x: 30, y: 9, min: 26, max: 34 },
          { x: 46, y: 9, min: 42, max: 50 },
          { x: 62, y: 9, min: 58, max: 66 },
          { x: 78, y: 9, min: 74, max: 82 },
          { x: 94, y: 9, min: 90, max: 98 }
        ];
      },
      getFlyers() {
        return [
          { x: 35, y: 4, amp: 30, freq: 0.025 },
          { x: 60, y: 5, amp: 35, freq: 0.03 },
          { x: 85, y: 4, amp: 40, freq: 0.028 },
          { x: 110, y: 5, amp: 30, freq: 0.025 }
        ];
      },
      movingPlatforms: [
        { x: 20 * 48, y: 7 * 48, w: 96, h: 16, range: 80, speed: 1.2, axis: 'x' },
        { x: 45 * 48, y: 6 * 48, w: 96, h: 16, range: 64, speed: 1.5, axis: 'x' },
        { x: 75 * 48, y: 6 * 48, w: 96, h: 16, range: 96, speed: 1.8, axis: 'x' },
        { x: 100 * 48, y: 7 * 48, w: 96, h: 16, range: 72, speed: 1.4, axis: 'x' }
      ],
      goalTile: { x: 115 * 48, y: 8 * 48 },
      hasBoss: false
    },
    {
      id: 2,
      name: 'Volcano Fortress',
      width: 120, height: 12, tsize: 48,
      playerStart: { x: 96, y: 392 },
      backgroundColor: '#2B0000',
      groundColor: '#4A0000',
      groundLineColor: '#6B0000',
      skyGradientTop: '#1a0000',
      skyGradientBottom: '#2B0000',
      mountainColor: '#3d0000',
      hillColor: '#4a0000',
      generateTiles() {
        const W = 120; const H = 12;
        const tiles = new Array(W * H).fill(0);
        for (let x = 0; x < W; x++) {
          for (let r = 9; r < H; r++) tiles[r * W + x] = 1;
        }
        const gaps = [
          { x: 14, w: 2 }, { x: 24, w: 2 }, { x: 34, w: 2 },
          { x: 44, w: 2 }, { x: 54, w: 2 }, { x: 64, w: 2 },
          { x: 74, w: 2 }, { x: 84, w: 2 }, { x: 94, w: 2 }
        ];
        for (const g of gaps) {
          for (let x = g.x; x < g.x + g.w; x++) {
            for (let r = 9; r < H; r++) tiles[r * W + x] = 0;
          }
        }
        const plats = [
          { x: 10, y: 7, w: 2 }, { x: 16, y: 6, w: 2 },
          { x: 20, y: 5, w: 2 }, { x: 28, y: 7, w: 2 },
          { x: 32, y: 6, w: 2 }, { x: 38, y: 5, w: 2 },
          { x: 46, y: 7, w: 2 }, { x: 50, y: 6, w: 2 },
          { x: 56, y: 5, w: 2 }, { x: 60, y: 7, w: 2 },
          { x: 68, y: 6, w: 2 }, { x: 72, y: 5, w: 2 },
          { x: 78, y: 7, w: 2 }, { x: 82, y: 6, w: 2 },
          { x: 88, y: 5, w: 2 }, { x: 92, y: 7, w: 2 },
          { x: 98, y: 6, w: 2 }
        ];
        for (const p of plats) {
          for (let x = p.x; x < p.x + p.w; x++) tiles[p.y * W + x] = 2;
        }
        return tiles;
      },
      entities: [],
      getCoins() {
        const positions = [
          [8,8],[9,8],[14,7],[15,7],[20,6],[21,6],[26,6],[27,6],
          [32,8],[33,8],[38,7],[39,7],[44,6],[45,6],[50,8],[51,8],
          [56,7],[57,7],[62,6],[63,6],[68,7],[69,7],[74,6],[75,6],
          [80,8],[81,8],[86,7],[87,7],[92,6],[93,6],[98,7],[99,7]
        ];
        return positions.map(([cx, cy]) => ({ x: cx * 48 + 16, y: cy * 48 + 12 }));
      },
      getCrystals() {
        return [
          { x: 30 * 48 + 14, y: 6 * 48 + 10 },
          { x: 65 * 48 + 14, y: 5 * 48 + 10 }
        ];
      },
      getCheckpoints() {
        return [
          { x: 22 * 48 + 16, y: 6 * 48 + 48 },
          { x: 55 * 48 + 16, y: 6 * 48 + 48 },
          { x: 85 * 48 + 16, y: 6 * 48 + 48 }
        ];
      },
      getEnemies() {
        return [
          { x: 12, y: 9, min: 8, max: 18 },
          { x: 30, y: 9, min: 26, max: 34 },
          { x: 48, y: 9, min: 44, max: 52 },
          { x: 62, y: 9, min: 58, max: 66 },
          { x: 78, y: 9, min: 74, max: 82 },
          { x: 94, y: 9, min: 90, max: 98 }
        ];
      },
      getFlyers() {
        return [
          { x: 40, y: 4, amp: 35, freq: 0.03 },
          { x: 70, y: 5, amp: 40, freq: 0.025 },
          { x: 100, y: 4, amp: 30, freq: 0.028 }
        ];
      },
      movingPlatforms: [
        { x: 18 * 48, y: 7 * 48, w: 96, h: 16, range: 80, speed: 1.5, axis: 'x' },
        { x: 42 * 48, y: 6 * 48, w: 96, h: 16, range: 72, speed: 1.8, axis: 'x' },
        { x: 70 * 48, y: 6 * 48, w: 96, h: 16, range: 96, speed: 2.0, axis: 'x' }
      ],
      goalTile: null,
      hasBoss: true,
      bossArea: { x: 105 * 48, y: 8 * 48 + 8 }
    }
  ],
  loadLevel(index) {
    this.currentIndex = index;
    const def = this.levels[index];
    const level = {
      id: def.id,
      name: def.name,
      width: def.width,
      height: def.height,
      tsize: def.tsize,
      tiles: def.generateTiles(),
      backgroundColor: def.backgroundColor,
      groundColor: def.groundColor,
      groundLineColor: def.groundLineColor,
      skyGradientTop: def.skyGradientTop,
      skyGradientBottom: def.skyGradientBottom,
      mountainColor: def.mountainColor,
      hillColor: def.hillColor,
      playerStart: def.playerStart,
      goalTile: def.goalTile,
      hasBoss: def.hasBoss,
      bossArea: def.bossArea
    };
    const entities = {
      coins: def.getCoins().map(c => SB.Coin.create(c.x, c.y)),
      crystals: def.getCrystals().map(c => SB.Crystal.create(c.x, c.y)),
      checkpoints: def.getCheckpoints().map(cp => SB.Checkpoint.create(cp.x, cp.y)),
      enemies: def.getEnemies().map(e => SB.Enemy.create(e.x * 48, e.y * 48 - 32, e.min * 48, e.max * 48)),
      flyers: def.getFlyers().map(f => SB.FlyingEnemy.create(f.x * 48, f.y * 48, f.amp, f.freq)),
      platforms: def.movingPlatforms.map(p => SB.Platform.create(p.x, p.y, p.w, p.h, p.range, p.speed, p.axis))
    };
    if (def.hasBoss && def.bossArea) {
      entities.boss = SB.BossEnemy.create(def.bossArea.x, def.bossArea.y, def.bossArea.x - 144, def.bossArea.x + 144);
    }
    this.currentLevel = { level, entities };
    return this.currentLevel;
  },
  getCurrentLevel() { return this.currentLevel; }
};
window.SB = SB;
