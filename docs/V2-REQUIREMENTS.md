# Senin İçin, Büşra — V2.0

Güncel kullanıcı revizyonu: Önceki 5, 6, 7, 9, 12 ve 15. bölümler kaldırılmıştır. Aktif akış artık giriş, ana mektup, masal, ana bahçe, kelebek mektupları, kavanoz, yıldızlar, akrostiş, gelecek ve final olmak üzere on bölümdür. Aşağıdaki 16 bölümlük liste önceki kapsamın kaydıdır. Ana mektup ve masalın her sayfası ileri/geri geçişte yeniden yazılır; atlama düğmeleri ve azaltılmış hareket desteği korunur. Eski ilerleme kayıtları bölüm adları üzerinden taşınır.

Kaynak: [Kapsamlı Proje Dokümanı](https://chatgpt.com/share/6b0b32a1-353c-83ed-be2e-a665f4ec7ec3). Paylaşımın son yanıtındaki 22 maddelik V2 genişletmesi, V1 ilkelerinin üzerine uygulanmıştır. Hazırlayan Ahmet Kaan, alıcı Büşra. Özel anılar ve tarihler uydurulmaz. Gelecek metinleri dilek, masal ise açıkça kurmaca olarak sunulur.

## Hikâye sırası

1. Sinematik giriş: atlanabilir beş cümle, altın BÜŞRA parçacıkları, açılan kapılar.
2. Büyük aşk mektubu: altı sayfa, tümünü okuma, yeniden okuma, UTF-8 metin indirme, imza sürprizi.
3. Masal: on sayfa, sayfa çevirme, yerel SVG illüstrasyon, küçük kalp.
4. Sonsuz lale bahçesi: 24 farklı keşif, üç derinlik katmanı, 150 Canvas dekoratif lale, parallax.
5. Sarı bahçe: sekiz ortak keşif, güneş ve özel tamamlama mesajı.
6. Beyaz bahçe: sekiz ortak keşif, ay ışığı ve özel mektup.
7. Buket: sarı/beyaz sayıları, dört kurdele, 900 × 1000 PNG indirme.
8. Kelebek mektupları: altı kolay seçilen kelebek ve açılan zarflar.
9. Duygu mektupları: sekiz ayrı 200–400 kelimelik metin.
10. Sevgi kavanozu: 100 özgün not; Fisher–Yates destesi, bitmeden tekrar yok.
11. Gökyüzü: 13 yıldız, aşamalı kalp çizgileri, Canvas piksel örneklemeli BÜŞRA.
12. Dilek: kayan yıldız, gecikmeli mesaj, kaydedilmeyen ve gönderilmeyen giriş.
13. Akrostiş: BÜŞRA, hareket olmadan da okunur.
14. Gelecek: altı ayrı dilek mektubu.
15. Parçacıklar: parametrik kalp, iki isim ve sonsuzluk; dokununca dağılıp birleşir.
16. Final: sarı/beyaz bahçe, kelebekler, AHMET KAAN → BÜŞRA → kalp → sonsuzluk, uzun final mektubu, tüm bölümlere uğrama sürprizi.

## Ortak davranış

Her bölüm ileri/geri ve bölüm menüsüyle erişilebilir; keşifler ana akışı kilitlemez. Keşifler, okunan not kimlikleri ve son bölüm cihazın LocalStorage alanında saklanır. Depolama reddedilirse bellekle devam edilir. Ses tercihi saklansa bile yeniden açılışta otomatik müzik başlamaz. Dilek içeriği hiçbir zaman saklanmaz. Yeniden başlatma keşifleri temizler, ses/hareket tercihlerini korur.

Renkler mevcut tokenlar korunarak sarı ve inci tokenlarıyla genişletilir. Görseller SVG/Canvas/CSS, sesler özgün Web Audio sentezidir. Fotoğraf, harici font, indirilen müzik, backend, analitik ve runtime bağımlılığı yoktur. Bütün üretim yolları görelidir. Yayın için ayrıca açık talimat gerekir; bu geliştirme yayına çıkmaz.

## Mimari kararlar

Önceki yedi sahnenin dosya adları ve çekirdek yöneticisi korunmuştur. Ortak bahçeler ve mektup koleksiyonları küçük fabrika modüllerini paylaşır. Yeni veri dosyaları [content.js](../js/data/content.js) üzerinden tek içerik kapısına bağlanır. Aynı 24 çiçek özel bahçelerde yeniden görünür; bunlar fazladan 16 ayrı keşif değildir. Benzersizlik Set ile sağlanır. Yüksek sayılı dekoratif çiçekler DOM yerine Canvas üzerinde çizilir.

Giriş, final ve yıldızlar ortak parçacık dönüşüm sınıfını kullanır. Matematiksel kalp korunmuştur. Hareket azaltıldığında parçacıklar hedefe doğrudan çizilir; gerçek Canvas desteği yoksa SVG/yazı alternatifi kullanılır. Tek requestAnimationFrame motoru delta-time hesaplar; çıkışta sahne abonelikleri kaldırılır. Gizlenen sayfada motor ve ses durur.

## Doğrulama

Güncel sonuçlar [test raporundadır](../tests/REPORT.md). Gerçek cihaz, Safari, Lighthouse ve fiziksel telefon performansı tarayıcı emülasyonuyla eşdeğer sayılmaz.
