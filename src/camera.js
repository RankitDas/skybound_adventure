var SB = window.SB || {};
SB.Camera = {
  x: 0,
  y: 0,
  targetX: 0,
  targetY: 0,
  width: 960,
  height: 540,
  follow(target, levelWidth, levelHeight, tsize) {
    this.targetX = target.x - this.width / 2 + target.w / 2;
    this.targetY = target.y - this.height / 2 + target.h / 2;
    const maxX = levelWidth * tsize - this.width;
    const maxY = levelHeight * tsize - this.height;
    this.targetX = Math.max(0, Math.min(this.targetX, maxX));
    this.targetY = Math.max(0, Math.min(this.targetY, maxY));
    this.x += (this.targetX - this.x) * 0.1;
    this.y += (this.targetY - this.y) * 0.1;
    this.x = Math.max(0, Math.min(this.x, maxX));
    this.y = Math.max(0, Math.min(this.y, maxY));
  },
  reset() {
    this.x = 0;
    this.y = 0;
    this.targetX = 0;
    this.targetY = 0;
  },
  screenX(worldX) { return Math.round(worldX - this.x); },
  screenY(worldY) { return Math.round(worldY - this.y); }
};
window.SB = SB;
