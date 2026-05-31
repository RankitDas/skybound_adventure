var SB = window.SB || {};
SB.Crystal = {
  create(x, y) {
    return {
      type: 'crystal',
      x: x, y: y,
      w: 20, h: 28,
      collected: false,
      animT: Math.random() * Math.PI * 2,
      glowPhase: 0
    };
  },
  update(c) {
    c.animT += 0.04;
    c.glowPhase = Math.sin(c.animT) * 0.3 + 0.7;
  },
  draw(c, ctx, cam) {
    if (c.collected) return;
    const sx = cam.screenX(c.x);
    const sy = cam.screenY(c.y);
    const bob = Math.sin(c.animT) * 3;
    const cx = sx + c.w / 2;
    const cy = sy + bob + c.h / 2;
    ctx.save();
    ctx.globalAlpha = c.glowPhase;
    ctx.shadowColor = '#00FFFF';
    ctx.shadowBlur = 15;
    ctx.fillStyle = '#00CED1';
    ctx.beginPath();
    ctx.moveTo(cx, cy - c.h / 2);
    ctx.lineTo(cx + c.w / 2, cy);
    ctx.lineTo(cx, cy + c.h / 2);
    ctx.lineTo(cx - c.w / 2, cy);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#E0FFFF';
    ctx.beginPath();
    ctx.moveTo(cx, cy - c.h / 3);
    ctx.lineTo(cx + c.w / 4, cy);
    ctx.lineTo(cx, cy + c.h / 3);
    ctx.lineTo(cx - c.w / 4, cy);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
};
window.SB = SB;
