# Kabul testleri

2026-11-28: Yerel entegre Chromium tarayıcısında uygulanmıştır. İşaretler gerçek cihaz/Safari sertifikasyonu anlamına gelmez. Görsel animasyonlar kod ve tarayıcı davranışıyla, düzenler DOM ölçümüyle kontrol edilmiştir. Ayrıntılı kanıt ve sınırlar [REPORT.md](./REPORT.md) içindedir.


## Temel uygulama

- [x] 1. Site yerel HTTP sunucusunda açılıyor.
- [x] 2. JavaScript modüllerinin tamamı yükleniyor.
- [x] 3. Tarayıcı konsolunda yakalanmamış hata bulunmuyor.
- [x] 4. Yedi sahnenin tamamı mevcut.
- [x] 5. Bütün ileri ve geri geçişler çalışıyor.
- [x] 6. Hızlı tıklamalar sahne sistemini bozmuyor.

## Karşılama ve aşk mektubu

- [x] 7. Yıldızlı karşılama animasyonu düzgün çalışıyor.
- [x] 8. Başlatma butonu doğru sahneyi açıyor.
- [x] 9. Zarfın mührü tıklanabiliyor.
- [x] 10. Mektup zarfın içerisinden animasyonla çıkıyor.
- [x] 11. Daktilo efekti Türkçe karakterleri doğru gösteriyor.
- [x] 12. Mektup animasyonu atlanabiliyor.

## Lale bahçesi

- [x] 13. Dokuz lalenin tamamı görüntüleniyor.
- [x] 14. Her lale benzersiz bir mesaj gösteriyor.
- [x] 15. Aynı lale tekrar sayılmıyor.
- [x] 16. Dokuz keşif sonunda sürpriz açılıyor.
- [x] 17. Kelebekler ve ateş böcekleri düzgün hareket ediyor.
- [x] 18. Efektler çiçeklere dokunmayı engellemiyor.

## Yıldızlar ve şiir

- [x] 19. Sekiz keşfedilebilir yıldız mevcut.
- [x] 20. Her yıldız doğru mesajı açıyor.
- [x] 21. Tekrarlanan yıldız tıklamaları sayılmıyor.
- [x] 22. Sekiz yıldız sonunda kalp takımyıldızı oluşuyor.
- [x] 23. Akrostiş doğru biçimde BÜŞRA yazıyor.
- [x] 24. Şiir animasyonsuz olarak da okunabiliyor.

## Kalp ve final

- [x] 25. Parçacıklar matematiksel kalp biçimini oluşturuyor.
- [x] 26. Kalbe dokununca parçacık etkileşimi çalışıyor.
- [x] 27. Kalp ekran boyutuna göre yeniden ölçekleniyor.
- [x] 28. Final mesajının tamamı okunabiliyor.
- [x] 29. Son gizli sürpriz açılıyor.
- [x] 30. Yeniden başlatma keşifleri sıfırlıyor.

## Mobil ve erişilebilirlik

- [x] 31. 320 piksel ekranda yatay taşma bulunmuyor.
- [x] 32. 390 ve 430 piksel telefonlarda düzen düzgün.
- [x] 33. Tablet ve masaüstü yerleşimleri düzgün.
- [x] 34. Ekran yönü değiştiğinde sahneler bozulmuyor.
- [x] 35. Klavye ile bütün kontrollere erişilebiliyor.
- [x] 36. Azaltılmış hareket tercihi uygulanıyor.
- [x] 37. Metinler yeterli kontrast ve okunabilirlik sağlıyor.

## Ses ve hata yönetimi

- [x] 38. Ses kullanıcı izni olmadan başlamıyor.
- [x] 39. Ses açma ve kapatma düğmesi çalışıyor.
- [x] 40. Ses dosyası eksik olduğunda site çalışıyor.
- [x] 41. LocalStorage hatasında uygulama devam ediyor.
- [x] 42. Canvas alternatifi çalışıyor.
- [x] 43. Aktif olmayan sahnelerin animasyonları duruyor.

## Güvenlik ve yayın

- [x] 44. Gizli anahtar ve kişisel kimlik bilgisi bulunmuyor.
- [x] 45. Takip ve analitik scriptleri bulunmuyor.
- [x] 46. Gereksiz harici ağ istekleri bulunmuyor.
- [x] 47. Göreli kaynak yolları GitHub Pages ile uyumlu.
- [x] 48. README.md ve AGENTS.md tamamlanmış.
- [x] 49. Yayın sonrası HTTPS ve kaynak yüklemeleri doğrulanmış.
# V2 notu

Bu dosyadaki V1 kabul listesi tarihsel temel olarak korunmuştur. Güncel 16 sahne, 24 çiçek, 13 yıldız ve bütün yeni özellikler için [V2 otomatik kabul paketi](./v2-acceptance.js) ve [güncel rapor](./REPORT.md) esas alınır.
