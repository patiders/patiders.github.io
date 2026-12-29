var e=`0.5.1`,t=`Parola, parola yöneticisi ve geçiş anahtarı (passkey)`,n=40,r=[`0.4.3`],i=[`Bir parolanın gücünü uzunluk, rastgelelik ve benzersizlik açısından değerlendirebilirsin`,`Parola yöneticisinin neyi çözdüğünü ve hangi riski taşıdığını açıklayabilirsin`,`Geçiş anahtarının sahte sitede neden çalışmadığını anlatabilirsin`,`Kendi hesapların için öncelik sırası olan bir plan çıkarabilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-B`,l=`ajan-inceleyici-3`,u=`2026-12-22`,d={tur:`karsilastirma`,baslik:`Sahte sitede parola ve geçiş anahtarı`,sol:{baslik:`Parola`,metin:`Parola senin kafandadır. Sahte siteyi fark etmezsen yazarsın, karşı taraf da aynı metni gerçek sitede kullanabilir.`,kod:`sahte site  <-  parola  ->  gerçek sitede de geçer`},sag:{baslik:`Geçiş anahtarı`,metin:`Anahtar yalnız oluşturulduğu alan adında kullanılır. Adres farklıysa cihazın onu sunmaz. Karşı tarafa özel anahtar hiç gitmez.`,kod:`sahte site  <-  (eşleşen anahtar yok)`}},f=[{yonerge:`Aynı parolayı üç sitede kullanıyorsun. Birinden parolalar sızdı. Kaç hesabının parolasını değiştirmen gerekir?`,ipucu:`Saldırgan sızan parolayı yalnız sızdığı sitede mi dener?`,cevaplar:[`3`,`üç`,`üçü de`,`hepsi`,`üçünün de`],aciklama:`Sızan ad ve parola çiftleri başka sitelerde otomatik denenir. Parola aynıysa üç hesap da açıktır.`},{yonerge:`Parola tek başına koruyorsa (ikinci adım yoksa) NIST'in güncel kılavuzuna göre site en az kaç karakter istemelidir?`,ipucu:`8 değil. 8, parolanın yanında ikinci bir adım varsa kabul edilen alt sınırdır.`,cevaplar:[`15`,`on beş`,`15 karakter`],aciklama:`NIST SP 800-63B-4: parola tek etkense en az 15, çok adımlı doğrulamanın bir parçasıysa en az 8 karakter.`},{yonerge:`Parola yöneticin kayıtlı parolayı bir giriş sayfasında kendiliğinden önermedi. İlk olarak neyi denetlersin?`,ipucu:`Yönetici kaydı neye göre eşleştirir?`,cevaplar:[`adresi`,`adres`,`alan adını`,`alan adı`,`site adresini`,`sitenin adresini`,`sayfanın adresini`,`web adresini`,`adres çubuğunu`,`url`],aciklama:`Yönetici kaydı alan adına göre eşleştirir. Öneri gelmemesi bazen sayfanın farklı kodlanmasındandır, bazen de yanlış sitede olduğunun ilk işaretidir.`}],p={dil:`python`,yonerge:'`degerlendir(parola, kullanilan)` işlevini tamamla. Sırayla üç kuralı uygula: 15 karakterden kısaysa `"kısa"`, `kullanilan` listesinde varsa `"tekrar"`, ikisi de değilse `"uygun"` döndür. İkinci kural eksik.',baslangic:`def degerlendir(parola, kullanilan):
    if len(parola) < 15:
        return "kısa"
    # Eksik kural: parola daha önce kullanılmış mı?
    return "uygun"

eski = ["mavi-kasik-bulut-dere"]
print(degerlendir("kedi123", eski))
print(degerlendir("mavi-kasik-bulut-dere", eski))`,cozum:`def degerlendir(parola, kullanilan):
    if len(parola) < 15:
        return "kısa"
    if parola in kullanilan:
        return "tekrar"
    return "uygun"

eski = ["mavi-kasik-bulut-dere"]
print(degerlendir("kedi123", eski))
print(degerlendir("mavi-kasik-bulut-dere", eski))`,sinama:`eski = ["mavi-kasik-bulut-dere", "kisa1"]
for p, beklenen in [("kedi123", "kısa"), ("mavi-kasik-bulut-dere", "tekrar"), ("fener-somun-gezegen-ot", "uygun"), ("kisa1", "kısa"), ("a" * 14, "kısa"), ("a" * 15, "uygun")]:
    gelen = degerlendir(p, eski)
    assert gelen == beklenen, f"'{p}' için '{beklenen}' bekleniyordu, '{gelen}' geldi."`,ipuclari:["Bir değerin listede olup olmadığını `in` sözcüğüyle sorarsın.","Yeni `if`, ilk `if` ile aynı hizada olmalı ve ondan sonra gelmeli.",'`if parola in kullanilan:` ve altında bir girintiyle `return "tekrar"`.'],aciklama:'Bu küçük denetim ideal değildir: on beş tane `a` harfine "uygun" diyor. Gerçek siteler parolayı ayrıca sızmış ve yaygın parolalar listesiyle karşılaştırmalıdır. Gerçek parolanı alıştırma kodlarına yazma.'},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Bir parolanın her hesapta farklı olması en çok neye karşı korur?`,secenekler:[{metin:`Bilgisayarın zamanla yavaşlamasına ve ısınmasına karşı`,aciklama:`Parola sayısının cihaz hızıyla ilgisi yoktur.`},{metin:`Sızan parolanın başka yerde denenmesine`,dogru:!0,aciklama:`Buna kimlik bilgisi doldurma (credential stuffing) denir. Parola benzersizse sızıntı tek hesapla sınırlı kalır.`},{metin:`Klavyenin bozulmasına`,aciklama:`Parolanın farklı olması donanımı etkilemez.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Bütün parolalarını şifreli bir kasada saklayan ve senin yerine dolduran programa ne denir?`,cevaplar:[`parola yöneticisi`,`şifre yöneticisi`,`password manager`],aciklama:`Sen yalnız kasayı açan ana parolayı hatırlarsın, gerisini program üretir ve saklar.`},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:`Hangisi NIST'in güncel kılavuzuyla uyumlu bir site kuralıdır?`,secenekler:[{metin:`Parolalar 90 günde bir değişmeli`,aciklama:`Kılavuz düzenli zorunlu değişikliği yasaklar. İnsanlar zorlanınca sonuna sayı ekleyip tahmin edilebilir parolalar seçer.`},{metin:`Parolada büyük harf, rakam ve işaret zorunlu olmalı`,aciklama:`Bu tür karışım kuralları kılavuzda istenmez; kullanıcıları benzer kalıplara iter.`},{metin:`Parola alanına yapıştırma kapatılmalı`,aciklama:`Tam tersi: parola yöneticisine izin verilmesi gerekir ve yapıştırma da önerilir.`},{metin:`Sızmış parolalar reddedilmeli`,dogru:!0,aciklama:`Yaygın, beklenen ve sızmış parolalar engelleme listesiyle reddedilir.`}]},{id:`s4`,zorluk:`orta`,tur:`log`,soru:`Bir sitenin giriş günlüğünde şunlar var. En olası açıklama hangisi?`,metin:`10:00:01  203.0.113.9  hesap=ayla   sonuc=basarisiz
10:00:01  203.0.113.9  hesap=bora   sonuc=basarisiz
10:00:02  203.0.113.9  hesap=cemre  sonuc=basarili
10:00:02  203.0.113.9  hesap=deniz  sonuc=basarisiz
10:00:03  203.0.113.9  hesap=elif   sonuc=basarisiz`,secenekler:[{metin:`Başka yerden sızmış ad ve parola çiftleri otomatik deneniyor`,dogru:!0,aciklama:`Her hesap bir kez deneniyor ve biri tutmuş. Cemre büyük olasılıkla parolasını başka sitede de kullanıyordu.`},{metin:`Cemre parolasını birkaç kez yanlış yazmış`,aciklama:`Cemre'nin hiç başarısız denemesi yok. Denemeler farklı hesaplara ait.`},{metin:`Site bakım için kapatılmış`,aciklama:`Kapalı bir site başarılı giriş kaydı üretmezdi.`}]},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:`Geçiş anahtarıyla giriş yaparken parmak izin siteye gönderilir mi?`,secenekler:[{metin:`Evet, site onu kendi kaydıyla karşılaştırır`,aciklama:`Site biyometrik veri almaz. Karşılaştırma cihazında yapılır.`},{metin:`Hayır, yalnız cihazında kullanılır`,dogru:!0,aciklama:`Siteye giden şey, cihazındaki özel anahtarla üretilmiş bir imzadır.`},{metin:`Evet ama şifrelenerek gönderilir`,aciklama:`Şifreli de olsa gönderilmez; siteye yalnız imza ve ilgili bilgiler gider.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`Parola yöneticisi kullanan birinin tek bir noktaya bağımlı olduğu söyleniyor. En dengeli yanıt hangisi?`,secenekler:[{metin:`Doğru, bu yüzden parolaları hatırda tutmak daha güvenlidir`,aciklama:`Onlarca benzersiz ve uzun parolayı hatırlamak gerçekçi değildir. Sonuçta parola yinelenir.`},{metin:`Yanlış, yöneticilerde hiç açık bulunmaz`,aciklama:`Her yazılımda açık bulunabilir. Güncel tutmak bu yüzden gerekir.`},{metin:`Risk gerçek ama küçültülebilir`,dogru:!0,aciklama:`Uzun ana parola, ikinci adım ve ayrı saklanan kurtarma kodu tek noktayı güçlü biçimde korur. Karşılığında o noktayı ciddiye almak gerekir.`}]}],h=[{on:`İyi parolanın üç özelliği?`,arka:`Uzun, rastgele ve her hesapta farklı.`},{on:`NIST'e göre en kısa parola kaç karakterdir?`,arka:`Parola tek başınaysa 15, çok adımlı doğrulamanın parçasıysa 8.`},{on:`Parola ne zaman değiştirilir?`,arka:`Takvime göre değil; sızdığına, başkasının öğrendiğine veya hesabın ele geçirildiğine dair işaret olduğunda.`},{on:`Geçiş anahtarında site neyi saklar?`,arka:`Yalnız açık anahtarı. Özel anahtar cihazında veya anahtar yöneticinde kalır.`},{on:`Geçiş anahtarı sahte sitede neden işe yaramaz?`,arka:`Anahtar oluşturulduğu alan adına bağlıdır; farklı adda cihaz onu sunmaz.`}],g=[{terim:`Parola yöneticisi`,en:`password manager`,tanim:`Parolaları şifreli kasada saklayan, üreten ve doğru sitede dolduran program.`},{terim:`Geçiş anahtarı`,en:`passkey`,tanim:`Bir siteye bağlı açık ve özel anahtar çiftiyle parolasız giriş yöntemi.`},{terim:`Parola cümlesi`,en:`passphrase`,tanim:`Birkaç rastgele sözcükten oluşan uzun parola.`},{terim:`Kimlik bilgisi doldurma`,en:`credential stuffing`,tanim:`Bir yerden sızan ad ve parola çiftlerini başka sitelerde deneme.`},{terim:`Engelleme listesi`,en:`blocklist`,tanim:`Yaygın veya sızmış olduğu için kabul edilmeyen parolaların listesi.`}],_=[{ad:`NIST SP 800-63B-4: Kimlik doğrulama ve doğrulayıcı yönetimi`,url:`https://pages.nist.gov/800-63-4/sp800-63b.html`},{ad:`OWASP Authentication Cheat Sheet`,url:`https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html`},{ad:`W3C: Web Authentication (WebAuthn) Level 3`,url:`https://www.w3.org/TR/webauthn-3/`},{ad:`MDN: Passkeys`,url:`https://developer.mozilla.org/en-US/docs/Web/Security/Authentication/Passkeys`},{ad:`MITRE ATT&CK T1110.004: Credential Stuffing`,url:`https://attack.mitre.org/techniques/T1110/004/`}],v={Sezgi:`Evinin, dolabının, bisikletinin ve iş yerinin kilidini aynı anahtarla açtığını düşün. Rahat bir çözümdür. Ama anahtarı spor salonunda düşürürsen bulan kişi yalnız dolabını değil, her yeri açar.

Parolayı yinelemek tam olarak budur. Unuttuğun küçük bir forum sızarsa e-postan da açılır. Çözüm her kapıya ayrı anahtar koymaktır. Yüz anahtarı cebinde taşıyamazsın; bu yüzden onları sağlam bir kasada tutar, yalnız kasanın anahtarını ezberlersin. **Parola yöneticisi** bu kasadır.

**Geçiş anahtarı** ise farklı bir düşüncedir. Kapıya bir sır söylemezsin. Kapı sana her seferinde yeni bir soru sorar, sen de yalnız sende olan bir mühürle yanıtlarsın. Kapı mührün sana ait olduğunu anlar ama onu taklit edemez.

Benzetmenin sınırı: Gerçek bir anahtarı kopyalamak için ona dokunmak gerekir. Parola ise fark edilmeden, uzaktan ve aynı anda binlerce kişiden çalınabilir.`,"Teknik anlatım":`### Parolayı ne güçlü yapar

**Uzunluk.** Her ek karakter olasılık sayısını katlar. Kısa bir parolaya işaret eklemek, uzunluğun sağladığını sağlamaz.

**Rastgelelik.** \`Istanbul2026!\` uzun ve karışık görünür ama şehir, yıl ve ünlem en çok denenen kalıplardandır. İnsan rastgele seçtiğini sanır, çoğu zaman alışkanlığını seçer. Seçimi programa veya zara bırak.

**Benzersizlik.** En güçlü parola bile başka sitede sızarsa değersizdir.

Ezberlemen gereken birkaç parola için **parola cümlesi** uygundur: birbiriyle ilgisiz, rastgele seçilmiş dört beş sözcük. Şarkı sözü veya atasözü kullanma, onlar rastgele değildir.

### Güncel kurallar ne diyor

Birçok yerde eski kurallar yaşıyor. NIST'in 2025'te yayımlanan SP 800-63B-4 kılavuzu siteler için şunları söyler:

| Konu | Güncel kural |
|---|---|
| En kısa uzunluk | Parola tek başınaysa 15, çok adımlı doğrulamanın parçasıysa 8 karakter |
| En uzun uzunluk | En az 64 karaktere izin verilmesi önerilir |
| Karışım zorunluluğu | Büyük harf, rakam gibi kurallar konmaz |
| Düzenli değiştirme | İstenmez; ele geçirilme belirtisi varsa zorunludur |
| Yaygın ve sızmış parolalar | Engelleme listesiyle reddedilir |
| Parola yöneticisi | İzin verilir, yapıştırma da önerilir |

Bu kurallar siteler içindir ama sana da yol gösterir: uzun seç, gereksiz yere değiştirme, sızınca hemen değiştir.

### Parola yöneticisi

Yönetici parolaları şifreli bir kasada tutar. Kasa **ana parola** ile açılır. Üç iş yapar: rastgele parola üretir, saklar ve doğru sitede doldurur. Üçüncüsü gözden kaçar ama değerlidir. Yönetici kaydı **alan adına** göre eşleştirir; benzer görünen sahte adreste öneri sunmaz.

Seçenekler: telefon ve bilgisayarındaki yerleşik yönetici, tarayıcının yöneticisi veya ayrı bir uygulama. Hepsi parolayı yinelemekten iyidir. Seçerken güncelleme geçmişine, ikinci adım desteğine ve dışa aktarma olanağına bak.

Riski açıkça bil: kasa tek noktadır. Bu yüzden ana parolan uzun ve yalnız oraya ait olsun, ikinci adımı aç, kurtarma kodunu kâğıda yazıp güvenli bir yerde sakla. Ana parolanı unutursan bazı hizmetler onu geri veremez.

### Geçiş anahtarı

**Geçiş anahtarı** (passkey), FIDO ve W3C WebAuthn standartlarına dayanan parolasız giriş yöntemidir. Kayıt sırasında cihazın iki anahtar üretir:

- **Özel anahtar** cihazında veya anahtar yöneticinde kalır, siteye gönderilmez.
- **Açık anahtar** siteye verilir. Sızsa bile onunla giriş yapılamaz.

Girişte site rastgele bir soru gönderir. Cihazın kilidini parmak izin, yüzün veya PIN ile açarsın ve özel anahtar soruyu imzalar. Site imzayı açık anahtarla doğrular. Parmak izin siteye gitmez.

Anahtar oluşturulduğu **alan adına bağlıdır**. Sahte bir adreste cihazın o anahtarı kullanmaz. Oltalamaya dayanıklı denmesinin nedeni budur.

Bazı anahtarlar yalnız tek cihazda veya donanım anahtarında durur, bazıları anahtar yöneticisiyle cihazların arasında eşitlenir. Eşitlenen anahtarda, eşitlemeyi yapan hesabı da çok iyi korumalısın. Her önemli hesap için ikinci bir anahtar veya kurtarma yöntemi ekle, yoksa cihazı kaybedince dışarıda kalabilirsin.

Bir site geçiş anahtarını kabul ederken eski parolayla girişi de açık bırakabilir. O durumda parolan hâlâ bir giriş yoludur; onu da uzun ve benzersiz tut.

### Nereden başlamalı

1. **E-posta hesabı.** Öbür hesapların parolası buradan sıfırlanır.
2. **Parola yöneticisi ve cihaz hesabı.**
3. **Banka ve ödeme.**
4. **Sosyal medya, okul, iş.**
5. Kalanlar. Kullanmadığın hesabı kapat.`,Örnekler:`İlk örnek, olasılık sayısının uzunlukla nasıl büyüdüğünü hesaplar. Yalnız **rastgele** seçilmiş parolalar için geçerlidir.

\`\`\`python calistir
import math

secenekler = [
    ("8 karakter, küçük harf", 26, 8),
    ("8 karakter, bütün klavye", 94, 8),
    ("16 karakter, küçük harf", 26, 16),
    ("5 sözcük, 7776'lık liste", 7776, 5),
]
for ad, cesit, adet in secenekler:
    bit = math.log2(cesit) * adet
    print(f"{ad:26} {bit:5.1f} bit")
\`\`\`
\`\`\`cikti
8 karakter, küçük harf      37.6 bit
8 karakter, bütün klavye    52.4 bit
16 karakter, küçük harf     75.2 bit
5 sözcük, 7776'lık liste    64.6 bit
\`\`\`

**Satır satır**

- \`cesit\` her adımda kaç seçenek olduğunu, \`adet\` kaç adım seçildiğini söyler.
- \`math.log2(cesit) * adet\` sonucu bit olarak verir. Her ek bit, denenecek olasılığı ikiye katlar.
- 16 küçük harf, bütün klavyeyi kullanan 8 karakterden çok daha güçlüdür: uzunluk kazanır.
- Son satırdaki sözcükler zarla veya programla seçilmelidir. Aklından seçersen hesap geçersiz olur.

İkinci örnek, geçiş anahtarının neden alan adına baktığını canlandırır. Gerçek şifreleme yapmaz, yalnız kuralı gösterir.

\`\`\`python calistir
anahtarlar = {"kurgubadem.lab": "ayla-anahtari"}

def giris(adres):
    if adres in anahtarlar:
        return "anahtar sunuldu, imza gönderildi"
    return "bu adres için anahtar yok"

print("kurgubadem.lab       :", giris("kurgubadem.lab"))
print("kurgubadern.lab      :", giris("kurgubadern.lab"))
\`\`\`
\`\`\`cikti
kurgubadem.lab       : anahtar sunuldu, imza gönderildi
kurgubadern.lab      : bu adres için anahtar yok
\`\`\`

**Satır satır**

- \`anahtarlar\` sözlüğü her anahtarı bir alan adıyla eşler.
- İkinci adresteki \`rn\` hızlı okunduğunda \`m\` gibi görünür. Gözün yanılabilir.
- \`if adres in anahtarlar\` harf harf karşılaştırır ve yanılmaz. Parola yöneticisinin otomatik doldurması da aynı nedenle işe yarar.`,"Sık yapılan hatalar":"- **Aynı parolanın sonuna site adı eklemek.** `Kalem!banka`, `Kalem!posta` düzenini tek sızıntı ele verir. Düzeltme: Her parola ayrı ayrı rastgele üretilsin.\n- **Yönetici öneri sunmayınca parolayı elle kopyalayıp yapıştırmak.** Bir uyarıyı atlamış olabilirsin. Düzeltme: Önce alan adını oku.\n- **Parolayı mesajla veya fotoğrafla saklamak.** Sohbet yedekleri ve galeriler başka yerlere eşitlenir. Düzeltme: Parola yöneticisine koy.\n- **Tek geçiş anahtarıyla yetinmek.** Telefonun kaybolursa kilitlenirsin. Düzeltme: İkinci cihaz veya donanım anahtarı ekle, kurtarma kodunu sakla.","Güvenlik döngüsü":`### Neden

Parola paylaşılan bir sırdır: sen de bilirsin, site de doğrular. İki taraftan biri hata yaparsa sır çıkar. İnsanlar çok sayıda parolayı hatırlayamadığı için yineler. Saldırgan da bir yerden sızan listeyi başka yerlerde otomatik dener.

### Tespit

Tanımadığın giriş bildirimi, istemediğin parola sıfırlama iletisi veya parola yöneticinin "bu parola sızmış" uyarısı ilk işaretlerdir. Hesabının son girişler sayfasına bak: cihaz, yer ve saat sana ait mi? Site sahibi açısından belirti, tek kaynaktan çok sayıda farklı hesabın denenmesidir.

### Düzeltme

Sızan parolayı hemen değiştir ve aynısını kullandığın her hesapta da değiştir. Sitenin adresini iletideki bağlantıdan değil, kendin yazarak aç. Ardından öbür oturumları kapat ve ikinci adımı aç.

### Önleme

Parola yöneticisi kullan, destekleyen her hesapta geçiş anahtarına geç, önce e-postanı koru. Kurtarma kodlarını çevrimdışı sakla. Kullanmadığın hesabı kapat; olmayan hesap sızmaz.`,Özet:`- Güçlü parola uzun, rastgele ve her hesapta farklıdır.
- Güncel kılavuz karışım zorunluluğunu ve düzenli değiştirmeyi istemez; sızıntıda değiştirmeyi ister.
- Parola yöneticisi üretir, saklar ve yanlış adreste önermeyerek uyarır.
- Geçiş anahtarında özel anahtar siteye gitmez ve yalnız kendi alan adında kullanılır.
- Önce e-postanı güvene al, kurtarma yöntemini hazırla.`},y={id:e,baslik:t,sure:40,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};