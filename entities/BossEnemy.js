var SB = window.SB || {};
SB.BossEnemy = {
  create(x, y, arenaLeft, arenaRight) {
    return {
      type: 'boss',
      x: x, y: y,
      w: 64, h: 64,
      vx: -1.5,
      vy: 0,
      alive: true,
      hp: 5,
      maxHp: 5,
      invincible: 0,
      arenaLeft: arenaLeft || x - 192,
      arenaRight: arenaRight || x + 192,
      animT: 0,
      deathTimer: 0,
      phase: 1,
      attackTimer: 0,
      stompCount: 0,
      defeated: false
    };
  },
  update(b, tt, level, player) {
    if (b.defeated) {
      b.deathTimer++;
      return;
    }
    b.animT += 0.03;
    if (b.invincible > 0) b.invincible--;
    b.attackTimer++;
    b.vy += 0.5;
    SB.Physics.moveX(b, b.vx, level);
    if (b.x <= b.arenaLeft || b.x + b.w >= b.arenaRight) {
      b.vx *= -1;
    }
    SB.Physics.moveY(b, b.vy, level);
    if (b.grounded) b.vy = -6;
    if (b.hp <= 0 && !b.defeated) {
      b.defeated = true;
    }
  },
  stomp(b) {
    if (b.invincible > 0) return false;
    b.hp--;
    b.invincible = 60;
    b.stompCount++;
    if (b.hp > 0) {
      b.vy = -8;
    }
    return b.hp <= 0;
  },
  draw(b, ctx, cam) {
    const sx = cam.screenX(b.x);
    const sy = cam.screenY(b.y);
    if (b.defeated) {
      ctx.globalAlpha = Math.max(0, 1 - b.deathTimer / 60);
    }
    const flash = b.invincible > 0 && b.invincible % 6 < 3;
    ctx.fillStyle = flash ? '#FF0000' : '#8B0000';
    ctx.fillRect(sx + 4, sy + 8, 56, 48);
    ctx.fillStyle = '#4A0000';
    ctx.fillRect(sx + 8, sy + 12, 48, 8);
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.arc(sx + 14, sy + 24, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(sx + 50, sy + 24, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(sx + 12, sy + 24, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(sx + 48, sy + 24, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FF4444';
    ctx.beginPath();
    ctx.arc(sx + 6, sy + 38, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(sx + 58, sy + 38, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFD700';
    ctx.fillRect(sx + 20, sy + 6, 24, 6);
    ctx.fillRect(sx + 26, sy, 8, 10);
    if (b.hp > 0 && b.hp < b.maxHp) {
      const barW = 60;
      const barH = 6;
      const bx = sx + 2;
      const by = sy - 12;
      ctx.fillStyle = '#333';
      ctx.fillRect(bx, by, barW, barH);
      ctx.fillStyle = '#FF0000';
      ctx.fillRect(bx + 1, by + 1, (barW - 2) * (b.hp / b.maxHp), barH - 2);
    }
    ctx.globalAlpha = 1;
  }
};
window.SB = SB;
