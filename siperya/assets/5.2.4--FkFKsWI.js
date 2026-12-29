var e=`5.2.4`,t=`Sorgu ve ilişkilendirme`,n=50,r=[`1.9.2`],i=[`Olayları alanlarına göre gruplayıp eşik üstündekileri bulabilirsin`,`Farklı kaynaklardan gelen olayları ortak alanla ve zaman penceresiyle ilişkilendirebilirsin`,`Bir tespit kuralının yanlış alarm ve kaçırma dengesini değerlendirebilirsin`,`Kuralı bilinen iyi ve kötü örneklerle sınayabilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-ana`,l=`ajan-inceleyici-1`,u=`2026-12-22`,d={tur:`akis`,baslik:`Üç sıradan olay nasıl tek bir uyarıya dönüşür`,adimlar:[{baslik:`Başarısız girişler`,metin:`Aynı adres üç dakikada altı kez yanlış parola giriyor. Tek başına unutkan bir kullanıcı olabilir.`,kod:`10:02-10:04  198.51.100.7  basarisiz x6`},{baslik:`Başarılı giriş`,metin:`Aynı adres hemen ardından giriyor. Kullanıcı parolasını hatırlamış da olabilir, parola bulunmuş da.`,kod:`10:05  198.51.100.7  basarili  hesap=selin`},{baslik:`Yetkili işlem`,metin:`Aynı hesap iki dakika sonra daha önce hiç yapmadığı bir işi yapıyor, kullanıcı listesini dışa aktarıyor.`,kod:`10:07  selin  disa_aktar  kullanici_listesi`},{baslik:`İlişkilendirilmiş uyarı`,metin:`Üç olay aynı adres, aynı hesap ve beş dakikalık pencerede birleşince öncelik yükselir. Hiçbiri tek başına bu sonucu vermezdi.`,kod:`UYARI  hesap ele geçirilmiş olabilir  selin`}]},f=[{yonerge:"Her IP adresinin kaç olayı olduğunu saymak istiyorsun. `SELECT ip, COUNT(*) FROM olay` sorgusunun sonuna ne eklersin?",ipucu:`Aynı IP'leri tek satırda toplayan SQL bölümü.`,cevaplar:[`GROUP BY ip`,`GROUP BY ip;`],aciklama:"`GROUP BY ip` her adres için bir satır üretir, `COUNT(*)` o gruptaki olayları sayar."},{yonerge:`Yalnız 5 ve daha çok olayı olan grupları bırakan bölümü yaz.`,ipucu:`Gruplamadan sonraki süzgeç WHERE değildir.`,cevaplar:[`HAVING COUNT(*) >= 5`,`HAVING COUNT(*) > 4`,`HAVING COUNT(*)>=5`,`HAVING COUNT(*)>4`],aciklama:`WHERE satırları gruplamadan önce, HAVING grupları gruplamadan sonra süzer.`},{yonerge:`Kural 1000 olayda 20 uyarı üretti. İnceleyince 5'i gerçek çıktı. Uyarıların yüzde kaçı gerçek?`,ipucu:`5'i 20'ye böl.`,cevaplar:[`25`,`%25`,`yüzde 25`,`25%`],aciklama:`Buna kesinlik (precision) denir. Kaçırılan saldırıları göstermez; onun için duyarlılığa (recall) bakılır.`}],p={dil:`sql`,yonerge:"Aynı IP adresinden en az 5 başarısız girişin ardından başarılı giriş yapılmış hesapları bul. Başarısız girişler, başarılı girişten önceki 10 dakika (600 saniye) içinde olmalı. `hesap`, `ip` ve başarısız deneme sayısını getir. `zaman` alanı saniyedir.",kurulum:`CREATE TABLE giris (zaman INTEGER, ip TEXT, hesap TEXT, sonuc TEXT);
INSERT INTO giris VALUES
 (100,'198.51.100.7','selin','basarisiz'),(130,'198.51.100.7','selin','basarisiz'),(155,'198.51.100.7','selin','basarisiz'),
 (190,'198.51.100.7','selin','basarisiz'),(220,'198.51.100.7','selin','basarisiz'),(260,'198.51.100.7','selin','basarisiz'),
 (300,'198.51.100.7','selin','basarili'),
 (120,'192.0.2.20','mert','basarisiz'),(140,'192.0.2.20','mert','basarisiz'),(150,'192.0.2.20','mert','basarili'),
 (10,'192.0.2.44','ece','basarisiz'),(20,'192.0.2.44','ece','basarisiz'),(30,'192.0.2.44','ece','basarisiz'),
 (40,'192.0.2.44','ece','basarisiz'),(50,'192.0.2.44','ece','basarisiz'),(5000,'192.0.2.44','ece','basarili'),
 (400,'203.0.113.5','ali','basarisiz'),(410,'203.0.113.5','ali','basarisiz'),(420,'203.0.113.5','ali','basarisiz'),
 (430,'203.0.113.5','ali','basarisiz'),(440,'203.0.113.5','ali','basarisiz');`,baslangic:`SELECT hesap, ip, COUNT(*) AS deneme
FROM giris
WHERE sonuc = 'basarisiz'
GROUP BY hesap, ip;`,cozum:`SELECT b.hesap, b.ip, COUNT(*) AS deneme
FROM giris AS b
JOIN giris AS f
  ON f.ip = b.ip AND f.hesap = b.hesap
 AND f.sonuc = 'basarisiz'
 AND f.zaman < b.zaman AND f.zaman >= b.zaman - 600
WHERE b.sonuc = 'basarili'
GROUP BY b.hesap, b.ip, b.zaman
HAVING COUNT(*) >= 5;`,ipuclari:[`Tabloyu kendisiyle birleştir. Bir kopya başarılı girişleri, öbürü başarısız girişleri tutsun.`,"Birleştirme koşulunda IP ve hesap eşitliğine zaman penceresini ekle: `f.zaman < b.zaman AND f.zaman >= b.zaman - 600`.","Her başarılı giriş için grupla ve `HAVING COUNT(*) >= 5` ile eşiği uygula."],aciklama:`Yalnız selin kalır. mert eşiğin altında, ece pencerenin dışında, ali ise hiç giriş yapamamış. Üçü de olağan veya ayrı ele alınacak durumlardır.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`İlişkilendirme (correlation) ne demektir?`,secenekler:[{metin:`Günlükleri sıkıştırıp saklamak`,aciklama:`Bu saklama işidir; olaylar arasında bağ kurmaz.`},{metin:`Ayrı olayları ortak alan ve zamanla bağlayıp anlam çıkarmak`,dogru:!0,aciklama:`Tek başına zayıf belirtiler birlikte güçlü bir işaret oluşturabilir.`},{metin:`Bütün olaylar için uyarı üretmek`,aciklama:`Bu uyarı yorgunluğu yaratır ve önemli olayı gizler.`}]},{id:`s2`,zorluk:`orta`,tur:`secmeli`,soru:`WHERE ile HAVING arasındaki fark nedir?`,secenekler:[{metin:`Fark yoktur, ikisi de aynı işi yapar`,aciklama:`İşlenme sıraları farklıdır.`},{metin:`WHERE satırları gruplamadan önce, HAVING grupları sonra süzer`,dogru:!0,aciklama:"Bu yüzden `COUNT(*)` koşulu HAVING içinde yazılır."},{metin:`HAVING yalnız metin alanlarında çalışır`,aciklama:`HAVING grup sonucuna uygulanır; türle ilgisi yoktur.`}]},{id:`s3`,zorluk:`orta`,tur:`log`,soru:`Hangi hesap önce incelenmeli?`,metin:`hesap   basarisiz  basarili  farkli_ip  sonraki_islem
mert    3          1         1          posta okudu
selin   6          1         1          kullanici listesini disa aktardi
servis  240        0         1          yok`,secenekler:[{metin:`servis, çünkü en çok başarısız giriş onda`,aciklama:`Hiç giriş yapılamamış. Çoğu zaman parolası değişmiş bir otomatik görevdir; incelenir ama önce değil.`},{metin:`selin, çünkü denemelerden sonra girilmiş ve hassas işlem yapılmış`,dogru:!0,aciklama:`Üç belirti aynı hesapta birleşiyor ve olası zarar şimdi gerçekleşiyor.`},{metin:`mert, çünkü posta okumuş`,aciklama:`Birkaç yanlış denemeden sonra posta okumak olağan kullanıcı davranışıdır.`}]},{id:`s4`,zorluk:`orta`,tur:`bosluk`,soru:`Farklı sunucuların olaylarını doğru sıralayabilmek için saatlerin aynı olması gerekir. Saat eşitlemede kullanılan yaygın protokolün kısaltması nedir?`,cevaplar:[`NTP`,`Network Time Protocol`],aciklama:`NTP olmadan bir sunucunun saati beş dakika kayabilir ve zaman penceresi kuralı sessizce çalışmaz.`},{id:`s5`,zorluk:`orta`,tur:`kod`,soru:`Parola püskürtme (password spraying) belirtisini bul.`,dil:`sql`,yonerge:`Bir IP adresi çok sayıda hesapta birer kez başarısız oluyorsa hesap başına eşik işe yaramaz. En az 4 **farklı** hesapta başarısız olmuş IP adreslerini ve farklı hesap sayısını getir.`,kurulum:`CREATE TABLE giris (ip TEXT, hesap TEXT, sonuc TEXT); INSERT INTO giris VALUES ('203.0.113.5','ali','basarisiz'),('203.0.113.5','ece','basarisiz'),('203.0.113.5','can','basarisiz'),('203.0.113.5','nur','basarisiz'),('192.0.2.9','mert','basarisiz'),('192.0.2.9','mert','basarisiz'),('192.0.2.9','mert','basarisiz'),('192.0.2.9','mert','basarisiz'),('192.0.2.9','mert','basarisiz'),('192.0.2.7','ali','basarili');`,baslangic:`SELECT ip, COUNT(*) FROM giris WHERE sonuc = 'basarisiz' GROUP BY ip;`,cozum:`SELECT ip, COUNT(DISTINCT hesap) FROM giris WHERE sonuc = 'basarisiz' GROUP BY ip HAVING COUNT(DISTINCT hesap) >= 4;`,ipuclari:["Olayları değil farklı hesapları say: `COUNT(DISTINCT hesap)`.",`Aynı ifadeyi HAVING içinde eşikle karşılaştır.`],aciklama:`192.0.2.9 daha çok olay üretmiş ama hepsi tek hesapta. Püskürtmeyi ayıran şey olay sayısı değil hesap çeşitliliğidir.`},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`Kuralın eşiğini 5 denemeden 20'ye çıkardın. En olası sonuç hangisi?`,secenekler:[{metin:`Yanlış alarm azalır, yavaş saldırıları kaçırma olasılığı artar`,dogru:!0,aciklama:`Eşik iki hata türü arasında bir seçimdir. Gerekçesini yaz ve kaçan durumu başka bir kuralla kapat.`},{metin:`Hem yanlış alarm hem kaçırma azalır`,aciklama:`Aynı veride eşiği yükseltmek yeni bir şey yakalatmaz.`},{metin:`Yanlış alarm artar`,aciklama:`Eşik yükselince uyarı sayısı artmaz.`}]}],h=[{on:`HAVING ne zaman gerekir?`,arka:`Koşul bir grup sonucuna (COUNT, MAX gibi) bağlıysa.`},{on:`İlişkilendirmenin üç temel bağı nedir?`,arka:`Ortak alan (IP, hesap, makine), zaman penceresi ve olay sırası.`},{on:`Kesinlik (precision) neyi söyler?`,arka:`Üretilen uyarıların ne kadarının gerçek olduğunu.`},{on:`Duyarlılık (recall) neyi söyler?`,arka:`Gerçek olayların ne kadarının yakalandığını.`},{on:`Parola püskürtme hangi sayımla görülür?`,arka:"Kaynak başına farklı hesap sayısı: `COUNT(DISTINCT hesap)`."}],g=[{terim:`İlişkilendirme`,en:`correlation`,tanim:`Ayrı olayları ortak alan ve zamanla bağlama.`},{terim:`Zaman penceresi`,en:`time window`,tanim:`Olayların birlikte değerlendirildiği süre aralığı.`},{terim:`Yanlış alarm`,en:`false positive`,tanim:`Zararsız bir olay için üretilen uyarı.`},{terim:`Parola püskürtme`,en:`password spraying`,tanim:`Az sayıda yaygın parolayı çok sayıda hesapta deneme yöntemi.`}],_=[{ad:`MITRE ATT&CK T1110: Brute Force`,url:`https://attack.mitre.org/techniques/T1110/`},{ad:`MITRE ATT&CK T1110.003: Password Spraying`,url:`https://attack.mitre.org/techniques/T1110/003/`},{ad:`OWASP Logging Cheat Sheet`,url:`https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html`},{ad:`SQLite belgeleri: Toplama işlevleri`,url:`https://www.sqlite.org/lang_aggfunc.html`}],v={Sezgi:`Apartman görevlisi bir akşam üç şey fark ediyor. Biri kapıda uzun süre anahtar deniyor. Beş dakika sonra kapı açılıyor. On dakika sonra aynı kişi elinde bir televizyonla çıkıyor.

Anahtarını karıştıran komşu olabilir. Kapının açılması olağandır. Televizyon taşımak suç değildir. Ama aynı kişi, aynı kapı ve on beş dakika bir araya gelince görevli telefona sarılır.

Güvenlik izleme de budur. Her sistem kendi küçük parçasını görür: kimlik sunucusu girişi, dosya sunucusu indirmeyi, güvenlik duvarı bağlantıyı. Parçaları ortak bir ad ve saatle bağlayan kişi öyküyü görür.

Benzetmenin sınırı: Görevli yüzü tanır. Sen yalnız IP adresi ve hesap adı görürsün. Aynı IP'nin arkasında bütün bir ofis olabilir, aynı kişi de iki IP kullanabilir. Bağ kurduğun alanın neyi temsil ettiğini hep sorgula.`,"Teknik anlatım":`Olaylar ortak alanlara ayrılmışsa (zaman, kaynak IP, hesap, işlem, sonuç) sorgulanabilir bir tabloya dönüşür. Bu derste SQL kullanıyoruz. SIEM ürünlerinin kendi dilleri vardır ama düşünce aynıdır: süz, grupla, eşikle, bağla.

### Süzme ve gruplama

\`GROUP BY\` aynı değeri taşıyan satırları tek satırda toplar, toplama işlevi her grup için bir sonuç üretir.

| İşlev | Tespitte kullanımı |
|---|---|
| \`COUNT(*)\` | Kaç olay oldu |
| \`COUNT(DISTINCT hesap)\` | Kaç farklı hesap denendi |
| \`MIN(zaman)\`, \`MAX(zaman)\` | Etkinliğin başı ve sonu |
| \`SUM(bayt)\` | Taşınan toplam veri |

Süzgeçler iki yerde durur. \`WHERE\` gruplamadan önce tek tek satırlara, \`HAVING\` gruplamadan sonra gruplara uygulanır. "Başarısız girişler" satır koşuludur, "beşten çok" grup koşuludur.

### Zaman penceresi

"Beş başarısız giriş" tek başına anlamsızdır. Beş dakikada mı, beş ayda mı? İki yaklaşım vardır.

**Sabit kova.** Zamanı parçalara böl: \`zaman / 300\` tamsayı bölmesi beş dakikalık kova numarası verir. Hızlıdır ama etkinlik iki kovanın sınırına denk gelirse ikiye bölünür ve eşiğin altında kalabilir.

**Kayan pencere.** Her olay için geriye dönük bakılır: \`f.zaman >= b.zaman - 600\`. Sınır sorunu olmaz, işlem yükü daha yüksektir.

İkisi de saatlerin doğru olmasına dayanır. Kaynakların saati NTP ile eşitlenmemişse sıra bozulur ve kural hata vermeden susar. Olayları UTC olarak saklamak yaz saati karışıklığını önler.

### Birleştirme

İki olay türünü bağlamak için \`JOIN\` kullanılır. Aynı tablo kendisiyle de birleştirilebilir; takma adlar hangi kopyanın hangi rolü oynadığını gösterir. Birleştirme koşulunda üç şey bulunmalıdır: **ortak alan**, **sıra** (önce hangisi) ve **pencere**. Üçünden biri eksikse ilgisiz olaylar eşleşir.

### Eşik bir seçimdir

Her kural iki tür hata yapar. **Yanlış alarm** zararsız olayı bildirir. **Kaçırma** gerçek olayı görmez. Eşiği yükseltmek ilkini azaltır, ikincisini artırır.

- **Kesinlik** = gerçek uyarılar / bütün uyarılar
- **Duyarlılık** = yakalanan olaylar / bütün gerçek olaylar

Kesinliği düşük bir kural analistleri yorar ve sonunda kimse uyarıya bakmaz. Eşiği tahminle değil geçmiş veriyle seç: bir haftalık olağan kayıtta kaç kez tetikleniyor, bilinen saldırı örneğinde tetikleniyor mu?

Saldırgan da eşiği tahmin eder. Bir hesapta çok deneme yerine çok hesapta birer deneme yapmak (**parola püskürtme**) hesap başına eşiği aşmaz. MITRE ATT&CK bunu T1110.003 olarak ayrı tanımlar. Çare aynı veriye ikinci bir açıdan bakmaktır: kaynak başına farklı hesap sayısı.`,Örnekler:`İlk örnek, başarısız girişleri kaynağa göre sayıp eşik uygular.

\`\`\`sql calistir
CREATE TABLE giris (zaman INTEGER, ip TEXT, hesap TEXT, sonuc TEXT);
INSERT INTO giris VALUES
 (10,'198.51.100.7','selin','basarisiz'), (25,'198.51.100.7','selin','basarisiz'),
 (41,'198.51.100.7','selin','basarisiz'), (60,'192.0.2.20','mert','basarisiz'),
 (75,'192.0.2.20','mert','basarili'),     (90,'198.51.100.7','selin','basarili');

SELECT ip, COUNT(*) AS deneme, MIN(zaman) AS ilk, MAX(zaman) AS son
FROM giris
WHERE sonuc = 'basarisiz'
GROUP BY ip
HAVING COUNT(*) >= 3;
\`\`\`
\`\`\`cikti
ip | deneme | ilk | son
198.51.100.7 | 3 | 10 | 41
\`\`\`

**Satır satır**

- \`WHERE\` başarılı girişleri gruplamadan önce atar.
- \`GROUP BY ip\` her adres için bir grup kurar.
- \`MIN\` ve \`MAX\` etkinliğin süresini gösterir: 31 saniyede üç deneme.
- \`HAVING\` tek denemesi olan 192.0.2.20 adresini eler.

İkinci örnek iki farklı kaynağı bağlar: girişler ve yönetim işlemleri.

\`\`\`sql calistir
CREATE TABLE giris (zaman INTEGER, ip TEXT, hesap TEXT);
CREATE TABLE islem (zaman INTEGER, hesap TEXT, ne TEXT);
INSERT INTO giris VALUES (100,'198.51.100.7','selin'), (110,'192.0.2.20','mert');
INSERT INTO islem VALUES (220,'selin','disa_aktar'), (9000,'mert','disa_aktar'), (50,'selin','posta_oku');

SELECT g.hesap, g.ip, i.ne, i.zaman - g.zaman AS saniye_sonra
FROM giris AS g
JOIN islem AS i
  ON i.hesap = g.hesap
 AND i.zaman >= g.zaman
 AND i.zaman <= g.zaman + 300
WHERE i.ne = 'disa_aktar';
\`\`\`
\`\`\`cikti
hesap | ip | ne | saniye_sonra
selin | 198.51.100.7 | disa_aktar | 120
\`\`\`

**Satır satır**

- \`g\` ve \`i\` takma adlardır; hangi \`zaman\` alanından söz edildiğini ayırır.
- \`i.hesap = g.hesap\` ortak alandır.
- \`i.zaman >= g.zaman\` sırayı kurar: işlem girişten sonra olmalı.
- \`<= g.zaman + 300\` pencereyi beş dakikada kapatır. mert'in işlemi saatler sonra olduğu için düşer.`,"Sık yapılan hatalar":`- **Sırayı koşula yazmamak.** İşlem girişten önce de olsa eşleşir. Düzeltme: \`sonraki.zaman >= onceki.zaman\` ekle.
- **NAT'ı unutmak.** Bir ofisin bütün çalışanları aynı IP'den görünür ve eşiği birlikte aşar. Düzeltme: IP ile birlikte hesap veya cihaz alanını da değerlendir.
- **Kuralı yalnız kötü örnekle sınamak.** Her şeyi yakalayan kural da bu testi geçer. Düzeltme: Olağan bir haftalık kayıtta da çalıştır.
- **Uyarıyı susturup nedenini yazmamak.** Altı ay sonra kimse neden kapandığını bilmez. Düzeltme: İstisnayı dar tut; gerekçe, sahip ve bitiş tarihi ekle.`,"Güvenlik döngüsü":`### Neden

Saldırılar tek bir büyük olay olarak değil, her biri olağan görünen küçük adımlar olarak ilerler. Kayıtlar ayrı sistemlerde kaldığında veya saatler uyuşmadığında kimse bütünü görmez.

### Tespit

Önce davranışı tanımla: hangi adımlar, hangi sırayla, ne kadar sürede. Sonra her adımı üreten günlük kaynağını eşle ve eksik kaynağı yaz. Kuralı bilinen kötü örnekle ve olağan veriyle ayrı ayrı çalıştır.

### Düzeltme

Uyarı doğrulanırsa hesabın oturumlarını kapat, parolasını değiştir, çok adımlı doğrulamayı zorunlu kıl ve aynı kaynağın başka hesaplara erişip erişmediğini sorgula. Kural yanlış alarm verdiyse eşiği rastgele yükseltme; olağan durumu ayıran alanı bul ve koşula ekle.

### Önleme

Çok adımlı doğrulama ve deneme sınırlaması, çalınan veya tahmin edilen parolanın değerini düşürür. Kuralları sürüm kontrolünde tut, her birine sınama verisi ekle ve veri akışının kesilmesi için de ayrı bir uyarı kur. Sessizlik her zaman iyi haber değildir.`,Özet:`- Süz, grupla, eşikle, bağla: tespit sorgularının iskeleti budur.
- \`WHERE\` satıra, \`HAVING\` gruba uygulanır.
- Birleştirme ortak alan, sıra ve zaman penceresi ister.
- Eşik, yanlış alarm ile kaçırma arasında gerekçeli bir seçimdir.
- Kuralı hem kötü hem olağan veriyle sına; saatleri eşitle.`},y={id:e,baslik:t,sure:50,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};