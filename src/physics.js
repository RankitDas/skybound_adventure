var SB = window.SB || {};
SB.Physics = {
  gravity: 0.55,
  maxFall: 14,
  moveX(entity, dx, level) {
    entity.collideX = false;
    if (dx === 0) return;
    const step = dx > 0 ? 1 : -1;
    let remaining = Math.abs(dx);
    while (remaining > 0) {
      const move = Math.min(remaining, 4);
      SB.Collision.moveAndCollide(entity, step * move, 0, level);
      if (entity.collideX) break;
      remaining -= move;
    }
  },
  moveY(entity, dy, level) {
    entity.collideY = false;
    entity.grounded = false;
    entity.hitCeil = false;
    if (dy === 0) {
      SB.Collision.moveAndCollide(entity, 0, 1, level);
      return;
    }
    const step = dy > 0 ? 1 : -1;
    let remaining = Math.abs(dy);
    while (remaining > 0) {
      const move = Math.min(remaining, 4);
      SB.Collision.moveAndCollide(entity, 0, step * move, level);
      if (entity.collideY) break;
      remaining -= move;
    }
  },
  applyGravity(entity) {
    entity.vy += this.gravity;
    if (entity.vy > this.maxFall) entity.vy = this.maxFall;
  },
  move(entity, level) {
    this.moveX(entity, entity.vx, level);
    this.applyGravity(entity);
    this.moveY(entity, entity.vy, level);
  }
};
window.SB = SB;
