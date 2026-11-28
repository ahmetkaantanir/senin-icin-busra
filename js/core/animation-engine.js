export class AnimationEngine {
  constructor() { this.callbacks = new Set(); this.running = false; this.last = null; this.frameId = null; this.loop = this.loop.bind(this); this.samples = []; this.slowFrames = 0; }
  add(callback) { this.callbacks.add(callback); return () => this.callbacks.delete(callback); }
  start() { if (this.running || document.hidden) return; this.running = true; this.last = null; this.frameId = requestAnimationFrame(this.loop); }
  loop(stamp) {
    if (!this.running) return;
    const raw = this.last === null ? 0 : (stamp - this.last) / 1000; const dt = Math.min(raw,.05); this.last = stamp;
    if (raw > 0) this.samples.push(raw);
    if (this.samples.length >= 180) { const average = this.samples.reduce((a,b) => a+b,0) / this.samples.length; this.samples.length = 0; if (average > .028) window.dispatchEvent(new CustomEvent('quality-reduce')); }
    for (const fn of this.callbacks) { try { fn(dt,stamp / 1000); } catch (error) { console.warn('Bir görsel efekt durduruldu.',error); this.callbacks.delete(fn); } }
    if (this.running) this.frameId = requestAnimationFrame(this.loop);
  }
  stop() { this.running = false; if (this.frameId !== null) cancelAnimationFrame(this.frameId); this.frameId = null; this.last = null; this.samples.length = 0; }
}
