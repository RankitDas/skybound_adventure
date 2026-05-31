var SB = window.SB || {};
SB.Enemy = {
  create(x, y, patrolMin, patrolMax) {
    return {
      type: 'enemy',
      x: x, y: y,
      w: 32, h: 32,
      vx: -1.2,
      vy: 0,
      alive: true,
      patrolMin: patrolMin || x - 96,
      patrolMax: patrolMax || x + 96,
      animT: Math.random() * Math.PI * 2,
      deathTimer: 0
    };
  },
  update(e, level) {
    if (!e.alive) {
      e.deathTimer++;
      return;
    }
    e.animT += 0.05;
    e.vy += 0.4;
    SB.Physics.moveX(e, e.vx, level);
    if (e.x <= e.patrolMin || e.x + e.w >= e.patrolMax) {
      e.vx *= -1;
    }
    const aheadX = e.vx > 0 ? e.x + e.w + 6 : e.x - 6;
    const aheadTile = SB.Collision.tileAt(aheadX, e.y + 8, level);
    if (SB.Collision.isSolid(aheadTile)) e.vx *= -1;
    const underTile = SB.Collision.tileAt(e.x + e.w / 2, e.y + e.h + 6, level);
    const edgeX = e.vx > 0 ? e.x + e.w + 12 : e.x - 12;
    const edgeTile = SB.Collision.tileAt(edgeX, e.y + e.h + 6, level);
    if (SB.Collision.isSolid(underTile) && !SB.Collision.isSolid(edgeTile)) e.vx *= -1;
    SB.Physics.moveY(e, e.vy, level);
    if (e.grounded) e.vy = 0;
    if (e.y > level.height * level.tsize + 64) e.alive = false;
  },
  draw(e, ctx, cam) {
    const sx = cam.screenX(e.x);
    const sy = cam.screenY(e.y);
    if (!e.alive) {
      ctx.globalAlpha = Math.max(0, 1 - e.deathTimer / 30);
      ctx.fillStyle = '#FF6347';
      ctx.fillRect(sx, sy - e.deathTimer * 2, e.w, e.h / 2);
      ctx.globalAlpha = 1;
      return;
    }
    const legAnim = Math.sin(e.animT * 6) * 3;
    ctx.fillStyle = '#8B0000';
    ctx.fillRect(sx + 2, sy + 4, 28, 24);
    ctx.fillStyle = '#FF4444';
    ctx.fillRect(sx, sy, 32, 8);
    ctx.fillStyle = '#FFF';
    ctx.fillRect(sx + 6, sy + 8, 6, 6);
    ctx.fillRect(sx + 20, sy + 8, 6, 6);
    ctx.fillStyle = '#000';
    ctx.fillRect(sx + 8, sy + 10, 3, 3);
    ctx.fillRect(sx + 22, sy + 10, 3, 3);
    ctx.fillStyle = '#8B0000';
    ctx.fillRect(sx + 8, sy + 22, 6, 10 + legAnim);
    ctx.fillRect(sx + 18, sy + 22, 6, 10 - legAnim);
  }
};
window.SB = SB;
