import { CONFIG } from '../config.js';
export function loadPreferences() {
  try { const d = JSON.parse(localStorage.getItem(CONFIG.storageKey) || '{}'); return { reducedMotion: typeof d?.reducedMotion === 'boolean' ? d.reducedMotion : null, soundEnabled: d?.soundEnabled === true }; }
  catch { return { reducedMotion: null, soundEnabled: false }; }
}
export function savePreferences(p) { try { localStorage.setItem(CONFIG.storageKey, JSON.stringify({ reducedMotion: !!p.reducedMotion, soundEnabled: !!p.soundEnabled })); return true; } catch { return false; } }
