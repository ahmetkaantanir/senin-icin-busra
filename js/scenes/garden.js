import { CONTENT } from '../data/content.js';
import { tulip } from '../effects/tulips.js';
import { Butterflies } from '../effects/butterflies.js';
import { $,element } from '../utils/dom.js';
export function create(context) {
  const garden=$('#garden-container'),message=$('#flower-message');
  const butterflies=new Butterflies($('#butterfly-container'),context,() => {message.textContent=CONTENT.garden.butterfly;});
  const update=() => { const n=context.state.discoveredFlowers.size;$('#garden-progress').textContent=`${n} / 9 çiçek keşfedildi`;$('#garden-surprise').hidden=n!==CONTENT.flowers.length; };
  return {
    init() {
      CONTENT.flowers.forEach((flower,i) => {const b=element('button','flower');b.type='button';b.dataset.flower=flower.id;b.setAttribute('aria-label',`${i+1}. lalenin mesajını keşfet`);b.setAttribute('aria-pressed','false');b.style.left=`${4+i*10.2}%`;b.style.height=`${220+(i*19)%85}px`;b.style.setProperty('--sway-duration',`${4+i*.25}s`);b.style.setProperty('--sway-delay',`${-i*.6}s`);b.append(tulip(flower.color,flower.id));garden.insertBefore(b,$('#butterfly-container'));});
      garden.addEventListener('click',e => {const b=e.target.closest('[data-flower]');if(!b)return;const f=CONTENT.flowers.find(f => f.id===b.dataset.flower);const fresh=context.state.discover('flowers',f.id);b.classList.add('is-discovered');b.setAttribute('aria-pressed','true');message.textContent=f.message;update();if(fresh){context.audio.chime('flower');context.ambient.burst();}});
      this.layout=() => {const mobile=matchMedia('(max-width: 767px)').matches;garden.querySelectorAll('.flower').forEach((b,i) => {b.style.left=mobile?`${5+(i%5)*17.5+(i>4?9:0)}%`:`${4+i*10.2}%`;b.style.bottom=mobile&&i<5?'60px':'0';b.style.height=mobile?`${170+(i*13)%50}px`:`${220+(i*19)%85}px`;b.style.zIndex=String(mobile&&i>=5?2:1);});};
      window.addEventListener('resize',() => {if(!$('#scene-garden').hidden)this.layout();});
    },
    enter() {this.layout();update();butterflies.start();}, exit() {butterflies.stop();},refresh() {this.layout();butterflies.start();},
    reset() {message.textContent=CONTENT.garden.initial;garden.querySelectorAll('.flower').forEach(b => {b.classList.remove('is-discovered');b.setAttribute('aria-pressed','false');});update();}
  };
}
