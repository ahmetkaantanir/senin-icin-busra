import { SCENES } from '../js/config.js';
import { CONTENT } from '../js/data/content.js';
import { restoreProgress,loadProgress,saveProgress } from '../js/core/storage.js';
import { testMath } from './math.test.js';
import { testState } from './state.test.js';

export async function runAcceptance(){
  const app=window.experience,results=[],$=s=>document.querySelector(s);
  const check=(ok,name)=>{results.push({name,passed:!!ok});if(!ok)throw new Error(name);};
  const go=async id=>{await app.manager.goTo(SCENES.indexOf(id));check(!$('#scene-'+id).hidden,`${id} açılıyor`);};
  const original=app.state.reducedMotion;
  app.state.reducedMotion=true;app.performance.reducedMotion=true;app.engine.stop();app.context.ambient.refresh();
  await go('intro');app.state.reset();for(const scene of app.manager.modules.values())scene.reset?.();
  check(testMath()&&testState(),'Matematik ve benzersiz keşif birim testleri');
  check(SCENES.length===10&&document.querySelectorAll('#app > .scene').length===10,'On bölüm kaldı');
  check(document.querySelectorAll('[data-chapter]').length===10,'Menüde on bölüm');
  for(const id of ['yellow','white','bouquet','moods','wish','heart'])check(!$('#scene-'+id),`${id} kaldırıldı`);
  for(const id of SCENES)await go(id);
  check(app.state.achievements.has('infinity-garden'),'On bölüm final sürprizini açıyor');
  await go('letter');if(!app.state.letterOpened)$('#letter-seal').click();
  app.state.reducedMotion=false;app.performance.reducedMotion=false;app.engine.stop();
  function advance(){for(const callback of [...app.engine.callbacks])callback(.05,1);}
  for(let i=0;i<6;i++){
    if(i===0){$('#letter-all').click();$('#letter-all').click();}else $('#letter-page-next').click();
    const full=CONTENT.letter.pages[i].paragraphs.join('\n\n');
    check($('#letter-text').textContent.length===0,`Mektup ${i+1} boş başlıyor`);advance();
    check($('#letter-text').textContent.length>0&&$('#letter-text').textContent.length<full.length,`Mektup ${i+1} yazılıyor`);
    $('#skip-letter').click();check($('#letter-text').textContent===full,`Mektup ${i+1} tamamlanıyor`);
  }
  $('#letter-prev').click();advance();check(CONTENT.letter.pages[4].paragraphs.join('\n\n').startsWith($('#letter-text').textContent),'Mektup geriye çevrilince de yazılıyor');
  $('#letter-all').click();check($('#letter-text').textContent===CONTENT.letter.paragraphs.join('\n\n'),'Tamamını oku çalışıyor');
  app.state.reducedMotion=true;await go('book');app.state.reducedMotion=false;
  for(let i=0;i<10;i++){
    if(i===0){$('#book-next').click();$('#book-prev').click();}else $('#book-next').click();
    const text=$('.book-leaf > p[aria-hidden]'),full=CONTENT.world.fairytale[i][1];
    check(text.textContent==='',`Masal ${i+1} boş başlıyor`);advance();
    check(text.textContent.length>0&&text.textContent.length<full.length,`Masal ${i+1} yazılıyor`);
    $('#skip-book').click();check(text.textContent===full,`Masal ${i+1} tamamlanıyor`);
  }
  for(let i=0;i<8;i++){$('#book-prev').click();$('#book-next').click();}
  check(app.engine.callbacks.size===1,'Hızlı masal geçişleri tek yazım aboneliği bırakıyor');
  app.state.reducedMotion=true;app.performance.reducedMotion=true;await go('garden');check(app.engine.callbacks.size===0,'Çıkışta yazım temizleniyor');
  for(const flower of CONTENT.flowers){$(`#garden-container [data-flower="${flower.id}"]`).click();if($('#secret-dialog').open)$('#secret-close').click();}
  $('#garden-container [data-flower]').click();check(app.state.discoveredFlowers.size===24&&!$('#garden-surprise').hidden,'24 lale ve tekrarsız ilerleme korundu');
  await go('stars');for(const star of CONTENT.stars)$(`[data-star="${star.id}"]`).click();check(app.state.discoveredStars.size===13&&!$('#sky-surprise').hidden,'13 yıldız korundu');
  await go('poem');check([...document.querySelectorAll('.poem-letter')].map(n=>n.textContent).join('')==='BÜŞRA','Akrostiş korundu');
  await go('jar');const notes=new Set();for(let i=0;i<100;i++){$('#love-jar').click();notes.add($('.jar-note p').textContent);}check(notes.size===100,'Yüz özgün not korundu');
  await go('future');check(document.querySelectorAll('#future-stage [data-letter]').length===6,'Altı gelecek mektubu korundu');
  await go('finale');for(let i=SCENES.length-2;i>=0;i--){await app.manager.previous();check(app.manager.currentIndex===i,`${i+1}. bölüme geri`);}
  for(let i=1;i<SCENES.length;i++){await app.manager.next();check(app.manager.currentIndex===i,`${i+1}. bölüme ileri`);}
  const migrated={};restoreProgress(migrated,{version:2,currentScene:15,visited:[0,3,4,10,15],flowers:['flower-01'],stars:['star-01']},CONTENT,10);check(migrated.currentScene===9&&migrated.visitedScenes.size===4&&migrated.discoveredFlowers.size===1,'Eski kayıtlar bölüm adlarıyla taşınıyor');
  const loaded={};saveProgress(app.state);restoreProgress(loaded,loadProgress(),CONTENT,10);check(loaded.currentScene===9&&loaded.discoveredFlowers.size===24,'Yeni kayıt sırası korunuyor');
  await app.manager.restart();check(!app.state.discoveredFlowers.size&&!app.state.discoveredStars.size&&app.manager.currentIndex===0,'Yeniden başlatma çalışıyor');
  app.state.reducedMotion=original;app.performance.reducedMotion=original;app.context.ambient.refresh();app.manager.refresh();if(!original)app.engine.start();
  return {passed:results.length,results};
}
