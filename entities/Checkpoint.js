var SB = window.SB || {};
SB.Checkpoint = {
  create(x, y) {
    return {
      type: 'checkpoint',
      x: x, y: y,
      w: 16, h: 48,
      activated: false,
      flagT: 0
    };
  },
  check(c, player) {
    if (!c.activated && SB.Collision.aabb(player, c)) {
      c.activated = true;
      return true;
    }
    return false;
  },
  draw(c, ctx, cam) {
    const sx = cam.screenX(c.x);
    const sy = cam.screenY(c.y);
    ctx.fillStyle = '#888';
    ctx.fillRect(sx + 6, sy + 12, 4, 36);
    ctx.fillStyle = c.activated ? '#00FF00' : '#FF4444';
    ctx.beginPath();
    ctx.moveTo(sx + 10, sy + 4);
    ctx.lineTo(sx + 10, sy + 18);
    ctx.lineTo(sx + 22, sy + 12);
    ctx.closePath();
    ctx.fill();
    if (c.activated) {
      ctx.fillStyle = 'rgba(0,255,0,0.15)';
      ctx.fillRect(sx, sy + 4, 24, 44);
    }
  }
};
window.SB = SB;
