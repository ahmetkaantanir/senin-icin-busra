import { WORLD } from './world.js';
import { MOOD_LETTERS, FUTURE_LETTERS } from './letters.js';
import { LOVE_REASONS } from './love-reasons.js';
export const CONTENT = {
  project: { name: 'Senin İçin, Büşra', recipient: 'Büşra', sender: 'Ahmet', language: 'tr' },
  intro: { eyebrow: 'Sadece sana ait bir hikâye', title: 'Senin İçin, Büşra', titlePrefix: 'Senin İçin,', description: 'Bazı insanlar hayatımıza gelir, bazıları ise hayatımızın anlamı olur.', button: 'Hikâyemize başla', orbit: 'biraz yıldız tozu, çokça sen.', quiet: 'Acele etme. Bu dünyanın zamanı sana ait.', signature: 'Ahmet’ten, bütün sevgisiyle.' },
  letter: {
    title: 'Sana söylemek istediklerim…', description: 'Bazı duygular bir zarfın içinde bekler. Ta ki doğru kişi dokunana kadar.', greeting: "Sevgili Büşra’m,",
    paragraphs: ['Hayatıma girdiğin günden beri sıradan anların bile ne kadar güzel olabileceğini öğrendim.', 'Bu küçük dünyayı sana olan sevgimi biraz olsun anlatabilmek için hazırladım.', 'Çünkü bazı duygular yalnızca kelimelere sığmıyor.', 'İyi ki varsın, iyi ki hayatımdasın.'], signature: 'Seni seven, Ahmet'
  },
  garden: { title: 'Senin için bir bahçe yetiştirdim…', description: 'Her çiçeğin içinde sana söylemek istediğim bir şey saklı. Dokun ve keşfet.', surprise: 'Dünyadaki bütün çiçekleri bir araya getirsem de senin gülüşün kadar güzel bir bahçe yetiştiremem.', initial: 'Her çiçeğin içinde bir parça sevgim var.', butterfly: 'Bir kelebek kadar özgür, bir çiçek kadar güzel, bir yıldız kadar eşsizsin.' },
  flowers: [
    { id: 'flower-01', color: 'pink', message: 'Gülüşün, en karanlık günümü bile aydınlatıyor.' },
    { id: 'flower-02', color: 'white', message: 'Yanında olduğumda dünya biraz daha güzel.' },
    { id: 'flower-03', color: 'yellow', message: 'İyi ki yollarımız kesişmiş.' },
    { id: 'flower-04', color: 'lavender', message: 'Seninle geçen her an benim için kıymetli.' },
    { id: 'flower-05', color: 'pink', message: 'Gözlerinde huzuru buluyorum.' },
    { id: 'flower-06', color: 'white', message: 'En güzel tesadüfüm sensin.' },
    { id: 'flower-07', color: 'yellow', message: 'Seni her geçen gün daha çok seviyorum.' },
    { id: 'flower-08', color: 'lavender', message: 'Dilerim bütün baharlarım seninle geçsin.' },
    { id: 'flower-09', color: 'pink', message: 'Bu bahçenin en güzel çiçeği sensin.' }
  ],
  sky: { title: 'Bizim gökyüzümüz', description: 'Gökyüzündeki her yıldızın bir anlamı olsaydı, benimkilerin hepsi seni anlatırdı.', initial: 'Bir yıldıza dokun; sana söyleyecekleri var.', surprise: 'Ayrı ayrı parlayan ne varsa, seninle bir bütüne dönüşüyor.' },
  stars: [
    { id: 'star-01', x: 50, y: 35, title: 'Gülüşün', message: 'Gülüşün bütün yıldızlardan daha güzel.' },
    { id: 'star-02', x: 22, y: 16, title: 'Huzur', message: 'Senin yanında huzuru buluyorum.' },
    { id: 'star-03', x: 78, y: 16, title: 'Umut', message: 'Yarınları seninle düşünmek güzel.' },
    { id: 'star-04', x: 9, y: 38, title: 'Mutluluk', message: 'Seninle her gün biraz daha güzel.' },
    { id: 'star-05', x: 91, y: 38, title: 'Özlem', message: 'Aklımın en güzel yerindesin.' },
    { id: 'star-06', x: 25, y: 65, title: 'Güven', message: 'Sevgimizi güvenle büyütmek istiyorum.' },
    { id: 'star-07', x: 75, y: 65, title: 'İyi ki', message: 'İyi ki hayatımdasın.' },
    { id: 'star-08', x: 50, y: 90, title: 'Sonsuzluk', message: 'Daha birlikte yaşayacağımız çok güzel anımız olsun.' }
  ],
  poetry: { title: 'İsminin her harfinde sen', ending: 'Beş harf, sayısız duygu, tek bir sen.' },
  poem: [
    { letter: 'B', text: 'Bir ömre sığdırmak istediğim en güzel hikâyemsin.' },
    { letter: 'Ü', text: 'Ümitlerimin en güzel yanı, yarınlarımın en özel düşüsün.' },
    { letter: 'Ş', text: 'Şu dünyada kalbimin en huzurlu yerisin.' },
    { letter: 'R', text: 'Ruhuma dokunan en güzel melodisin.' },
    { letter: 'A', text: 'Adını her düşündüğümde yeniden bahar olur içimde.' }
  ],
  heart: { title: 'Kalbimin en güzel yeri sensin', message: 'Ne kadar dağılsam da kalbimin bütün yolları yine sana çıkıyor, Büşra.' },
  finale: {
    title: 'İyi ki varsın, Büşra’m.',
    paragraphs: ["Büşra’m,", 'Sana bu küçük dünyayı hazırladım. Çünkü bazen içimdeki duyguları anlatmaya kelimeler yetmiyor.', 'Her çiçeğine sevgimden bir parça, her yıldızına seninle ilgili güzel bir düşünce, her kelebeğine seninle yaşamak istediğim güzel anları bıraktım.', 'Dilerim bu sayfaya her döndüğünde ne kadar kıymetli olduğunu hatırlarsın.', 'İyi ki hayatımdasın, iyi ki seni tanımışım.', 'Seni seviyorum.'],
    surprise: 'Bu hikâyenin sonu yok. Çünkü seninle yazmak istediğim daha çok güzel sayfam var.', signature: 'Sevgiyle hazırlandı — Ahmet’ten Büşra’ya ♡'
  }
};
CONTENT.world = WORLD;
CONTENT.moods = MOOD_LETTERS;
CONTENT.future = FUTURE_LETTERS;
CONTENT.reasons = LOVE_REASONS;
CONTENT.project.sender = 'Ahmet Kaan';
CONTENT.intro.signature = 'Ahmet Kaan’dan, bütün sevgisiyle.';
CONTENT.intro.description = 'Ahmet Kaan’ın kalbinden sana uzanan bir hikâye…';
CONTENT.letter.pages = WORLD.letterPages;
CONTENT.letter.paragraphs = WORLD.letterPages.flatMap(page => page.paragraphs);
CONTENT.letter.signature = 'Sana bütün kalbiyle, Ahmet Kaan';
CONTENT.flowers = WORLD.flowers.map(([color,message],i) => ({id:`flower-${String(i+1).padStart(2,'0')}`,color,message}));
CONTENT.stars.push(...['B','Ü','Ş','R','A'].map((title,i) => ({id:`star-${String(i+9).padStart(2,'0')}`,title,x:14+i*18,y:9,message:[ 'Bir ismin içinde açılan bütün baharlar: Büşra.', 'Ümitlerime yer açan güzel düşüncen.', 'Şefkatle birbirimize yaklaşabilme dileğim.', 'Renklerini kendi seçtiğin bir hayat hayalim.', 'Adını gökyüzüne bırakıyorum; bütün sevgimle.'][i]})));
CONTENT.sky.surprise = 'Gökyüzüne senin ismini yazabilseydim, her gece dünyanın en güzel manzarasına bakıyor olurdum.';
[[50,43],[27,27],[73,27],[12,47],[88,47],[28,70],[72,70],[50,91]].forEach(([x,y],i)=>Object.assign(CONTENT.stars[i],{x,y}));
CONTENT.finale.paragraphs = WORLD.finale;
CONTENT.finale.signature = 'Sevgiyle hazırlandı — Ahmet Kaan’dan Büşra’ya ♡';
