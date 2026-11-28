import { CONFIG, SCENES } from '../config.js';
import { $, element, reportError } from '../utils/dom.js';
export class SceneManager {
  constructor(context) { this.context = context; this.currentIndex = 0; this.isTransitioning = false; this.modules = new Map(); this.failedLoads = new Map(); this.scenes = SCENES.map(id => $(`#scene-${id}`)); this.dots = SCENES.map(() => element('i')); $('#scene-dots').append(...this.dots); this.updateProgress(); }
  async load(index) {
    if (!this.modules.has(index)) {
      const attempt=this.failedLoads.get(index)||0;
      try {
        // Browsers cache failed module fetches; a retry needs a fresh URL.
        const module=await import(`../scenes/${SCENES[index]}.js${attempt?`?retry=${attempt}`:''}`);
        const scene=module.create(this.context);scene.init?.();this.modules.set(index,scene);this.failedLoads.delete(index);
      } catch(error) {this.failedLoads.set(index,attempt+1);throw error;}
    }
    return this.modules.get(index);
  }
  async init() { const scene = await this.load(0); await scene.enter?.(); }
  async fade(node, from, to, duration) { if (this.context.state.reducedMotion || !node.animate) return; try { await node.animate([{opacity:from},{opacity:to}],{duration,easing:'ease-in-out'}).finished; } catch { /* Animation cancellation must not lock navigation. */ } }
  async goTo(index) {
    if (this.isTransitioning || !Number.isInteger(index) || index < 0 || index >= this.scenes.length || index === this.currentIndex) return false;
    this.isTransitioning = true; document.body.setAttribute('aria-busy','true');
    const oldIndex = this.currentIndex; const current = this.scenes[oldIndex]; const next = this.scenes[index]; let switched = false;
    try {
      const target = await this.load(index);
      await this.fade(current,1,0,oldIndex===0?900:CONFIG.transitionOut);
      await this.modules.get(oldIndex)?.exit?.(); current.hidden = true; current.classList.remove('scene--active');
      next.hidden = false; next.classList.add('scene--active'); this.currentIndex = index; this.context.state.currentScene = index; switched = true;
      this.context.ambient.setScene(SCENES[index]); window.scrollTo({top:0,behavior:'instant'});
      this.context.audio.setScene?.(SCENES[index]);
      await target.enter?.();this.context.state.visitedScenes.add(index);this.updateProgress();this.context.state.persist?.();
      await this.fade(next,0,1,CONFIG.transitionIn);
      const title = $('h1,h2',next); title.tabIndex = -1; title.focus({preventScroll:true});
      $('#announcements').textContent = `${index+1}. sahne: ${title.textContent}`;
      $('#error-message').hidden = true; return true;
    } catch (error) {
      if (switched) { await this.modules.get(index)?.exit?.(); next.hidden = true; next.classList.remove('scene--active'); current.hidden = false; current.classList.add('scene--active'); this.currentIndex = oldIndex; this.context.state.currentScene = oldIndex; this.context.ambient.setScene(SCENES[oldIndex]); try { await this.modules.get(oldIndex)?.enter?.(); } catch {} this.updateProgress(); }
      reportError('Bu sahne yüklenemedi. Devam düğmesine dokunarak yeniden deneyebilirsin.',error); return false;
    } finally { this.isTransitioning = false; document.body.removeAttribute('aria-busy'); }
  }
  next() { return this.goTo(this.currentIndex+1); }
  previous() { return this.goTo(this.currentIndex-1); }
  updateProgress() { $('#scene-navigation').hidden = this.currentIndex === 0; $('#experience-progress').value = this.currentIndex+1; $('#scene-counter').textContent = `${String(this.currentIndex+1).padStart(2,'0')} / ${SCENES.length}`;$('#next-scene').hidden=this.currentIndex===SCENES.length-1;this.dots.forEach((dot,i) => dot.classList.toggle('active',i === this.currentIndex));document.querySelectorAll('[data-chapter]').forEach((b,i)=>{b.setAttribute('aria-current',i===this.currentIndex?'step':'false');b.classList.toggle('visited',this.context.state.visitedScenes.has(i));}); }
  refresh() { this.modules.get(this.currentIndex)?.refresh?.(); }
  async restart() { if (this.isTransitioning) return; const moved = await this.goTo(0); if (!moved) return; this.context.state.reset(); for (const scene of this.modules.values()) scene.reset?.();await this.modules.get(0)?.enter?.();$('#resume-experience')?.remove();this.context.state.persist?.();this.updateProgress(); }
}
