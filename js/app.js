import { CONTENT } from './data/content.js';
import { StateManager } from './core/state-manager.js';
import { AnimationEngine } from './core/animation-engine.js';
import { PerformanceManager } from './core/performance-manager.js';
import { AudioManager } from './core/audio-manager.js';
import { SceneManager } from './core/scene-manager.js';
import { loadPreferences,savePreferences } from './core/storage.js';
import { Ambient } from './effects/ambient.js';
import { $,reportError } from './utils/dom.js';

async function init() {
  for(const node of document.querySelectorAll('[data-text]')) {const value=node.dataset.text.split('.').reduce((obj,key) => obj?.[key],CONTENT);if(typeof value==='string')node.textContent=value;}
  const state=new StateManager(),engine=new AnimationEngine(),performanceManager=new PerformanceManager(),audio=new AudioManager();const preferences=loadPreferences();const systemMotion=matchMedia('(prefers-reduced-motion: reduce)');
  state.reducedMotion=systemMotion.matches||preferences.reducedMotion===true;
  const context={state,engine,performance:performanceManager,audio,announce:text => {$('#announcements').textContent=text;}};
  performanceManager.reducedMotion=state.reducedMotion;
  context.ambient=new Ambient($('#ambient-canvas'),context);
  const manager=new SceneManager(context);
  const save=() => savePreferences(state);
  const syncAudio=() => {state.soundEnabled=audio.enabled;$('#audio-toggle').setAttribute('aria-pressed',String(audio.enabled));$('#audio-toggle').setAttribute('aria-label',audio.enabled?'Sesi kapat':'Sesi aç');$('#audio-toggle').title=audio.enabled?'Sesi kapat':'Sesi aç';$('#audio-label').textContent=audio.enabled?'Ses açık':'Ses kapalı';};
  let audioBusy=false;
  $('#audio-toggle').addEventListener('click',async () => {if(audioBusy)return;audioBusy=true;try {await audio.toggle();syncAudio();save();if(!audio.enabled&&audio.context?.state!=='suspended')context.announce('Ses başlatılamadı. Hikâyeye sessiz devam edebilirsin.');}finally {audioBusy=false;}});
  window.addEventListener('audio-failed',syncAudio);
  const applyMotion=() => {document.documentElement.classList.toggle('reduced-motion',state.reducedMotion);performanceManager.reducedMotion=state.reducedMotion;const label=state.reducedMotion?'Animasyonları aç':'Animasyonları azalt';$('#motion-toggle').setAttribute('aria-pressed',String(state.reducedMotion));$('#motion-toggle').setAttribute('aria-label',label);$('#motion-toggle').title=label;context.ambient.refresh();manager.refresh();if(state.reducedMotion)engine.stop();else if(!document.hidden)engine.start();};
  $('#motion-toggle').addEventListener('click',() => {if(systemMotion.matches&&state.reducedMotion){context.announce('Cihazının azaltılmış hareket tercihi etkin. Hareketi açmak için cihaz ayarını değiştir.');return;}state.reducedMotion=!state.reducedMotion;applyMotion();save();});
  systemMotion.addEventListener('change',() => {state.reducedMotion=systemMotion.matches||loadPreferences().reducedMotion===true;applyMotion();});
  $('#start-experience').addEventListener('click',() => manager.next());
  document.querySelectorAll('[data-next]').forEach(b => b.addEventListener('click',() => manager.next()));
  $('#previous-scene').addEventListener('click',() => manager.previous());
  $('#restart-experience').addEventListener('click',() => manager.restart());
  document.addEventListener('visibilitychange',() => {document.body.classList.toggle('page-hidden',document.hidden);if(document.hidden)engine.stop();else if(!state.reducedMotion)engine.start();audio.setVisible(!document.hidden);});
  await manager.init();applyMotion();syncAudio();
  // Read-only inspection endpoint for browser acceptance tests. No personal data or credentials.
  window.experience={state,engine,manager,performance:performanceManager,audio,context};
}
init().catch(error => reportError('Hikâye başlatılamadı. Sayfayı yenileyerek yeniden deneyebilirsin.',error));
