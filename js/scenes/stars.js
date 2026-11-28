import { CONTENT } from '../data/content.js';
import { $,element } from '../utils/dom.js';
export function create(context) {
  const container=$('#star-container');const update=() => {const n=context.state.discoveredStars.size;$('#stars-progress').textContent=`${n} / 8 yıldız keşfedildi`;$('#constellation').classList.toggle('is-complete',n===8);$('#sky-surprise').hidden=n!==8;};
  return {init() {
    for(const star of CONTENT.stars) {const b=element('button','interactive-star','✦');b.type='button';b.dataset.star=star.id;b.style.left=`${star.x}%`;b.style.top=`${star.y}%`;b.setAttribute('aria-label',`${star.title} yıldızını keşfet`);b.setAttribute('aria-pressed','false');const label=element('span','star-name',star.title);label.setAttribute('aria-hidden','true');b.append(label);container.append(b);}
    container.addEventListener('click',e => {const b=e.target.closest('[data-star]');if(!b)return;const s=CONTENT.stars.find(s => s.id===b.dataset.star);const fresh=context.state.discover('stars',s.id);b.classList.add('is-discovered');b.setAttribute('aria-pressed','true');$('#star-message').textContent=s.message;update();if(fresh)context.audio.chime();});
  },enter:update,reset() {container.querySelectorAll('.interactive-star').forEach(b => {b.classList.remove('is-discovered');b.setAttribute('aria-pressed','false');});$('#star-message').textContent=CONTENT.sky.initial;update();}};
}
