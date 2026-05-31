var SB = window.SB || {};
SB.Platform = {
  create(x, y, w, h, range, speed, axis) {
    return {
      type: 'platform',
      x, y, w, h,
      startX: x, startY: y,
      range: range || 96,
      speed: speed || 1.5,
      axis: axis || 'x',
      moveT: Math.random() * Math.PI * 2,
      passengers: [],
      active: true
    };
  },
  update(p, tt) {
    p.moveT += 0.02 * p.speed;
    if (p.axis === 'x') {
      p.x = p.startX + Math.sin(p.moveT) * p.range;
    } else {
      p.y = p.startY + Math.sin(p.moveT) * p.range;
    }
  }
};
window.SB = SB;
