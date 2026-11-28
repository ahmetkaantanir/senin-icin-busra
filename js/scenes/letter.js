import { CONTENT } from '../data/content.js';
import { typeText } from '../effects/typewriter.js';
import { $ } from '../utils/dom.js';
export function create(context) {
  let controller=null,complete=() => {};const text=CONTENT.letter.paragraphs.join('\n\n');const paper=$('#letter-paper'),seal=$('#letter-seal'),envelope=$('.envelope'),next=$('#letter-next'),skip=$('#skip-letter');
  const finish=() => {complete();skip.hidden=true;next.disabled=false;};
  const show=() => {paper.hidden=false;controller?.abort();controller=new AbortController();complete=typeText($('#letter-text'),text,{engine:context.engine,signal:controller.signal,reducedMotion:context.state.reducedMotion,speed:24,onDone:() => {skip.hidden=true;next.disabled=false;}});};
  return {
    init() { $('#letter-accessible').textContent=text;seal.addEventListener('click',() => {if(context.state.letterOpened)return;context.state.letterOpened=true;envelope.classList.add('is-open');seal.setAttribute('aria-expanded','true');seal.disabled=true;show();paper.tabIndex=-1;paper.focus({preventScroll:true});context.audio.chime('paper');});skip.addEventListener('click',finish); },
    enter() { if(context.state.letterOpened) {paper.hidden=false;$('#letter-text').textContent=text;next.disabled=false;skip.hidden=true;} },
    exit() { if(context.state.letterOpened)finish();controller?.abort(); },
    refresh() { if(context.state.reducedMotion&&context.state.letterOpened)finish(); },
    reset() {controller?.abort();envelope.classList.remove('is-open');seal.disabled=false;seal.setAttribute('aria-expanded','false');paper.hidden=true;$('#letter-text').textContent='';skip.hidden=false;next.disabled=true;}
  };
}
