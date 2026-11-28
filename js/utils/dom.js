import { CONFIG } from '../config.js';
export const $ = (selector, root = document) => root.querySelector(selector);
export function element(tag, className, text) { const node = document.createElement(tag); if (className) node.className = className; if (text !== undefined) node.textContent = text; return node; }
export function resizeCanvas(canvas) {
  let ctx;
  try { ctx = canvas.getContext('2d'); } catch { return null; }
  if (!ctx) return null;
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, CONFIG.maxDpr);
  canvas.width = Math.max(1, Math.round(rect.width * dpr)); canvas.height = Math.max(1, Math.round(rect.height * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, width: rect.width, height: rect.height, dpr };
}
export function debounce(fn, ms = 140) { let timer; const run = (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), ms); }; run.cancel = () => clearTimeout(timer); return run; }
export function reportError(message, error) { console.warn(message, error); const box = $('#error-message'); box.textContent = message; box.hidden = false; }
