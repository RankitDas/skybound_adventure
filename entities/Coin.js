var SB = window.SB || {};
SB.Coin = {
  create(x, y) {
    return {
      type: 'coin',
      x: x, y: y,
      w: 16, h: 24,
      collected: false,
      animT: Math.random() * Math.PI * 2,
      bobSpeed: 0.05,
      bobRange: 4
    };
  },
  update(c) {
    c.animT += c.bobSpeed;
  },
  getScreenCoords(c, cam) {
    const bobY = Math.sin(c.animT) * c.bobRange;
    return { x: cam.screenX(c.x), y: cam.screenY(c.y + bobY) };
  },
  draw(c, ctx, cam) {
    if (c.collected) return;
    const s = this.getScreenCoords(c, cam);
    const osc = 1 + Math.sin(c.animT * 3) * 0.15;
    const cw = c.w * osc;
    const ch = c.h;
    const cx = s.x + (c.w - cw) / 2;
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.ellipse(cx + cw / 2, s.y + ch / 2, cw / 2, ch / 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFA500';
    ctx.beginPath();
    ctx.ellipse(cx + cw / 2, s.y + ch / 2 - 2, cw / 4, ch / 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFF8DC';
    ctx.beginPath();
    ctx.ellipse(cx + cw / 2 - 2, s.y + ch / 2 - 3, cw / 8, ch / 6, 0, 0, Math.PI * 2);
    ctx.fill();
  }
};
window.SB = SB;
