var SB = window.SB || {};
SB.Collision = {
  aabb(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x &&
           a.y < b.y + b.h && a.y + a.h > b.y;
  },
  overlap(a, b) {
    const left = b.x + b.w - a.x;
    const right = a.x + a.w - b.x;
    const top = b.y + b.h - a.y;
    const bottom = a.y + a.h - b.y;
    const min = Math.min(left, right, top, bottom);
    if (min === left) return { dir: 'left', dist: left };
    if (min === right) return { dir: 'right', dist: right };
    if (min === top) return { dir: 'top', dist: top };
    return { dir: 'bottom', dist: bottom };
  },
  tileAt(lx, ly, level) {
    lx = Math.floor(lx / level.tsize);
    ly = Math.floor(ly / level.tsize);
    if (lx < 0 || lx >= level.width || ly < 0 || ly >= level.height) return -1;
    return level.tiles[ly * level.width + lx];
  },
  isSolid(tile) {
    return tile === 1 || tile === 2 || tile === 3;
  },
  solidAt(x, y, level) {
    return this.isSolid(this.tileAt(x, y, level));
  },
  resolveEntityTiles(entity, level) {
    const T = level.tsize;
    const cols = Math.ceil(entity.w / T);
    const rows = Math.ceil(entity.h / T);
    const ex = entity.x;
    const ey = entity.y;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const tile = this.tileAt(ex + c * T + 1, ey + r * T + 1, level);
        if (this.isSolid(tile)) return true;
      }
    }
    return false;
  },
  moveAndCollide(entity, dx, dy, level) {
    const T = level.tsize;
    entity.x += dx;
    const tileLeft = Math.floor(entity.x / T);
    const tileRight = Math.floor((entity.x + entity.w - 1) / T);
    for (let r = Math.floor(entity.y / T); r <= Math.floor((entity.y + entity.h - 1) / T); r++) {
      for (let tileX of [tileLeft, tileRight]) {
        if (tileX < 0 || tileX >= level.width || r < 0 || r >= level.height) continue;
        if (this.isSolid(level.tiles[r * level.width + tileX])) {
          if (dx > 0) entity.x = tileX * T - entity.w;
          else if (dx < 0) entity.x = (tileX + 1) * T;
          entity.collideX = true;
        }
      }
    }
    entity.y += dy;
    const tileTop = Math.floor(entity.y / T);
    const tileBottom = Math.floor((entity.y + entity.h - 1) / T);
    for (let c = Math.floor(entity.x / T); c <= Math.floor((entity.x + entity.w - 1) / T); c++) {
      for (let tileY of [tileTop, tileBottom]) {
        if (c < 0 || c >= level.width || tileY < 0 || tileY >= level.height) continue;
        if (this.isSolid(level.tiles[tileY * level.width + c])) {
          if (dy > 0) {
            entity.y = tileY * T - entity.h;
            entity.grounded = true;
          } else if (dy < 0) {
            entity.y = (tileY + 1) * T;
            entity.hitCeil = true;
          }
          entity.collideY = true;
        }
      }
    }
  }
};
window.SB = SB;
