# Özgün ses

Arka plan melodisi ve keşif sesleri `js/core/audio-manager.js` içinde Web Audio API ile özgün olarak sentezlenir. İndirilen MP3 veya lisans gerektiren kayıt bulunmaz. Kullanıcı ses düğmesine dokunmadan AudioContext oluşturulmaz. Melodi ana kazancı 0,20; kısa efektin ses zarfı 0,20 seviyesindedir. Sekme gizlenince ses askıya alınır.

Web Audio kullanılamazsa veya başlatma reddedilirse deneyim sessiz devam eder. Bu müzik bir piyano kaydı değildir; hafif sinüs seslerinden oluşan ambient bir dizidir.
