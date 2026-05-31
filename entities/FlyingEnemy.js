var SB = window.SB || {};
SB.FlyingEnemy = {
  create(x, y, amplitude, frequency) {
    return {
      type: 'flyer',
      x: x, y: y,
      startX: x, startY: y,
      w: 28, h: 24,
      vx: -1.0,
      vy: 0,
      alive: true,
      amplitude: amplitude || 40,
      frequency: frequency || 0.03,
      animT: Math.random() * Math.PI * 2,
      deathTimer: 0
    };
  },
  update(e, tt, level) {
    if (!e.alive) {
      e.deathTimer++;
      return;
    }
    e.animT += 0.06;
    e.x += e.vx;
    e.y = e.startY + Math.sin(tt * e.frequency + e.animT) * e.amplitude;
    if (e.x < -64) e.alive = false;
    const aheadTile = SB.Collision.tileAt(e.vx > 0 ? e.x + e.w + 4 : e.x - 4, e.y + 4, level);
    if (SB.Collision.isSolid(aheadTile)) e.vx *= -1;
  },
  draw(e, ctx, cam) {
    const sx = cam.screenX(e.x);
    const sy = cam.screenY(e.y);
    if (!e.alive) {
      ctx.globalAlpha = Math.max(0, 1 - e.deathTimer / 30);
      ctx.fillStyle = '#9370DB';
      ctx.fillRect(sx, sy - e.deathTimer * 2, e.w, e.h / 2);
      ctx.globalAlpha = 1;
      return;
    }
    const wingAngle = Math.sin(e.animT * 8) * 0.4;
    ctx.fillStyle = '#6A0DAD';
    ctx.beginPath();
    ctx.ellipse(sx + e.w / 2, sy + e.h / 2, e.w / 2, e.h / 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#9370DB';
    ctx.beginPath();
    ctx.ellipse(sx + e.w / 2 - 4, sy + e.h / 2 - 2, 6, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FF4444';
    ctx.beginPath();
    ctx.ellipse(sx + e.w / 2 + 4, sy + e.h / 2 - 1, 4, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    ctx.translate(sx + e.w / 2, sy + e.h / 2);
    ctx.fillStyle = '#4B0082';
    ctx.beginPath();
    ctx.ellipse(-12, -2 + wingAngle * 10, 12, 6 + wingAngle * 4, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(12, -2 - wingAngle * 10, 12, 6 - wingAngle * 4, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
};
window.SB = SB;
