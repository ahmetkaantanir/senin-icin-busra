# Tasarım

V2, bu temel tasarımın üzerine sarı (#FFD54F) ve inci (#FFFDF2) tokenlarını ekler. Altın çağrı düğmeleri, zarf kartları, iki yüzlü masal düzeni, lale bahçesinin üç katmanı ve arşiv mektupları [world.css](../css/world.css) içinde tanımlıdır. Metinler masaüstünde geniş boşluklarla, telefonda tek sütunlu okuma yüzeyleriyle sunulur. Sarı ve beyaz laleler giriş ve finalin kimliğini paylaşır. Yüksek yoğunluklu bahçe dekoru Canvas, dokunulabilir çiçekler SVG/HTML düğmesidir. Müzik kutusunun kapağı yalnızca ses açılınca hareket eder.

Koyu gece zemini (#080611), mor atmosfer (#170D29, #35204D), yumuşak pembe (#F48FB1, #FFB7D5), inci (#FFF1F5), lavanta (#D6B6FF) ve sıcak altın (#F5D69A). Renk tokenları merkezi CSS değişkenleridir.

Karşılama ekranı asimetrik, büyük serif tipografi; sağda hilal ve ince yörüngeler, altta derinlik hissi veren laleler. Mobilde başlık ortalanır. Diğer sahneler duygusal bir ritimle ortalanır; mektup kâğıdı, keşfedilen bahçe, açık gökyüzü ve şiir farklı düzenler kullanır.

Sahne geçişleri 300 ms kararma ve 550 ms açılma; giriş bileşenleri 0,3–1,3 saniyelik kademeyle belirir. Başlatma düğmesi animasyon boyunca etkindir. Dokümandaki beş saniyeye yayılan taslak bekleme süresi daha hızlı bir giriş olarak yorumlanmıştır.

SVG çiçekler, kelebekler ve CSS zarfı, hazır görsel dosyalarının yerine ölçeklenebilir yerel çizimlerdir. Fotoğraf ve WebP dosyası gerekmiyor. Sistem serif fontları ağ/font bağımlılığını kaldırır. Efektler sakin tutulur; azaltılmış harekette sürekli Canvas döngüsü durur, kalp sabit parçacıklarla çizilir ve şiir doğrudan okunur.
