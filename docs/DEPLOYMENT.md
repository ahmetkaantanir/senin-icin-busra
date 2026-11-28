# GitHub Pages yayını

## Kaynak

Bu klasör depo köküdür. `index.html`, `css/`, `js/`, `assets/` ve `.nojekyll` doğrudan yayınlanır. Derleme veya Node.js gerekmez.

## Depoyu oluşturma

GitHub’da `ahmetkaantanir` hesabıyla oturum açıp `senin-icin-busra` adlı boş, herkese açık depo oluşturun. Hazırlanmış depo formu:

https://github.com/new?name=senin-icin-busra&description=Senin+Icin+Busra+-+interaktif+romantik+hikaye&visibility=public

Herkese açık kaynak kodundaki romantik metinler de görülebilir. Mevcut bir depo varsa içeriğini kontrol etmeden üzerine yazmayın.

## Gönderme

Yerel commit hazırlanmışsa şu iki komut yeterlidir:

```powershell
git remote add origin https://github.com/ahmetkaantanir/senin-icin-busra.git
git push -u origin main
```

Remote zaten varsa `git remote -v` ile adresi kontrol edin. Git Credential Manager gerektiğinde GitHub oturumunu açmanızı ister. Tokenı dosyalara veya terminal komutuna koymayın.

## Pages ayarı

1. Depoda **Settings → Pages** bölümünü açın.
2. **Source → Deploy from a branch** seçin.
3. **Branch → main**, klasör **/ (root)** seçip **Save** düğmesine basın.
4. Dağıtım tamamlandığında GitHub’ın verdiği URL’yi açın.

Beklenen URL: `https://ahmetkaantanir.github.io/senin-icin-busra/`.

GitHub ayarlarını değiştirme yetkisi ve oturum olmadan bu adım otomatik tamamlanamaz. Projeyi yerelde görmek yayın yapıldığı anlamına gelmez.

## Yayın sonrası doğrulama

- HTTPS üzerinden tüm yedi sahneyi çalıştırın.
- Network: 404, hatalı MIME, büyük/küçük harf ve kök dizine kaçan yollar olmamalı.
- Console: import veya CSP hatası olmamalı.
- Mektup açma, 9 lale, 8 yıldız, kalp, ses, sürpriz ve yeniden başlatmayı deneyin.
- Gerçek iPhone/Safari ve Android cihazda ses ve dokunma davranışlarını kontrol edin.

Yerel sunucu `http://localhost:8000/senin-icin-busra/` adresinde proje alt yolunu da simüle eder. Bu test gerçek GitHub Pages/HTTPS doğrulamasının yerine geçmez.
