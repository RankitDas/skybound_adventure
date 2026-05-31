var SB = window.SB || {};
SB.UI = {
  W: 960, H: 540,
  menuAlpha: 0,
  menuTarget: 0,
  particleEffects: [],
  init() {
    this.menuAlpha = 1;
    this.menuTarget = 0;
  },
  addParticles(x, y, color, count, spread) {
    for (let i = 0; i < count; i++) {
      this.particleEffects.push({
        x, y,
        vx: (Math.random() - 0.5) * spread,
        vy: -Math.random() * spread * 0.8 - 1,
        life: 60 + Math.random() * 30,
        maxLife: 60 + Math.random() * 30,
        color: color,
        size: 3 + Math.random() * 4
      });
    }
  },
  updateParticles() {
    for (let i = this.particleEffects.length - 1; i >= 0; i--) {
      const p = this.particleEffects[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.15;
      p.life--;
      if (p.life <= 0) this.particleEffects.splice(i, 1);
    }
  },
  drawParticles(ctx, cam) {
    for (const p of this.particleEffects) {
      const sx = cam ? cam.screenX(p.x) : p.x;
      const sy = cam ? cam.screenY(p.y) : p.y;
      ctx.globalAlpha = p.life / p.maxLife;
      ctx.fillStyle = p.color;
      ctx.fillRect(sx - p.size / 2, sy - p.size / 2, p.size, p.size);
    }
    ctx.globalAlpha = 1;
  },
  drawBackground(ctx, cam, level) {
    const grad = ctx.createLinearGradient(0, 0, 0, this.H);
    grad.addColorStop(0, level.skyGradientTop || '#4A90D9');
    grad.addColorStop(1, level.skyGradientBottom || '#87CEEB');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, this.W, this.H);
    if (cam) {
      for (let i = 0; i < 5; i++) {
        const mx = 200 + i * 180 - (cam.x * 0.15 * (i + 1)) % 900;
        ctx.fillStyle = level.mountainColor || '#5D8B5D';
        ctx.beginPath();
        ctx.moveTo(mx - 120, this.H - 150);
        ctx.lineTo(mx, this.H - 250);
        ctx.lineTo(mx + 120, this.H - 150);
        ctx.closePath();
        ctx.fill();
      }
      for (let i = 0; i < 8; i++) {
        const hx = 100 + i * 130 - (cam.x * 0.3 * (i + 1)) % 1040;
        ctx.fillStyle = level.hillColor || '#7CB342';
        ctx.beginPath();
        ctx.arc(hx + 60, this.H - 120, 70, Math.PI, 0);
        ctx.fill();
      }
    }
  },
  drawGround(ctx, cam, level) {
    const T = level.tsize;
    const startCol = Math.floor(cam.x / T);
    const endCol = Math.ceil((cam.x + this.W) / T);
    for (let row = 0; row < level.height; row++) {
      for (let col = startCol; col <= endCol && col < level.width; col++) {
        if (col < 0) continue;
        const tile = level.tiles[row * level.width + col];
        if (tile === 0) continue;
        const sx = cam.screenX(col * T);
        const sy = cam.screenY(row * T);
        if (tile === 1) {
          if (row >= 9) {
            ctx.fillStyle = level.groundColor || '#4CAF50';
            ctx.fillRect(sx, sy, T, T);
            ctx.strokeStyle = level.groundLineColor || '#66BB6A';
            ctx.lineWidth = 1;
            ctx.strokeRect(sx, sy, T, T);
            if (row === 9) {
              ctx.fillStyle = '#388E3C';
              ctx.fillRect(sx, sy, T, 4);
            }
          } else {
            ctx.fillStyle = '#6B4226';
            ctx.fillRect(sx, sy, T, T);
            ctx.strokeStyle = '#5C3D1E';
            ctx.lineWidth = 1;
            ctx.strokeRect(sx, sy, T, T);
          }
        } else if (tile === 2) {
          ctx.fillStyle = '#78909C';
          ctx.fillRect(sx, sy, T, T);
          ctx.strokeStyle = '#607D8B';
          ctx.lineWidth = 1;
          ctx.strokeRect(sx, sy, T, T);
          ctx.fillStyle = '#90A4AE';
          ctx.fillRect(sx + 4, sy + 4, T - 8, 3);
        } else if (tile === 3) {
          ctx.fillStyle = '#8D6E63';
          ctx.fillRect(sx, sy, T, T);
          ctx.strokeStyle = '#6D4C41';
          ctx.lineWidth = 1;
          ctx.strokeRect(sx, sy, T, T);
          ctx.fillStyle = '#A1887F';
          ctx.fillRect(sx + 2, sy + T / 2 - 4, T - 4, 3);
          ctx.fillRect(sx + T / 2 - 4, sy + 4, 3, T - 8);
        }
      }
    }
  },
  drawMainMenu(ctx, state) {
    ctx.fillStyle = 'rgba(0,0,0,0.85)';
    ctx.fillRect(0, 0, this.W, this.H);
    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 48px monospace';
    ctx.textAlign = 'center';
    const titleY = 180;
    ctx.fillText('SKYBOUND', this.W / 2, titleY);
    ctx.fillStyle = '#FFF';
    ctx.font = 'bold 36px monospace';
    ctx.fillText('ADVENTURE', this.W / 2, titleY + 50);
    ctx.font = '18px monospace';
    ctx.fillStyle = '#AAA';
    ctx.fillText('A 2D Side-Scrolling Platformer', this.W / 2, titleY + 90);
    const btns = [
      { text: 'START GAME', y: 330, action: 'start' },
      { text: 'HIGH SCORE: ' + SB.SaveSystem.getHighScore(), y: 380, action: null, small: true },
      { text: 'CONTROLS: A/D to Move | SPACE to Jump | ESC to Pause', y: 470, action: null, small: true }
    ];
    for (const btn of btns) {
      if (btn.small) {
        ctx.font = '14px monospace';
        ctx.fillStyle = '#888';
      } else {
        ctx.font = 'bold 24px monospace';
        ctx.fillStyle = state.menuHover === btn.action ? '#FFD700' : '#FFF';
      }
      ctx.fillText(btn.text, this.W / 2, btn.y);
    }
    if (state.menuHover === 'start') {
      ctx.fillStyle = 'rgba(255,215,0,0.1)';
      ctx.fillRect(this.W / 2 - 120, 308, 240, 36);
    }
  },
  drawHUD(ctx, player, score, coins) {
    for (let i = 0; i < player.maxHealth; i++) {
      const hx = 20 + i * 32;
      const hy = 20;
      if (i < player.health) {
        ctx.fillStyle = '#FF4444';
        ctx.beginPath();
        ctx.arc(hx + 8, hy + 8, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FF6666';
        ctx.beginPath();
        ctx.arc(hx + 6, hy + 5, 3, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.strokeStyle = '#664444';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(hx + 8, hy + 8, 8, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.font = 'bold 20px monospace';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#FFF';
    ctx.fillText('SCORE: ' + score, 20, 70);
    ctx.fillStyle = '#FFD700';
    ctx.fillText('COINS: ' + coins, 20, 100);
    ctx.fillStyle = '#AAA';
    ctx.font = '14px monospace';
    ctx.textAlign = 'right';
    ctx.fillText(SB.LevelManager.levels[SB.LevelManager.currentIndex]?.name || '', this.W - 20, 30);
    ctx.fillText('Lv.' + (SB.LevelManager.currentIndex + 1), this.W - 20, 50);
  },
  drawPauseMenu(ctx) {
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    ctx.fillRect(0, 0, this.W, this.H);
    ctx.fillStyle = '#FFF';
    ctx.font = 'bold 48px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('PAUSED', this.W / 2, 200);
    ctx.font = '20px monospace';
    ctx.fillStyle = '#AAA';
    ctx.fillText('Press ESC to Resume', this.W / 2, 260);
    ctx.fillText('Press R to Restart', this.W / 2, 300);
    ctx.fillText('Press M for Menu', this.W / 2, 340);
  },
  drawGameOver(ctx, score) {
    ctx.fillStyle = 'rgba(0,0,0,0.8)';
    ctx.fillRect(0, 0, this.W, this.H);
    ctx.fillStyle = '#FF4444';
    ctx.font = 'bold 56px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('GAME OVER', this.W / 2, 200);
    ctx.fillStyle = '#FFF';
    ctx.font = '24px monospace';
    ctx.fillText('Final Score: ' + score, this.W / 2, 270);
    ctx.fillStyle = '#AAA';
    ctx.font = '18px monospace';
    ctx.fillText('Press SPACE to Retry', this.W / 2, 340);
    ctx.fillText('Press M for Menu', this.W / 2, 380);
  },
  drawLevelComplete(ctx, score, coins, nextLevel) {
    ctx.fillStyle = 'rgba(0,0,0,0.7)';
    ctx.fillRect(0, 0, this.W, this.H);
    ctx.fillStyle = '#00FF00';
    ctx.font = 'bold 40px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('LEVEL COMPLETE!', this.W / 2, 180);
    ctx.fillStyle = '#FFF';
    ctx.font = '22px monospace';
    ctx.fillText('Score: ' + score, this.W / 2, 240);
    ctx.fillText('Coins: ' + coins, this.W / 2, 280);
    ctx.fillStyle = '#AAA';
    ctx.font = '18px monospace';
    if (nextLevel) {
      ctx.fillText('Press SPACE for Next Level', this.W / 2, 350);
    } else {
      ctx.fillText('Press SPACE for Victory!', this.W / 2, 350);
    }
  },
  drawVictory(ctx, score, coins) {
    ctx.fillStyle = 'rgba(0,0,0,0.85)';
    ctx.fillRect(0, 0, this.W, this.H);
    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 52px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('VICTORY!', this.W / 2, 160);
    ctx.fillStyle = '#FFF';
    ctx.font = '28px monospace';
    ctx.fillText('Congratulations!', this.W / 2, 215);
    ctx.fillStyle = '#AAA';
    ctx.font = '22px monospace';
    ctx.fillText('Final Score: ' + score, this.W / 2, 270);
    ctx.fillText('Coins Collected: ' + coins, this.W / 2, 305);
    ctx.fillStyle = '#00FF00';
    ctx.fillText('High Score: ' + SB.SaveSystem.getHighScore(), this.W / 2, 350);
    ctx.fillStyle = '#AAA';
    ctx.font = '18px monospace';
    ctx.fillText('Press SPACE to Play Again', this.W / 2, 420);
    ctx.fillText('Press M for Menu', this.W / 2, 460);
  }
};
window.SB = SB;
