import { SCENES } from '../js/config.js';
export async function inspectLayouts(){
  const app=window.experience,results=[],original=app.state.reducedMotion,hadClass=document.documentElement.classList.contains('reduced-motion');
  app.state.reducedMotion=true;app.performance.reducedMotion=true;document.documentElement.classList.add('reduced-motion');app.engine.stop();app.context.ambient.refresh();
  try{for(let i=0;i<SCENES.length;i++){await app.manager.goTo(i);await new Promise(requestAnimationFrame);const scene=document.querySelector('#scene-'+SCENES[i]),small=[...scene.querySelectorAll('button')].filter(b=>b.getClientRects().length).filter(b=>{const r=b.getBoundingClientRect();return r.width<43.5||r.height<43.5;}).map(b=>b.id||b.className);results.push({scene:SCENES[i],width:innerWidth,overflow:document.documentElement.scrollWidth>innerWidth,undersized:small});}}
  finally{app.state.reducedMotion=original;app.performance.reducedMotion=original;document.documentElement.classList.toggle('reduced-motion',hadClass);app.context.ambient.refresh();app.manager.refresh();if(!original)app.engine.start();}return results;
}
