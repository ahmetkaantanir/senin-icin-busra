# GitHub Pages yayını

## Doğrulanmış yayın

28 Kasım 2026: Depo oluşturuldu, kaynaklar `main` dalına gönderildi, Pages kaynağı `main` + `/` olarak açıldı. Dağıtım API durumu `built`, HTTPS zorlaması `true`.

Canlı adres: https://ahmetkaan.me/senin-icin-busra/

GitHub giriş adresi: https://ahmetkaantanir.github.io/senin-icin-busra/

Hesabın mevcut kullanıcı sitesi özel alan adı ikinci adresi otomatik olarak birinciye yönlendiriyor. Bu davranış [GitHub’ın alan adı mirası kuralıdır](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages). Projenin kendisi özel alan adı gerektirmez ve CNAME içermez. Diğer depodaki alan adı ayarı değiştirilmedi.

Canlı tarayıcı testinde 47/47 iddia geçti; yakalanmamış JS hatası, Console hatası, 400+ kaynak yanıtı veya harici varlık isteği bulunmadı. Bütün sahnelerde görünen düğmeler Tab sırasıyla erişildi.

`tools/github-pages.ps1` betiği Git Credential Manager’daki mevcut `ahmetkaantanir` oturumunu yalnızca işlem belleğinde kullanır; parolayı diske veya çıktıya yazmaz. `Inspect`, `Create`, `Enable`, `Secure`, `Status` eylemleri desteklenir. Tekrar yayınlamak için kaynak değişikliklerini commit edip `git push` çalıştırmak yeterlidir.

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

İlk kurulum oturum ve depo yönetim yetkisi gerektirir. Bu projede kurulum mevcut Git Credential Manager oturumuyla tamamlanmıştır.

## Yayın sonrası doğrulama

- HTTPS üzerinden tüm yedi sahneyi çalıştırın.
- Network: 404, hatalı MIME, büyük/küçük harf ve kök dizine kaçan yollar olmamalı.
- Console: import veya CSP hatası olmamalı.
- Mektup açma, 9 lale, 8 yıldız, kalp, ses, sürpriz ve yeniden başlatmayı deneyin.
- Gerçek iPhone/Safari ve Android cihazda ses ve dokunma davranışlarını kontrol edin.

Yerel sunucu `http://localhost:8000/senin-icin-busra/` adresinde proje alt yolunu da simüle eder. Bu test gerçek GitHub Pages/HTTPS doğrulamasının yerine geçmez.
