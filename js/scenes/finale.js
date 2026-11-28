import { CONTENT } from '../data/content.js';
import { ParticleHeart } from '../effects/particles.js';
import { decorateGarden } from '../effects/tulips.js';
import { Butterflies } from '../effects/butterflies.js';
import { $,element } from '../utils/dom.js';
export function create(context) {
  const heart=new ParticleHeart($('#final-heart'),context,{finale:true});let butterflies;
  return {
    init() {for(const text of CONTENT.finale.paragraphs)$('#final-message').append(element('p','',text));decorateGarden($('.finale-garden'),'final');const c=element('div','final-butterflies');c.style.cssText='position:absolute;inset:0 0 auto;height:180px;pointer-events:none';$('.finale-content').append(c);butterflies=new Butterflies(c,context,() => context.announce(CONTENT.garden.butterfly));$('#final-surprise').addEventListener('click',() => {context.state.finalSurpriseOpened=true;$('#surprise-message').hidden=false;$('#final-surprise').setAttribute('aria-expanded','true');heart.scatter();context.audio.chime();context.ambient.burst();$('#surprise-message').scrollIntoView({behavior:context.state.reducedMotion?'instant':'smooth',block:'nearest'});});},
    enter() {heart.start();butterflies.start();context.state.completed=true;},exit() {heart.stop();butterflies.stop();},refresh() {heart.refresh();butterflies.start();},
    reset() {$('#surprise-message').hidden=true;$('#final-surprise').setAttribute('aria-expanded','false');}
  };
}
