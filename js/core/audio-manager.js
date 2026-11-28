// Original synthesized ambient notes. No downloaded audio, tracking, or network calls.
export class AudioManager {
  constructor() { this.enabled = false; this.context = null; this.timer = null; this.notes = [261.63,329.63,392,493.88,440,392,329.63,293.66]; this.index = 0; this.voices = new Set(); this.master = null; this.visible = true; }
  async enable() {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return false;
      if (!this.context) { this.context = new AudioContextClass(); this.master = this.context.createGain(); this.master.gain.value = .2; this.master.connect(this.context.destination); }
      await this.context.resume();
      if (this.context.state !== 'running') return false;
      this.enabled = true; this.playNext(); return true;
    } catch { this.enabled = false; return false; }
  }
  tone(frequency, duration = 2.8, volume = .22, type = 'sine') {
    if (!this.enabled || !this.visible || this.context?.state !== 'running') return;
    const oscillator = this.context.createOscillator(); const gain = this.context.createGain(); const now = this.context.currentTime;
    oscillator.type = type; oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0,now); gain.gain.linearRampToValueAtTime(volume,now+.08); gain.gain.exponentialRampToValueAtTime(.0001,now+duration);
    oscillator.connect(gain); gain.connect(this.master); oscillator.start(now); oscillator.stop(now+duration);
    this.voices.add(oscillator); oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); this.voices.delete(oscillator); };
  }
  playNext() { clearTimeout(this.timer); if (!this.enabled || !this.visible) return; this.tone(this.notes[this.index++ % this.notes.length]); if (this.index % 4 === 0) this.tone(130.81,4,.15); this.timer = setTimeout(() => this.playNext(),1900); }
  chime(kind = 'star') { this.tone(kind === 'paper' ? 174.61 : kind === 'flower' ? 523.25 : 783.99, .8, .2); }
  disable() { this.enabled = false; clearTimeout(this.timer); for (const voice of this.voices) { try { voice.stop(); } catch {} } this.voices.clear(); this.context?.suspend().catch(() => {}); }
  async toggle() { if (this.enabled) { this.disable(); return false; } return this.enable(); }
  setVisible(visible) { this.visible = visible; clearTimeout(this.timer); if (!visible) this.context?.suspend().catch(() => {}); else if (this.enabled) this.context?.resume().then(() => this.playNext()).catch(() => { this.disable(); window.dispatchEvent(new CustomEvent('audio-failed')); }); }
}
