import { resizeCanvas, debounce } from '../utils/dom.js';
import { random, clamp } from '../utils/math.js';
export class Ambient {
  constructor(canvas,context) {
    this.canvas=canvas; this.context=context; this.scene='intro'; this.off=null; this.stars=[]; this.fireflies=[]; this.sparks=[]; this.pointer={x:-1000,y:-1000}; this.time=0;
    window.addEventListener('pointermove',e => { this.pointer={x:e.clientX,y:e.clientY}; },{passive:true});
    window.addEventListener('resize',debounce(() => this.refresh()));
    window.addEventListener('quality-change',() => this.refresh()); this.refresh();
  }
  refresh() { this.off?.(); this.off=null; this.size=resizeCanvas(this.canvas); if(!this.size) return; const {width,height}=this.size; const p=this.context.performance.profile(); this.stars=Array.from({length:p.stars},() => ({x:Math.random()*width,y:Math.random()*height,r:random(.4,1.6),phase:random(0,6.28),speed:random(.3,1.1)})); this.fireflies=Array.from({length:p.fireflies},() => ({x:Math.random()*width,y:height*.3+Math.random()*height*.7,r:random(.7,2),phase:random(0,6.28),vx:random(-5,5),vy:random(-4,4)})); this.draw(0,this.time); if(!this.context.state.reducedMotion) this.off=this.context.engine.add((dt,t) => this.draw(dt,t)); }
  setScene(scene) { this.scene=scene; this.sparks.length=0; this.draw(0,this.time); }
  burst() { if(!this.size) return; const {width,height}=this.size; if(this.context.state.reducedMotion) return; for(let i=0;i<20;i++) this.sparks.push({x:width/2,y:height*.6,vx:random(-100,100),vy:random(-100,80),life:1}); if(this.sparks.length>80) this.sparks.splice(0,this.sparks.length-80); }
  draw(dt,time) {
    this.time=time; if(!this.size)return; const {ctx,width,height}=this.size; ctx.clearRect(0,0,width,height);
    for(const s of this.stars) { if(dt) { s.y+=s.speed*dt; if(s.y>height) s.y=0; } const alpha=.25+.6*(Math.sin(time*.5+s.phase)+1)/2; ctx.globalAlpha=alpha; ctx.fillStyle='#d6b6ff'; ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2); ctx.fill(); if(s.r>1.4) { ctx.globalAlpha=alpha*.35; ctx.fillRect(s.x-4,s.y-.3,8,.6); ctx.fillRect(s.x-.3,s.y-4,.6,8); } }
    if(['garden','yellow','white','finale','intro','butterfly-letters'].includes(this.scene)) {
      for(const f of this.fireflies) { if(dt) { f.x=(f.x+f.vx*dt+width)%width; f.y=(f.y+(f.vy+Math.sin(time+f.phase)*5)*dt+height)%height; const dx=f.x-this.pointer.x,dy=f.y-this.pointer.y; if(Math.hypot(dx,dy)<75) { f.x+=clamp(dx,-30,30)*dt*.4; f.y+=clamp(dy,-30,30)*dt*.4; } } ctx.globalAlpha=(.2+.8*(Math.sin(time*1.3+f.phase)+1)/2)*(this.scene==='intro'?.4:1); ctx.fillStyle='#f5d69a'; ctx.shadowColor='#f5d69a'; ctx.shadowBlur=10; ctx.beginPath(); ctx.arc(f.x,f.y,f.r,0,Math.PI*2); ctx.fill(); } ctx.shadowBlur=0;
    }
    for(let i=this.sparks.length-1;i>=0;i--) { const p=this.sparks[i]; p.life-=dt; if(p.life<=0) {this.sparks.splice(i,1);continue;} p.x+=p.vx*dt;p.y+=p.vy*dt;ctx.globalAlpha=p.life;ctx.fillStyle='#f5d69a';ctx.fillRect(p.x,p.y,2,2); }
    ctx.globalAlpha=1;
  }
}
