import { CONTENT } from '../js/data/content.js';
import { SCENES } from '../js/config.js';
import { testMath } from './math.test.js';
import { testState } from './state.test.js';
import { loadPreferences,savePreferences,loadProgress,saveProgress,restoreProgress } from '../js/core/storage.js';
import { AudioManager } from '../js/core/audio-manager.js';
export async function runV2Acceptance(){
  const results=[],app=window.experience,$=s=>document.querySelector(s);const check=(value,name)=>{results.push({name,passed:!!value});if(!value)throw new Error(name);};
  if(!app)throw new Error('Uygulama hazır değil');
  const go=async id=>{check(await app.manager.goTo(SCENES.indexOf(id))||app.manager.currentIndex===SCENES.indexOf(id),`${id} açılıyor`);check(!$('#scene-'+id).hidden,`${id} görünür`);};
  const click=s=>{const b=$(s);check(b&&!b.disabled,`${s} kullanılabilir`);b.click();};
  check(testMath()&&testState(),'Matematik ve durum birim testleri');
  const originalMotion=app.state.reducedMotion;app.state.reducedMotion=true;app.engine.stop();app.context.ambient.refresh();document.documentElement.classList.add('reduced-motion');
  if(app.manager.currentIndex!==0)await app.manager.goTo(0);app.state.reset();for(const scene of app.manager.modules.values())scene.reset?.();
  check(SCENES.length===16&&document.querySelectorAll('.scene').length===16,'16 tam sahne');
  check(CONTENT.letter.pages.length===6&&CONTENT.world.fairytale.length===10,'Altı mektup ve on masal sayfası');
  check(CONTENT.moods.length===8&&CONTENT.future.length===6,'Sekiz duygu ve altı gelecek mektubu');
  for(const l of CONTENT.moods)check(l.paragraphs.join(' ').split(/\s+/).length>=200,`${l.title}: en az 200 kelime`);
  check(CONTENT.reasons.length===100&&new Set(CONTENT.reasons).size===100,'100 özgün sevgi notu');
  check(CONTENT.flowers.length===24&&new Set(CONTENT.flowers.map(f=>f.message)).size===24,'24 farklı çiçek mesajı');
  for(const [color,total] of [['yellow',8],['white',8],['pink',4],['lavender',2],['gold',1],['pearl',1]])check(CONTENT.flowers.filter(f=>f.color===color).length===total,`${color} dağılımı ${total}`);
  await go('intro');await go('letter');click('#letter-seal');check(app.state.letterOpened&&!$('#letter-paper').hidden,'Mühür açılıyor');
  for(let i=0;i<6;i++){check($('#letter-text').textContent===CONTENT.letter.pages[i].paragraphs.join('\n\n'),`${i+1}. mektup sayfası doğru`);if(i<5)click('#letter-page-next');}
  click('#letter-prev');check($('#letter-page-count').textContent==='5 / 6','Mektup geriye çevriliyor');click('#letter-all');check($('#letter-text').textContent===CONTENT.letter.paragraphs.join('\n\n'),'Mektubun tamamı okunuyor');click('#signature-secret');check($('#secret-dialog').open,'İmza sürprizi');click('#secret-close');
  await go('book');for(let i=0;i<10;i++){check($('.book-leaf h3').textContent===CONTENT.world.fairytale[i][0],`${i+1}. masal sayfası doğru`);if(i<9)click('#book-next');}click('#book-prev');click('#book-secret');check($('#secret-dialog').open,'Kitap gizli kalbi');click('#secret-close');
  await go('garden');check(document.querySelectorAll('#garden-container [data-flower]').length===24,'24 erişilebilir lale');
  for(const f of CONTENT.flowers){click(`#garden-container [data-flower="${f.id}"]`);check($('#flower-message').textContent===f.message,`${f.id} mesajı doğru`);if($('#secret-dialog').open)click('#secret-close');}
  for(let i=0;i<20;i++)$('#garden-container [data-flower]').click();check(app.state.discoveredFlowers.size===24,'Hızlı tekrar lale saymıyor');check(!$('#garden-surprise').hidden,'24 lale sürprizi');
  await go('yellow');check($('#yellow-progress').textContent==='8 / 8 çiçek keşfedildi'&&!$('#yellow-surprise').hidden,'Sarı bahçe ortak ilerleme ve güneş');
  await go('white');check($('#white-progress').textContent==='8 / 8 çiçek keşfedildi'&&!$('#white-surprise').hidden,'Beyaz bahçe ortak ilerleme ve mektup');
  await go('bouquet');click('#yellow-plus');click('#white-minus');check($('#bouquet-stage output').textContent==='6','Buket sayıları değişiyor');click('.ribbon-swatches button:nth-child(2)');check($('.ribbon-swatches button:nth-child(2)').getAttribute('aria-pressed')==='true','Kurdele seçimi');const blob=await new Promise(r=>$('#bouquet-canvas').toBlob(r));check(blob?.type==='image/png'&&blob.size>1000,'Gerçek PNG üretimi');
  await go('butterfly-letters');for(let i=0;i<6;i++){click(`.messenger:nth-child(${i+1})`);click('#butterfly-envelope');check($('#butterfly-letters-stage .discovery-message').textContent===CONTENT.world.butterflies[i][2],`${i+1}. kelebek mektubu`);}check(app.state.butterflies.size===6,'Altı kelebek keşfi');
  for(const id of ['moods','future']){await go(id);const letters=id==='moods'?CONTENT.moods:CONTENT.future;for(let i=0;i<letters.length;i++){click(`#${id}-stage [data-letter="${i}"]`);check($(`#${id}-reading .reading-text`).textContent===letters[i].paragraphs.join(''),`${id} ${i+1} tam mektup`);}}
  await go('jar');const notes=new Set();for(let i=0;i<100;i++){click('#love-jar');notes.add($('.jar-note p').textContent);}check(notes.size===100&&$('#love-jar').disabled,'100 not tekrar etmeden çekiliyor');click('#jar-again');check(app.state.jarSeen.size===1&&!$('#love-jar').disabled,'Kavanoz yeniden karışıyor');
  await go('stars');for(const star of CONTENT.stars){click(`[data-star="${star.id}"]`);check($('#star-message').textContent===star.message,`${star.id} mesajı`);}click('[data-star="star-01"]');check(app.state.discoveredStars.size===13,'Yıldız tekrar sayılmıyor');check($('#constellation').classList.contains('is-complete')&&!$('#sky-morph').hidden,'Kalp ve BÜŞRA parçacıkları');
  await go('wish');$('#wish-input').value='Test dileği';click('#wish-star');check($('#wish-input').value===''&&$('#wish-message').textContent===CONTENT.world.wish.last,'Dilek siliniyor, azaltılmış hareket mesajı');
  await go('poem');check([...document.querySelectorAll('.poem-letter')].map(n=>n.textContent).join('')==='BÜŞRA','BÜŞRA akrostiş');
  await go('heart');click('#scatter-heart');for(const shape of ['BÜŞRA','AHMET KAAN','infinity','heart']){click(`.shape-controls [data-shape="${shape}"]`);check($(`.shape-controls [data-shape="${shape}"]`).getAttribute('aria-pressed')==='true',`${shape} şekli`);}check($('#heart-canvas').width>0,'Matematiksel kalp Canvas');
  await go('finale');check($('#final-message').textContent===CONTENT.finale.paragraphs.join(''),'Tam final mektubu');click('#final-surprise');check(!$('#surprise-message').hidden,'Final sürprizi');check(app.state.visitedScenes.size===16&&app.state.achievements.has('infinity-garden'),'Bütün bölümler için sonsuzluk bahçesi');click('#moon-secret');check($('#secret-dialog').open,'Ay mektubu');click('#secret-close');
  for(let i=15;i>0;i--){await app.manager.previous();check(app.manager.currentIndex===i-1,`${i}. bölümden geri`);}
  for(let i=0;i<15;i++){await app.manager.next();check(app.manager.currentIndex===i+1,`${i}. bölümden ileri`);}
  await app.manager.restart();check(app.manager.currentIndex===0&&!app.state.letterOpened&&!app.state.discoveredFlowers.size&&!app.state.discoveredStars.size&&!app.state.jarSeen.size&&!app.state.butterflies.size,'Yeniden başlatma bütün keşifleri sıfırlıyor');
  await Promise.all([app.manager.goTo(3),app.manager.goTo(10),app.manager.goTo(15)]);check(app.manager.currentIndex===3&&!app.manager.isTransitioning,'Hızlı sahne geçişleri kilitlenmiyor');
  await go('intro');const before=app.engine.callbacks.size;for(const id of SCENES.slice(1))await go(id);await go('intro');check(app.engine.callbacks.size===before,'Sahne turları efekt biriktirmiyor');
  const get=Storage.prototype.getItem,set=Storage.prototype.setItem;try{Storage.prototype.getItem=()=>{throw new Error('blocked');};Storage.prototype.setItem=()=>{throw new Error('blocked');};check(loadPreferences().soundEnabled===false&&savePreferences(app.state)===false&&loadProgress()===null&&saveProgress(app.state)===false,'Tercih ve ilerleme depolama hatası güvenle karşılanıyor');}finally{Storage.prototype.getItem=get;Storage.prototype.setItem=set;}
  const fake={};restoreProgress(fake,{version:2,currentScene:999,flowers:['flower-01','invalid'],stars:['star-01','invalid'],visited:[0,15,-1,99],jarSeen:[0,99,100,-1],butterflies:[0,5,6]},CONTENT,16);check(fake.currentScene===0&&fake.discoveredFlowers.size===1&&fake.discoveredStars.size===1&&fake.visitedScenes.size===2&&fake.jarSeen.size===2&&fake.butterflies.size===2,'Kayıtlı ilerleme kimlikleri doğrulanıyor');
  const Audio=window.AudioContext,Webkit=window.webkitAudioContext;try{window.AudioContext=class{constructor(){throw new Error('blocked');}};window.webkitAudioContext=undefined;const audio=new AudioManager();check(await audio.enable()===false&&!audio.enabled,'Ses başlatma hatası güvenle karşılanıyor');}finally{window.AudioContext=Audio;window.webkitAudioContext=Webkit;}
  check([...document.querySelectorAll('[src],[href]')].filter(n=>n.matches('script,link,img')).every(n=>!/^\//.test(n.getAttribute('src')||n.getAttribute('href'))),'Üretim varlıkları göreli yollu');
  check(document.documentElement.scrollWidth<=innerWidth,'Yatay taşma yok');
  app.state.reducedMotion=originalMotion;document.documentElement.classList.toggle('reduced-motion',originalMotion);app.context.ambient.refresh();app.manager.refresh();if(!originalMotion)app.engine.start();
  return {passed:results.length,results};
}
export async function checkLayouts(){const app=window.experience,results=[];app.state.reducedMotion=true;app.engine.stop();app.context.ambient.refresh();for(let i=0;i<SCENES.length;i++){await app.manager.goTo(i);const scene=document.querySelector(`#scene-${SCENES[i]}`);const overflow=document.documentElement.scrollWidth>innerWidth;const undersized=[...scene.querySelectorAll('button')].filter(b=>!b.hidden&&b.getClientRects().length).filter(b=>{const r=b.getBoundingClientRect();return r.width<43.5||r.height<43.5;}).map(b=>b.id||b.className);results.push({scene:SCENES[i],width:innerWidth,overflow,undersized});}return results;}
