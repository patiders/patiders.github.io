var e=`1.9.1`,t=`Tablolar, satırlar ve anahtarlar`,n=40,r=[`0.2.3`],i=[`Tablo, satır, sütun ve şema kavramlarını bir örnek üzerinde gösterebilirsin`,`Birincil ve yabancı anahtarın hangi soruyu yanıtladığını açıklayabilirsin`,`NOT NULL, UNIQUE ve CHECK kısıtlarıyla kötü veriyi kapıda durdurabilirsin`,`Yinelenen bilgiyi iki tabloya bölüp anahtarla bağlayabilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-G`,l=`ajan-inceleyici-8`,u=`2026-12-23`,d={tur:`karsilastirma`,baslik:`Sınıf bilgisi nerede dursun`,sol:{baslik:`Tek tabloda yinelenen`,metin:`Danışman değişince bütün satırları düzeltmen gerekir. Biri unutulursa aynı sınıfın iki danışmanı görünür.`,kod:`ad   | sinif | danisman
Ada  | 9-A   | Kurgu Selin
Can  | 9-A   | Kurgu Selin
Bora | 9-B   | Kurgu Tarık`},sag:{baslik:`İki tablo ve bir anahtar`,metin:`Danışman tek yerde yazılıdır. Öğrenci satırı yalnız sınıfın numarasını taşır.`,kod:`ogrenci: Ada, sinif_id 1
         Can, sinif_id 1
sinif:   1 | 9-A | Kurgu Selin`}},f=[{yonerge:`Kitaplık tablosunda her kitabın adı, yazarı ve yılı var. Tek bir kitaba ait bilgilerin bütünü tabloda ne olarak durur: satır mı, sütun mu?`,ipucu:`Sütun bütün kitapların aynı özelliğidir.`,cevaplar:[`satır`,`satir`,`bir satır`,`satır olarak`],aciklama:`Her satır bir kaydı, her sütun kayıtların ortak bir özelliğini tutar.`},{yonerge:`Bir sütunun boş bırakılmasını yasaklayan kısıtı yaz.`,ipucu:`Bilinmeyen değerin adı NULL.`,cevaplar:[`NOT NULL`],aciklama:"Boş metin (`''`) bu kısıttan geçer, çünkü NULL değildir. Onu da istemiyorsan CHECK ekle."},{yonerge:"`odunc` tablosundaki `uye_id` sütununu `uye` tablosunun `id` sütununa bağlayan parçayı yaz. `REFERENCES` ile başla.",ipucu:`Tablo adı, ardından ayraç içinde sütun adı.`,cevaplar:[`REFERENCES uye(id)`,`REFERENCES uye (id)`],aciklama:`Artık olmayan bir üyeye ödünç kaydı açılamaz; yeter ki yabancı anahtar denetimi açık olsun.`},{yonerge:`SQLite'ta yabancı anahtar denetimini açan komutu yaz.`,ipucu:"`PRAGMA` ile başlar.",cevaplar:[`PRAGMA foreign_keys = ON`,`PRAGMA foreign_keys=ON`,`PRAGMA foreign_keys = 1`,`PRAGMA foreign_keys=1`,`PRAGMA foreign_keys(ON)`,`PRAGMA foreign_keys(1)`,`PRAGMA foreign_keys = true`,`PRAGMA foreign_keys = ON;`],aciklama:`SQLite bunu varsayılan olarak kapalı tutar ve her bağlantıda yeniden açmanı ister.`}],p={dil:`sql`,yonerge:"Kurguardıç Kütüphanesi üye tablosu kuruyor. Yalnız `CREATE TABLE` bölümünü değiştir: `id` birincil anahtar olsun, `ad` boş (NULL) olamasın, `eposta` yinelenemesin, `yas` 7 veya daha büyük olsun. Alttaki `INSERT OR IGNORE` kısıta uymayan satırı atlar. Doğru şemada yalnız iki satır kalır.",baslangic:`CREATE TABLE uye (
  id INTEGER,
  ad TEXT,
  eposta TEXT,
  yas INTEGER
);

INSERT OR IGNORE INTO uye (id, ad, eposta, yas) VALUES
 (1, 'Ada', 'ada@ornek.lab', 20),
 (1, 'Bora', 'bora@ornek.lab', 31),
 (2, NULL, 'can@ornek.lab', 25),
 (3, 'Derya', 'ada@ornek.lab', 40),
 (4, 'Ece', 'ece@ornek.lab', 3),
 (5, 'Onur', NULL, 7);
SELECT id, ad, eposta, yas FROM uye ORDER BY id;`,cozum:`CREATE TABLE uye (
  id INTEGER PRIMARY KEY,
  ad TEXT NOT NULL,
  eposta TEXT UNIQUE,
  yas INTEGER CHECK (yas >= 7)
);

INSERT OR IGNORE INTO uye (id, ad, eposta, yas) VALUES
 (1, 'Ada', 'ada@ornek.lab', 20),
 (1, 'Bora', 'bora@ornek.lab', 31),
 (2, NULL, 'can@ornek.lab', 25),
 (3, 'Derya', 'ada@ornek.lab', 40),
 (4, 'Ece', 'ece@ornek.lab', 3),
 (5, 'Onur', NULL, 7);
SELECT id, ad, eposta, yas FROM uye ORDER BY id;`,ipuclari:["Kısıtlar sütun türünden sonra yazılır: `ad TEXT NOT NULL`.","Yaş için `CHECK (yas >= 7)` kullan.","`eposta` için `UNIQUE` yeter. Onur'un e-postası NULL ve kalmalı; `NOT NULL` ekleme."],aciklama:`Bora yinelenen id, 2 numara eksik ad, Derya yinelenen e-posta, Ece yaş yüzünden atlanır. OR IGNORE burada kısıtları görmek içindir; gerçek kodda sessizce atlanan satır sorun gizler.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Birincil anahtarın görevi nedir?`,secenekler:[{metin:`Tabloyu parolayla korumak`,aciklama:`Adında anahtar geçse de erişim denetimiyle ilgisi yoktur.`},{metin:`Her satırı tek başına belirlemek`,dogru:!0,aciklama:`Değer yinelenmez, böylece 'şu satır' dediğinde tek bir satır anlaşılır.`},{metin:`Satırları her zaman ada göre sıralı tutmak`,aciklama:`Sıralamayı ORDER BY yapar.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Başka tablodaki bir satırı gösteren sütuna ne ad verilir?`,cevaplar:[`yabancı anahtar`,`foreign key`,`yabancı anahtar (foreign key)`,`dış anahtar`],aciklama:`Değeri, çoğunlukla öteki tablonun birincil anahtarıdır.`},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:`Üye tablosunda birincil anahtar olarak e-posta kullanılsın mı?`,secenekler:[{metin:`Evet, e-posta kişiye özeldir ve hiç değişmez`,aciklama:`İnsanlar adres değiştirir. O zaman bütün bağlı satırları da güncellemen gerekir.`},{metin:`Hayır; ayrı bir id anahtar, e-posta UNIQUE olsun`,dogru:!0,aciklama:`Anlam taşımayan numara değişmez. Yinelenmeme kuralını UNIQUE sağlar.`},{metin:`Hayır, metin sütunu anahtar olamaz`,aciklama:`Olabilir. Sorun türü değil, değişebilmesidir.`}]},{id:`s4`,zorluk:`orta`,tur:`hata`,soru:`SQLite'ta 99 numaralı sınıf olmadığı hâlde kayıt eklendi. Neden?`,metin:`CREATE TABLE sinif (id INTEGER PRIMARY KEY, ad TEXT);
CREATE TABLE ogrenci (no INTEGER PRIMARY KEY, sinif_id INTEGER REFERENCES sinif(id));
INSERT INTO ogrenci VALUES (1, 99);   -- hata vermedi`,secenekler:[{metin:"`REFERENCES` yalnız belge amaçlıdır, hiçbir zaman denetlenmez",aciklama:`Denetim açıkken bağlayıcıdır ve olmayan sınıfı geri çevirir.`},{metin:"`sinif_id` için UNIQUE yazılmamış",aciklama:`UNIQUE yinelemeyi engeller. Aynı sınıfta birden çok öğrenci olması zaten istenir.`},{metin:`Bu bağlantıda yabancı anahtar denetimi açılmamış`,dogru:!0,aciklama:"Önce `PRAGMA foreign_keys = ON;` çalıştırılmalı. Sonra aynı ekleme hata verir."}]},{id:`s5`,zorluk:`orta`,tur:`kod`,soru:`Sipariş kalemi tablosunu kur.`,dil:`sql`,yonerge:"Bir siparişte aynı ürün iki ayrı satırda bulunmasın. `CREATE TABLE` bölümünü değiştirip `(siparis_id, urun)` ikilisini **birleşik** birincil anahtar yap ve `adet` değerinin en az 1 olmasını sağla.",baslangic:`CREATE TABLE kalem (
  siparis_id INTEGER NOT NULL,
  urun TEXT NOT NULL,
  adet INTEGER NOT NULL
);

INSERT OR IGNORE INTO kalem VALUES (1, 'defter', 2), (1, 'defter', 5), (2, 'defter', 1), (2, 'silgi', 0), (1, 'silgi', 3);
SELECT siparis_id, urun, adet FROM kalem ORDER BY siparis_id, urun;`,cozum:`CREATE TABLE kalem (
  siparis_id INTEGER NOT NULL,
  urun TEXT NOT NULL,
  adet INTEGER NOT NULL CHECK (adet >= 1),
  PRIMARY KEY (siparis_id, urun)
);

INSERT OR IGNORE INTO kalem VALUES (1, 'defter', 2), (1, 'defter', 5), (2, 'defter', 1), (2, 'silgi', 0), (1, 'silgi', 3);
SELECT siparis_id, urun, adet FROM kalem ORDER BY siparis_id, urun;`,ipuclari:[`Birleşik anahtar sütunların yanına değil, tablonun sonuna ayrı satır olarak yazılır.`,"`PRIMARY KEY (siparis_id, urun)` ve `CHECK (adet >= 1)`."],aciklama:`Tek başına sipariş numarası da ürün adı da yinelenebilir. Yinelenmemesi gereken ikisinin birlikteliğidir.`},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:"SQLite'ta `UNIQUE` bir sütuna üç satırda NULL yazdın. Ne olur?",secenekler:[{metin:`Üçü de kabul edilir`,dogru:!0,aciklama:`SQLite, UNIQUE kısıtında NULL değerlerini birbirinden farklı sayar. Boş metin yazsaydın ikincisi reddedilirdi.`},{metin:`İkincisi reddedilir`,aciklama:`Bu, yinelenen gerçek bir değerde olur. Bazı veritabanlarında NULL kuralı farklıdır.`},{metin:`Üçü de boş metne çevrilir`,aciklama:`NULL kendiliğinden başka değere dönüşmez.`}]}],h=[{on:`Birincil anahtar neyi garanti eder?`,arka:`Her satırın tek bir değerle belirlenmesini.`},{on:`Yabancı anahtar neyi garanti eder?`,arka:`Gösterilen satırın öteki tabloda var olmasını (veya değerin NULL olmasını).`},{on:`SQLite'ta yabancı anahtar denetimi varsayılan olarak açık mı?`,arka:"Hayır. Her bağlantıda `PRAGMA foreign_keys = ON` gerekir."},{on:`NOT NULL boş metni engeller mi?`,arka:"Hayır. `''` bir değerdir. Engellemek için `CHECK (ad <> '')` ekle."},{on:`Bilgi neden iki tabloya bölünür?`,arka:`Her gerçek tek yerde yazılsın ve değişince bir satır düzeltmek yetsin diye.`}],g=[{terim:`Şema`,en:`schema`,tanim:`Tabloların, sütunların ve kısıtların tanımı.`},{terim:`Birincil anahtar`,en:`primary key`,tanim:`Tablodaki her satırı tek başına belirleyen sütun veya sütunlar.`},{terim:`Yabancı anahtar`,en:`foreign key`,tanim:`Başka bir tablodaki satırı gösteren sütun veya sütunlar.`},{terim:`Kısıt`,en:`constraint`,tanim:`Veritabanının her değişiklikte denetlediği kural.`}],_=[{ad:`SQLite belgeleri: CREATE TABLE`,url:`https://www.sqlite.org/lang_createtable.html`},{ad:`SQLite belgeleri: Yabancı anahtar desteği`,url:`https://www.sqlite.org/foreignkeys.html`},{ad:`SQLite belgeleri: Veri türleri`,url:`https://www.sqlite.org/datatype3.html`},{ad:`SQLite belgeleri: STRICT tablolar`,url:`https://www.sqlite.org/stricttables.html`}],v={Sezgi:`Okul müdürlüğünde bir çekmece düşün. İçinde öğrenci kartları var. Bütün kartlar aynı biçimde basılmış: numara, ad, sınıf. Kart **satırdır**, kartın üstündeki "ad" kutusu **sütundur**, çekmece ise **tablodur**.

İki Ada varsa hangisinden söz ettiğini nasıl anlatırsın? Öğrenci numarasıyla. Numara bu yüzden vardır: hiç yinelenmez. Bu **birincil anahtardır**.

Sınıfın danışmanı her karta yazılı mı? Hayır, kartta yalnız "9-A" yazar. Danışmanı öğrenmek için sınıflar çekmecesine gidersin. Karttaki "9-A" oraya götüren bir işarettir. Bu da **yabancı anahtardır**.

Benzetmenin sınırı: Çekmecede birinin karta yanlış sınıf yazmasını kimse engellemez. Veritabanı engelleyebilir. Ama ancak kuralı sen yazarsan ve denetim açıksa.`,"Teknik anlatım":`### Tabloyu tanımlamak

\`\`\`
1  CREATE TABLE ogrenci (
2    no INTEGER PRIMARY KEY,
3    ad TEXT NOT NULL CHECK (ad <> ''),
4    eposta TEXT UNIQUE,
5    sinif_id INTEGER NOT NULL REFERENCES sinif(id)
6  );
\`\`\`

- **2:** \`no\` her satırı belirler. Yinelenemez.
- **3:** Ad bilinmek zorundadır ve boş metin olamaz.
- **4:** E-posta verilmeyebilir ama verilirse yinelenemez.
- **5:** Değer, \`sinif\` tablosunda bulunan bir \`id\` olmalıdır.

Tabloların, sütunların ve kuralların bütününe **şema** denir. Şema, veriye bakmadan verinin nasıl olması gerektiğini anlatır.

### Türler ve SQLite'ın huyu

En sık kullanacağın türler \`INTEGER\`, \`REAL\`, \`TEXT\` ve \`BLOB\` olacak. SQLite bu konuda esnektir. Olağan bir \`INTEGER\` sütununa \`'abc'\` yazarsan metin olarak saklar, hata vermez. Yalnız \`INTEGER PRIMARY KEY\` sütunu tamsayı ister. PostgreSQL gibi veritabanları geri çevirir. SQLite'ta katı davranış istersen tablo tanımının sonuna \`STRICT\` eklersin.

SQLite'ta ayrı bir tarih türü de yoktur. Tarihi \`'2026-03-05'\` gibi metin olarak tutmak yaygındır. Yıl başta olduğu için metin sırası tarih sırasıyla aynıdır.

### Anahtar seçmek

İyi bir birincil anahtar üç özellik taşır: yinelenmez, boş kalmaz, **değişmez**. E-posta ve telefon ilk ikisini sağlasa da değişir. Bu yüzden çoğu tabloda anlam taşımayan bir numara kullanılır. SQLite'ta \`INTEGER PRIMARY KEY\` sütununa değer vermezsen numarayı kendisi üretir.

Bazen satırı iki sütun birlikte belirler. "3 numaralı siparişteki defter" gibi. O zaman anahtar **birleşiktir**: \`PRIMARY KEY (siparis_id, urun)\`.

SQLite'a özgü bir ayrıntı: \`INTEGER PRIMARY KEY\` dışındaki birincil anahtarlar, olağan tablolarda NULL kabul edebilir. Bu, geçmişten kalan bir kusurdur. Metin veya birleşik anahtar kullanıyorsan \`NOT NULL\` yazmayı unutma.

### Tabloları ayırmak

Her gerçeği bir yerde yaz. Danışmanın adı 30 öğrenci satırında duruyorsa değişiklik 30 yerde yapılmalıdır. Biri atlanırsa veri kendisiyle çelişir. Sınıfı ayrı tabloya alınca danışman tek satırda durur.

İlişkinin yönüne göre anahtarın yeri değişir:

| İlişki | Örnek | Anahtar nerede |
|---|---|---|
| Bire çok | Bir sınıf, çok öğrenci | "Çok" tarafında: \`ogrenci.sinif_id\` |
| Çoka çok | Öğrenciler ve kulüpler | Ayrı tabloda: \`uyelik(ogrenci_no, kulup_id)\` |

\`ogrenci\` tablosuna \`kulup1\`, \`kulup2\` sütunları eklemek üçüncü kulüpte tıkanır. Aradaki tabloda ise her üyelik bir satırdır.

### Kısıtlar neden veritabanında

Uygulaman da denetim yapmalı. Ama aynı veriye yarın bir betik, bir hesap tablosu aktarımı veya ikinci bir uygulama yazabilir. Veritabanındaki kısıt hepsine uygulanır.

Yabancı anahtar için SQLite'ta ek bir adım var: \`PRAGMA foreign_keys = ON;\`. Denetim varsayılan olarak kapalıdır, her bağlantıda açılır ve bir işlemin (transaction) içindeyken değiştirilemez.`,Örnekler:`Önce iki tabloyu kur ve yabancı anahtarı işler hâlde gör. Son ekleme bilerek hatalı.

\`\`\`sql calistir
PRAGMA foreign_keys = ON;
CREATE TABLE sinif (id INTEGER PRIMARY KEY, ad TEXT NOT NULL UNIQUE);
CREATE TABLE ogrenci (
  no INTEGER PRIMARY KEY,
  ad TEXT NOT NULL,
  sinif_id INTEGER NOT NULL REFERENCES sinif(id)
);
INSERT INTO sinif (id, ad) VALUES (1, '9-A'), (2, '9-B');
INSERT INTO ogrenci (no, ad, sinif_id) VALUES (101, 'Ada', 1);
INSERT INTO ogrenci (no, ad, sinif_id) VALUES (102, 'Can', 7);
\`\`\`
\`\`\`cikti
FOREIGN KEY constraint failed
\`\`\`

**Satır satır**

- İlk satır denetimi açar. Silip yeniden çalıştırırsan hata kaybolur ve Can, olmayan bir sınıfta kalır.
- \`sinif\` önce kurulur, çünkü \`ogrenci\` ona başvurur.
- Ada'nın kaydı geçerlidir. Can'ın \`sinif_id\` değeri 7, böyle bir sınıf yok.
- Hata iletisi kısadır; hangi satır olduğunu söylemez. Büyük aktarımlardan önce veriyi denetlemek bu yüzden zaman kazandırır.

Şimdi numarayı veritabanına bırak ve NULL ile boş metnin farkına bak.

\`\`\`sql calistir
CREATE TABLE uye (
  id INTEGER PRIMARY KEY,
  ad TEXT NOT NULL,
  eposta TEXT UNIQUE
);
INSERT INTO uye (ad, eposta) VALUES ('Ada', 'ada@ornek.lab'), ('Bora', NULL), ('Ece', NULL), ('', '');

SELECT id, ad, eposta, eposta IS NULL AS bilinmiyor FROM uye ORDER BY id;
\`\`\`
\`\`\`cikti
id | ad | eposta | bilinmiyor
1 | Ada | ada@ornek.lab | 0
2 | Bora | NULL | 1
3 | Ece | NULL | 1
4 |  |  | 0
\`\`\`

**Satır satır**

- \`id\` vermedik, SQLite 1'den başlayarak üretti.
- Bora ve Ece'nin e-postası NULL. \`UNIQUE\` bunları yineleme saymaz.
- Dördüncü satırda ad ve e-posta boş **metindir**. \`NOT NULL\` onu durdurmadı. İkinci bir boş metin ise UNIQUE kısıtına takılırdı.
- \`eposta IS NULL\` SQLite'ta doğruysa 1, yanlışsa 0 gösterir; ayrı bir mantıksal tür yoktur.`,"Sık yapılan hatalar":"- **Kısıtı sonraya bırakmak.** Kötü veri girdikten sonra kısıt eklemek zorlaşır. Düzeltme: Bildiğin kuralı tablo kurulurken yaz.\n- **Virgülle ayrılmış listeyi tek sütunda tutmak.** `'müzik,satranç'` içinden aramak ve silmek zordur. Düzeltme: Ara tablo kur.\n- **Değişebilen bilgiyi birincil anahtar yapmak.** Düzeltme: Ayrı bir `id` kullan, ötekine UNIQUE ver.\n- **SQLite'ta `REFERENCES` yazıp denetimi açmamak.** Kural yazılıdır ama uygulanmaz. Düzeltme: Bağlantı açılır açılmaz `PRAGMA foreign_keys = ON`.\n- **Bilinmeyen değere 0 veya \"yok\" yazmak.** Ortalamalar bozulur. Düzeltme: NULL kullan.",Özet:`- Satır bir kayıt, sütun ortak özellik, şema kurallarıyla birlikte tanımdır.
- Birincil anahtar satırı belirler; yinelenmez, boş kalmaz, değişmez olmalı.
- Yabancı anahtar öteki tablodaki satırı gösterir; SQLite'ta denetimi sen açarsın.
- NOT NULL, UNIQUE ve CHECK kötü veriyi kapıda durdurur.
- Her gerçeği tek yerde yaz; çoka çok ilişki ara tablo ister.`},y={id:e,baslik:t,sure:40,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};