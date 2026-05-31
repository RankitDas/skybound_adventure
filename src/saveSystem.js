var SB = window.SB || {};
SB.SaveSystem = {
  KEY: 'skybound_save',
  save(data) {
    try {
      const existing = this.load();
      const merged = { ...existing, ...data };
      localStorage.setItem(this.KEY, JSON.stringify(merged));
      return true;
    } catch (e) {
      console.warn('Save failed:', e);
      return false;
    }
  },
  load() {
    try {
      const raw = localStorage.getItem(this.KEY);
      return raw ? JSON.parse(raw) : this.defaults();
    } catch (e) {
      return this.defaults();
    }
  },
  defaults() {
    return { highScore: 0, completedLevels: [], settings: { sfx: true, music: true } };
  },
  reset() {
    localStorage.removeItem(this.KEY);
  },
  getHighScore() { return this.load().highScore || 0; },
  setHighScore(score) { this.save({ highScore: Math.max(score, this.getHighScore()) }); },
  isLevelCompleted(id) { return (this.load().completedLevels || []).includes(id); },
  completeLevel(id) {
    const data = this.load();
    const completed = data.completedLevels || [];
    if (!completed.includes(id)) { completed.push(id); }
    this.save({ completedLevels: completed });
  },
  getSettings() { return this.load().settings; },
  updateSettings(s) { this.save({ settings: { ...this.load().settings, ...s } }); }
};
window.SB = SB;
