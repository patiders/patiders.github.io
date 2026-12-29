var e=`0.5.4`,t=`Güncelleme, yedek ve cihaz kilidi`,n=35,r=[`0.3.5`,`0.4.5`],i=[`Güvenlik güncellemesini geciktirmenin neden risk oluşturduğunu açıklayabilirsin`,`3-2-1 kuralına göre kendi yedek düzenini kurabilir ve eksik noktasını bulabilirsin`,`Ekran kilidi ile disk şifrelemenin birbirini nasıl tamamladığını anlatabilirsin`,`Kaybolan bir cihaz için önceden hazırlık yapabilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-B`,l=`ajan-inceleyici-3`,u=`2026-12-22`,d={tur:`akis`,baslik:`Telefonun çalındığı gün`,adimlar:[{baslik:`Kilit zaman kazandırır`,metin:`Ekran kilidi ve şifreleme, bulan kişinin fotoğraflarına ve hesaplarına hemen ulaşmasını engeller.`,kod:`ekran kilitli + depolama şifreli`},{baslik:`Uzaktan işaretle`,metin:`Başka bir cihazdan üreticinin "cihazımı bul" hizmetini açıp telefonu kayıp olarak işaretler, gerekiyorsa silersin.`,kod:`cihazımı bul -> kayıp kipi`},{baslik:`Hatları ve hesapları kapat`,metin:`Operatörünü arayıp SIM'i kapattırır, önemli hesaplarda o cihazın oturumunu sonlandırırsın.`,kod:`SIM kapalı, oturum kapalı`},{baslik:`Yedekten dön`,metin:`Yeni telefona dünkü yedeği yüklersin. Kaybettiğin şey cihazdır, anıların değil.`,kod:`yedek(dün) -> yeni telefon`}]},f=[{yonerge:`Fotoğrafların bilgisayarda ve aynı masada duran harici diskte. Asıl dosya dahil kaç kopyan var?`,ipucu:`Bilgisayardaki de sayılır.`,cevaplar:[`2`,`iki`,`2 kopya`],aciklama:`İki kopya var, 3-2-1 kuralı üç ister. Ayrıca ikisi de aynı masada. Başka yerde duran bir kopya eklemek iki eksiği birden giderir.`},{yonerge:`Yedek diskin sürekli bilgisayara takılı. Dosyaları şifreleyen bir zararlı yazılım çalıştı. Yedek diskteki dosyalar da bozulabilir mi? (evet/hayır)`,ipucu:`Program, bilgisayarın yazabildiği her yere yazabilir.`,cevaplar:[`evet`,`bozulabilir`,`evet bozulabilir`],aciklama:`Takılı disk bilgisayarın bir parçası gibidir. Yedekleme bitince diski çıkarmak bu yüzden önemlidir.`},{yonerge:`Bir web sayfası "Tarayıcın eski, güncellemek için bu dosyayı indir" diyor. Güncellemeyi nereden yaparsın?`,ipucu:`Karşına çıkan sayfadan değil. Tarayıcının kendi menüsünde ne vardır?`,cevaplar:[`ayarlardan`,`ayarlar`,`tarayıcının ayarlarından`,`tarayıcı ayarlarından`,`uygulamanın kendisinden`,`tarayıcının menüsünden`,`tarayıcı menüsünden`,`tarayıcının kendi menüsünden`,`tarayıcının kendisinden`,`menüden`,`uygulama mağazasından`,`mağazadan`,`resmî siteden`,`resmi siteden`,`üreticinin sitesinden`],aciklama:`Güncellemeyi programın kendi ayarlarından, uygulama mağazasından veya üreticinin adresini kendin yazarak yaparsın. Sahte güncelleme sık kullanılan bir tuzaktır.`}],p={dil:`python`,yonerge:'`eksikler(kopyalar)` işlevi bir yedek düzenini 3-2-1 kuralına göre denetler. Her kopya `(ortam, yer)` biçimindedir. İlk iki kural hazır. Üçüncüyü ekle: `ev` dışında bir yerde duran kopya yoksa listeye `"başka yerde kopya yok"` metnini ekle.',baslangic:`def eksikler(kopyalar):
    sonuc = []
    ortamlar = {ortam for ortam, yer in kopyalar}
    yerler = {yer for ortam, yer in kopyalar}
    if len(kopyalar) < 3:
        sonuc.append("kopya sayısı az")
    if len(ortamlar) < 2:
        sonuc.append("tek tür ortam")
    # Üçüncü kural: bütün kopyalar "ev" içindeyse uyar
    return sonuc

print(eksikler([("bilgisayar", "ev"), ("harici disk", "ev"), ("usb", "ev")]))`,cozum:`def eksikler(kopyalar):
    sonuc = []
    ortamlar = {ortam for ortam, yer in kopyalar}
    yerler = {yer for ortam, yer in kopyalar}
    if len(kopyalar) < 3:
        sonuc.append("kopya sayısı az")
    if len(ortamlar) < 2:
        sonuc.append("tek tür ortam")
    if yerler == {"ev"}:
        sonuc.append("başka yerde kopya yok")
    return sonuc

print(eksikler([("bilgisayar", "ev"), ("harici disk", "ev"), ("usb", "ev")]))`,sinama:`assert eksikler([("bilgisayar", "ev"), ("harici disk", "ev"), ("usb", "ev")]) == ["başka yerde kopya yok"], "Üç kopya da evde. Yalnız 'başka yerde kopya yok' beklenir."
assert eksikler([("bilgisayar", "ev"), ("harici disk", "ev"), ("bulut", "veri merkezi")]) == [], "Bu düzen kuralı sağlıyor; liste boş olmalı."
assert eksikler([("bilgisayar", "ev")]) == ["kopya sayısı az", "tek tür ortam", "başka yerde kopya yok"], "Tek kopyada üç eksik de görünmeli."`,ipuclari:["`yerler` bir kümedir: her yer içinde bir kez bulunur. Bütün kopyalar evdeyse kümede tek öge kalır.",'İki kümeyi `==` ile karşılaştırabilirsin. Tek ögeli küme `{"ev"}` diye yazılır.','`if yerler == {"ev"}:` ve altında `sonuc.append("başka yerde kopya yok")`'],aciklama:`Yangın, hırsızlık veya su baskını evdeki bütün kopyaları birlikte götürür. Bu yüzden kopyaların biri başka yerde durmalıdır.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Güvenlik güncellemesi yayımlandığında kurmayı ertelemek neden risklidir?`,secenekler:[{metin:`Güncellenmeyen program hemen çalışmaz hâle gelir`,aciklama:`Program çoğunlukla çalışmayı sürdürür; risk de bu yüzden fark edilmez.`},{metin:`Düzeltilen açık artık herkesçe bilinir`,dogru:!0,aciklama:`Güncelleme, neyin değiştiğini de gösterir. Saldırganlar bilinen açığı henüz güncellenmemiş cihazlarda arar.`},{metin:`Güncellemeler bir gün sonra silinir`,aciklama:`Güncelleme sonra da kurulabilir. Sorun aradaki açık süredir.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:'3-2-1 kuralındaki `1` neyi anlatır? "Bir kopya ... yerde durur." Boşluğu doldur.',cevaplar:[`başka`,`başka bir`,`farklı`,`farklı bir`,`ayrı`,`uzak`,`uzak bir`],aciklama:`Üç kopya, iki farklı ortam ve başka yerde duran bir kopya.`},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:`Dizüstü bilgisayarın oturum parolası var ama diski şifreli değil. Bilgisayar çalınırsa ne olabilir?`,secenekler:[{metin:`Parola bilinmediği için dosyalara ulaşılamaz`,aciklama:`Oturum parolası çalışan sistemi korur. Disk başka bilgisayara takılınca o kapıdan hiç geçilmez.`},{metin:`Disk çıkarılıp başka bilgisayarda okunabilir`,dogru:!0,aciklama:`Şifreleme olmadan disk düz okunur. Kilit ile şifreleme bu yüzden birlikte gerekir.`},{metin:`Üç yanlış denemeden sonra dosyalar kendiliğinden silinir`,aciklama:`Böyle bir şey ancak uzaktan silme kurulduysa ve cihaz ağa bağlanırsa olabilir.`}]},{id:`s4`,zorluk:`orta`,tur:`hata`,soru:`Bu yedek düzeninin en ciddi kusuru nedir?`,metin:`Asıl dosyalar : dizüstü bilgisayar
Yedek 1       : harici disk, her hafta, sonra çekmecede
Yedek 2       : bulut, her gece otomatik
Geri yükleme  : hiç denenmedi`,secenekler:[{metin:`Harici diskin çekmecede durması`,aciklama:`Takılı kalmaması iyidir; zararlı yazılım ona ulaşamaz.`},{metin:`Bulut yedeğinin otomatik olması`,aciklama:`Otomatik olması unutmayı önler; bu bir üstünlüktür.`},{metin:`Yedeklerin çalıştığının bilinmemesi`,dogru:!0,aciklama:`Geri yüklenmemiş yedek bir varsayımdır. Eksik klasör veya unutulmuş parola ancak denerken ortaya çıkar.`},{metin:`Asıl dosyaların dizüstünde olması`,aciklama:`Asıl dosyalar bir yerde duracaktır. Yedekler zaten bunun için var.`}]},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:`Üretici, telefonun için güvenlik güncellemesi yayımlamayı bıraktı. Telefon hâlâ hızlı. En iyi karar hangisi?`,secenekler:[{metin:`Değiştirmeyi planlamak`,dogru:!0,aciklama:`Yeni bulunan açıklar kapanmayacak. Hemen değiştiremiyorsan o zamana dek önemli işlemleri onda yapma.`},{metin:`Hızlı olduğu için hiçbir şeyi değiştirmemek`,aciklama:`Hız ile güvenlik ayrı konulardır. Açık, telefonu yavaşlatmaz.`},{metin:`İnternette bulduğun güncelleme dosyasını kurmak`,aciklama:`Kaynağı belirsiz sistem yazılımı, açıktan daha büyük bir risktir.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`Yedeklerini şifreledin. Buna karşılık hangi yeni risk doğar ve nasıl yönetilir?`,secenekler:[{metin:`Yedek daha çok yer kaplar; daha büyük disk alınır`,aciklama:`Şifreleme boyutu belirgin biçimde artırmaz. Asıl risk bu değildir.`},{metin:`Anahtar kaybolabilir; ayrı saklanır`,dogru:!0,aciklama:`Şifreleme seni de dışarıda bırakabilir. Kurtarma anahtarını parola yöneticisinde ve kâğıtta tut, yedeğin üzerine yazma.`},{metin:`Yedek artık 3-2-1 kuralına sayılmaz`,aciklama:`Kural kopya sayısı ve yeriyle ilgilidir. Şifreli kopya da kopyadır.`}]}],h=[{on:`3-2-1 kuralı nedir?`,arka:`Asıl dahil 3 kopya, 2 farklı tür ortam, 1 kopya başka yerde.`},{on:`Ekran kilidi ile disk şifreleme nasıl ayrılır?`,arka:`Kilit çalışan cihazın kapısıdır. Şifreleme, depolama sökülse bile içeriği okunmaz tutar.`},{on:`Güncelleme nereden alınır?`,arka:`Cihazın ayarlarından, resmî mağazadan veya üreticinin kendi sitesinden; reklam ve iletiden değil.`},{on:`Yedek diski neden takılı bırakmazsın?`,arka:`Zararlı yazılım veya elektrik sorunu asıl dosyayla birlikte yedeği de bozabilir.`},{on:`Yedeğin çalıştığını nasıl anlarsın?`,arka:`Belirli aralıklarla birkaç dosyayı gerçekten geri yükleyip açarak.`}],g=[{terim:`Yama`,en:`patch`,tanim:`Bir hatayı veya güvenlik açığını düzelten güncelleme.`},{terim:`Yedek`,en:`backup`,tanim:`Kayıp veya bozulma durumunda geri dönmek için ayrı tutulan kopya.`},{terim:`Disk şifreleme`,en:`disk encryption`,tanim:`Depolamadaki verinin anahtar olmadan okunamayacak biçimde tutulması.`},{terim:`Destek sonu`,en:`end of life, EOL`,tanim:`Üreticinin bir ürün için güncelleme yayımlamayı bıraktığı tarih.`},{terim:`Fidye yazılımı`,en:`ransomware`,tanim:`Dosyaları şifreleyip geri vermek için para isteyen zararlı yazılım.`}],_=[{ad:`CISA: Yamaları ve yazılım güncellemelerini anlama`,url:`https://www.cisa.gov/news-events/news/understanding-patches-and-software-updates`},{ad:`CISA: Verileri yedekleme (3-2-1 kuralı)`,url:`https://www.cisa.gov/audiences/small-and-medium-businesses/secure-your-business/back-up-business-data`},{ad:`CISA: Fidye yazılımı rehberi`,url:`https://www.cisa.gov/stopransomware/ransomware-guide`},{ad:`NIST SP 800-40 Rev. 4: Yama yönetimi planlaması`,url:`https://csrc.nist.gov/pubs/sp/800/40/r4/final`},{ad:`NIST SP 800-111: Depolama şifreleme teknolojileri`,url:`https://csrc.nist.gov/pubs/sp/800/111/final`},{ad:`Android: Dosya tabanlı şifreleme`,url:`https://source.android.com/docs/security/features/encryption/file-based`},{ad:`Apple Platform Güvenliği: Parolalar ve Veri Koruma`,url:`https://support.apple.com/guide/security/passcodes-and-passwords-sec20230a10d/web`},{ad:`Microsoft Destek: Windows'ta cihaz şifrelemesi`,url:`https://support.microsoft.com/en-us/windows/security/encryption/device-encryption-in-windows`},{ad:`ETSI TS 122 030 (3GPP TS 22.030), 6.7: IMEI gösterme`,url:`https://www.etsi.org/deliver/etsi_ts/122000_122099/122030/17.00.00_60/ts_122030v170000p.pdf`}],v={Sezgi:`Bisikletin için üç alışkanlığın olduğunu düşün. Üretici "frende hata bulduk, ücretsiz değiştiriyoruz" deyince gidip değiştirirsin. Bıraktığın yerde kilitlersin. Önemli belgelerini bisiklet çantasında tek kopya taşımaz, evde de tutarsın.

Üçü farklı kötü günler içindir. Fren değişimi **bilinen bir hatayı** kapatır. Kilit **hırsızı** yavaşlatır. Evdeki kopya, her şey ters gittiğinde **geri dönmeni** sağlar. Biri öbürünün yerini tutmaz.

Dijital karşılıkları güncelleme, cihaz kilidi ve yedektir. Sıkıcı görünürler ama gösterişli birçok önlemden daha çok iş görürler.

Benzetmenin sınırı: Bozuk fren yalnız o bisikleti etkiler. Bilinen bir yazılım açığı ise dünyadaki bütün güncellenmemiş cihazlarda aynı anda vardır ve otomatik programlarla uzaktan aranabilir.`,"Teknik anlatım":`### Güncelleme

Yazılımı insanlar yazar, bu yüzden hata içerir. Bazı hatalar güvenlik açığıdır: birinin yapmaması gereken bir şeyi yapmasına yol açar. Üretici açığı kapatan **yamayı** yayımlar.

Yama yayımlandığı an yarış başlar. Düzeltme, açığın yerini de belli eder. Saldırganlar açığı henüz kapatmamış cihazları arar. Bu yüzden güvenlik güncellemesini haftalarca ertelemek, bilinen bir kapıyı açık bırakmaktır.

Uygulaman gereken sıra:

1. İşletim sisteminde ve tarayıcıda **otomatik güncellemeyi** aç.
2. Güncelleme yeniden başlatma isterse aynı gün yap. Birçok yama ancak o zaman devreye girer.
3. Uygulamaları resmî mağazadan güncelle, kullanmadığını kaldır. Yüklü olmayan programın açığı seni etkilemez.
4. Yönlendirici, televizyon ve kamera gibi cihazları da unutma.

Güncellemenin riski de vardır: ara sıra bir programı bozabilir. Bu, ertelemek için değil, **önce yedek almak** için bir nedendir.

Üretici desteği bitirdiyse cihaz **destek sonuna** gelmiştir. Çalışır ama yeni açıkları kapanmaz.

Sahte güncellemeye dikkat et. Güncelleme sana web sayfasındaki bir pencereyle veya e-posta ekiyle gelmez. Ayarlardan sen gidip bakarsın.

### Yedek

**Yedek**, kötü bir günden önceki sağlam hâldir. Disk bozulması, yanlışlıkla silme, hırsızlık, su baskını ve fidye yazılımı farklı kazalardır; hepsinin çaresi aynıdır.

Yaygın kural **3-2-1**'dir:

| Sayı | Anlamı | Neyi önler |
|---|---|---|
| 3 | Asıl dahil üç kopya | Tek bir kopyanın bozulması |
| 2 | İki farklı tür ortam | Aynı tür diskin aynı sorunu |
| 1 | Bir kopya başka yerde | Yangın, su baskını, hırsızlık |

Örnek düzen: asıl dosyalar bilgisayarda, haftalık kopya harici diskte, gecelik kopya bulut yedeğinde.

Kopyalardan en az biri **çevrimdışı** olsun, yani bilgisayara ve ağa bağlı durmasın. Birçok fidye yazılımı ulaşabildiği yedekleri de bulup bozar. Harici diski yedek bitince çıkar.

Bulut eşitlemesi tek başına yedek değildir; hatayı da eşitler. Eski sürümleri saklayan bir yedek hizmeti farklıdır.

Son ve en çok atlanan adım: **geri yüklemeyi dene.** Birkaç ayda bir, rastgele üç dosyayı yedekten açıp bak.

Ne sıklıkla yedeklemelisin? Şunu sor: "Bugün her şey gitse kaç günlük işi yeniden yapmaya razıyım?" Yanıtın bir günse her gün yedek alırsın.

### Cihaz kilidi ve şifreleme

**Ekran kilidi**, cihazı eline alan kişiyi durdurur. Uzun bir PIN veya parola seç; doğum yılı ve \`123456\` gibi değerlerden kaçın. Parmak izi ve yüz tanıma günlük kullanımı kolaylaştırır ama arkada her zaman PIN vardır. Cihazın gücü o PIN kadardır. Ekranın kısa sürede kendiliğinden kilitlenmesini sağla ve kilit ekranında ileti içeriğini gizle; doğrulama kodları orada görünebilir.

**Disk şifreleme**, depolama sökülse bile içeriği okunmaz tutar. Telefonda bunu ayrıca açman çoğunlukla gerekmez:

- **Android:** Android 10 veya sonrasıyla satışa çıkan cihazların depolamayı dosya düzeyinde şifrelemesi zorunludur. Kullanıcı verisinin çoğu, telefon açıldıktan sonra kilidi ilk kez açmanla erişilir olur.
- **iPhone ve iPad:** Parola belirlediğinde Veri Koruma kendiliğinden etkinleşir.

İki durumda da ekran kilidi yoksa şifrelemenin yararı azalır: telefonu açan herkes içeridedir.

**Bilgisayarda** varsayma, ayarlardan denetle. Örneğin Windows'un cihaz şifrelemesi, destekleyen bilgisayarda Microsoft, iş veya okul hesabıyla oturum açınca devreye girer; yalnız yerel hesap kullanılıyorsa kendiliğinden açılmaz. Bilgisayarda şifreleme bir **kurtarma anahtarı** üretir. Windows bunu oturum açtığın hesaba da ekleyebilir; nerede durduğunu şimdiden bul. Onu aynı bilgisayara değil, parola yöneticine ve kâğıda kaydet. Anahtarı kaybedersen verin sana da kapanır.

### Kaybolmadan önce hazırlık

- Üreticinin "cihazımı bul" özelliğini aç ve bir kez başka cihazdan dene.
- Telefonunun IMEI numarasını bir yere yaz. IMEI, cihazın kendi kimlik numarasıdır. Arama ekranına \`*#06#\` yazınca görünür. Bu kod telefon standardında (3GPP TS 22.030) tanımlıdır, SIM takılı olmasa da çalışır, yalnız numarayı gösterir ve ayar değiştirmez.
- Operatörünün ve bankanın numarasını telefonun dışında bir yerde tut.
- Cihazı satmadan önce yedek al, hesaplarından çıkış yap, sonra ayarlardan fabrika ayarlarına döndür. Bu işlem içindeki her şeyi siler ve geri alınamaz.`,Örnekler:`İlk örnek, üç güncelleme kaydından hangisinin önce ele alınacağını seçer.

\`\`\`python calistir
cihazlar = [
    {"ad": "telefon", "gecikme_gun": 2, "destek": True},
    {"ad": "dizüstü", "gecikme_gun": 45, "destek": True},
    {"ad": "eski tablet", "gecikme_gun": 400, "destek": False},
]
for c in cihazlar:
    if not c["destek"]:
        oneri = "destek bitmiş: yenilemeyi planla"
    elif c["gecikme_gun"] > 14:
        oneri = "bugün güncelle"
    else:
        oneri = "iyi durumda"
    print(c["ad"], "-", oneri)
\`\`\`
\`\`\`cikti
telefon - iyi durumda
dizüstü - bugün güncelle
eski tablet - destek bitmiş: yenilemeyi planla
\`\`\`

**Satır satır**

- Her cihaz bir sözlükte tutulur: adı, kaç gündür güncellenmediği ve desteğin sürüp sürmediği.
- \`if not c["destek"]\` önce denetlenir, çünkü desteği biten cihazda "güncelle" demek bir işe yaramaz.
- \`> 14\` bu örnek için seçilmiş bir sınırdır, bir standart değildir. Acil güvenlik güncellemesinde beklemek gerekmez.

İkinci örnek, bir yedeği özet değeriyle doğrular. Aynı içerik her zaman aynı özeti verir.

\`\`\`python calistir
import hashlib

def ozet(metin):
    return hashlib.sha256(metin.encode("utf-8")).hexdigest()[:12]

asil = "tatil notları: 3 gün"
yedek = "tatil notları: 3 gün"
bozuk = "tatil notları: 8 gün"

print("yedek sağlam mı:", ozet(asil) == ozet(yedek))
print("bozuk sağlam mı:", ozet(asil) == ozet(bozuk))
\`\`\`
\`\`\`cikti
yedek sağlam mı: True
bozuk sağlam mı: False
\`\`\`

**Satır satır**

- \`sha256\` içerikten sabit uzunlukta bir özet çıkarır. Tek karakter değişince özet bütünüyle değişir.
- \`[:12]\` yalnız ilk 12 karakteri alır; burada okumayı kolaylaştırmak için kısalttık.
- Yedek programlarının "doğrula" seçeneği benzer bir karşılaştırma yapar.
- Özetin tutması dosyanın bozulmadığını gösterir. Doğru klasörleri yedekleyip yedeklemediğini ise ancak geri yükleyince anlarsın.`,"Sık yapılan hatalar":`- **"Sonra anımsat" düğmesine her gün basmak.** Açık haftalarca kalır. Düzeltme: Otomatik güncellemeyi uyuduğun saate ayarla.
- **Tek harici diski yedek değil, arşiv yapmak.** Dosyayı bilgisayardan silip yalnız diskte tutarsan tek kopyan olur. Düzeltme: Kopyaları say.
- **Kurtarma anahtarını şifrelediğin bilgisayarda saklamak.** Kilitlenince anahtar da içeride kalır. Düzeltme: Ayrı yerde tut.
- **PIN'i kısa tutup parmak izine güvenmek.** Parmak izi tutmayınca cihaz PIN ister. Düzeltme: PIN'i uzat, parmak izini kolaylık olarak gör.`,Özet:`- Güncelleme bilinen açıkları kapatır; otomatik yap ve yeniden başlatmayı erteleme.
- 3-2-1: üç kopya, iki tür ortam, biri başka yerde. Bir kopya çevrimdışı dursun.
- Geri yüklemeyi denemediğin yedeğe güvenme.
- Ekran kilidi çalışan cihazı, şifreleme sökülmüş depolamayı korur.
- "Cihazımı bul", kurtarma anahtarı ve önemli numaraları kaybetmeden önce hazırla.`},y={id:e,baslik:t,sure:35,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};