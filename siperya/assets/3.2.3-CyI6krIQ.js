var e=`3.2.3`,t=`HTTP/1.1, HTTP/2 ve HTTP/3`,n=60,r=[`0.4.3`,`3.1.6`,`3.2.1`],i=[`HTTP'nin anlamı ile taşınma biçimini birbirinden ayırabilirsin`,`Yöntemlerin güvenli ve idempotent olma özelliğini kullanarak yeniden deneme kararı verebilirsin`,`Baş tıkanmasının üç sürümde nerede ortaya çıktığını gösterebilirsin`,`Bir yanıtın önbellek, çerez ve güvenlik başlıklarını denetleyebilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-J`,l=`ajan-inceleyici-11`,u=`2026-12-23`,d={tur:`karsilastirma`,baslik:`Kaybolan tek paketin etkisi`,sol:{baslik:`HTTP/2, TCP üstünde`,metin:`Bütün akışlar tek TCP bağlantısını paylaşır. TCP eksik parçayı bekler ve arkasındaki her şeyi tutar. Kayıp yalnız resimdeydi ama stil dosyası da bekler.`,kod:`stil OK | resim KAYIP | yazı tipi OK  ->  TCP hepsini bekletir`},sag:{baslik:`HTTP/3, QUIC üstünde`,metin:`Her akış kendi sırasını tutar. Yalnız kaybolan parçanın ait olduğu akış bekler, diğerleri uygulamaya ulaşır.`,kod:`stil OK -> teslim | resim KAYIP -> bekler | yazı tipi OK -> teslim`}},f=[{yonerge:"Aynı `DELETE /sepet/7` isteği ağ hatası yüzünden iki kez gönderildi. Sunucudaki son durum bir kez gönderilmesinden farklı mı? (evet/hayır)",ipucu:`DELETE idempotent bir yöntemdir.`,cevaplar:[`hayır`,`farklı değil`,`değil`],aciklama:`Öge ilk istekte silinir, ikincide zaten yoktur. Yanıt kodu değişebilir (404 gibi) ama durum aynıdır. POST için bu söylenemez.`},{yonerge:"Yanıtta `Cache-Control: no-store` var. Tarayıcı bu yanıtı diskte saklayabilir mi? (evet/hayır)",ipucu:'`no-cache` ile karıştırma. O, "sakla ama kullanmadan önce sor" demektir.',cevaplar:[`hayır`,`saklayamaz`],aciklama:"`no-store` saklamayı yasaklar ve hesap özeti gibi kişisel sayfalar için uygundur."},{yonerge:`HTTP/3 hangi taşıma protokolünün üstünde çalışır? (kısaltma)`,ipucu:`QUIC, bu taşıma protokolünün datagramları içinde gider.`,cevaplar:[`UDP`,`QUIC`,`QUIC (UDP)`,`UDP üstünde QUIC`],aciklama:`HTTP/3, QUIC üstünde; QUIC de UDP üstünde çalışır. Güvenlik duvarında UDP 443 kapalıysa tarayıcı genellikle HTTP/2'ye döner.`},{yonerge:`Oturum çerezini JavaScript'in okuyamaması için hangi öznitelik eklenir?`,ipucu:`Adı "yalnız HTTP" anlamına gelir.`,cevaplar:[`HttpOnly`,`http only`],aciklama:"`HttpOnly` betiğin çerezi okumasını engeller. `Secure` yalnız HTTPS ile gönderir, `SameSite` ise başka siteden gelen isteklerde çerezi sınırlar."}],p={lab:`dns-http-inceleme`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`HTTP/2, HTTP/1.1'e göre neyi değiştirir?`,secenekler:[{metin:`GET ve POST gibi yöntemlerin anlamını`,aciklama:`Yöntem, durum kodu ve başlık anlamları RFC 9110'da ortaktır ve değişmez.`},{metin:`Durum kodlarının sayı aralıklarını`,aciklama:`404 her sürümde 404'tür.`},{metin:`İletilerin bağlantı üzerinde taşınma biçimini`,dogru:!0,aciklama:`Metin yerine ikili çerçeve gelir ve birçok akış tek bağlantıyı paylaşır.`},{metin:`Web adreslerinin yazılışını`,aciklama:`Adres aynıdır. Hangi sürümün kullanılacağı bağlantı kurulurken anlaşılır.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`HTTP/1.1 isteğinde bulunması zorunlu olan ve aynı IP'deki siteleri ayıran başlık hangisidir?`,cevaplar:[`Host`,`Host başlığı`],aciklama:"HTTP/2 ve HTTP/3'te aynı bilgiyi `:authority` taşır."},{id:`s3`,zorluk:`orta`,tur:`log`,soru:`Giriş sayfasının yanıtı aşağıda. En önemli eksik hangisi?`,metin:`HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Cache-Control: no-store
Strict-Transport-Security: max-age=31536000
X-Content-Type-Options: nosniff
Content-Security-Policy: default-src 'self'; frame-ancestors 'none'
Set-Cookie: oturum=9f2c...; Path=/; SameSite=Lax`,secenekler:[{metin:`Çerezde Secure ve HttpOnly yok`,dogru:!0,aciklama:"Betik oturum çerezini okuyabilir. HSTS ilk ziyareti her durumda korumadığı için `Secure` de gerekir."},{metin:`Sayfa önbelleğe alınmıyor`,aciklama:"Giriş sayfası için `no-store` doğru seçimdir."},{metin:`Çerçeve içine alınmaya karşı önlem yok`,aciklama:"`frame-ancestors 'none'` bunu zaten engelliyor."},{metin:`Content-Length eksik`,aciklama:`Yanıt başka biçimde sınırlanabilir (parçalı aktarım gibi). Güvenlik eksiği değildir.`}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:"Ödeme servisine giden `POST /odeme` isteği zaman aşımına uğradı. İstemci ne yapmalı?",secenekler:[{metin:`Yanıt gelene dek aynı isteği hemen yinelemek`,aciklama:`İlk istek işlenmiş olabilir. POST idempotent değildir; çifte ödeme doğar.`},{metin:`Aynı işlem anahtarıyla yinelemek veya önce durumu sorgulamak`,dogru:!0,aciklama:`Sunucu anahtarı tanırsa ikinci isteği yeni ödeme saymaz. Zaman aşımı "olmadı" demek değil, "bilmiyorum" demektir.`},{metin:`İsteği GET'e çevirip yeniden göndermek`,aciklama:`GET güvenli bir yöntemdir, durum değiştirmemelidir. Ayrıca ödeme verisi adrese ve günlüklere yazılır.`}]},{id:`s5`,zorluk:`orta`,tur:`hata`,soru:`Ara sunucunun reddetmesi gereken istek satırları hangileri?`,metin:`1  POST /yorum HTTP/1.1
2  Host: www.kurgunar.lab
3  Content-Length: 44
4  Transfer-Encoding: chunked
5  Content-Type: application/x-www-form-urlencoded`,secenekler:[{metin:`1 ve 2`,aciklama:`Yöntem, yol, sürüm ve Host doğru yazılmış.`},{metin:`3 ve 4 birlikte`,dogru:!0,aciklama:`Gövdenin boyu iki farklı biçimde bildirilmiş. Ön sunucu birine, arka sunucu diğerine inanırsa isteğin sınırı kayar; istek kaçakçılığı bundan doğar. RFC 9112 bunu hata olarak ele almayı önerir.`},{metin:`4 ve 5 birlikte`,aciklama:`Parçalı aktarım her içerik türüyle kullanılabilir.`}]},{id:`s6`,zorluk:`zor`,tur:`kod`,soru:`HTTP/2 çerçeve başlığını oku.`,dil:`python`,yonerge:'HTTP/2 çerçeve başlığı 9 bayttır: 3 bayt boy, 1 bayt tür, 1 bayt bayrak, 4 bayt akış kimliği. Akış kimliğinin en üst biti ayrılmıştır ve yok sayılır. `cerceveler(veri)` art arda gelen çerçeveleri `(tür, akış, boy)` listesine çevirmeli. Tür adları: 0 DATA, 1 HEADERS, 3 RST_STREAM, 4 SETTINGS, 8 WINDOW_UPDATE; diğerleri `"?"`. Başlangıç kodu yalnız ilk çerçeveyi okuyor ve ayrılmış biti temizlemiyor.',baslangic:`import struct

ADLAR = {0: "DATA", 1: "HEADERS", 3: "RST_STREAM", 4: "SETTINGS", 8: "WINDOW_UPDATE"}

def cerceveler(veri):
    boy = int.from_bytes(veri[:3], "big")
    tur, bayrak, akis = struct.unpack("!BBI", veri[3:9])
    return [(ADLAR.get(tur, "?"), akis, boy)]

print(cerceveler(bytes.fromhex("000000040000000000" "0000020105000000018287")))`,cozum:`import struct

ADLAR = {0: "DATA", 1: "HEADERS", 3: "RST_STREAM", 4: "SETTINGS", 8: "WINDOW_UPDATE"}

def cerceveler(veri):
    sonuc, i = [], 0
    while i + 9 <= len(veri):
        boy = int.from_bytes(veri[i:i + 3], "big")
        tur, bayrak, akis = struct.unpack("!BBI", veri[i + 3:i + 9])
        sonuc.append((ADLAR.get(tur, "?"), akis & 0x7FFFFFFF, boy))
        i += 9 + boy
    return sonuc

print(cerceveler(bytes.fromhex("000000040000000000" "0000020105000000018287")))`,sinama:`def _c(tur, akis, yuk=b""):
    return len(yuk).to_bytes(3, "big") + bytes([tur, 0]) + akis.to_bytes(4, "big") + yuk
for v, b in [
    (_c(4, 0) + _c(1, 1, b"ab"), [("SETTINGS", 0, 0), ("HEADERS", 1, 2)]),
    (_c(0, 0x80000005, b"x" * 300) + _c(3, 7, b"\\0" * 4), [("DATA", 5, 300), ("RST_STREAM", 7, 4)]),
    (_c(9, 3), [("?", 3, 0)]),
    (b"", []),
]:
    g = cerceveler(v)
    assert g == b, f"{b} bekleniyordu, {g} geldi."`,ipuclari:["Konumu tutan bir `i` değişkeni kullan. Her adımda `9 + boy` kadar ilerle; boy yalnız yükü sayar.","En üst biti temizlemek için `akis & 0x7FFFFFFF`. Döngü koşulu: `while i + 9 <= len(veri)`."],aciklama:`Aynı bağlantıda farklı akış numaralarının karışık gelmesi çoğullamanın kendisidir. İstemcinin başlattığı akışlar tek sayılı, 0 ise bağlantının bütünü içindir.`}],h=[{on:`Güvenli yöntem ile idempotent yöntem farkı?`,arka:`Güvenli yöntem durum değiştirmek için kullanılmaz (GET, HEAD). İdempotent yöntem yinelenince aynı sonucu bırakır (PUT, DELETE de).`},{on:"`no-cache` ne demektir?",arka:`Sakla ama her kullanımdan önce sunucuya geçerliliğini sor.`},{on:`HTTP sürümü HTTPS'te nasıl seçilir?`,arka:`HTTP/1.1 ve HTTP/2 için TLS el sıkışmasındaki ALPN ile. HTTP/3 için Alt-Svc başlığı veya DNS'teki HTTPS kaydı haber verir.`},{on:`HSTS ne yapar?`,arka:`Tarayıcıya belirtilen süre boyunca siteye yalnız HTTPS ile gitmesini söyler. HTTP üzerinden gelirse yok sayılır.`},{on:`Baş tıkanması nedir?`,arka:`Öndeki bir ögenin gecikmesinin arkasındaki hazır ögeleri de bekletmesi.`}],g=[{terim:`İdempotent`,en:`idempotent`,tanim:`Bir kez veya birçok kez yapılınca aynı son durumu bırakan işlem.`},{terim:`Akış`,en:`stream`,tanim:`HTTP/2 ve HTTP/3'te tek bağlantı içindeki bağımsız istek-yanıt kanalı.`},{terim:`Baş tıkanması`,en:`head-of-line blocking`,tanim:`Sıranın başındaki gecikmenin arkadakileri bekletmesi.`},{terim:`ALPN`,en:`Application-Layer Protocol Negotiation`,tanim:`TLS el sıkışmasında uygulama protokolünü seçen uzantı.`},{terim:`İstek kaçakçılığı`,en:`request smuggling`,tanim:`İki sunucunun istek sınırında anlaşamamasından yararlanan saldırı.`}],_=[{ad:`RFC 9110: HTTP anlamları`,url:`https://www.rfc-editor.org/rfc/rfc9110.html`},{ad:`RFC 9111: HTTP önbelleği`,url:`https://www.rfc-editor.org/rfc/rfc9111.html`},{ad:`RFC 9112: HTTP/1.1`,url:`https://www.rfc-editor.org/rfc/rfc9112.html`},{ad:`RFC 9113: HTTP/2`,url:`https://www.rfc-editor.org/rfc/rfc9113.html`},{ad:`RFC 9114: HTTP/3`,url:`https://www.rfc-editor.org/rfc/rfc9114.html`},{ad:`RFC 9000: QUIC`,url:`https://www.rfc-editor.org/rfc/rfc9000.html`},{ad:`OWASP: HTTP güvenlik başlıkları`,url:`https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html`}],v={Sezgi:`Bir lokantada siparişi üç farklı düzenle verebilirsin.

Birinci düzende garson tek siparişle mutfağa gider, tabak çıkana dek bekler. Hızlanmak için altı garson tutarsın. İkinci düzende tek garson bütün siparişleri numaralı fişlerle taşır, tabaklar hazır oldukça karışık sırayla gelir. Ama garson tek koridordan yürür; koridorda bir tabak düşerse arkadaki bütün tabaklar bekler. Üçüncü düzende her fişin kendi koridoru vardır. Düşen tabak yalnız kendi masasını bekletir.

Bunlar sırayla HTTP/1.1, HTTP/2 ve HTTP/3'tür. Dikkat et: Menü ve sipariş dili hiç değişmedi. "Bir çorba" her düzende aynı şeyi anlatır.

Benzetmenin sınırı: Yeni düzen her durumda daha hızlı değildir. Kayıpsız ve hızlı bir ağda tek küçük sayfa için aradaki farkı göremeyebilirsin.`,"Teknik anlatım":`### Anlam ve taşıma ayrıdır

RFC 9110 yöntemleri, durum kodlarını ve başlıkların anlamını bütün sürümler için tek yerde tanımlar. Sürümler yalnız bu bilginin bağlantı üzerinde nasıl dizildiğini değiştirir. Bir kez öğrendiğin \`GET\`, \`404\` veya \`Cache-Control\` her sürümde aynı işi yapar.

### Yöntemler ve yeniden deneme

| Yöntem | Güvenli | İdempotent |
|---|---|---|
| GET, HEAD | evet | evet |
| PUT, DELETE | hayır | evet |
| POST, PATCH | hayır | hayır |

**Güvenli** yöntem durum değiştirmek için kullanılmaz. **İdempotent** yöntem yinelendiğinde sunucuda aynı sonucu bırakır. Ağ koptuğunda istemci ilk iki satırı kendiliğinden yineleyebilir, üçüncüyü yineleyemez. Silme işini GET ile yapan bir site, bağlantıları önceden açan bir tarayıcı eklentisi yüzünden veri yitirebilir.

### HTTP/1.1

İleti metindir: başlangıç satırı, başlıklar, boş satır, gövde. Bağlantı varsayılan olarak açık kalır ve yeniden kullanılır. Ama aynı bağlantıda yanıtlar sırayla gelir; yavaş bir yanıt arkasındakini bekletir. Tarayıcılar bunu birkaç paralel bağlantı açarak hafifletir.

Gövdenin nerede bittiği \`Content-Length\` veya \`Transfer-Encoding: chunked\` ile bildirilir. İkisi birden gelirse belirsizlik doğar ve bu belirsizlik güvenlik sorunudur.

### HTTP/2

İletiler ikili **çerçevelere** bölünür ve her çerçeve bir **akış** numarası taşır. Tek TCP bağlantısında yüzlerce akış karışık ilerler. Başlıklar HPACK ile sıkıştırılır; yinelenen çerez ve tarayıcı bilgisi her istekte baştan gönderilmez.

HTTP düzeyindeki baş tıkanması böylece çözülür. Fakat TCP hâlâ tek bir bayt sırası sunar. Bir paket kaybolunca bütün akışlar bekler.

### HTTP/3

QUIC, UDP üstünde çalışır ve akışları taşıma katmanında tanır. Kayıp yalnız ilgili akışı bekletir. TLS 1.3 QUIC'in içine yerleşiktir; bağlantı ve şifreleme aynı gidiş dönüşte kurulur. Bağlantı, IP ve kapı yerine bir kimlikle tanındığı için Wi-Fi'den mobil veriye geçince sürebilir.

Tarayıcı bir sitenin HTTP/3 sunduğunu \`Alt-Svc\` başlığından veya DNS'teki HTTPS kaydından öğrenir. UDP 443 engelliyse HTTP/2'ye döner. Yani ağında HTTP/3'ü denetlemek istiyorsan yalnız TCP'ye bakman yetmez.

### Önbellek

\`Cache-Control\` yanıtın saklanma kuralını söyler. \`max-age=300\` beş dakika sorulmadan kullanılabilir. \`no-cache\` her seferinde doğrulama ister; sunucu \`ETag\` aynıysa gövdesiz **304** döner. \`private\` yalnız kullanıcının tarayıcısına, \`no-store\` hiç kimseye saklama izni vermez. Kişisel bir sayfayı ortak önbelleğe açık bırakmak, birinin sayfasını başkasına göstermek demektir.

### Güvenlik başlıkları

- \`Strict-Transport-Security\`: sonraki ziyaretlerde yalnız HTTPS.
- \`Content-Security-Policy\`: hangi kaynaktan betik ve içerik yükleneceği; \`frame-ancestors\` çerçeveye almayı sınırlar.
- \`X-Content-Type-Options: nosniff\`: tarayıcı içerik türünü tahmin etmesin.
- \`Referrer-Policy\`: başka siteye giderken adresin ne kadarının paylaşılacağı.

Bunlar ek katmandır. Uygulamadaki bir enjeksiyon açığını kapatmaz, etkisini daraltır.`,Örnekler:`İlk örnek ham bir HTTP/1.1 yanıtını ayrıştırıp politikayla karşılaştırır.

\`\`\`python calistir
ham = (b"HTTP/1.1 200 OK\\r\\n"
       b"Content-Type: text/html; charset=utf-8\\r\\n"
       b"Cache-Control: private, max-age=0\\r\\n"
       b"X-Content-Type-Options: nosniff\\r\\n"
       b"Set-Cookie: oturum=ornek1; Path=/; Secure; HttpOnly; SameSite=Lax\\r\\n"
       b"Set-Cookie: tema=koyu; Path=/\\r\\n"
       b"Content-Length: 5\\r\\n\\r\\nselam")

bas, _, govde = ham.partition(b"\\r\\n\\r\\n")
ilk, *satirlar = bas.decode("ascii").split("\\r\\n")
basliklar = [(a.lower(), d.strip()) for a, _, d in (s.partition(":") for s in satirlar)]
adlar = {a for a, _ in basliklar}

print("durum:", ilk.split()[1], "gövde:", govde.decode(), "boy doğru:", len(govde) == int(dict(basliklar)["content-length"]))
for gerekli in ["strict-transport-security", "content-security-policy", "x-content-type-options"]:
    print(f"{gerekli:28}", "var" if gerekli in adlar else "EKSİK")
for ad, deger in basliklar:
    if ad == "set-cookie":
        oz = {p.strip().split("=")[0].lower() for p in deger.split(";")[1:]}
        print(deger.split("=")[0], "eksik öznitelik:", sorted({"secure", "httponly", "samesite"} - oz))
\`\`\`
\`\`\`cikti
durum: 200 gövde: selam boy doğru: True
strict-transport-security    EKSİK
content-security-policy      EKSİK
x-content-type-options       var
oturum eksik öznitelik: []
tema eksik öznitelik: ['httponly', 'samesite', 'secure']
\`\`\`

**Satır satır**

- Başlıkların bittiği yer ilk boş satırdır: \`\\r\\n\\r\\n\`. \`partition\` yalnız ilk eşleşmede böler.
- Başlık adları büyük-küçük harfe duyarsızdır, bu yüzden küçük harfe çevrilir.
- Başlıkları sözlük yerine liste tutarız. \`Set-Cookie\` yinelenebilir; sözlük ilkini sessizce yutardı.
- \`tema\` çerezinin eksik öznitelikleri, oturum çerezindeki kadar ciddi değildir. Bulguyu çerezin ne taşıdığına göre değerlendir.

İkinci örnek baş tıkanmasını sayılarla gösterir. Üç akışın paketleri karışık gelir ve birinin yinelenmesi geç ulaşır.

\`\`\`js calistir
const paketler = [
  { sira: 1, akis: 'stil', an: 10 }, { sira: 2, akis: 'resim', an: 90 },
  { sira: 3, akis: 'stil', an: 12 }, { sira: 4, akis: 'yazi', an: 13 }, { sira: 5, akis: 'resim', an: 14 },
];
function bitis(paketler, ortakSira) {
  const son = {}, sonuc = {};
  for (const p of paketler) {
    const kuyruk = ortakSira ? 'hepsi' : p.akis;
    son[kuyruk] = Math.max(son[kuyruk] ?? 0, p.an);
    sonuc[p.akis] = son[kuyruk];
  }
  return sonuc;
}
console.log('TCP  tek sıra  ', bitis(paketler, true));
console.log('QUIC akış başı ', bitis(paketler, false));
\`\`\`
\`\`\`cikti
TCP  tek sıra   {"stil":90,"resim":90,"yazi":90}
QUIC akış başı  {"stil":12,"resim":90,"yazi":13}
\`\`\`

**Satır satır**

- \`an\`, paketin kaçıncı milisaniyede ulaştığıdır. 2 numaralı paket kaybolmuş ve yinelenmesi 90. milisaniyede gelmiştir.
- Tek sırada bir paket, önündeki bütün paketler gelmeden teslim edilmez. \`Math.max\` bunu hesaplar.
- Akış başına sırada yalnız \`resim\` bekler. Stil 12, yazı tipi 13. milisaniyede hazırdır.
- Kayıp olmasaydı iki satır neredeyse aynı çıkardı.`,"Sık yapılan hatalar":"- **Durum değiştiren işi GET ile yapmak.** Ön yükleme ve yineleme bunu istemeden tetikler. Düzeltme: POST, PUT veya DELETE kullan ve isteğin kendi sitenden geldiğini doğrula.\n- **`no-cache` yazıp saklanmaz sanmak.** Saklanır, yalnız doğrulanır. Düzeltme: Gizli yanıtta `no-store` kullan.\n- **Yönlendirmedeki başlıkları denetleyip bitirmek.** Önemli olan son yanıttır. Düzeltme: Zinciri sonuna kadar izle, hata sayfalarına da bak.\n- **HTTP/2 için kendi kendine bağlantı çoğaltmak.** Tek bağlantı çoğullama ve sıkıştırmadan yararlanır. Düzeltme: Aynı makine adında tek bağlantıyı yeniden kullan.","Güvenlik döngüsü":`### Neden

HTTP metinle başladı ve zinciri zamanla uzadı: içerik ağı, yük dengeleyici, uygulama sunucusu. Bunlar aynı isteği farklı yorumlarsa araya istek sokulabilir. Eksik güvenlik başlıkları ve gevşek çerez öznitelikleri ise küçük bir açığı oturum çalınmasına dönüştürebilir.

### Tespit

Yayındaki sayfaların son yanıtını düzenli tara: başlıklar, çerez öznitelikleri, HTTP'ye geri düşen yönlendirme. Günlüklerde aynı istekte hem \`Content-Length\` hem \`Transfer-Encoding\` bulunmasını, bozuk satır sonlarını ve beklenmeyen 400 artışını ara. HTTP/2'de çok sayıda akışın açılıp hemen iptal edilmesi hizmeti yorma girişimi olabilir.

### Düzeltme

Belirsiz isteği düzeltip iletmek yerine reddet ve bağlantıyı kapat. Eksik başlığı tek noktada, bütün yanıtlara ekle. CSP'yi önce yalnız raporlayan kipte dene, bozulan yerleri düzelt, sonra zorunlu kıl.

### Önleme

Zincirdeki yazılımları güncel tut ve arka tarafta da mümkünse HTTP/2 kullan. Akış ve istek sayısına sınır koy. Başlık politikasını dağıtım hattında otomatik sınamaya bağla. HSTS süresini kısa başlat, bütün alt adların HTTPS'e hazır olduğunu görünce uzat.`,Özet:`- Anlam ortaktır, sürümler yalnız taşımayı değiştirir.
- Yeniden deneme kararı yöntemin idempotent olup olmadığına bağlıdır.
- HTTP/2 tek bağlantıda çoğullar ama TCP kaybı hepsini bekletir; HTTP/3 akışları QUIC ile ayırır.
- Önbellek ve çerez başlıkları gizlilik kararlarıdır.
- Gövde boyunda belirsizlik gören sunucu isteği reddetmelidir.`},y={id:e,baslik:t,sure:60,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};