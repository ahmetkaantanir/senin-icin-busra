import { butterflySvg } from './tulips.js';
import { element } from '../utils/dom.js';
import { clamp, random } from '../utils/math.js';
export class Butterflies {
  constructor(container, context, message) { this.container = container; this.context = context; this.message = message; this.items = []; this.off = null; this.pointer = {x:-1000,y:-1000}; container.addEventListener('pointermove',e => { const r=container.getBoundingClientRect(); this.pointer={x:e.clientX-r.left,y:e.clientY-r.top}; }); container.addEventListener('pointerleave',() => { this.pointer={x:-1000,y:-1000}; }); }
  start() {
    this.stop(); const {width,height}=this.container.getBoundingClientRect();
    const count=this.context.performance.profile().butterflies;
    for (let i=0;i<count;i++) { const button=element('button','butterfly'); button.type='button'; button.setAttribute('aria-label',`${i+1}. kelebeğin sürprizini keşfet`); button.append(butterflySvg()); const item={button,x:random(20,Math.max(20,width-50)),y:random(0,Math.max(0,height-70)),phase:random(0,6.28),direction:random(0,6.28),speed:random(12,25)}; button.addEventListener('click',() => { this.message(); this.context.audio.chime(); this.context.ambient.burst(); }); this.items.push(item); this.container.append(button); }
    const update=(dt,time) => { const rect=this.container.getBoundingClientRect(); for(const b of this.items) { b.direction += Math.sin(time*.7+b.phase)*dt; const dx=b.x-this.pointer.x,dy=b.y-this.pointer.y; if(Math.hypot(dx,dy)<65) b.direction=Math.atan2(dy,dx); b.x+=Math.cos(b.direction)*b.speed*dt; b.y+=(Math.sin(b.direction)*b.speed+Math.sin(time+b.phase)*8)*dt; const maxX=Math.max(0,rect.width-48),maxY=Math.max(0,rect.height-48); if(b.x<0||b.x>maxX) b.direction=Math.PI-b.direction; if(b.y<0||b.y>maxY) b.direction=-b.direction; b.x=clamp(b.x,0,maxX); b.y=clamp(b.y,0,maxY); b.button.style.transform=`translate(${b.x}px,${b.y}px) rotate(${Math.sin(time+b.phase)*12}deg)`; } };
    update(0,0); if(count) this.off=this.context.engine.add(update);
  }
  stop() { this.off?.(); this.off=null; for(const b of this.items) b.button.remove(); this.items=[]; }
}
