import { element } from '../utils/dom.js';
const NS = 'http://www.w3.org/2000/svg';
function svgNode(name, attrs) { const node = document.createElementNS(NS,name); for (const [key,value] of Object.entries(attrs)) node.setAttribute(key,value); return node; }
export function tulip(color = 'pink', id = 'tulip') {
  const colors = { pink: 'var(--color-primary)', white: 'var(--color-pearl)', yellow: 'var(--color-yellow)', lavender: 'var(--color-lavender)',gold:'var(--color-gold)',pearl:'var(--color-pearl)' };
  const svg = svgNode('svg',{ viewBox:'0 0 100 300', 'aria-hidden':'true', focusable:'false' });
  const defs = svgNode('defs',{}); const grad = svgNode('linearGradient',{id:`${id}-petal`,x1:'0',y1:'0',x2:'1',y2:'1'}); grad.append(svgNode('stop',{offset:'0','stop-color':colors[color]}),svgNode('stop',{offset:'1','stop-color':'var(--color-purple)'})); defs.append(grad); svg.append(defs);
  svg.append(svgNode('path',{d:'M50 292 Q45 180 53 97',fill:'none',stroke:'var(--color-stem)','stroke-width':'3'}));
  svg.append(svgNode('path',{d:'M49 260 Q8 235 14 161 Q54 192 49 260Z',fill:'var(--color-leaf-dark)',stroke:'var(--color-stem)','stroke-width':'.7'}));
  svg.append(svgNode('path',{d:'M49 279 Q90 236 87 190 Q49 218 49 279Z',fill:'var(--color-leaf-dark)',stroke:'var(--color-stem)','stroke-width':'.7'}));
  svg.append(svgNode('path',{class:'tulip-outer',d:'M51 110 C18 111 15 62 24 31 Q40 39 51 65 Q63 40 78 31 C86 74 82 107 51 110Z',fill:`url(#${id}-petal)`}));
  svg.append(svgNode('path',{d:'M51 110 Q29 77 51 23 Q75 75 51 110Z',fill:colors[color],opacity:'.8'}));
  svg.append(svgNode('path',{d:'M25 38 Q23 87 50 107 M77 38 Q80 88 52 108',fill:'none',stroke:'var(--color-primary-light)','stroke-width':'.8',opacity:'.5'}));
  return svg;
}
export function decorateGarden(container, prefix) {
  if (container.children.length) return;
  for (let i=0;i<15;i++) { const node=element('div','decorative-tulip'); node.style.left=`${i*7-4}%`; node.style.width=`${65+(i*31)%80}px`; node.style.bottom=`${-80+(i*17)%70}px`; node.style.rotate=`${(i%3-1)*10}deg`; node.append(tulip(i<8?'yellow':'white',`${prefix}-${i}`)); container.append(node); }
}
export function butterflySvg() {
  const svg = svgNode('svg',{viewBox:'0 0 48 48','aria-hidden':'true'});
  const wings=svgNode('g',{class:'wing',fill:'currentColor'});
  wings.append(svgNode('path',{d:'M24 26C-5 22 4-2 19 15L24 24C52-5 59 26 28 28C50 45 31 49 25 31C18 48 0 40 21 28Z'}));
  svg.append(wings,svgNode('path',{d:'M23 19 25 34',stroke:'var(--color-text)','stroke-width':'1.5'})); return svg;
}
