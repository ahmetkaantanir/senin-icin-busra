# Geliştirme

Kaynak gereksinimler [PROJECT-BRIEF.txt](./PROJECT-BRIEF.txt) dosyasına alınmıştır. Kalıcı proje kuralları [AGENTS.md](../AGENTS.md) içindedir.

- `js/app.js`: içerik bağlama, tercih/erişilebilirlik kontrolleri, olaylar ve başlangıç.
- `js/core/`: merkezi durum, sahne yönetimi, tek requestAnimationFrame motoru, ses, depolama ve performans profili.
- `js/scenes/`: ilk kullanımda yüklenen ve önbelleğe alınan yedi modül. Dinleyiciler bir kez hazırlanır; geçici callback ve efektler `exit` ile temizlenir.
- `js/effects/`: yeniden kullanılan vektörler, kelebek uçuşu, yıldız/ateş böceği Canvas, daktilo ve parametrik kalp.
- `tests/`: gerçek modüllere uygulanan matematik/durum testleri ve tarayıcı davranış testleri.

Dokümanın örnek ağacı sorumlulukları koruyarak sadeleştirildi: dokuz CSS dosyası yerine beş dosya, küçük yardımcılar tek DOM/matematik modülünde; kullanılmayan veya boş dosyalar eklenmedi. Bu bir runtime bağımlılık değişikliği değildir.

Hızlı geçişler kilitlenir; modül yükleme/başlatma hatasında önceki sahneye dönülür. Delta time 50 ms ile sınırlanır. DPR en fazla 2; başlangıç kalp sayısı telefon 350, tablet 650, masaüstü 1000; azami 1500. Ortalama 180 kare 28 ms üzerinde kalırsa kalite en az 10 saniye arayla azaltılır.

Canvas dışında etkileşimler gerçek HTML düğmeleridir. İçerik `textContent` ile yerleştirilir. CSP scriptleri aynı kökenle sınırlar; SVG ve Canvas yerleşimleri için JS ile atanan stilleri desteklemek amacıyla yalnızca `style-src` içinde `unsafe-inline` vardır. Scriptlerde inline/eval izni yoktur.

Geliştirme sunucusu yalnızca localhost dinler; çalışma alanı dışına ve noktayla başlayan dosyalara erişimi reddeder. Üretimde bu sunucu kullanılmaz.
