var e=`0.4.3`,t=`Bir web sayfası açılırken neler olur`,n=40,r=[`0.4.2`],i=[`Bir web adresini şema, makine adı, yol ve sorgu bölümlerine ayırabilirsin`,`Enter'a basmandan sayfanın görünmesine kadar olan adımları sırayla sayabilirsin`,`HTTP durum kodunun ilk rakamına bakarak sorunun hangi tarafta olduğunu söyleyebilirsin`,`HTTPS'in neyi koruduğunu ve neyi garanti etmediğini açıklayabilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-B`,l=`ajan-inceleyici-3`,u=`2026-12-22`,d={tur:`akis`,baslik:`Enter'a bastıktan sonra`,adimlar:[{baslik:`Adres ayrıştırılır`,metin:`Tarayıcı yazdığın adresi parçalara böler ve hangi makineye, hangi yolla gideceğini belirler.`,kod:`https | www.dusmarti.lab | /saatler.html`},{baslik:`Ad çözülür`,metin:`Makine adı DNS'e sorulur ve IP adresi öğrenilir.`,kod:`www.dusmarti.lab  ->  192.0.2.10`},{baslik:`Bağlantı kurulur`,metin:`Tarayıcı o adresteki 443 numaralı kapıya bağlanır. Sunucu sertifikasıyla adını kanıtlar ve ortak şifreleme anahtarı oluşturulur.`,kod:`192.0.2.10:443  bağlantı + TLS`},{baslik:`İstek ve yanıt`,metin:`Tarayıcı sayfayı ister, sunucu durum kodu, başlıklar ve gövde gönderir.`,kod:`GET /saatler.html   ->   200, text/html`},{baslik:`Sayfa kurulur`,metin:`Tarayıcı HTML'yi okur, içinde geçen resim, stil ve betikler için aynı adımları yineler, sonra ekrana çizer.`,kod:`HTML + CSS + JavaScript + resimler`}]},f=[{yonerge:"`https://www.dusmarti.lab/ara?konu=deniz` adresinde yol (path) hangi bölümdür?",ipucu:"Makine adından sonra gelen, `?` işaretinden önce biten bölüm.",cevaplar:[`/ara`,`ara`],aciklama:"`/ara` yoldur. `konu=deniz` ise sorgudur ve sunucuya ek bilgi taşır."},{yonerge:"Adreste kapı numarası yazmıyorsa `https` için tarayıcı hangi kapıyı kullanır?",ipucu:"`http` için 80, `https` için dört yüzlü bir sayı.",cevaplar:[`443`,`443 numaralı kapı`],aciklama:"443, https için varsayılan kapıdır. Farklı bir kapı kullanılırsa adreste iki noktayla yazılır, örneğin `:8443`."},{yonerge:`Sunucu 503 yanıtı verdi. Sorun istemcide mi, sunucuda mı?`,ipucu:`İlk rakama bak. 4 istekle, 5 karşı tarafla ilgilidir.`,cevaplar:[`sunucuda`,`sunucu`,`sunucu tarafında`],aciklama:`503 "hizmet şu an kullanılamıyor" demektir. Senin yapabileceğin, bir süre sonra yeniden denemektir.`},{yonerge:`Sayfanın HTML'sinde üç resim ve bir stil dosyası var. Tarayıcı sayfanın kendisiyle birlikte toplam en az kaç kaynak ister?`,ipucu:`Önce HTML'nin kendisini say.`,cevaplar:[`5`,`beş`,`5 kaynak`],aciklama:`1 HTML + 3 resim + 1 stil = 5. Önceden önbelleğe alınmış olanlar yeniden istenmeyebilir.`}],p={lab:`web-istegi-izi`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Tarayıcıya bir site adı yazdığında, sayfayı isteyebilmek için önce hangi iş yapılmalıdır?`,secenekler:[{metin:`Sayfadaki resimlerin indirilmesi`,aciklama:`Resimlerin adresi HTML'nin içindedir. HTML gelmeden hangi resmin gerektiği bilinmez.`},{metin:`Adın IP adresine çevrilmesi`,dogru:!0,aciklama:`Paketler adrese gider. Ad çözülmeden bağlantı kurulacak yer bilinmez.`},{metin:`Sayfanın ekrana çizilmesi`,aciklama:`Bu en son adımdır.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Sunucuya ulaşıldı ama istenen sayfa orada yok. Hangi üç basamaklı durum kodunu görürsün?`,cevaplar:[`404`,`404 Not Found`],aciklama:`404, kaynağın bulunamadığını söyler. Sunucunun yanıt verdiğini, yani bağlantının çalıştığını da gösterir.`},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:"Adres çubuğunda `https` ve kilit simgesi görmek neyi gösterir?",secenekler:[{metin:`Sitenin devlet tarafından denetlendiğini`,aciklama:`Sertifika vermek için böyle bir denetim yapılmaz.`},{metin:`Sitedeki bilgilerin doğru olduğunu`,aciklama:`HTTPS içeriğin doğruluğuyla ilgilenmez; yalnız taşınmasını korur.`},{metin:`Bağlantının şifreli olduğunu`,dogru:!0,aciklama:`Yol üzerindekiler içeriği okuyamaz ve değiştiremez. Adresin kendisi sahteyse şifreli bir bağlantıyla sahte siteye gidersin.`},{metin:`Site sahibinin dürüst olduğunu`,aciklama:`Dolandırıcı da kendi alan adı için sertifika alabilir. Kilit niyeti ölçmez.`}]},{id:`s4`,zorluk:`orta`,tur:`log`,soru:`Aşağıdaki yanıta göre hangisi doğrudur?`,metin:`$ curl -i http://www.dusmarti.lab/eski-duyuru
HTTP/1.1 301 Moved Permanently
Location: https://www.dusmarti.lab/duyurular
Content-Length: 0`,secenekler:[{metin:"Kaynağın yeni adresi `Location` satırındadır",dogru:!0,aciklama:"3 ile başlayan kodlar yönlendirmedir. Tarayıcı bu adrese kendiliğinden gider, `curl` ise `-L` seçeneği verilmezse gitmez."},{metin:`Sunucu çökmüştür`,aciklama:`Çöken sunucu yanıt veremez. Sunucu hataları 5 ile başlar.`},{metin:`Sayfayı görmek için giriş yapmak gerekir`,aciklama:`Kimlik doğrulama eksikse 401, yetki yoksa 403 beklenir.`}]},{id:`s5`,zorluk:`orta`,tur:`kod`,soru:`Adresi parçalara ayır.`,dil:`python`,yonerge:"`urlsplit` bir web adresini parçalar. Son satırı düzelt: ekrana bütün adres yerine yalnız makine adı (`www.dusmarti.lab`) yazılsın.",baslangic:`from urllib.parse import urlsplit

adres = "https://www.dusmarti.lab/ara?konu=deniz"
parca = urlsplit(adres)
print(adres)`,cozum:`from urllib.parse import urlsplit

adres = "https://www.dusmarti.lab/ara?konu=deniz"
parca = urlsplit(adres)
print(parca.hostname)`,sinama:`assert cikti.strip() == "www.dusmarti.lab", "Ekranda yalnız www.dusmarti.lab yazmalı. Şu an yazan: " + cikti.strip()`,ipuclari:["`parca` adlı değişkenin içinde hazır bölümler var: `scheme`, `hostname`, `path`, `query`.","Bir bölüme noktayla ulaşırsın: `parca.path` gibi. Makine adı için `hostname` kullan."],aciklama:`Adresleri elle kesmek yerine hazır bir ayrıştırıcı kullanmak daha güvenlidir. Kapı numarası veya beklenmedik işaretler elle kesmeyi kolayca bozar.`},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:"Bir site `ping` isteğine yanıt vermiyor ama tarayıcıda sorunsuz açılıyor. En iyi açıklama hangisi?",secenekler:[{metin:`Tarayıcı her seferinde önbellekteki eski kopyayı gösteriyordur`,aciklama:`Önbellek bazı dosyaları saklar ama soruda site sorunsuz çalışıyor; başka bir neden aramak gerekir.`},{metin:"Sunucu yalnız `ping` isteklerini engelliyor",dogru:!0,aciklama:'`ping` ile web ayrı protokollerdir. Birçok sunucu `ping` isteğini bilerek yanıtlamaz; bu yüzden yanıtsızlık "makine kapalı" anlamına gelmez.'},{metin:`DNS yanlış adres vermiştir`,aciklama:`Yanlış adres gelseydi tarayıcı da siteyi açamazdı.`}]}],h=[{on:`Sayfa açılırken beş ana adım nedir?`,arka:`Adresi ayrıştırma, DNS ile adı çözme, bağlantı ve TLS, HTTP istek ve yanıtı, sayfanın kurulması.`},{on:`Durum kodlarında 2, 3, 4 ve 5 ile başlayanlar ne söyler?`,arka:`2 başarılı, 3 yönlendirme, 4 istekte sorun, 5 sunucuda sorun.`},{on:`HTTPS neyi korur?`,arka:`Taşınan içeriğin gizliliğini ve değiştirilmemesini, ayrıca bağlandığın makinenin adresteki ada sahip olduğunu.`},{on:`HTTPS neyi garanti etmez?`,arka:`Site sahibinin dürüstlüğünü ve içeriğin doğruluğunu.`},{on:"`curl -I adres` ne getirir?",arka:`Yalnız yanıtın durum satırını ve başlıklarını; gövdeyi getirmez.`}],g=[{terim:`URL`,en:`Uniform Resource Locator`,tanim:`Bir kaynağın nerede olduğunu ve ona nasıl ulaşılacağını yazan adres.`},{terim:`HTTP`,en:`Hypertext Transfer Protocol`,tanim:`Tarayıcı ile web sunucusunun istek ve yanıt kuralları.`},{terim:`Durum kodu`,en:`status code`,tanim:`Sunucunun isteğin sonucunu bildirdiği üç basamaklı sayı.`},{terim:`TLS`,en:`Transport Layer Security`,tanim:`Bağlantıyı şifreleyen ve karşı tarafın adını doğrulayan protokol.`},{terim:`Kapı`,en:`port`,tanim:`Bir makinedeki hizmeti ayıran 0-65535 arası sayı.`}],_=[{ad:`MDN: Web nasıl çalışır`,url:`https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works`},{ad:`RFC 9110: HTTP Semantics`,url:`https://www.rfc-editor.org/rfc/rfc9110.html`},{ad:`RFC 3986: URI genel söz dizimi`,url:`https://www.rfc-editor.org/rfc/rfc3986.html`},{ad:`RFC 9846: TLS 1.3 (RFC 8446'nın yerini aldı)`,url:`https://www.rfc-editor.org/rfc/rfc9846.html`},{ad:`Chromium: Kilit simgesinin değişmesi`,url:`https://blog.chromium.org/2023/05/an-update-on-lock-icon.html`},{ad:`MDN: HTTP durum kodları`,url:`https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status`}],v={Sezgi:`Bir restorana telefonla sipariş verdiğini düşün. Önce rehberden restoranın numarasını bulursun. Sonra ararsın, karşı taraf restoranın adını söyler. Ne istediğini anlatırsın: "Menüdeki dört numaralı yemek." Karşıdaki kişi "hemen gönderiyorum", "o yemek kalktı" veya "mutfakta yangın var, şu an olmaz" der. Paket gelince içinde bir not bulursun: "Sosu yan dükkândan alacaksın." Bir arama daha yaparsın.

Tarayıcının işi buna çok benzer. Numarayı DNS'ten öğrenir, bağlantı kurar, sayfayı ister, yanıtı okur ve sayfada geçen her resim için yeniden istek yapar. Bunların hepsi çoğu zaman bir iki saniyede biter.

Benzetmenin sınırı: Telefonda sesini dinleyen biri siparişini duyabilir. HTTPS kullanan bir bağlantıda ise konuşma şifrelidir. Yol üzerindeki kişi kimi aradığını anlayabilir ama ne konuştuğunu anlayamaz.`,"Teknik anlatım":`### 1. Adres parçalanır

Web adresinin teknik adı **URL**'dir. Bölümleri şöyledir:

\`\`\`
https://www.dusmarti.lab/ara?konu=deniz#sonuc
\`\`\`

| Bölüm | Örnekte | Görevi |
|---|---|---|
| Şema | \`https\` | Hangi kurallarla konuşulacağı |
| Makine adı | \`www.dusmarti.lab\` | Kiminle konuşulacağı |
| Yol | \`/ara\` | O makinede hangi kaynağın istendiği |
| Sorgu | \`konu=deniz\` | Ek bilgi |
| Parça | \`sonuc\` | Sayfa içindeki yer; sunucuya gönderilmez |

### 2. Ad çözülür

Makine adı DNS'e sorulur ve IP adresi öğrenilir. Bunu önceki derste gördün. Yanıt önbellekteyse bu adım atlanır.

### 3. Bağlantı ve şifreleme

Bir makinede aynı anda birçok hizmet çalışabilir. Hangisiyle konuşmak istediğini **kapı** (port) numarası belirler. \`http\` varsayılan olarak 80, \`https\` 443 kullanır. Adreste başka bir sayı yazmıyorsa tarayıcı bunları seçer.

\`https\` seçiliyse araya **TLS** girer. Sunucu bir **sertifika** gösterir. Sertifika, tarayıcının tanıdığı bir kuruluşça imzalanmıştır ve "bu anahtar \`www.dusmarti.lab\` adına aittir" der. Ad uymuyorsa veya imza tanınmıyorsa tarayıcı uyarı gösterir. Uyuyorsa iki taraf ortak bir anahtar oluşturur ve sonrası şifreli gider.

HTTPS üç şey sağlar: yoldakiler içeriği okuyamaz, fark edilmeden değiştiremez ve bağlandığın makine gerçekten adres çubuğundaki ada sahiptir. Sağlamadığı şeyi de bil: o adın sahibinin **dürüst** olduğunu söylemez.

Tarayıcılar bu durumu uzun süre kilit simgesiyle gösterdi. Birçok kişi kilidi "güvenilir site" diye okuduğu için Chrome 2023'te onu ayar simgesiyle değiştirdi. Kilit görmemen tek başına sorun değildir; "Güvenli değil" uyarısı ise sorundur.

### 4. İstek ve yanıt

Tarayıcı bir **HTTP isteği** gönderir. Okunabilir biçimi şöyledir:

\`\`\`
GET /saatler.html HTTP/1.1
Host: www.dusmarti.lab
\`\`\`

\`GET\` yöntemdir ve "bana ver" demektir. Form gönderirken çoğunlukla \`POST\` kullanılır. \`Host\` satırı gereklidir, çünkü tek bir makine birden çok siteyi barındırabilir.

Sunucu yanıt verir: önce durum kodu, sonra başlıklar, boş bir satır ve gövde. Kodun ilk rakamı sınıfı söyler.

| Sınıf | Anlamı | Sık görülen |
|---|---|---|
| 2xx | Başarılı | 200 |
| 3xx | Başka yere bak | 301, 302, 304 |
| 4xx | İstekte sorun var | 401, 403, 404 |
| 5xx | Sunucuda sorun var | 500, 503 |

\`Content-Type\` başlığı gövdenin türünü bildirir: \`text/html\` ise sayfa, \`image/png\` ise resim gibi işlenir.

### 5. Sayfa kurulur

Gelen gövde **HTML** metnidir ve sayfanın yapısını anlatır. Tarayıcı okurken başka kaynaklara rastlar: görünümü belirleyen **CSS**, davranışı belirleyen **JavaScript**, resimler, yazı tipleri. Her biri için gerekiyorsa yeniden ad çözer, bağlanır ve ister. Kaynaklar farklı makinelerde olabilir. Bu yüzden tek bir sayfayı açtığında, adını hiç görmediğin birkaç sunucuyla daha konuşmuş olabilirsin.

Tarayıcı bazı dosyaları önbellekte saklar. Aynı siteye ikinci girişinin daha hızlı olması bundandır.

### Sorunu adıma göre ayır

"Site açılmıyor" cümlesi beş farklı sorun olabilir. Ad çözülmüyorsa DNS'e, bağlantı zaman aşımına uğruyorsa ağa veya sunucuya, sertifika uyarısı varsa ada ve tarihe, 404 geliyorsa yola, 500 geliyorsa sunucudaki programa bakılır. Bu dersin laboratuvarında tam olarak bu ayrımı yapacaksın.`,Örnekler:`İlk örnek bir adresi bölümlerine ayırır.

\`\`\`python calistir
from urllib.parse import urlsplit

adres = "https://www.dusmarti.lab/ara?konu=deniz#sonuc"
p = urlsplit(adres)
print("şema  :", p.scheme)
print("makine:", p.hostname)
print("yol   :", p.path)
print("sorgu :", p.query)
print("parça :", p.fragment)
\`\`\`
\`\`\`cikti
şema  : https
makine: www.dusmarti.lab
yol   : /ara
sorgu : konu=deniz
parça : sonuc
\`\`\`

**Satır satır**

- \`from urllib.parse import urlsplit\` Python'un hazır adres ayrıştırıcısını getirir. Ağa bağlanmaz, yalnız metni böler.
- \`urlsplit(adres)\` bölümleri taşıyan bir nesne verir.
- \`p.hostname\` DNS'e sorulacak addır. \`p.path\` ile \`p.query\` ise bağlantı kurulduktan sonra sunucuya söylenir.

İkinci örnek, ham bir HTTP yanıtını elle okur.

\`\`\`python calistir
yanit = """HTTP/1.1 404 Not Found
Content-Type: text/html; charset=utf-8
Content-Length: 26

<h1>Sayfa bulunamadı</h1>"""

ust, govde = yanit.split("\\n\\n")
satirlar = ust.split("\\n")
kod = int(satirlar[0].split(" ")[1])
print("Durum kodu:", kod)
if kod >= 500:
    print("Sorun sunucuda")
elif kod >= 400:
    print("Sorun istekte: adresi denetle")
print("Gövde:", govde)
\`\`\`
\`\`\`cikti
Durum kodu: 404
Sorun istekte: adresi denetle
Gövde: <h1>Sayfa bulunamadı</h1>
\`\`\`

**Satır satır**

- \`yanit.split("\\n\\n")\` metni boş satırdan böler. Bu yanıtta tek boş satır olduğu için iki parça çıkar: üstte başlıklar, altta gövde. Gerçek HTTP'de satırlar \`\\r\\n\` ile biter ve gövdede de boş satır olabilir; bu yüzden gerçek programlar hazır kitaplık kullanır.
- \`satirlar[0]\` durum satırıdır. Boşluklardan bölünce ikinci parça, yani 1 numaralı öge, durum kodudur.
- \`if\` ve \`elif\` kodun sınıfına bakar. 404, 400 ile 499 arasında olduğu için ikinci koşul çalışır.
- Hata yanıtının da bir gövdesi olabilir. Gördüğün "sayfa bulunamadı" ekranı budur.`,"Sık yapılan hatalar":`- **Kilidi "güvenilir site" diye okumak.** Kilit bağlantıyı anlatır, sahibini değil. Düzeltme: Önce alan adını oku, sonra kilide bak.
- **Sertifika uyarısını geçip devam etmek.** Uyarı, bağlandığın makinenin adını kanıtlayamadığını söyler. Düzeltme: Parola gireceğin bir sitede uyarı görürsen dur ve adresi elle yeniden yaz.
- **404 görünce interneti suçlamak.** 404 bir yanıttır, yani sunucuya ulaşmışsındır. Düzeltme: Yolu denetle ve sitenin ana sayfasından ilerle.
- **\`ping\` yanıt vermiyorsa makine kapalı demek.** Birçok sunucu bu isteği bilerek yanıtlamaz. Düzeltme: Asıl hizmeti, yani web isteğini sına.`,Özet:`- Adres; şema, makine adı, yol ve sorgu gibi bölümlere ayrılır.
- Sıra: ad çözülür, bağlantı ve TLS kurulur, istek gönderilir, yanıt gelir, sayfa kurulur.
- Durum kodunda 2 başarı, 3 yönlendirme, 4 istek sorunu, 5 sunucu sorunudur.
- Bir sayfa çoğu zaman birden çok sunucudan toplanır.
- HTTPS taşımayı korur ve adı doğrular; sahibinin dürüstlüğünü doğrulamaz.`},y={id:e,baslik:t,sure:40,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};