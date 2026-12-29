var e=`1.4.1`,t=`Termux nedir, nereden kurulur, iOS'ta neden yok`,n=30,r=[`1.1.8`],i=[`Termux'un ne olduğunu ve neyin yerine geçmediğini açıklayabilirsin`,`Güvenilir kurulum kaynağını seçip kaynakları neden karıştırmaman gerektiğini söyleyebilirsin`,`Kurulum dosyasının özetini yayımlanan değerle karşılaştırabilirsin`,`iOS kullanıyorsan bu modülü hangi araçla izleyeceğini bilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-D`,l=`ajan-inceleyici-5`,u=`2026-12-22`,d={tur:`karsilastirma`,baslik:`Hangi cihazda ne kullanırsın?`,sol:{baslik:`Android`,metin:`Termux'u F-Droid veya projenin GitHub sayfasından kurabilirsin. İstersen yalnız uygulama içi terminalle de çalışırsın.`,kod:`pkg --help`},sag:{baslik:`iPhone ve iPad`,metin:`Termux'un iOS sürümü yoktur. Bütün alıştırmaları bu uygulamanın içindeki terminalde yaparsın.`,kod:`uname`}},f=[{yonerge:`Termux hangi işletim sisteminde çalışır?`,ipucu:`Tek bir mobil işletim sistemi.`,cevaplar:[`Android`,`android`],aciklama:`Termux yalnız Android içindir. iPhone veya iPad için sürümü yoktur.`},{yonerge:`Termux'u F-Droid'den kurdun. Termux:API eklentisini hangi kaynaktan kurmalısın?`,ipucu:`Uygulama ve eklentilerin imzası aynı olmalı.`,cevaplar:[`F-Droid`,`fdroid`,`f droid`,`aynı kaynaktan`,`F-Droid'den`],aciklama:`Farklı kaynakların APK dosyaları farklı anahtarla imzalanır. Karıştırırsan kurulum hata verir.`},{yonerge:`Kaynak değiştirmek istiyorsun. Yeni kaynaktan kurmadan önce var olan Termux ve eklentilerine ne yapman gerekir?`,ipucu:`Farklı imzalı uygulama eskisinin üzerine kurulamaz.`,cevaplar:[`kaldırmak`,`kaldırırım`,`kaldırmam gerekir`,`hepsini kaldırmak`,`silmek`,`yedekleyip kaldırmak`],aciklama:`Önce hepsi kaldırılır. Bu, Termux içindeki dosyalarını da siler; önce yedek al.`}],p={dil:`bash`,yonerge:"Bir APK indirdin ve yayımcı, özetleri `ozetler.sha256` dosyasında duyurdu. Dosyayı denetle. Sonuç doğruysa `karar.txt` dosyasına `kur`, yanlışsa `kurma` yaz. Kararı elle değil, denetimin sonucuna göre komutla yazdır.",kurulum:`echo "ornek apk icerigi" > uygulama.apk
sha256sum uygulama.apk > ozetler.sha256
echo "yolda eklenen satir" >> uygulama.apk`,baslangic:`sha256sum uygulama.apk
echo kur > karar.txt`,cozum:`if sha256sum -c ozetler.sha256; then
  echo kur > karar.txt
else
  echo kurma > karar.txt
fi
cat karar.txt`,sinama:`[ -f karar.txt ] || { echo "karar.txt yok."; exit 1; }
echo "$CIKTI" | grep -q "uygulama.apk: FAILED" || { echo "Özeti ozetler.sha256 dosyasına göre denetle."; exit 1; }
[ "$(cat karar.txt)" = kurma ] || { echo "Özet tutmuyor; karar kurma olmalı."; exit 1; }`,ipuclari:["`sha256sum -c dosya` özetleri denetler ve uyuşmazlıkta sıfırdan farklı kod döndürür.","`if komut; then ... else ... fi` komutun çıkış koduna göre dallanır.","`if sha256sum -c ozetler.sha256; then echo kur > karar.txt; else echo kurma > karar.txt; fi`"],aciklama:`Dosya, özet yayımlandıktan sonra değişmiş. Tek satırlık fark bile özeti tamamen değiştirir. Böyle bir dosyayı kurmaz, yeniden resmî kaynaktan indirirsin.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Termux için en doğru tanım hangisi?`,secenekler:[{metin:`Android içinde çalışan tam bir sanal makine`,aciklama:`Ayrı bir çekirdek veya sanal donanım yoktur. Programlar telefonun kendi çekirdeğinde çalışır.`},{metin:`Android için terminal ve Linux araçları sunan uygulama`,dogru:!0,aciklama:`Terminal öykünücüsü ile paket yöneticisini birleştirir. Root gerektirmez.`},{metin:`Telefona kurulan yeni bir işletim sistemi`,aciklama:`Android yerinde kalır; Termux onun içindeki sıradan bir uygulamadır.`}]},{id:`s2`,zorluk:`kolay`,tur:`secmeli`,soru:`iPhone kullanıyorsun. Bu modülü nasıl izlersin?`,secenekler:[{metin:`App Store'dan Termux indirerek`,aciklama:`Termux'un iOS sürümü yoktur. Aynı adı kullanan bir uygulama görürsen o, bu proje değildir.`},{metin:`Telefonun korumasını kırıp Termux kurarak`,aciklama:`Termux Android'e göre derlenir; ayrıca korumayı kırmak cihazının güvenliğini düşürür.`},{metin:`Uygulama içindeki terminalle`,dogru:!0,aciklama:`Görevlerin hepsi buradaki simülasyonda tamamlanır.`}]},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:`Bu hatanın en olası nedeni nedir?`,metin:`Termux: F-Droid'den kurulu
Termux:API: GitHub'dan indirilen APK
Sonuç: INSTALL_FAILED_SHARED_USER_INCOMPATIBLE`,secenekler:[{metin:`İki APK farklı anahtarla imzalanmış`,dogru:!0,aciklama:`Uygulama ve eklentiler ortak kullanıcı kimliği kullanır; Android bunun için aynı imzayı ister.`},{metin:`Telefonda yeterli yer kalmamış`,aciklama:`Yer sorununda hata adı INSUFFICIENT_STORAGE olurdu.`},{metin:`Termux:API yalnız iOS'ta çalışıyor`,aciklama:`Bu eklenti de Android içindir.`}]},{id:`s4`,zorluk:`orta`,tur:`bosluk`,soru:`Termux'un çalışması için telefonda root yetkisi gerekir mi? (evet veya hayır)`,cevaplar:[`hayır`,`hayir`,`gerekmez`],aciklama:`Proje, root veya özel ayar gerekmeden çalıştığını belirtir. Root açmak ek risk getirir ve bu modülde hiç gerekmez.`},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:`Google Play'deki Termux derlemesi için hangisi doğru?`,secenekler:[{metin:`En kararlı ve önerilen sürümdür`,aciklama:`Proje, kullanabilenlere F-Droid veya GitHub derlemesini öneriyor.`},{metin:`Ayrı depodan derlenen deneysel bir sürümdür`,dogru:!0,aciklama:`Android 11 ve üstü içindir; projeye göre eksik işlevleri ve hataları vardır.`},{metin:`F-Droid sürümünün üzerine sorunsuz güncellenir`,aciklama:`Güncelleme başarısız olur; kaynaklar karıştırılamaz.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`GitHub derlemeleri, herkese açık bir deneme anahtarıyla imzalı. Bunun pratik sonucu nedir?`,secenekler:[{metin:`GitHub sürümü yazılamaz, yalnız okunabilir`,aciklama:`İmzanın dosya izinleriyle ilgisi yoktur.`},{metin:`İmza hiç denetlenmez, Android bunu atlar`,aciklama:`Android imzayı yine denetler; sorun anahtarın gizli olmamasıdır.`},{metin:`Her telefonda yeniden imzalaman gerekir`,aciklama:`APK zaten imzalıdır; ek bir işlem gerekmez.`},{metin:`Başkası da aynı imzayı atabilir; dosyayı yalnız projenin sayfasından al`,dogru:!0,aciklama:`İmza burada kaynağı kanıtlamaz. Forumdan veya sohbetten gelen APK aynı imzayı taşıyıp zararlı olabilir.`}]}],h=[{on:`Termux hangi platformda var?`,arka:`Yalnız Android. iOS'ta yoktur; uygulama içi terminali kullan.`},{on:`Önerilen iki kurulum kaynağı nedir?`,arka:`F-Droid ve projenin GitHub sürüm sayfası (github.com/termux/termux-app).`},{on:`Kaynakları neden karıştıramazsın?`,arka:`APK dosyaları farklı anahtarlarla imzalıdır. Uygulama ve eklentiler aynı imzayı taşımalıdır.`},{on:`Termux'u kaldırınca ne olur?`,arka:`Ev dizinin ve kurduğun paketler dahil uygulama verisi silinir. Önce yedek al.`}],g=[{terim:`Terminal öykünücüsü`,en:`terminal emulator`,tanim:`Metin tabanlı terminali pencere içinde taklit eden uygulama.`},{terim:`APK`,en:`Android package`,tanim:`Android uygulamalarının kurulum dosyası.`},{terim:`Uygulama imzası`,en:`app signature`,tanim:`APK dosyasını hazırlayanın anahtarıyla attığı imza. Android, güncellemenin aynı imzayı taşımasını ister.`},{terim:`Uygulama kum havuzu`,en:`app sandbox`,tanim:`Android'in her uygulamayı ayrı kullanıcı kimliğiyle öbürlerinden yalıtması.`}],_=[{ad:`Termux resmî sitesi`,url:`https://termux.dev/en/`},{ad:`Termux uygulaması: kurulum kaynakları ve imza uyarısı`,url:`https://github.com/termux/termux-app`},{ad:`F-Droid: Termux`,url:`https://f-droid.org/en/packages/com.termux/`},{ad:`Android belgeleri: Uygulama kum havuzu`,url:`https://source.android.com/docs/security/app-sandbox`},{ad:`Apple: App Review Guidelines, 2.5.2`,url:`https://developer.apple.com/app-store/review/guidelines/`}],v={Sezgi:`Bir apartman dairesinde küçük bir atölye kurduğunu düşün. Binanın planını değiştirmezsin, kolonlara dokunmazsın. Kendi odana bir tezgâh koyar, aletlerini raflara dizersin. Komşunun dairesine giremezsin, ama kendi odanda istediğin işi yaparsın. Taşınırken atölye de gider.

Termux, Android telefonunda böyle bir atölyedir. Android binası olduğu gibi kalır. Termux kendi odasında bir terminal, bir kabuk ve paket yöneticisi açar. Oradan Python, Git, SSH gibi araçları kurarsın.

Benzetmenin sınırı: Gerçek atölyede tezgâhın sana aittir. Telefonda ise bina yönetimi, yani Android, gürültü yapan atölyenin elektriğini kesebilir. Uzun süren işlerin durdurulduğunu 1.4.9'da göreceksin. Ayrıca iPhone'un binasında böyle bir oda hiç yoktur.`,"Teknik anlatım":`### Termux ne yapar?

Termux iki parçadan oluşur: bir **terminal öykünücüsü** ve Android için derlenmiş bir Linux araç takımı. İlk açılışta küçük bir temel sistem kurar. Gerisini paket yöneticisiyle sen eklersin. Root gerekmez.

Termux bir sanal makine değildir. Programlar telefonun kendi çekirdeğinde, Termux uygulamasının kullanıcı kimliğiyle çalışır. Android her uygulamayı ayrı bir kimlikle yalıtır; bu yüzden Termux, izin vermediğin sürece öbür uygulamaların verisini göremez. Senin de Android'in sistem dizinlerini değiştirme yetkin olmaz.

### iOS'ta neden yok?

Termux yalnız Android içindir. Araçları Android'e göre derlenir ve uygulama, paketleri indirip kendi alanında çalıştırır. Apple'ın App Store kuralları (2.5.2) ise bir uygulamanın işlevini değiştiren kod indirip çalıştırmasını genel olarak yasaklar; eğitim amaçlı uygulamalara sınırlı bir istisna tanır. Bu bağlantıyı biz kuruyoruz: Termux projesi iOS sürümü olmamasının nedeni olarak bu kuralı göstermiyor, yalnız Android için bir uygulama olduğunu söylüyor.

iPhone veya iPad kullanıyorsan bir şey kaçırmazsın. Bu modülün bütün görevleri **uygulama içindeki terminalde** yapılır. Cihazda çalıştırılan komutları okuyup anlarsın, denemeyi simülasyonda yaparsın.

### Nereden kurulur?

| Kaynak | Durumu (22 Aralık 2026'da kontrol edildi) |
|---|---|
| F-Droid | Önerilir. Güncelleme GitHub'dan günler veya haftalar sonra gelebilir |
| GitHub sürüm sayfası | Önerilir. Mimariye göre ayrı APK sunar |
| Google Play | Deneysel ve ayrı bir derleme. Android 11 ve üstü; eksikleri ve hataları var |

Kontrol tarihinde projenin gösterdiği kararlı sürüm **v0.118.3** idi. Tam paket desteği Android 7 ve üstü içindir. Kurmadan önce sayfada güncel sürüme bak; bu sayı zamanla eskiyecek.

Kurulumun adımları kısadır. F-Droid uygulamasını aç, "Termux" ara, geliştirici ve paket adının \`com.termux\` olduğunu kontrol et, kur. Android "bilinmeyen kaynaktan yükleme" izni isterse yalnız F-Droid için ver. GitHub'dan indiriyorsan izni tarayıcına verirsin; kurulum bitince kapat.

### İmzaları karıştırma

Android, bir uygulamanın güncellemesini ancak aynı anahtarla imzalanmışsa kabul eder. Termux ile Termux:API, Termux:Boot gibi eklentileri ortak bir kullanıcı kimliği paylaşır; bu yüzden **hepsi aynı kaynaktan** gelmelidir. F-Droid Termux ile GitHub eklentisini birleştiremezsin.

Kaynak değiştirmek için önce Termux'u ve bütün eklentileri kaldırman gerekir. Kaldırmak ev dizinini de siler. Önemli dosyalarını önce başka yere kopyala.

GitHub derlemelerinde bir ayrıntı daha var: Proje, bu APK dosyalarının herkese açık bir deneme anahtarıyla imzalandığını açıkça yazar. Aynı imzayı başkası da atabilir. Bu yüzden GitHub sürümünü yalnız \`github.com/termux/termux-app\` adresinden al. Sürüm sayfasında adı \`sha256sums\` ile biten bir özet dosyası da bulunur; indirdiğin APK'yı aşağıdaki örnekteki gibi onunla karşılaştır.

### Komutları kim çalıştırır?

Bu uygulama telefonunda hiçbir komutu kendiliğinden çalıştırmaz. Dersteki bir komutu denemek istersen Termux'a **sen** yapıştırır, okur ve Enter'a basarsın. Her cihaz komutunun yanında ne yaptığını, beklenen çıktıyı ve riskini bulacaksın.

Kurulumdan sonra deneyebileceğin ilk güvenli komut şudur:

\`\`\`termux
echo $PREFIX
\`\`\`

- Ne yapar: \`echo\` kendisine verileni yazar; \`$PREFIX\` Termux'un program dizinini tutar.
- Beklenen çıktı: \`/data/data/com.termux/files/usr\`
- Risk: Yok, hiçbir şeyi değiştirmez.

Sürüm ve cihaz bilgisini görmek için:

\`\`\`termux
termux-info
\`\`\`

- Ne yapar: Termux, Android ve cihaz bilgisini toplar. Parametresi gerekmez.
- Beklenen çıktı: Birkaç satır sistem bilgisi.
- Risk: Hiçbir ayarı değiştirmez. \`termux-api\` kuruluysa çıktıyı panoya da kopyalar; bir yere yapıştırmadan önce oku.`,Örnekler:`Simülasyonda, indirdiğin dosyanın yayımlanan özetle uyuşup uyuşmadığını nasıl anlayacağını dene.

\`\`\`bash calistir
echo "uygulama verisi" > ornek.apk
sha256sum ornek.apk > ornek.sha256
sha256sum -c ornek.sha256
echo x >> ornek.apk
sha256sum -c ornek.sha256 2>/dev/null
echo "kod: $?"
\`\`\`
\`\`\`cikti
ornek.apk: OK
ornek.apk: FAILED
kod: 1
\`\`\`

**Satır satır**

- İlk iki satır, yayımcının dosyası ile özetini temsil eder.
- \`-c\` özeti yeniden hesaplar ve karşılaştırır. Dosya değişmediği için \`OK\` yazar.
- \`echo x >>\` dosyaya tek bir satır ekler.
- İkinci denetim \`FAILED\` verir ve çıkış kodu 1 olur. Betikler kurulumu bu koda bakarak durdurur.

İkinci örnek, hangi ortamda olduğunu bir değişkenle nasıl anlayacağını gösterir.

\`\`\`bash calistir
ortam() {
  if echo "$1" | grep -q "com.termux"; then
    echo "Termux"
  else
    echo "başka bir ortam"
  fi
}
ortam "$PREFIX"
ortam /data/data/com.termux/files/usr
\`\`\`
\`\`\`cikti
başka bir ortam
Termux
\`\`\`

**Satır satır**

- \`ortam\` küçük bir işlevdir; \`$1\` ona verilen ilk değerdir.
- \`grep -q\` hiçbir şey yazmaz, yalnız çıkış koduyla "var" veya "yok" der. \`if\` bu koda bakar.
- Simülasyonda \`PREFIX\` tanımlı olmadığı için ilk sonuç "başka bir ortam". Gerçek Termux'ta ilk satır da \`Termux\` yazardı.`,"Sık yapılan hatalar":`- **Aramada çıkan ilk APK sitesinden indirmek.** Değiştirilmiş dosya olabilir. Düzeltme: Yalnız F-Droid veya projenin GitHub sayfası.
- **Eklentiyi farklı kaynaktan kurmak.** Kurulum hatası alırsın. Düzeltme: Hepsini aynı kaynaktan kur.
- **Yedeksiz kaldırmak.** Ev dizinindeki her şey gider. Düzeltme: Önce dosyalarını paylaşılan depolamaya veya bilgisayarına kopyala.
- **Termux için root açmak.** Gerekmez ve telefonun korumasını zayıflatır. Düzeltme: Root isteyen rehberi bırak.
- **Eski rehberleri izlemek.** Sürüm ve kaynak bilgisi değişir. Düzeltme: Önce resmî sayfaya bak.`,"Güvenlik döngüsü":`### Neden

Termux'a verdiğin güç, telefonunda komut çalıştırma gücüdür. Değiştirilmiş bir kurulum dosyası, Termux'a yazdığın her şeyi ve erişim verdiğin dosyaları okuyabilir. Yaygın ve ücretsiz araçların sahte kopyaları bu yüzden çekicidir.

### Tespit

Android ayarlarındaki uygulama bilgisinden paket adını ve kurulum kaynağını kontrol et. Ad \`com.termux\` olmalıdır. Termux'un Ayarlar ekranındaki "About" bölümü sürüm ve derleme kaynağını gösterir. Açıklayamadığın izinler, reklam veya hesap girişi isteyen bir "Termux" gerçek değildir.

### Düzeltme

Şüpheli kopyayı kaldır. İçinde kullandığın parolaları ve SSH anahtarlarını başka bir cihazdan yenile. Verdiğin depolama iznini geri al ve Play Protect taraması yap. Sonra resmî kaynaktan yeniden kur.

### Önleme

Kaynağı bir kez seç ve değiştirme. "Bilinmeyen kaynak" iznini iş bitince kapat. Güncellemeleri aynı mağazadan al. GitHub kullanıyorsan yer imine kaydettiğin resmî adresi aç, bağlantıyı sohbetten tıklama.`,Özet:`- Termux, Android için terminal ve Linux araçları sunan bir uygulamadır; root gerekmez.
- iOS sürümü yoktur. iPhone ve iPad'de uygulama içi terminali kullan.
- F-Droid veya GitHub'dan kur. Play derlemesi deneysel ve ayrıdır.
- Uygulama ve eklentiler aynı kaynaktan gelmelidir; imzalar karışmaz.
- Hiçbir komut kendiliğinden çalışmaz; yapıştıran ve onaylayan sensin.`},y={id:e,baslik:t,sure:30,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};