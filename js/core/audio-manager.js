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
  tone(frequency, duration = 2.8, volume = .22, type = 'sine', delay = 0) {
    if (!this.enabled || !this.visible || this.context?.state !== 'running') return;
    const oscillator = this.context.createOscillator(); const gain = this.context.createGain(); const now = this.context.currentTime+delay;
    oscillator.type = type; oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0,now); gain.gain.linearRampToValueAtTime(volume,now+.08); gain.gain.exponentialRampToValueAtTime(.0001,now+duration);
    oscillator.connect(gain); gain.connect(this.master); oscillator.start(now); oscillator.stop(now+duration);
    this.voices.add(oscillator); oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); this.voices.delete(oscillator); };
  }
  playNext() {clearTimeout(this.timer);if(!this.enabled||!this.visible)return;this.tone(this.notes[this.index++%this.notes.length],2.8,.16,'sine');if(this.index%4===0)this.tone(130.81,4,.10);if(this.scene==='yellow'){this.tone(1567.98,.28,.045,'sine',.3);this.tone(2093,.24,.035,'sine',.55);}if(this.scene==='white')this.wind();if(this.scene==='heart'){this.tone(65.41,.2,.16,'sine');this.tone(65.41,.18,.10,'sine',.28);}this.timer=setTimeout(()=>this.playNext(),this.scene==='white'?3000:1900);}
  wind(){if(!this.enabled||!this.visible||!this.context)return;const ctx=this.context;if(!this.windBuffer){this.windBuffer=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*2),ctx.sampleRate);const data=this.windBuffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*.2;}const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();source.buffer=this.windBuffer;filter.type='lowpass';filter.frequency.value=600;gain.gain.setValueAtTime(0,ctx.currentTime);gain.gain.linearRampToValueAtTime(.08,ctx.currentTime+.5);gain.gain.linearRampToValueAtTime(0,ctx.currentTime+2);source.connect(filter);filter.connect(gain);gain.connect(this.master);this.voices.add(source);source.onended=()=>{source.disconnect();filter.disconnect();gain.disconnect();this.voices.delete(source);};source.start();}
  chime(kind = 'star') { this.tone(kind === 'paper' ? 174.61 : kind === 'flower' ? 523.25 : 783.99, .8, .2); }
  setScene(scene) {this.scene=scene;const scales={intro:[261.63,329.63,392,493.88],letter:[220,261.63,329.63,392],yellow:[523.25,659.25,783.99,1046.5],white:[174.61,220,261.63,349.23],stars:[392,587.33,783.99,987.77],heart:[130.81,196,261.63,329.63],finale:[261.63,392,493.88,659.25]};this.notes=scales[scene]||scales.intro;this.index=0;}
  disable() { this.enabled = false; clearTimeout(this.timer); for (const voice of this.voices) { try { voice.stop(); } catch {} } this.voices.clear(); this.context?.suspend().catch(() => {}); }
  async toggle() { if (this.enabled) { this.disable(); return false; } return this.enable(); }
  setVisible(visible) { this.visible = visible; clearTimeout(this.timer); if (!visible) this.context?.suspend().catch(() => {}); else if (this.enabled) this.context?.resume().then(() => this.playNext()).catch(() => { this.disable(); window.dispatchEvent(new CustomEvent('audio-failed')); }); }
}
