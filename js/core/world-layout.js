import { CONTENT } from '../data/content.js';
import { SCENES,LEGACY_SCENES } from '../config.js';
import { element, $ } from '../utils/dom.js';
export function node(tag, cls='', text='', attrs={}) {const n=element(tag,cls,text);for(const [key,value] of Object.entries(attrs))n.setAttribute(key,value);return n;}
export const button=(text,id='',cls='button button-secondary')=>node('button',cls,text,{type:'button',...(id?{id}:{})});
export function showSecret(text) {$('#secret-text').textContent=text;$('#secret-dialog').showModal();}
export function mountWorld() {
  const names={book:['BİR MASALIN SAYFALARI','Bir prenses ve onu seven bir adamın hikâyesi','Gerçek anılardan değil, sana ayırdığım hayallerden yazıldı.'],yellow:['GÜNEŞTEN SANA BİR PARÇA',CONTENT.world.yellow.title,CONTENT.world.yellow.description],white:['AY IŞIĞINDAN MEKTUPLAR',CONTENT.world.white.title,CONTENT.world.white.description],bouquet:['RENKLERİNİ SEN SEÇ','Büşra’nın özel buketi','Sarıdan bir sıcaklık, beyazdan bir huzur. Kendi baharını hazırla.'],'butterfly-letters':['KÂĞITTAN KANATLAR','Kelebeklerin taşıdığı mektuplar','Bir kelebeğe dokun. Sana bıraktığı zarfı aç.'],moods:['NE ZAMAN İHTİYACIN OLURSA','Kalbimden sana mektuplar','Bugün hangi mektuba ihtiyacın varsa onu aç.'],jar:['HER DEFASINDA YENİ BİR SEBEP','Seni sevmemin 100 nedeni','Bir kavanoz dolusu küçük kâğıt. Her birinde başka bir duygu.'],wish:['GÖKYÜZÜNE BIRAK',CONTENT.world.wish.title,CONTENT.world.wish.description],future:['HENÜZ YAZILMAMIŞ SAYFALAR','Seninle daha yaşamadığımız güzel günlere…','Bunlar verilmiş sözler değil; kalbimden geçen dilekler.']};
  for(const [id,[eyebrow,title,description]] of Object.entries(names)) {if(!SCENES.includes(id))continue;const section=node('section',`scene ${id}-scene`,'',{id:`scene-${id}`,'aria-labelledby':`${id}-title`,hidden:''});const content=node('div','scene-content wide');content.append(node('p','eyebrow',eyebrow),node('h2','',title,{id:`${id}-title`}),node('p','scene-description',description),node('div','world-stage','',{id:`${id}-stage`}));const next=button('Hikâyeye devam et','','button button-primary');next.dataset.next='';content.append(next);section.append(content);$('#app').append(section);}
  document.querySelectorAll('#app > .scene').forEach(scene=>{if(!SCENES.includes(scene.id.replace('scene-','')))scene.remove();});
  for(const id of SCENES)$('#app').append($(`#scene-${id}`));
  $('#experience-progress').max=SCENES.length;$('.bottom-caption').textContent='ON BÖLÜM · TEK BİR SEN';
  $('#letter-next').disabled=false;$('#letter-next').textContent='Masalın sayfalarını aç';$('#scene-garden [data-next]').textContent='Kelebeklerin mektuplarını keşfet';$('#scene-stars [data-next]').textContent='İsminin her harfinde sen';$('#scene-poem [data-next]').textContent='Henüz yaşamadığımız güzel günlere';
  $('#letter-seal').textContent='AK ♡ B';$('.envelope-note').textContent='Ahmet Kaan’dan Büşra’ya';
  const chapters=button('Bölümler','chapters-toggle','icon-button');chapters.setAttribute('aria-expanded','false');chapters.setAttribute('aria-controls','chapter-menu');$('.experience-controls').prepend(chapters);
  const menu=node('nav','chapter-menu','',{id:'chapter-menu','aria-label':'Hikâyenin bölümleri',hidden:''});const heading=node('div','menu-heading');heading.append(node('p','eyebrow','SANA AİT BİR DÜNYA'),button('Kapat','chapters-close','text-button'));menu.append(heading);
  SCENES.forEach((id,i)=>{const title=CONTENT.world.chapters[LEGACY_SCENES.indexOf(id)];const b=button('','','chapter-link');b.dataset.chapter=i;b.append(node('span','chapter-number',String(i+1).padStart(2,'0')),node('span','',title));menu.append(b);});document.body.append(menu);
  $('#scene-navigation').append(button('Sonraki bölüm','next-scene','text-button'));
  const moon=button('☾','moon-secret','icon-button');moon.setAttribute('aria-label','Ayın iyi geceler mektubunu aç');$('.experience-controls').append(moon);
  const dialog=node('dialog','secret-dialog','',{id:'secret-dialog','aria-labelledby':'secret-title'});dialog.append(node('p','eyebrow','KÜÇÜK BİR SIR'),node('h2','','Sana sakladım',{id:'secret-title'}),node('p','reading-text','',{id:'secret-text'}),button('Kalbimde kalsın','secret-close'));document.body.append(dialog);
  moon.addEventListener('click',()=>showSecret(CONTENT.world.secrets.moon));$('#secret-close').addEventListener('click',()=>dialog.close());
  const signature=button(CONTENT.letter.signature,'signature-secret','signature text-button');$('.signature').replaceWith(signature);signature.addEventListener('click',()=>showSecret(CONTENT.world.secrets.signature));
  $('.final-signature').before(node('p','world-quote',CONTENT.world.slogan));
  const musicBox=node('span','music-box','',{'aria-hidden':'true'});musicBox.append(node('i','music-box-lid'),node('i','music-box-base'),node('i','music-box-note','♪'));$('.sound-bars').replaceWith(musicBox);
}
