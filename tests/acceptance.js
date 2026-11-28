import { testMath } from './math.test.js';
import { testState } from './state.test.js';
import { CONTENT } from '../js/data/content.js';
export async function runAcceptance() {
  const results=[];const check=(value,name) => {results.push({name,passed:!!value});if(!value)throw new Error(name);};
  const app=window.experience;if(!app)throw new Error('Uygulama hazır değil');
  results.push({name:testMath(),passed:true},{name:testState(),passed:true});
  const wait=async () => {for(let i=0;i<300;i++){if(!app.manager.isTransitioning)return;await new Promise(r=>setTimeout(r,10));}throw new Error('Geçiş zaman aşımı');};
  const click=async selector => {const b=document.querySelector(selector);if(!b||b.disabled)throw new Error(`Düğme kullanılamıyor: ${selector}`);b.click();await wait();};
  check(document.querySelectorAll('.scene').length===7,'Yedi sahne var');
  check(!app.audio.enabled&&app.audio.context===null,'Ses kullanıcı eyleminden önce başlamıyor');
  if(app.manager.currentIndex!==0)await app.manager.goTo(0);
  await click('#start-experience');check(app.manager.currentIndex===1,'Başlatma mektubu açıyor');
  await click('#letter-seal');check(app.state.letterOpened&&!document.querySelector('#letter-paper').hidden,'Mühür mektubu açıyor');
  if(!document.querySelector('#skip-letter').hidden)await click('#skip-letter');
  check(document.querySelector('#letter-text').textContent===CONTENT.letter.paragraphs.join('\n\n'),'Daktilo atlama ve Türkçe metin eksiksiz');
  await click('#letter-next');check(app.manager.currentIndex===2,'Bahçe açılıyor');
  check(document.querySelectorAll('.flower').length===9,'Dokuz SVG lale var');
  for(const f of CONTENT.flowers){await click(`[data-flower="${f.id}"]`);check(document.querySelector('#flower-message').textContent===f.message,`${f.id} doğru mesaj`);}
  await click('[data-flower="flower-01"]');check(app.state.discoveredFlowers.size===9,'Lale tekrar sayılmıyor');check(!document.querySelector('#garden-surprise').hidden,'Bahçe sürprizi açılıyor');
  await click('#scene-garden [data-next]');check(app.engine.callbacks.size===(app.state.reducedMotion?0:1),'Bahçe efektleri çıkışta temizleniyor');
  check(document.querySelectorAll('.interactive-star').length===8,'Sekiz erişilebilir yıldız var');
  for(const s of CONTENT.stars){await click(`[data-star="${s.id}"]`);check(document.querySelector('#star-message').textContent===s.message,`${s.id} doğru mesaj`);}
  await click('[data-star="star-01"]');check(app.state.discoveredStars.size===8,'Yıldız tekrar sayılmıyor');check(document.querySelector('#constellation').classList.contains('is-complete'),'Kalp takımyıldızı oluşuyor');
  await click('#scene-stars [data-next]');check([...document.querySelectorAll('.poem-letter')].map(x=>x.textContent).join('')==='BÜŞRA','Akrostiş BÜŞRA yazıyor');
  await click('#scene-poem [data-next]');check(document.querySelector('#heart-canvas').width>0,'Kalp Canvas boyutu geçerli');await click('#scatter-heart');
  await click('#scene-heart [data-next]');check(app.manager.currentIndex===6,'Final açılıyor');check([...document.querySelectorAll('#final-message p')].map(x=>x.textContent).join('')===CONTENT.finale.paragraphs.join(''),'Final metni tam');
  await click('#final-surprise');check(!document.querySelector('#surprise-message').hidden&&app.state.finalSurpriseOpened,'Final sürprizi açılıyor');
  for(let i=6;i>0;i--){await click('#previous-scene');check(app.manager.currentIndex===i-1,`${i}. sahneden geri dönüş`);}
  await app.manager.goTo(6);await click('#restart-experience');check(app.manager.currentIndex===0&&!app.state.discoveredFlowers.size&&!app.state.discoveredStars.size&&!app.state.letterOpened&&!app.state.finalSurpriseOpened,'Yeniden başlatma tüm keşifleri sıfırlıyor');
  const before=app.engine.callbacks.size;await Promise.all([app.manager.goTo(2),app.manager.goTo(3),app.manager.goTo(4)]);check(app.manager.currentIndex===2&&!app.manager.isTransitioning,'Hızlı geçişler kilitlenmiyor ve atlamıyor');await app.manager.goTo(0);check(app.engine.callbacks.size===before,'Sahne turları callback biriktirmiyor');
  check(document.documentElement.scrollWidth<=innerWidth,'Yatay taşma yok');
  return results;
}
