var e=`3.2.4`,t=`TLS ve sertifikalar`,n=60,r=[`3.1.6`,`3.2.3`],i=[`TLS 1.3 el sıkışmasının üç işini sırayla açıklayabilirsin`,`Bir sertifika zincirini ad, tarih, imza ve kök bakımından denetleyebilirsin`,`Joker adın hangi adlarla eşleştiğini söyleyebilirsin`,`Sertifika süresi dolmadan yenileme planı kurabilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-J`,l=`ajan-inceleyici-11`,u=`2026-12-23`,d={tur:`akis`,baslik:`TLS 1.3 el sıkışması`,adimlar:[{baslik:`ClientHello`,metin:`İstemci desteklediği sürümleri, şifre takımlarını, gitmek istediği adı ve geçici açık anahtarını yollar.`,kod:`-> sürümler, SNI=www.kurgunar.lab, key_share`},{baslik:`ServerHello`,metin:`Sunucu seçimini ve kendi geçici açık anahtarını yollar. İki taraf da aynı gizli değeri hesaplar, gerisi şifrelidir.`,kod:`<- TLS_AES_128_GCM_SHA256, key_share`},{baslik:`Kimlik kanıtı`,metin:`Sunucu sertifikasını ve el sıkışmanın özetine attığı imzayı yollar. İmza, sertifikadaki açık anahtarın özel eşine sahip olduğunu gösterir.`,kod:`<- {Certificate} {CertificateVerify} {Finished}`},{baslik:`İstemci denetler`,metin:`Zincir, ad, tarih ve imza doğrulanır. Biri bile tutmazsa bağlantı kesilir.`,kod:`kök güvenilir mi? ad uyuyor mu? süre geçerli mi?`},{baslik:`Uygulama verisi`,metin:`İstemci kendi bitiş iletisiyle birlikte ilk isteği yollayabilir. Tek gidiş dönüş yetmiştir.`,kod:`-> {Finished} [GET /]`}]},f=[{yonerge:"Sertifikada `*.kurgunar.lab` yazıyor. `a.b.kurgunar.lab` bu adla eşleşir mi? (evet/hayır)",ipucu:`Joker tam olarak bir etiketin yerine geçer.`,cevaplar:[`hayır`,`eşleşmez`],aciklama:"`*` yalnız en soldaki tek etiketi karşılar. `kurgunar.lab` adının kendisi de eşleşmez, ayrıca yazılmalıdır."},{yonerge:`Sunucu yalnız kendi sertifikasını yolluyor, ara sertifikayı yollamıyor. Bazı istemcilerde çalışıp bazılarında hata veriyor. Zincirde eksik olan parçanın adı nedir?`,ipucu:`Kök ile sunucu sertifikasının arasında durur.`,cevaplar:[`ara sertifika`,`ara`,`intermediate`,`ara sertifika kuruluşu`,`ara CA`],aciklama:`Bazı tarayıcılar eksik parçayı bulup tamamlar, birçok komut satırı aracı tamamlamaz. Sunucu, kök dışındaki bütün zinciri göndermelidir.`},{yonerge:`Bugün 23 Aralık 2026. Sertifika 1 Aralık 2026'da 200 gün için verilmişse yaklaşık hangi ayda biter? (2027'nin ayı)`,ipucu:`200 gün, yaklaşık altı buçuk aydır.`,cevaplar:[`Haziran`,`haziran 2027`,`6`,`06`],aciklama:`1 Aralık + 200 gün, 19 Haziran 2027'dir. Bu kadar kısa süreler elle takip edilemez, yenileme otomatik olmalıdır.`},{yonerge:`Sunucunun uzun ömürlü özel anahtarı bugün çalındı. Geçen yıl kaydedilmiş TLS 1.3 trafiği yalnız bu anahtarla çözülebilir mi? (evet/hayır)`,ipucu:`Oturum anahtarı geçici anahtarlardan üretilir ve sonra silinir.`,cevaplar:[`hayır`,`çözülemez`],aciklama:`Buna ileri gizlilik denir. Çalınan anahtar geçmişi açmaz, ama yenilenene dek sunucu taklit edilebilir.`}],p={dil:`python`,yonerge:'`denetle(zincir, ad, bugun, kokler)` işlevi sertifika zincirindeki sorunları liste olarak döndürsün. Zincir sunucu sertifikasıyla başlar; her öge `konu`, `veren`, `adlar`, `bas`, `son` (`YYYY-AA-GG`) ve `ca` alanlarını taşır. Denetimler sırayla: (1) `ad`, ilk sertifikanın `adlar` listesinde yoksa `"ad uyuşmuyor"` (joker yok); (2) her sertifika için `bugun`, `bas`-`son` aralığında değilse `"süre: <konu>"`; (3) her ardışık çiftte alttakinin `veren` değeri üsttekinin `konu` değerine eşit değilse `"zincir kopuk: <alttaki konu>"`; (4) ilk dışındaki her sertifikada `ca` doğru değilse `"CA değil: <konu>"`; (5) son sertifikanın `veren` değeri `kokler` içinde yoksa `"kök güvenilmiyor"`. İmza denetimi burada yapılmıyor.',baslangic:`def denetle(zincir, ad, bugun, kokler):
    sorun = []
    if ad not in zincir[0]["adlar"]:
        sorun.append("ad uyuşmuyor")
    if bugun > zincir[0]["son"]:
        sorun.append("süre: " + zincir[0]["konu"])
    return sorun

sunucu = {"konu": "www.kurgunar.lab", "veren": "Kurgu Ara CA", "adlar": ["www.kurgunar.lab"],
          "bas": "2026-12-01", "son": "2027-06-18", "ca": False}
ara = {"konu": "Kurgu Ara CA", "veren": "Kurgu Kök CA", "adlar": [], "bas": "2024-01-01", "son": "2026-12-20", "ca": True}
print(denetle([sunucu, ara], "www.kurgunar.lab", "2026-12-23", {"Kurgu Kök CA"}))`,cozum:`def denetle(zincir, ad, bugun, kokler):
    sorun = []
    if ad not in zincir[0]["adlar"]:
        sorun.append("ad uyuşmuyor")
    for s in zincir:
        if not s["bas"] <= bugun <= s["son"]:
            sorun.append("süre: " + s["konu"])
    for alt, ust in zip(zincir, zincir[1:]):
        if alt["veren"] != ust["konu"]:
            sorun.append("zincir kopuk: " + alt["konu"])
    for s in zincir[1:]:
        if not s["ca"]:
            sorun.append("CA değil: " + s["konu"])
    if zincir[-1]["veren"] not in kokler:
        sorun.append("kök güvenilmiyor")
    return sorun

sunucu = {"konu": "www.kurgunar.lab", "veren": "Kurgu Ara CA", "adlar": ["www.kurgunar.lab"],
          "bas": "2026-12-01", "son": "2027-06-18", "ca": False}
ara = {"konu": "Kurgu Ara CA", "veren": "Kurgu Kök CA", "adlar": [], "bas": "2024-01-01", "son": "2026-12-20", "ca": True}
print(denetle([sunucu, ara], "www.kurgunar.lab", "2026-12-23", {"Kurgu Kök CA"}))`,sinama:`def _s(**d):
    return {"konu": "www.kurgunar.lab", "veren": "Ara", "adlar": ["www.kurgunar.lab"], "bas": "2026-12-01", "son": "2027-06-18", "ca": False, **d}
def _a(**d):
    return {"konu": "Ara", "veren": "Kök", "adlar": [], "bas": "2024-01-01", "son": "2029-01-01", "ca": True, **d}
_k, _ad, _g = {"Kök"}, "www.kurgunar.lab", "2026-12-23"
for z, ad, b in [
    ([_s(), _a()], _ad, []),
    ([_s(), _a()], "posta.kurgunar.lab", ["ad uyuşmuyor"]),
    ([_s(), _a(son="2026-12-20")], _ad, ["süre: Ara"]),
    ([_s(bas="2027-01-01"), _a()], _ad, ["süre: www.kurgunar.lab"]),
    ([_s(veren="Başka"), _a()], _ad, ["zincir kopuk: www.kurgunar.lab"]),
    ([_s(), _a(ca=False)], _ad, ["CA değil: Ara"]),
    ([_s()], _ad, ["kök güvenilmiyor"]),
    ([_s(son="2026-12-22"), _a(veren="Sahte")], "x.lab", ["ad uyuşmuyor", "süre: www.kurgunar.lab", "kök güvenilmiyor"]),
]:
    g = denetle(z, ad, _g, _k)
    assert g == b, f"{b} bekleniyordu, {g} geldi."`,ipuclari:["`YYYY-AA-GG` biçimindeki tarihler metin olarak karşılaştırılınca doğru sıralanır: `bas <= bugun <= son`.","Ardışık çiftler için `zip(zincir, zincir[1:])` kullan. Tek ögeli zincirde bu döngü hiç dönmez.",'Beş denetimi beş ayrı blok yaz ve yönergedeki sırayı koru. Son satır: `if zincir[-1]["veren"] not in kokler`.'],aciklama:"`ca` denetimi atlanırsa sıradan bir site sertifikasının sahibi başka adlar için sertifika üretebilir. Gerçek doğrulamada bunlara imza, anahtar kullanım alanı, ad kısıtı ve iptal denetimi eklenir. Bu yüzden üretimde kendi doğrulayıcını yazma, bilinen kitaplığı kullan ve denetimi kapatma."},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Sertifika neyi bağlar?`,secenekler:[{metin:`Bir IP adresini bir MAC adresine`,aciklama:`Bunu ARP yapar.`},{metin:`Bir açık anahtarı bir ada`,dogru:!0,aciklama:`Güvenilen bir kuruluş, bu anahtarın bu ada ait olduğunu imzalar.`},{metin:`Bir siteyi güvenilir içeriğe`,aciklama:`İçeriğin doğruluğu denetlenmez.`},{metin:`Bir kullanıcıyı parolasına`,aciklama:`Bu, uygulamanın kimlik doğrulama işidir.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Sertifikanın geçerli olduğu adları taşıyan uzantının kısaltması nedir?`,cevaplar:[`SAN`,`subjectAltName`,`Subject Alternative Name`],aciklama:`Ad denetimi SAN listesine göre yapılır. RFC 9525, Common Name alanının bu iş için kullanılmamasını ister.`},{id:`s3`,zorluk:`orta`,tur:`log`,soru:`İzleme aracının çıktısına göre kullanıcı neden uyarı görüyor?`,metin:`bağlanılan ad : kurgunar.lab
bugün         : 2026-12-23
0  konu=www.kurgunar.lab  SAN=www.kurgunar.lab, *.vitrin.kurgunar.lab  2026-11-02 .. 2027-05-20  veren=Kurgu Ara CA
1  konu=Kurgu Ara CA      CA=evet                                      2024-01-01 .. 2029-01-01  veren=Kurgu Kök CA
güvenilen kökler: Kurgu Kök CA`,secenekler:[{metin:`Sertifikanın süresi dolmuş`,aciklama:`Bugün iki aralığın da içinde.`},{metin:`Ara sertifika eksik`,aciklama:`1 numaralı satırda var ve kökü güvenilen listede.`},{metin:`Bağlanılan ad SAN listesinde yok`,dogru:!0,aciklama:"Listede `www.` var ama alan adının kendisi yok. Joker de yalnız `vitrin` altındaki adları kapsıyor."}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:`TLS 1.3'te geçici anahtar değişimi olmasaydı en çok ne yitirilirdi?`,secenekler:[{metin:`İleri gizlilik`,dogru:!0,aciklama:`Oturumlar uzun ömürlü anahtara bağlı olsaydı, anahtar çalındığında kaydedilmiş geçmiş trafik de çözülebilirdi.`},{metin:`Sertifikaların süresinin dolması`,aciklama:`Süre sertifikanın alanıdır, anahtar değişiminden bağımsızdır.`},{metin:`Birden çok sitenin aynı IP'de durması`,aciklama:`Bunu SNI sağlar.`},{metin:`Verinin bütünlük denetimi`,aciklama:`Bütünlüğü kimlik doğrulamalı şifreleme sağlar. O yine var olurdu.`}]},{id:`s5`,zorluk:`orta`,tur:`hata`,soru:`Bir betikte "sertifika hatası" şöyle çözülmüş. Hangi satır tehlikelidir?`,metin:`1  bag = ssl.create_default_context()
2  bag.minimum_version = ssl.TLSVersion.TLSv1_2
3  bag.check_hostname = False
4  bag.verify_mode = ssl.CERT_NONE
5  bag.set_alpn_protocols(["h2", "http/1.1"])`,secenekler:[{metin:`1. satır`,aciklama:`Güvenli varsayılanlarla başlar. Doğru yöntem budur.`},{metin:`2. satır`,aciklama:`Eski sürümleri kapatır. TLS 1.0 ve 1.1 kullanım dışıdır (RFC 8996).`},{metin:`3 ve 4. satırlar`,dogru:!0,aciklama:`Bağlantı şifreli kalır ama kiminle olduğu bilinmez. Araya giren herkes kendi sertifikasıyla kabul edilir. Doğru çözüm eksik kökü eklemek veya sunucu zincirini düzeltmektir.`},{metin:`5. satır`,aciklama:`Yalnız HTTP sürümünü seçer.`}]},{id:`s6`,zorluk:`zor`,tur:`kod`,soru:`Joker ad eşleştirmesini düzelt.`,dil:`js`,yonerge:"`uyar(kalip, ad)` işlevi sertifikadaki kalıbın adla eşleşip eşleşmediğini döndürmeli. Karşılaştırma harf büyüklüğüne duyarsızdır. `*` yalnız en soldaki etiketin tamamı olabilir ve tam bir etiketi karşılar. Başlangıç kodu yalnız sona bakıyor.",baslangic:`function uyar(kalip, ad) {
  if (kalip.startsWith('*')) return ad.endsWith(kalip.slice(1));
  return kalip === ad;
}
console.log(uyar('*.kurgunar.lab', 'a.b.kurgunar.lab'));`,cozum:`function uyar(kalip, ad) {
  const k = kalip.toLowerCase().split('.');
  const a = ad.toLowerCase().split('.');
  if (k.length !== a.length || a.some((x) => !x)) return false;
  return k.every((p, i) => (i === 0 && p === '*') || p === a[i]);
}
console.log(uyar('*.kurgunar.lab', 'a.b.kurgunar.lab'));`,sinama:`for (const [k, a, b] of [
  ['*.kurgunar.lab', 'www.kurgunar.lab', true], ['*.kurgunar.lab', 'WWW.Kurgunar.lab', true],
  ['*.kurgunar.lab', 'a.b.kurgunar.lab', false], ['*.kurgunar.lab', 'kurgunar.lab', false],
  ['*.kurgunar.lab', '.kurgunar.lab', false], ['www.kurgunar.lab', 'www.kurgunar.lab', true],
  ['www.*.lab', 'www.kurgunar.lab', false], ['*.kurgunar.lab', 'www.kotukurgunar.lab', false],
]) bekle(uyar(k, a) === b, \`uyar('\${k}', '\${a}') sonucu \${b} olmalı.\`);`,ipuclari:["İki adı da noktalardan böl. Etiket sayıları farklıysa hemen `false` döndür; bu, `a.b.` durumunu çözer.","`every((parca, i) => (i === 0 && parca === '*') || parca === a[i])` jokeri yalnız en solda kabul eder. Boş etiketi ayrıca reddet."],aciklama:`Son eke bakan denetim, alt alan adlarını olması gerekenden geniş kabul eder. Metin benzerliği yerine etiket etiket karşılaştır.`}],h=[{on:`TLS'in üç güvencesi nedir?`,arka:`Gizlilik, bütünlük ve karşı tarafın kimliği.`},{on:`CertificateVerify neyi kanıtlar?`,arka:`Sunucunun, sertifikadaki açık anahtarın özel eşine şu an sahip olduğunu.`},{on:`Sunucu hangi sertifikaları göndermelidir?`,arka:`Kendi sertifikasını ve ara sertifikaları. Kökü istemci zaten bilir.`},{on:`0-RTT verisinin riski nedir?`,arka:`Yeniden oynatılabilir. Bu yüzden yalnız yinelenmesi zararsız isteklerde kullanılmalıdır.`},{on:`Genel güvenilen TLS sertifikasının en uzun süresi Aralık 2026'da kaç gündür?`,arka:`200 gün. 15 Mart 2027'de 100, 15 Mart 2029'da 47 güne iner.`}],g=[{terim:`Sertifika kuruluşu`,en:`certificate authority (CA)`,tanim:`Ad ile açık anahtar bağını imzalayan güvenilen kuruluş.`},{terim:`Ara sertifika`,en:`intermediate certificate`,tanim:`Kök adına imza atan, zincirin ortasındaki sertifika.`},{terim:`İleri gizlilik`,en:`forward secrecy`,tanim:`Uzun ömürlü anahtar çalınsa da geçmiş oturumların çözülememesi.`},{terim:`SNI`,en:`Server Name Indication`,tanim:`İstemcinin el sıkışmada bağlanmak istediği adı bildirmesi.`},{terim:`ACME`,en:`Automatic Certificate Management Environment`,tanim:`Sertifika alma ve yenilemeyi otomatikleştiren protokol.`}],_=[{ad:`RFC 9846: TLS 1.3 (RFC 8446'nın yerini aldı)`,url:`https://www.rfc-editor.org/rfc/rfc9846.html`},{ad:`RFC 5280: X.509 sertifika ve CRL profili`,url:`https://www.rfc-editor.org/rfc/rfc5280.html`},{ad:`RFC 9525: TLS'te hizmet kimliği`,url:`https://www.rfc-editor.org/rfc/rfc9525.html`},{ad:`RFC 9325: TLS'i güvenli kullanma önerileri`,url:`https://www.rfc-editor.org/rfc/rfc9325.html`},{ad:`RFC 8996: TLS 1.0 ve 1.1'in kullanımdan kaldırılması`,url:`https://www.rfc-editor.org/rfc/rfc8996.html`},{ad:`CA/Browser Forum: Temel gereksinimler`,url:`https://cabforum.org/working-groups/server/baseline-requirements/requirements/`},{ad:`RFC 8555: ACME`,url:`https://www.rfc-editor.org/rfc/rfc8555.html`}],v={Sezgi:`Hiç görmediğin bir kuryeye değerli bir paket vereceksin. Önce kimlik kartına bakarsın: Üzerindeki ad beklediğin ad mı, tarihi geçmiş mi, kartı tanıdığın bir kurum mu vermiş? Kart kopyalanmış olabilir, o yüzden bir şey daha istersin: "Şu kâğıda imzanı at." İmza karttakiyle aynıysa kart gerçekten onundur.

TLS sertifikası kimlik kartıdır. Kartı vereni sertifika kuruluşu, imza atmayı da el sıkışmadaki kanıt karşılar. Kartın gerçekliği ile kartı tutan kişinin onun sahibi olması ayrı iki denetimdir.

Kuryeyle konuşurken araya giren biri duymasın diye ikiniz o anda ortak bir gizli dil kurarsınız ve iş bitince unutursunuz. Bu da geçici anahtar değişimidir.

Benzetmenin sınırı: Kimlik kartı kişinin iyi niyetli olduğunu göstermez, sertifika da göstermez. Sahte bir site kendi adı için geçerli sertifika alabilir. Sertifika "bu ad gerçekten bu" der, "bu ada güven" demez.`,"Teknik anlatım":`### Üç güvence

TLS **gizlilik** (içerik okunmaz), **bütünlük** (değişiklik fark edilir) ve **kimlik** (karşıdaki ad doğrulanır) sağlar. Üçüncüsü olmadan ilk ikisi işe yaramaz: Araya giren kişiyle kusursuz şifreli konuşursun.

### El sıkışma

TLS 1.3'te üç iş iç içe yürür.

1. **Anahtar anlaşması.** İki taraf geçici anahtarlarının açık yarısını yollar ve aynı gizli değeri hesaplar. Gizli değer ağdan hiç geçmez.
2. **Kimlik.** Sunucu sertifikasını yollar ve o ana kadarki el sıkışmayı özel anahtarıyla imzalar. Bu imza eski bir oturumdan kopyalanamaz, çünkü iki tarafın rastgele değerleri her seferinde değişir.
3. **Bitiş.** İki taraf bütün el sıkışmanın özetini doğrular. Biri yolda seçenekleri zayıflatmaya çalıştıysa burada ortaya çıkar.

İstemci tek bir gidiş dönüşten sonra ilk isteğini yollayabilir. Daha önce konuşmuş taraflar ilk pakette veri de gönderebilir (0-RTT), ama bu veri kaydedilip yeniden oynatılabilir.

Geçici anahtarlar silindiği için **ileri gizlilik** vardır. Temmuz 2026'da yayımlanan RFC 9846, TLS 1.3'ün güncel belgesidir ve TLS 1.2 belgesini de geçersiz kılar. TLS 1.2 kullanan sistemler hâlâ vardır; onlarda da geçici anahtarlı takımlar seçilmelidir. TLS 1.0 ve 1.1 kapatılır.

### Şifrelenmeyen ne kalır?

Yol üzerindeki biri IP adreslerini, trafiğin boyutunu ve zamanını görür. Hedef ad çoğu zaman ClientHello içindeki **SNI** alanında açıktır; ClientHello'nun şifrelenmesi (ECH) destekleniyorsa bu da gizlenebilir. Sayfa yolu, çerez ve içerik görünmez.

### Zinciri doğrulamak

İstemcide güvenilen kökler listesi hazır bulunur. Kök anahtarlar çevrimdışı saklandığı için günlük imzayı ara kuruluşlar atar. Zincir şöyledir:

\`\`\`
Kök CA (istemcide var)  ->  Ara CA  ->  www.kurgunar.lab
\`\`\`

Her halka için sorulanlar: Üstteki anahtar bu imzayı doğruluyor mu? Tarih aralığı bugünü kapsıyor mu? Üstteki sertifika başka sertifika imzalamaya yetkili mi (\`CA\` işareti)? En alttaki ad, gitmek istediğim ad mı?

Ad denetimi **SAN** listesine göre yapılır. Joker (\`*\`) yalnız en soldaki bir etiketi karşılar. Joker tek anahtarı birçok sunucuya yaymaya özendirdiği için dikkatli kullanılır.

### Sertifika almak ve yenilemek

Alan adı doğrulamalı sertifikada kuruluş, adı gerçekten yönettiğini sınar: DNS'e belirli bir kayıt koyman veya sitede belirli bir dosyayı yayınlaman istenir. **ACME** bunu otomatikleştirir.

Süreler kısalıyor. CA/Browser Forum kurallarına göre genel güvenilen TLS sertifikaları 15 Mart 2026'dan beri en çok 200 gün geçerlidir. Sınır 15 Mart 2027'de 100, 15 Mart 2029'da 47 güne inecek. Kısa süre, çalınan anahtarın ve yanlış verilmiş sertifikanın ömrünü de kısaltır.

Verilen sertifikalar herkese açık **sertifika şeffaflığı** günlüklerine yazılır. Bu iki sonuç doğurur: Kendi adın için habersiz alınmış sertifikayı görebilirsin ve sertifikaya yazdığın gizli proje adını herkes okuyabilir.`,Örnekler:`İlk örnek geçici anahtar anlaşmasının mantığını küçük sayılarla gösterir. Bu sayılar yalnız öğretim içindir, gerçek korumaya yetmez.

\`\`\`python calistir
import hashlib

p, g = 2087, 5                       # herkesin bildiği değerler
istemci_gizli, sunucu_gizli = 1234, 777
istemci_acik = pow(g, istemci_gizli, p)
sunucu_acik = pow(g, sunucu_gizli, p)
print("ağdan geçen:", istemci_acik, sunucu_acik)

i = pow(sunucu_acik, istemci_gizli, p)
s = pow(istemci_acik, sunucu_gizli, p)
print("aynı gizli değer:", i == s)
print("oturum anahtarı:", hashlib.sha256(i.to_bytes(2, "big")).hexdigest()[:16], "...")
\`\`\`
\`\`\`cikti
ağdan geçen: 1866 2069
aynı gizli değer: True
oturum anahtarı: fa3b026410137a24 ...
\`\`\`

**Satır satır**

- \`pow(g, x, p)\` üs alıp kalanı verir. Bu yönde hesap kolaydır; büyük sayılarda tersini bulmak çok zordur.
- Ağı dinleyen yalnız iki açık değeri görür.
- İki taraf farklı yoldan aynı sayıya ulaşır. Anahtar bu sayıdan türetilir, sayının kendisi kullanılmaz.
- Burada kimlik yoktur. Araya giren kişi iki tarafla ayrı ayrı anlaşabilir. Sertifika ve imza bu açığı kapatır.

İkinci örnek, elindeki sertifikaların bitiş tarihini izler.

\`\`\`python calistir
from datetime import date

bugun = date(2026, 12, 23)
sertifikalar = [
    ("www.kurgunar.lab", date(2026, 12, 1), date(2027, 6, 19)),
    ("posta.kurgunar.lab", date(2026, 7, 1), date(2027, 1, 5)),
    ("eski.kurgunar.lab", date(2026, 5, 1), date(2026, 11, 17)),
]
for ad, bas, son in sorted(sertifikalar, key=lambda s: s[2]):
    kalan, omur = (son - bugun).days, (son - bas).days
    durum = "SÜRESİ DOLMUŞ" if kalan < 0 else "YENİLE" if kalan < omur / 3 else "iyi"
    print(f"{ad:20} ömür {omur:3} gün, kalan {kalan:4}  {durum}")
\`\`\`
\`\`\`cikti
eski.kurgunar.lab    ömür 200 gün, kalan  -36  SÜRESİ DOLMUŞ
posta.kurgunar.lab   ömür 188 gün, kalan   13  YENİLE
www.kurgunar.lab     ömür 200 gün, kalan  178  iyi
\`\`\`

**Satır satır**

- Sabit "30 gün kala uyar" yerine ömrün üçte biri kullanılır. Ömür 47 güne indiğinde de anlamlı kalır.
- Sıralama bitiş tarihine göredir; en acil olan üstte çıkar.
- \`eski\` adının süresi dolmuş. Önce hâlâ kullanılıp kullanılmadığını sor; kullanılmıyorsa DNS kaydını da kaldır.`,"Sık yapılan hatalar":`- **Hata çıkınca doğrulamayı kapatmak.** Şifreleme kalır, kimlik gider. Düzeltme: Zinciri tamamla veya kurum kökünü güvenilenlere ekle.
- **Yalnız sunucu sertifikasını yüklemek.** Bazı istemciler zinciri kuramaz. Düzeltme: Ara sertifikaları da yapılandır.
- **Yenileyip hizmeti yeniden yüklememek.** Diskte yeni, bellekte eski sertifika durur. Düzeltme: Denetimi dosyadan değil, bağlantının kendisinden yap.
- **Sertifika adına gizli bilgi yazmak.** Şeffaflık günlükleri herkese açıktır. Düzeltme: İç adlar için iç kuruluş kullan.`,"Güvenlik döngüsü":`### Neden

TLS arızalarının çoğu kırılan şifrelemeden değil işletimden doğar: süresi dolmuş sertifika, eksik ara halka, kapatılmış doğrulama, depoya konmuş özel anahtar. Yanlış ellere geçen özel anahtar, yenilenene kadar sitenin taklit edilmesine izin verir.

### Tespit

Bütün adlarına dışarıdan bağlanıp kalan süreyi, zinciri ve sürümü ölç. Şeffaflık günlüklerinde kendi adın için beklemediğin kuruluştan çıkan sertifikayı izle. Kod deposunda \`verify=False\`, \`CERT_NONE\` ve \`-----BEGIN\` kalıplarını ara. İstemci tarafında ani sertifika hatası artışı ağda araya girildiğini de gösterebilir.

### Düzeltme

Anahtar sızdıysa yeni anahtar üret, yeni sertifika al, dağıt, sonra eskisini iptal ettir. Yalnız sertifikayı yenileyip aynı anahtarı kullanma. Zincir eksikse ara sertifikayı ekle ve hizmeti yeniden yükle.

### Önleme

ACME ile yenilemeyi otomatikleştir ve başarısız yenileme için ayrı uyarı kur. TLS 1.3'ü tercih et, 1.2'yi yalnız gerektiğinde ve geçici anahtarlı takımlarla tut. CAA kaydıyla kuruluşları sınırla. Özel anahtarı üretildiği makineden çıkarma, dosya iznini daralt. HSTS ile ilk bağlantıdan sonrasını HTTPS'e bağla.`,Özet:`- TLS gizlilik, bütünlük ve kimlik sağlar; kimlik denetimi kapanırsa diğerleri anlamını yitirir.
- El sıkışma: geçici anahtar anlaşması, sertifika ve imza, bitiş doğrulaması.
- Zincirde ad, tarih, CA yetkisi, imza ve güvenilen kök birlikte denetlenir.
- Joker tek etiketi karşılar.
- Sertifika süreleri kısalıyor; yenileme otomatik ve izlenir olmalıdır.`},y={id:e,baslik:t,sure:60,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};