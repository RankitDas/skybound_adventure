var SB = window.SB || {};
SB.Engine = {
  lastTime: 0,
  accumulator: 0,
  step: 1000 / 60,
  running: false,
  raf: null,
  start(gameUpdate, gameRender) {
    if (this.running) return;
    this.running = true;
    this.lastTime = performance.now();
    this.accumulator = 0;
    this.update = gameUpdate;
    this.render = gameRender;
    this._loop(performance.now());
  },
  stop() {
    this.running = false;
    if (this.raf) {
      cancelAnimationFrame(this.raf);
      this.raf = null;
    }
  },
  _loop(time) {
    if (!this.running) return;
    this.raf = requestAnimationFrame((t) => this._loop(t));
    const dt = Math.min(time - this.lastTime, 100);
    this.lastTime = time;
    this.accumulator += dt;
    while (this.accumulator >= this.step) {
      this.accumulator -= this.step;
      SB.Input.update();
      if (this.update) this.update();
    }
    if (this.render) this.render();
  }
};
window.SB = SB;
