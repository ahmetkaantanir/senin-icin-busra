export function typeText(node, text, { engine, speed = 24, signal, reducedMotion = false, onDone = () => {} } = {}) {
  const characters = typeof Intl.Segmenter === 'function' ? Array.from(new Intl.Segmenter('tr',{granularity:'grapheme'}).segment(text),x => x.segment) : Array.from(text);
  let unsubscribe = () => {}; let finished = false; let elapsed = 0; let index = 0;
  const complete = () => { if (finished) return; finished = true; unsubscribe(); node.textContent = text; onDone(); };
  node.textContent = '';
  if (reducedMotion || signal?.aborted) { complete(); return complete; }
  unsubscribe = engine.add(dt => { if (signal?.aborted) { unsubscribe(); return; } elapsed += dt*1000; const count = Math.min(characters.length,Math.floor(elapsed/speed)); if (count !== index) { index = count; node.textContent = characters.slice(0,index).join(''); } if (index >= characters.length) complete(); });
  signal?.addEventListener('abort',unsubscribe,{once:true}); return complete;
}
