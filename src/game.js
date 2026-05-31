var SB = window.SB || {};
SB.Game = {
  state: 'menu',
  player: null,
  score: 0,
  coins: 0,
  tt: 0,
  levelData: null,
  entities: null,
  camera: null,
  canvas: null,
  ctx: null,
  activeCheckpoint: null,
  levelTransition: 0,
  menuHover: null,
  gameOverTimer: 0,
  victoryTimer: 0,
  bossSpawned: false,
  levelCompleteShown: false,
  init(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.canvas.width = 960;
    this.canvas.height = 540;
    SB.Input.init();
    SB.Audio.init();
    this.startMenu();
    SB.Engine.start(() => this.update(), () => this.render());
  },
  startMenu() {
    this.state = 'menu';
    this.menuHover = null;
    SB.Camera.reset();
  },
  startGame() {
    this.score = 0;
    this.coins = 0;
    this.activeCheckpoint = null;
    this.levelTransition = 0;
    this.gameOverTimer = 0;
    this.victoryTimer = 0;
    this.bossSpawned = false;
    this.levelCompleteShown = false;
    this.loadLevel(0);
    SB.UI.init();
    SB.Audio.resume();
  },
  loadLevel(index) {
    const result = SB.LevelManager.loadLevel(index);
    this.levelData = result.level;
    this.entities = result.entities;
    this.player = SB.Player.create(
      this.levelData.playerStart.x,
      this.levelData.playerStart.y
    );
    this.activeCheckpoint = null;
    this.levelCompleteShown = false;
    this.bossSpawned = false;
    this.state = 'playing';
  },
  update() {
    this.tt++;
    if (this.state === 'menu') {
      const mx = SB.Input.keys.mouseX || 0;
      const my = SB.Input.keys.mouseY || 0;
      this.menuHover = (my > 310 && my < 350) ? 'start' : null;
      if (SB.Input.isPressed('Space') || SB.Input.isPressed('Enter') ||
          (SB.Input.isPressed('mouse') && this.menuHover === 'start')) {
        SB.Audio.menuSelect();
        this.startGame();
      }
      return;
    }
    if (this.state === 'paused') {
      if (SB.Input.isPressed('Escape') || SB.Input.isPressed('KeyP')) {
        this.state = 'playing';
      }
      if (SB.Input.isPressed('KeyR')) {
        this.loadLevel(SB.LevelManager.currentIndex);
      }
      if (SB.Input.isPressed('KeyM')) {
        this.startMenu();
      }
      return;
    }
    if (this.state === 'gameOver') {
      this.gameOverTimer++;
      if (SB.Input.isPressed('Space')) {
        this.startGame();
      }
      if (SB.Input.isPressed('KeyM')) {
        this.startMenu();
      }
      return;
    }
    if (this.state === 'levelComplete') {
      this.levelTransition++;
      if (SB.Input.isPressed('Space')) {
        const nextIdx = SB.LevelManager.currentIndex + 1;
        if (nextIdx < SB.LevelManager.levels.length) {
          this.loadLevel(nextIdx);
        } else {
          this.state = 'victory';
          this.victoryTimer = 0;
          SB.SaveSystem.setHighScore(this.score);
          SB.Audio.victory();
        }
      }
      return;
    }
    if (this.state === 'victory') {
      this.victoryTimer++;
      if (SB.Input.isPressed('Space')) {
        this.startGame();
      }
      if (SB.Input.isPressed('KeyM')) {
        this.startMenu();
      }
      return;
    }
    if (this.state === 'playing') {
      if (SB.Input.isPressed('Escape') || SB.Input.isPressed('KeyP')) {
        this.state = 'paused';
        return;
      }
      this.updatePlaying();
    }
  },
  updatePlaying() {
    const p = this.player;
    const lev = this.levelData;
    const ents = this.entities;
    SB.Player.update(p, lev, ents.platforms, SB.Input);
    for (const plat of ents.platforms) {
      SB.Platform.update(plat, this.tt);
    }
    for (const coin of ents.coins) {
      SB.Coin.update(coin);
    }
    for (const crystal of ents.crystals) {
      SB.Crystal.update(crystal);
    }
    for (const enemy of ents.enemies) {
      SB.Enemy.update(enemy, lev);
    }
    for (const flyer of ents.flyers) {
      SB.FlyingEnemy.update(flyer, this.tt, lev);
    }
    if (ents.boss) {
      SB.BossEnemy.update(ents.boss, this.tt, lev, p);
    }
    this.checkCollisions();
    this.checkCheckpoints();
    this.checkGoal();
    SB.Camera.follow(p, lev.width, lev.height, lev.tsize);
    SB.UI.updateParticles();
  },
  checkCollisions() {
    const p = this.player;
    const ents = this.entities;
    if (!p.alive) {
      this.playerDeath();
      return;
    }
    for (const coin of ents.coins) {
      if (coin.collected) continue;
      if (SB.Collision.aabb(p, coin)) {
        coin.collected = true;
        this.score += 10;
        this.coins++;
        SB.Audio.coin();
        SB.UI.addParticles(coin.x + 8, coin.y + 12, '#FFD700', 8, 4);
      }
    }
    for (const crystal of ents.crystals) {
      if (crystal.collected) continue;
      if (SB.Collision.aabb(p, crystal)) {
        crystal.collected = true;
        this.score += 50;
        SB.Audio.crystal();
        SB.UI.addParticles(crystal.x + 10, crystal.y + 14, '#00FFFF', 12, 5);
      }
    }
    for (const enemy of ents.enemies) {
      if (!enemy.alive) continue;
      if (SB.Collision.aabb(p, enemy)) {
        if (p.vy > 0 && p.y + p.h - p.vy <= enemy.y + 12) {
          enemy.alive = false;
          p.vy = -7;
          this.score += 20;
          SB.Audio.stomp();
          SB.UI.addParticles(enemy.x + 16, enemy.y + 16, '#FF6347', 10, 6);
        } else {
          SB.Player.takeDamage(p);
        }
      }
    }
    for (const flyer of ents.flyers) {
      if (!flyer.alive) continue;
      if (SB.Collision.aabb(p, flyer)) {
        if (p.vy > 0 && p.y + p.h - p.vy <= flyer.y + 8) {
          flyer.alive = false;
          p.vy = -7;
          this.score += 20;
          SB.Audio.stomp();
          SB.UI.addParticles(flyer.x + 14, flyer.y + 12, '#9370DB', 10, 6);
        } else {
          SB.Player.takeDamage(p);
        }
      }
    }
    if (ents.boss && ents.boss.alive && !ents.boss.defeated) {
      if (SB.Collision.aabb(p, ents.boss)) {
        if (p.vy > 0 && p.y + p.h - p.vy <= ents.boss.y + 16) {
          const defeated = SB.BossEnemy.stomp(ents.boss);
          this.score += 20;
          p.vy = -8;
          SB.UI.addParticles(ents.boss.x + 32, ents.boss.y + 32, '#FF0000', 15, 8);
          if (defeated) {
            SB.Audio.bossDefeat();
            this.score += 200;
            SB.UI.addParticles(ents.boss.x + 32, ents.boss.y + 32, '#FFD700', 30, 10);
          } else {
            SB.Audio.bossHit();
          }
        } else {
          SB.Player.takeDamage(p);
        }
      }
    }
  },
  playerDeath() {
    if (this.player.health > 0) {
      SB.Player.takeDamage(this.player);
    }
    if (this.player.health <= 0) {
      if (this.activeCheckpoint) {
        SB.Player.respawnPosition(this.player, this.activeCheckpoint);
        this.state = 'playing';
      } else {
        this.state = 'gameOver';
        this.gameOverTimer = 0;
        SB.SaveSystem.setHighScore(this.score);
        SB.Audio.hit();
      }
    }
  },
  checkCheckpoints() {
    for (const cp of this.entities.checkpoints) {
      if (SB.Checkpoint.check(cp, this.player)) {
        this.activeCheckpoint = cp;
        SB.Audio.checkpoint();
        SB.UI.addParticles(cp.x + 8, cp.y + 24, '#00FF00', 12, 5);
      }
    }
  },
  checkGoal() {
    if (this.levelCompleteShown) return;
    const goal = this.levelData.goalTile;
    if (!goal) return;
    const dist = Math.abs(this.player.x - goal.x) + Math.abs(this.player.y - goal.y);
    if (dist < 32) {
      this.levelCompleteShown = true;
      this.score += 500;
      SB.SaveSystem.completeLevel(SB.LevelManager.currentIndex);
      SB.SaveSystem.setHighScore(this.score);
      SB.Audio.levelComplete();
      this.state = 'levelComplete';
      this.levelTransition = 0;
    }
  },
  render() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    if (this.state === 'menu') {
      this.renderMenu(ctx);
      return;
    }
    if (this.state === 'gameOver') {
      this.renderGame(ctx);
      SB.UI.drawGameOver(ctx, this.score);
      return;
    }
    if (this.state === 'victory') {
      this.renderGame(ctx);
      SB.UI.drawVictory(ctx, this.score, this.coins);
      return;
    }
    if (this.state === 'levelComplete') {
      this.renderGame(ctx);
      const nextIdx = SB.LevelManager.currentIndex + 1;
      const hasNext = nextIdx < SB.LevelManager.levels.length;
      SB.UI.drawLevelComplete(ctx, this.score, this.coins, hasNext);
      return;
    }
    this.renderGame(ctx);
    if (this.state === 'paused') {
      SB.UI.drawPauseMenu(ctx);
    }
  },
  renderMenu(ctx) {
    SB.UI.drawBackground(ctx, null, {
      skyGradientTop: '#0a0a2e',
      skyGradientBottom: '#1a1a3e',
      mountainColor: '#2a2a4e',
      hillColor: '#3a3a5e'
    });
    SB.UI.drawMainMenu(ctx, this);
  },
  renderGame(ctx) {
    const cam = SB.Camera;
    const lev = this.levelData;
    if (!lev) return;
    SB.UI.drawBackground(ctx, cam, lev);
    for (const plat of this.entities.platforms) {
      if (!plat.active) continue;
      const sx = cam.screenX(plat.x);
      const sy = cam.screenY(plat.y);
      ctx.fillStyle = '#546E7A';
      ctx.fillRect(sx, sy, plat.w, plat.h);
      ctx.fillStyle = '#78909C';
      ctx.fillRect(sx + 4, sy + 2, plat.w - 8, 4);
      ctx.strokeStyle = '#455A64';
      ctx.lineWidth = 1;
      ctx.strokeRect(sx, sy, plat.w, plat.h);
    }
    SB.UI.drawGround(ctx, cam, lev);
    for (const cp of this.entities.checkpoints) {
      SB.Checkpoint.draw(cp, ctx, cam);
    }
    for (const coin of this.entities.coins) {
      SB.Coin.draw(coin, ctx, cam);
    }
    for (const crystal of this.entities.crystals) {
      SB.Crystal.draw(crystal, ctx, cam);
    }
    for (const enemy of this.entities.enemies) {
      SB.Enemy.draw(enemy, ctx, cam);
    }
    for (const flyer of this.entities.flyers) {
      SB.FlyingEnemy.draw(flyer, ctx, cam);
    }
    if (this.entities.boss) {
      SB.BossEnemy.draw(this.entities.boss, ctx, cam);
    }
    SB.Player.draw(this.player, ctx, cam);
    SB.UI.drawParticles(ctx, cam);
    if (this.levelData.goalTile) {
      const gx = cam.screenX(this.levelData.goalTile.x);
      const gy = cam.screenY(this.levelData.goalTile.y);
      const pulse = Math.sin(this.tt * 0.05) * 0.3 + 0.7;
      ctx.fillStyle = `rgba(255,215,0,${pulse * 0.3})`;
      ctx.fillRect(gx - 16, gy - 48, 32, 64);
      ctx.fillStyle = '#FFD700';
      ctx.font = '24px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('★', gx, gy - 12);
    }
    SB.UI.drawHUD(ctx, this.player, this.score, this.coins);
  }
};
window.SB = SB;
