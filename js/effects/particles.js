import { createHeartTargets, random } from '../utils/math.js';
import { resizeCanvas, debounce } from '../utils/dom.js';
export class ParticleHeart {
  constructor(canvas,context,{finale=false}={}) { this.canvas=canvas;this.context=context;this.finale=finale;this.active=false;this.off=null;this.points=[];this.formed=false;this.scatterUntil=0;this.resize=debounce(() => { if(this.active) this.refresh(); });window.addEventListener('resize',this.resize);window.addEventListener('quality-change',() => {if(this.active)this.refresh();}); }
  start() { this.active=true;this.refresh(); }
  refresh() {
    this.off?.(); this.off=null; this.size=resizeCanvas(this.canvas);
    const fallback=this.canvas.parentElement.querySelector('.static-heart');
    if(!this.size) { this.canvas.hidden=true; if(fallback)fallback.hidden=false; return; }
    this.canvas.hidden=false; if(fallback)fallback.hidden=true;
    const {width,height}=this.size; const count=Math.min(this.finale?450:1500,this.context.performance.profile().heartParticles); const targets=createHeartTargets(count,width,height); this.formed=false;this.elapsed=0;this.scatterUntil=0;
    this.points=targets.map(p => ({x:random(0,width),y:random(0,height),tx:p.x,ty:p.y,vx:0,vy:0,r:random(.5,1.8),color:['#ffb7d5','#d6b6ff','#fff1f5','#f48fb1'][Math.floor(Math.random()*4)]}));
    if(this.context.state.reducedMotion) { for(const p of this.points) {p.x=p.tx;p.y=p.ty;} this.formed=true;this.context.state.heartFormed=true;this.draw(0,0); }
    else this.off=this.context.engine.add((dt,time) => this.draw(dt,time));
  }
  draw(dt,time) {
    if(!this.size)return;this.elapsed+=dt;const {ctx,width,height}=this.size;ctx.clearRect(0,0,width,height);
    const scattered=this.elapsed<this.scatterUntil;const easing=1-Math.exp(-2.8*dt);const beat=this.context.state.reducedMotion?1:1+Math.sin(time*2.5)*.018;
    for(const p of this.points) { if(scattered) {p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=Math.exp(-2*dt);p.vy*=Math.exp(-2*dt);} else if(dt) {p.x+=(p.tx-p.x)*easing;p.y+=(p.ty-p.y)*easing;}const x=width/2+(p.x-width/2)*beat,y=height*.45+(p.y-height*.45)*beat;ctx.fillStyle=p.color;ctx.globalAlpha=.5+p.r*.22;ctx.beginPath();ctx.arc(x,y,p.r,0,Math.PI*2);ctx.fill(); }
    ctx.globalAlpha=1;if(!scattered&&this.elapsed>2.8){this.formed=true;this.context.state.heartFormed=true;}
  }
  scatter() { if(!this.size)return;if(this.context.state.reducedMotion){this.context.announce('Kalbin bütün yolları yine Büşra’ya çıkıyor.');return;}this.scatterUntil=this.elapsed+.65;this.formed=false;this.context.state.heartFormed=false;const {width,height}=this.size;for(const p of this.points){const angle=Math.atan2(p.y-height*.45,p.x-width/2);p.vx=Math.cos(angle)*random(100,340);p.vy=Math.sin(angle)*random(100,340);} }
  stop() { this.active=false;this.off?.();this.off=null;this.resize.cancel(); }
}
