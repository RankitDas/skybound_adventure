var SB = window.SB || {};
SB.Input = {
  keys: {},
  justPressed: {},
  _previous: {},
  _initDone: false,
  init() {
    if (this._initDone) return;
    this._initDone = true;
    document.addEventListener('keydown', (e) => {
      if (!this.keys[e.code]) this.justPressed[e.code] = true;
      this.keys[e.code] = true;
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        e.preventDefault();
      }
    });
    document.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
    });
    document.addEventListener('mousemove', (e) => {
      const rect = document.getElementById('gameCanvas').getBoundingClientRect();
      this.keys.mouseX = (e.clientX - rect.left) * (960 / rect.width);
      this.keys.mouseY = (e.clientY - rect.top) * (540 / rect.height);
    });
    document.addEventListener('click', (e) => {
      this.justPressed['mouse'] = true;
    });
    window.addEventListener('blur', () => {
      this.keys = {};
    });
  },
  update() {
    this.justPressed = {};
    for (const k in this.keys) {
      if (this.keys[k] && !this._previous[k]) {
        this.justPressed[k] = true;
      }
    }
    this._previous = { ...this.keys };
  },
  isDown(code) { return !!this.keys[code]; },
  isPressed(code) { return !!this.justPressed[code]; },
  left() { return this.isDown('KeyA') || this.isDown('ArrowLeft'); },
  right() { return this.isDown('KeyD') || this.isDown('ArrowRight'); },
  jump() { return this.isPressed('Space') || this.isPressed('ArrowUp') || this.isPressed('KeyW'); },
  jumpHeld() { return this.isDown('Space') || this.isDown('ArrowUp') || this.isDown('KeyW'); },
  pause() { return this.isPressed('Escape') || this.isPressed('KeyP'); }
};
window.SB = SB;
