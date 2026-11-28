import { CONTENT } from '../data/content.js';
export class StateManager {
  constructor() { this.soundEnabled = false; this.reducedMotion = false; this.reset(); }
  discover(kind, id) { const list = kind === 'flowers' ? CONTENT.flowers : kind === 'stars' ? CONTENT.stars : []; if (!list.some(item => item.id === id)) return false; const set = kind === 'flowers' ? this.discoveredFlowers : this.discoveredStars; const fresh = !set.has(id); set.add(id);if(fresh)this.persist?.();return fresh; }
  reset() { this.currentScene = 0; this.letterOpened = false; this.discoveredFlowers = new Set(); this.discoveredStars = new Set(); this.heartFormed = false; this.finalSurpriseOpened = false; this.completed = false; this.visitedScenes=new Set([0]);this.achievements=new Set();this.jarSeen=new Set();this.butterflies=new Set(); }
}
