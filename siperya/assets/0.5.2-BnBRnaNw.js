var e=`0.5.2`,t=`Çok adımlı doğrulama (MFA)`,n=35,r=[`0.5.1`],i=[`Bildiğin, sahip olduğun ve olduğun şey etkenlerini ayırabilirsin`,`SMS, uygulama kodu, onay bildirimi ve güvenlik anahtarını güçlerine göre sıralayabilirsin`,`Beklemediğin bir onay isteğinin ne anlama geldiğini ve ne yapacağını söyleyebilirsin`,`Telefonunu kaybetmeden önce kurtarma yolunu hazırlayabilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-B`,l=`ajan-inceleyici-3`,u=`2026-12-22`,d={tur:`akis`,baslik:`Parola çalındı, giriş neden başarısız oldu`,adimlar:[{baslik:`Parola biliniyor`,metin:`Saldırgan başka bir sızıntıdan parolayı bulmuş ve doğru yazıyor. Tek adım olsaydı içerideydi.`,kod:`hesap=ayla  parola=doğru`},{baslik:`İkinci etken isteniyor`,metin:`Site, parolanın yanında hesap sahibinin cihazında bulunan bir şeyi ister.`,kod:`ikinci adım bekleniyor`},{baslik:`Beklenmeyen istek`,metin:`Ayla'nın telefonuna onay isteği düşer. Kendisi giriş yapmadığı için reddeder.`,kod:`Giriş isteği  ->  REDDET`},{baslik:`Asıl iş şimdi başlar`,metin:`İstek, parolanın başkasında olduğunu gösterir. Ayla siteyi kendisi açar, parolasını değiştirir ve oturumları denetler.`,kod:`parola değiştir + oturumları kapat`}]},f=[{yonerge:`Bir site parola ve ardından "ilk evcil hayvanının adı"nı soruyor. Kaç **farklı** etken kullanılıyor?`,ipucu:`İkisi de hangi türden: bildiğin mi, sahip olduğun mu?`,cevaplar:[`1`,`bir`,`tek`,`1 etken`],aciklama:`İkisi de bildiğin şeydir. İki soru sormak iki etken etmez; aynı oltalama ikisini de alabilir.`},{yonerge:`Doğrulama uygulaması çoğunlukla kaç saniyede bir yeni kod üretir?`,ipucu:`Uygulamadaki küçük geri sayım yarım dakikadır.`,cevaplar:[`30`,`otuz`,`30 saniye`],aciklama:`RFC 6238 varsayılan adım olarak 30 saniye önerir. Kod, ortak gizli değer ile saatten hesaplanır.`},{yonerge:`Gece 03.00'te telefonuna art arda giriş onayı istekleri geliyor. Hiçbirini sen başlatmadın. Hangi düğmeye basarsın?`,ipucu:`Susturmak için onaylamak, kapıyı açmaktır.`,cevaplar:[`reddet`,`red`,`hayır`,`ret`,`reddederim`],aciklama:`Reddet, sonra parolanı değiştir. Bu istekler parolanın başkasında olduğunu gösterir.`}],p={dil:`python`,yonerge:'Bir giriş kaydında onay istekleri var. `bombardiman(istekler, sinir)` işlevi, reddedilen istek sayısı `sinir` değerine ulaşmışsa `True` döndürsün. Sayma bölümü eksik: yalnız `"ret"` olanları say.',baslangic:`def bombardiman(istekler, sinir):
    ret_sayisi = 0
    for istek in istekler:
        pass   # istek "ret" ise ret_sayisi değerini bir artır
    return ret_sayisi >= sinir

print(bombardiman(["ret", "ret", "onay", "ret"], 3))`,cozum:`def bombardiman(istekler, sinir):
    ret_sayisi = 0
    for istek in istekler:
        if istek == "ret":
            ret_sayisi = ret_sayisi + 1
    return ret_sayisi >= sinir

print(bombardiman(["ret", "ret", "onay", "ret"], 3))`,sinama:`assert bombardiman(["ret", "ret", "onay", "ret"], 3) is True, "Üç ret var ve sınır üç: True beklenir."
assert bombardiman(["onay", "onay", "onay"], 3) is False, "Onaylar sayılmamalı: False beklenir."
assert bombardiman(["ret", "ret"], 3) is False, "İki ret sınırın altında: False beklenir."
assert bombardiman([], 1) is False, "Hiç istek yoksa False beklenir."`,ipuclari:['`pass` "hiçbir şey yapma" demektir. Onun yerine bir koşul yaz.','Karşılaştırmada çift eşittir kullan: `if istek == "ret":`',"Koşulun altına bir girintiyle `ret_sayisi = ret_sayisi + 1` yaz."],aciklama:`Hizmetler de buna benzer bir sayaç tutar: kısa sürede çok istek gelirse yenisini göndermez ve hesabı incelemeye alır. NIST kılavuzu anlık bildirimlerin sayısına makul bir sınır konmasını önerir.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Hangisi gerçekten iki **farklı** etken kullanır?`,secenekler:[{metin:`Parola ve PIN`,aciklama:`İkisi de bildiğin şeydir.`},{metin:`Parola ve güvenlik anahtarı`,dogru:!0,aciklama:`Biri bildiğin, öbürü sahip olduğun şeydir. İkisini aynı anda çalmak çok daha zordur.`},{metin:`Parmak izi ve yüz tanıma`,aciklama:`İkisi de olduğun şeydir, yani aynı türdendir.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Çok adımlı doğrulamanın yaygın İngilizce kısaltması nedir? (Üç harf)`,cevaplar:[`MFA`,`2FA`],aciklama:`Multi-factor authentication. Tam iki etken varsa 2FA da denir.`},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:`Oltalamaya karşı en dayanıklı ikinci adım hangisidir?`,secenekler:[{metin:`FIDO/WebAuthn güvenlik anahtarı`,dogru:!0,aciklama:`İmza alan adına bağlıdır. Sahte site, gerçek sitede geçecek bir yanıt elde edemez.`},{metin:`Uygulamanın ürettiği altı haneli kod`,aciklama:`SMS'ten iyidir ama kodu sahte siteye yazarsan saldırgan birkaç saniye içinde gerçek sitede kullanabilir.`},{metin:`SMS ile gelen kod`,aciklama:`Hem sahte siteye yazılabilir hem de SIM değişikliğiyle başkasına gidebilir.`},{metin:`Güvenlik sorusu`,aciklama:`Bu bildiğin bir şeydir ve çoğu zaman sosyal medyadan bulunur.`}]},{id:`s4`,zorluk:`orta`,tur:`log`,soru:`Kayda göre hesap sahibinin ilk yapması gereken nedir?`,metin:`02:14  onay isteği  konum=bilinmiyor  yanıt=ret
02:15  onay isteği  konum=bilinmiyor  yanıt=ret
02:16  onay isteği  konum=bilinmiyor  yanıt=ret
02:18  arayan: "Destek ekibi. İstekleri durdurmak için birini onayla."`,secenekler:[{metin:`Arayanın dediğini yapıp bir isteği onaylamak`,aciklama:`Tam olarak saldırganın istediği budur. Onay kapıyı açar.`},{metin:`Telefonu kapatıp sabahı beklemek`,aciklama:`Reddetmek iyi ama yetmez. Parola hâlâ başkasında ve denemeler sürer.`},{metin:`Kapatıp parolasını değiştirmek`,dogru:!0,aciklama:`İstekler parolanın bilindiğini gösterir. Siteyi kendisi açıp parolasını değiştirince eski parolayla yeni istek üretilemez.`}]},{id:`s5`,zorluk:`orta`,tur:`hata`,soru:`Bu MFA kurulumundaki en büyük eksik nedir?`,metin:`Yöntem            : doğrulama uygulaması (telefon)
Yedek yöntem      : yok
Kurtarma kodları  : ekran görüntüsü, aynı telefonun galerisinde`,secenekler:[{metin:`Uygulama yerine SMS seçilmeliydi`,aciklama:`SMS daha zayıftır; değiştirmek durumu kötüleştirir.`},{metin:`Kodlar 30 saniyede değiştiği için yavaştır`,aciklama:`Kısa süre kasıtlıdır; çalınan kodun ömrünü azaltır.`},{metin:`Yedeğin asıl cihazda durması`,dogru:!0,aciklama:`Yedek, asıl cihazdan ayrı durmalıdır. Kodları kâğıda yaz veya başka yerdeki parola yöneticisinde tut.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`Bir site yalnız SMS ile ikinci adım sunuyor. En doğru karar hangisi?`,secenekler:[{metin:`Zayıf olduğu için hiç açmamak`,aciklama:`SMS'in kusurları var ama tek başına paroladan iyidir. Yalnız sızmış parolayla yapılan bir girişi yarıda bırakır.`},{metin:`Açmak ve daha güçlü seçenek gelince geçmek`,dogru:!0,aciklama:`CISA da herhangi bir MFA'nın hiç olmamasından iyi olduğunu, SMS'in son çare olarak kullanılacağını söyler.`},{metin:`Açmak ve artık parolanın önemsiz olduğunu düşünmek`,aciklama:`İki kilitten birini açık bırakmak, ikincisine tek başına yük bindirir.`}]}],h=[{on:`Üç etken türü nedir?`,arka:`Bildiğin (parola, PIN), sahip olduğun (telefon, güvenlik anahtarı), olduğun (parmak izi, yüz).`},{on:`MFA yöntemlerini güçlüden zayıfa sırala.`,arka:`FIDO güvenlik anahtarı veya geçiş anahtarı; uygulama kodu ve sayı eşleştirmeli bildirim; sayı eşleştirmesiz bildirim; SMS veya sesli arama.`},{on:`Beklemediğin onay isteği ne demektir?`,arka:`Büyük olasılıkla parolan başkasında. Reddet, siteyi kendin aç, parolanı değiştir.`},{on:`Kurtarma kodu nerede durmalı?`,arka:`Asıl cihazdan ayrı bir yerde: kâğıtta veya başka cihazdan da açılan parola yöneticisinde.`},{on:`Sana gelen doğrulama kodunu kimler isteyebilir?`,arka:`Hiç kimse. Kodu yalnız kendi açtığın giriş sayfasına yazarsın.`}],g=[{terim:`Çok adımlı doğrulama`,en:`multi-factor authentication, MFA`,tanim:`Girişte en az iki farklı türden etken isteme.`},{terim:`Zamana dayalı tek kullanımlık kod`,en:`TOTP`,tanim:`Ortak gizli değer ve saatten hesaplanan, kısa ömürlü kod.`},{terim:`Onay bombardımanı`,en:`push bombing, MFA fatigue`,tanim:`Kullanıcı bıkıp onaylasın diye art arda onay isteği gönderme.`},{terim:`SIM değişikliği dolandırıcılığı`,en:`SIM swap`,tanim:`Operatörü kandırıp telefon numarasını saldırganın SIM kartına taşıtma.`},{terim:`Güvenlik anahtarı`,en:`security key`,tanim:`Özel anahtarı içinde saklayan ve girişte imza üreten küçük donanım.`}],_=[{ad:`NIST SP 800-63B-4: Kimlik doğrulama ve doğrulayıcı yönetimi`,url:`https://pages.nist.gov/800-63-4/sp800-63b.html`},{ad:`CISA: Oltalamaya dayanıklı MFA (bilgi notu, PDF)`,url:`https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf`},{ad:`OWASP Multifactor Authentication Cheat Sheet`,url:`https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html`},{ad:`RFC 6238: TOTP`,url:`https://www.rfc-editor.org/rfc/rfc6238.html`},{ad:`MITRE ATT&CK T1621: MFA isteği üretme`,url:`https://attack.mitre.org/techniques/T1621/`}],v={Sezgi:`Bankadaki kiralık kasayı düşün. Kasayı açmak için senin anahtarın yetmez, görevlinin anahtarı da gerekir. Hırsız cebinden anahtarını alsa bile kapı açılmaz. İki anahtar farklı kişilerde durduğu için ikisini birden çalmak çok daha zordur.

**Çok adımlı doğrulama** hesabına ikinci bir kilit takar. Birinci kilit parolan, ikincisi çoğunlukla telefonun veya küçük bir güvenlik anahtarıdır. Parolan bir yerden sızsa bile giriş yarım kalır.

Benzetmenin sınırı: Kasadaki görevli seni tanır. İkinci adımın kimi türleri ise yalnız "bu kod doğru mu?" diye bakar, kodu kimin yazdığını bilmez. Kodu kandırılıp başkasına verirsen kilit onun için de açılır. Bu yüzden ikinci adımın **türü** önemlidir.`,"Teknik anlatım":`### Üç etken

Kimliğini kanıtlamanın üç yolu vardır:

- **Bildiğin şey:** parola, PIN
- **Sahip olduğun şey:** telefon, güvenlik anahtarı, akıllı kart
- **Olduğun şey:** parmak izi, yüz

Çok adımlı doğrulama **farklı türden** en az iki etken ister. Parola ile güvenlik sorusu iki adımdır ama tek etkendir; ikisi de bildiğin şeydir ve aynı sahte sayfaya yazılabilir.

### Yöntemler aynı güçte değil

CISA'nın sıralaması güçlüden zayıfa şöyledir:

| Yöntem | Nasıl çalışır | Zayıf yanı |
|---|---|---|
| FIDO/WebAuthn: güvenlik anahtarı, geçiş anahtarı | Alan adına bağlı imza üretir | Kaybetmeye karşı ikinci anahtar gerekir |
| Uygulama kodu (TOTP) | Telefon saatten ve gizli değerden kod hesaplar | Kod sahte siteye yazılabilir |
| Sayı eşleştirmeli bildirim | Ekrandaki sayıyı telefona girersin | Sahte site sayıyı da gösterebilir |
| Yalnız "Onayla" bildirimi | Tek dokunuş yeter | Bıktırıp onaylatma |
| SMS veya sesli arama | Operatör kod iletir | Oltalama, SIM değişikliği, telefon şebekesi açıkları |

NIST de telefon şebekesi üzerinden gelen kodu "kısıtlı" yöntem sayar. Kod elle yazılıyorsa oltalamaya dayanıklı kabul edilmez. E-postayla gelen kodu ise bu amaçla kabul etmez, çünkü e-posta hesabına çoğu zaman yalnız bir parolayla girilir.

Bu tablodan yanlış sonuç çıkarma: **herhangi bir ikinci adım, hiç olmamasından iyidir.** Site yalnız SMS sunuyorsa aç, daha iyisi gelince değiştir.

### Uygulama kodu nasıl oluşur

Kurulumda bir karekod okutursun. İçinde yalnız senin telefonun ile sitenin bildiği gizli bir değer vardır. İkisi de bu değeri o anki saatle birleştirip aynı kodu hesaplar. Telefonun internete bağlı olması gerekmez ama saati doğru olmalıdır. Varsayılan adım 30 saniyedir.

Karekodun kendisi gizli değerdir. Ekran görüntüsünü paylaşmak, kod üretecini paylaşmaktır.

### Aradaki sahte site

Kod neden yetmeyebilir? Kandırılan kişi parolasını ve kodunu sahte sayfaya yazar. Sayfanın arkasındaki kişi ikisini hemen gerçek siteye girer. Kod doğrudur ve süresi dolmamıştır. Site, kodu kimin yazdığını ayırt edemez.

Güvenlik anahtarı ve geçiş anahtarı bu yolu kapatır. Tarayıcı bulunduğu adresi imzaya katar. Sahte adres için üretilen yanıt gerçek sitede geçmez.

### Onay bombardımanı

Parolanı bilen biri art arda giriş dener ve telefonuna onay istekleri yağar. Amaç, bıkıp birini onaylamandır. Bazen ardından "destek ekibi" arar ve onaylamanı ister. Kural basittir: **başlatmadığın girişi onaylama.** İstek sana ayrıca değerli bir bilgi verir: parolan artık gizli değildir.

### Kaybetmeye hazırlık

İkinci adım, telefonun kaybolunca seni de dışarıda bırakabilir. Kurulumu yaptığın gün şunları hazırla:

1. **Kurtarma kodlarını** indir, kâğıda yaz veya yazdır, telefondan ayrı sakla. Her kod genellikle bir kez kullanılır.
2. **İkinci bir yöntem** ekle: yedek güvenlik anahtarı veya başka cihazda geçiş anahtarı.
3. Telefon değiştirirken eskisini sıfırlamadan önce uygulamadaki hesapları taşı ve yeni telefonda bir giriş dene.
4. Operatörün SIM değişikliği için ek parola veya bildirim sunuyorsa aç.`,Örnekler:`İlk örnek, kodun neden 30 saniyede bir değiştiğini gösterir. Zaman, adım numarasına çevrilir.

\`\`\`python calistir
for saniye in [0, 29, 30, 59, 60]:
    adim = saniye // 30
    print("saniye", saniye, "-> adım", adim)
\`\`\`
\`\`\`cikti
saniye 0 -> adım 0
saniye 29 -> adım 0
saniye 30 -> adım 1
saniye 59 -> adım 1
saniye 60 -> adım 2
\`\`\`

**Satır satır**

- \`saniye // 30\` tamsayı bölmesidir, küsuratı atar. 0 ile 29 arası aynı sonucu verir.
- Telefon ve site aynı adım numarasını bulduğu sürece aynı kodu hesaplar.
- 29'dan 30'a geçince adım değişir ve yeni kod oluşur. Telefonun saati dakikalarca kaymışsa kodların tutmamasının nedeni budur.

İkinci örnek, aynı sahte sitede iki yöntemin sonucunu karşılaştırır. Yalnız kuralı canlandırır.

\`\`\`python calistir
gercek = "kurgubadem.lab"
sahte = "kurgubadem-giris.lab"

def kod_gecer_mi(yazilan_yer):
    return True               # koda bakılır, nereye yazıldığına değil

def imza_gecer_mi(yazilan_yer):
    return yazilan_yer == gercek   # imza, adresi de içerir

for yer in [gercek, sahte]:
    print(yer, "| kod:", kod_gecer_mi(yer), "| imza:", imza_gecer_mi(yer))
\`\`\`
\`\`\`cikti
kurgubadem.lab | kod: True | imza: True
kurgubadem-giris.lab | kod: True | imza: False
\`\`\`

**Satır satır**

- \`kod_gecer_mi\` her zaman \`True\` döner, çünkü kod hangi sayfaya yazıldığı bilgisini taşımaz. Süresi dolmadan iletilirse geçerlidir.
- \`imza_gecer_mi\` adresi karşılaştırır. Sahte adreste üretilen yanıt gerçek sitede reddedilir.
- İki yöntem doğru sitede aynı görünür. Fark, kandırıldığın gün ortaya çıkar.`,"Sık yapılan hatalar":`- **Kodu telefonda birine okumak.** Hiçbir gerçek kurumun senin kodunu bilmesi gerekmez. Düzeltme: Kapat, kurumu kendi bildiğin numaradan ara.
- **İsteği susturmak için onaylamak.** Kapıyı açarsın. Düzeltme: Reddet ve parolanı değiştir.
- **Kurtarma kodunu aynı telefonda tutmak.** Telefon gidince ikisi birden gider. Düzeltme: Kâğıda yaz, ayrı yerde sakla.
- **Yalnız bankada açıp e-postada açmamak.** Banka dahil pek çok hesap e-postadan sıfırlanır. Düzeltme: Önce e-posta.`,"Güvenlik döngüsü":`### Neden

Parola tek kilit olduğunda, sızması hesabı kaybetmeye yeter. İkinci adım bunu zorlaştırır ama elle yazılan kod veya tek dokunuşluk onay, kandırılan kişi tarafından saldırgana verilebilir. Zayıflık çoğu zaman teknikte değil, isteğin bağlamının görünmemesindedir.

### Tespit

Başlatmadığın onay isteği, istemediğin SMS kodu, "yeni cihaz eklendi" bildirimi ve telefonunun birden şebekesiz kalması belirtidir. Sonuncusu SIM değişikliğini gösterebilir. Kurumlar kısa sürede çok sayıda ret ve ardından gelen bir onayı alarm olarak izler.

### Düzeltme

İsteği reddet. Siteyi adresini kendin yazarak aç, parolayı değiştir, bütün oturumları kapat ve kayıtlı ikinci adım cihazlarını denetle; tanımadığını sil. Şebeken beklenmedik biçimde kesildiyse başka bir telefondan operatörünü ve bankanı ara.

### Önleme

Önemli hesaplarda güvenlik anahtarı veya geçiş anahtarı kullan. Onay bildirimi kullanıyorsan sayı eşleştirmeyi aç. Yedek yöntemi ilk günden hazırla. Mümkün olan yerde daha zayıf yöntemi kapat, çünkü saldırgan en zayıf seçeneği dener.`,Özet:`- MFA farklı türden en az iki etken ister.
- En güçlüsü alan adına bağlı FIDO yöntemleridir, en zayıfı SMS ve sesli aramadır; yine de hiç yoktan iyidir.
- Kodunu kimseyle paylaşma, başlatmadığın isteği onaylama.
- Beklenmeyen istek parolanın bilindiğini gösterir: parolanı değiştir.
- Kurtarma kodunu ve ikinci yöntemi telefonundan ayrı hazırla.`},y={id:e,baslik:t,sure:35,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};