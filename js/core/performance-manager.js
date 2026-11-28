export class PerformanceManager {
  constructor() { this.factor = 1; this.lastChange = 0; this.reducedMotion = false; window.addEventListener('quality-reduce', () => { if (performance.now() - this.lastChange < 10000 || this.factor <= .35) return; this.factor *= .75; this.lastChange = performance.now(); window.dispatchEvent(new CustomEvent('quality-change')); }); }
  profile() {
    const small = matchMedia('(max-width: 767px)').matches;
    const low = navigator.deviceMemory && navigator.deviceMemory <= 4;
    if (this.reducedMotion) return { butterflies: 0, fireflies: 0, stars: 80, heartParticles: 150 };
    const tablet = window.innerWidth < 1024;
    return { butterflies: small || low ? 3 : tablet ? 5 : 8, fireflies: Math.round((small || low ? 20 : tablet ? 35 : 60)*this.factor), stars: Math.round((small ? 100 : 210)*this.factor), heartParticles: Math.round((small || low ? 350 : tablet ? 650 : 1000)*this.factor) };
  }
}
