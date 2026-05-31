var SB = window.SB || {};
SB.Audio = {
  ctx: null,
  enabled: true,
  buffers: {},
  init() {
    if (this.ctx) return;
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      this.enabled = false;
    }
  },
  resume() {
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  },
  _play(freq, duration, type, vol) {
    if (!this.enabled || !this.ctx) return;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = type || 'square';
    o.frequency.setValueAtTime(freq, this.ctx.currentTime);
    g.gain.setValueAtTime(vol || 0.15, this.ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
    o.connect(g);
    g.connect(this.ctx.destination);
    o.start();
    o.stop(this.ctx.currentTime + duration);
  },
  _noise(duration, vol) {
    if (!this.enabled || !this.ctx) return;
    const bufSize = this.ctx.sampleRate * duration;
    const buf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;
    const src = this.ctx.createBufferSource();
    const g = this.ctx.createGain();
    src.buffer = buf;
    g.gain.setValueAtTime(vol || 0.1, this.ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
    src.connect(g);
    g.connect(this.ctx.destination);
    src.start();
  },
  jump() { this._play(400, 0.12, 'square', 0.12); this._play(600, 0.1, 'square', 0.08); },
  doubleJump() { this._play(500, 0.08, 'square', 0.1); this._play(700, 0.08, 'square', 0.08); this._play(900, 0.1, 'square', 0.06); },
  coin() { this._play(988, 0.06, 'square', 0.1); this._play(1319, 0.12, 'square', 0.08); },
  crystal() { this._play(784, 0.1, 'triangle', 0.12); this._play(988, 0.1, 'triangle', 0.1); this._play(1175, 0.15, 'triangle', 0.08); },
  hit() { this._noise(0.15, 0.12); this._play(150, 0.15, 'sawtooth', 0.15); },
  stomp() { this._play(300, 0.06, 'square', 0.1); this._play(200, 0.1, 'square', 0.08); },
  checkpoint() { this._play(523, 0.1, 'triangle', 0.1); this._play(659, 0.1, 'triangle', 0.1); this._play(784, 0.15, 'triangle', 0.1); },
  levelComplete() {
    [523, 659, 784, 1047].forEach((f, i) => {
      setTimeout(() => this._play(f, 0.2, 'triangle', 0.12), i * 120);
    });
  },
  victory() {
    const notes = [523, 659, 784, 1047, 784, 1047, 1319];
    notes.forEach((f, i) => {
      setTimeout(() => this._play(f, 0.2, 'triangle', 0.12), i * 150);
    });
  },
  bossHit() { this._play(150, 0.12, 'sawtooth', 0.15); this._play(100, 0.15, 'sawtooth', 0.12); },
  bossDefeat() {
    [200, 180, 150, 120, 80].forEach((f, i) => {
      setTimeout(() => this._play(f, 0.25, 'sawtooth', 0.12), i * 100);
    });
  },
  hidden() { this._play(1319, 0.08, 'sine', 0.1); this._play(1760, 0.08, 'sine', 0.1); this._play(2093, 0.12, 'sine', 0.1); },
  menuSelect() { this._play(400, 0.06, 'square', 0.06); }
};
window.SB = SB;
