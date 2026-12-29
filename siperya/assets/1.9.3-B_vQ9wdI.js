var e=`1.9.3`,t=`JOIN ile tabloları birleştirme`,n=45,r=[`1.9.2`],i=[`INNER JOIN ile iki tabloyu anahtar üzerinden birleştirebilirsin`,`LEFT JOIN ile karşılığı olmayan satırları bulabilirsin`,`Koşulu ON ve WHERE içinde yazmanın sonucu nasıl değiştirdiğini açıklayabilirsin`,`EXPLAIN QUERY PLAN ile bir birleştirmenin dizin kullanıp kullanmadığını görebilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-G`,l=`ajan-inceleyici-8`,u=`2026-12-23`,d={tur:`karsilastirma`,baslik:`Kulübü olmayan Can nereye gider`,sol:{baslik:`INNER JOIN`,metin:`Yalnız iki tarafta da karşılığı olan satırlar kalır. Can sonuçta yoktur ve bunu kimse sana söylemez.`,kod:`Ada  | müzik
Bora | satranç`},sag:{baslik:`LEFT JOIN`,metin:`Soldaki tablonun bütün satırları kalır. Karşılığı olmayanın sağ sütunları NULL olur.`,kod:`Ada  | müzik
Bora | satranç
Can  | NULL`}},f=[{yonerge:"`ogrenci o` ile `sinif s` tablolarını birleştiriyorsun. Öğrencide `sinif_id`, sınıfta `id` var. `ON` ile başlayan koşulu yaz.",ipucu:`Yabancı anahtar, birincil anahtara eşit olmalı.`,cevaplar:[`ON o.sinif_id = s.id`,`ON s.id = o.sinif_id`,`ON o.sinif_id=s.id`,`ON s.id=o.sinif_id`],aciklama:`Takma ad kullanınca hangi sütunun hangi tablodan geldiği açık olur.`},{yonerge:"Sınıfı olmayan öğrenciler de listede kalsın istiyorsun. `ogrenci` solda. Hangi birleştirme türünü yazarsın?",ipucu:`Hangi taraftaki satırlar korunacak?`,cevaplar:[`LEFT JOIN`,`LEFT OUTER JOIN`,`LEFT`],aciklama:`Soldaki her satır en az bir kez görünür.`},{yonerge:"Bu LEFT JOIN sonucundan **yalnız** sınıfı olmayanları seçen koşulu yaz. Sağ tablonun takma adı `s`, anahtarı `id`.",ipucu:`Karşılığı yoksa sağ taraftaki sütunlar ne olur?`,cevaplar:[`WHERE s.id IS NULL`,`s.id IS NULL`,`WHERE s.id IS NULL;`],aciklama:`Birincil anahtar gerçek bir satırda NULL olmayacağı için NULL görmek "karşılık yok" demektir.`},{yonerge:"4 satırlık bir tablo ile 3 satırlık bir tabloyu `ON` koşulu olmadan birleştirdin. Kaç satır çıkar?",ipucu:`Her satır, ötekinin her satırıyla eşleşir.`,cevaplar:[`12`,`on iki`],aciklama:`Buna çapraz çarpım denir. Beklenmedik biçimde kabarık bir sonuç çoğu zaman eksik koşulun belirtisidir.`}],p={dil:`sql`,yonerge:"Kurguardıç Kütüphanesi, **hiç ödünç kitap almamış** üyelere hatırlatma gönderecek. `uye` ve `odunc` tablolarını kullan. Bu üyelerin `ad` değerlerini alfabetik sırayla getir.",kurulum:`CREATE TABLE uye (id INTEGER PRIMARY KEY, ad TEXT NOT NULL);
CREATE TABLE odunc (id INTEGER PRIMARY KEY, uye_id INTEGER NOT NULL REFERENCES uye(id), kitap TEXT NOT NULL);
INSERT INTO uye VALUES (1, 'Zeynep'), (2, 'Ada'), (3, 'Can'), (4, 'Bora');
INSERT INTO odunc (uye_id, kitap) VALUES (2, 'Taş Köprü'), (2, 'Uzak Deniz'), (3, 'Taş Köprü');`,baslangic:`SELECT u.ad
FROM uye u
JOIN odunc o ON o.uye_id = u.id
ORDER BY u.ad;`,cozum:`SELECT u.ad
FROM uye u
LEFT JOIN odunc o ON o.uye_id = u.id
WHERE o.id IS NULL
ORDER BY u.ad;`,ipuclari:[`Başlangıç sorgusu tersini veriyor: ödünç alanları, hem de her ödünç için bir kez.`,"Ödüncü olmayanı da tutmak için `LEFT JOIN` gerekir.","Sonra yalnız karşılıksız kalanları seç: `WHERE o.id IS NULL`."],aciklama:"LEFT JOIN bütün üyeleri tutar, IS NULL ise eşleşenleri eler. Aynı sonuç `NOT EXISTS` alt sorgusuyla da alınır."},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:"`JOIN` sözcüğünü tek başına yazarsan hangi tür uygulanır?",secenekler:[{metin:`LEFT JOIN`,aciklama:`LEFT ayrıca yazılmalıdır.`},{metin:`INNER JOIN`,dogru:!0,aciklama:`INNER isteğe bağlıdır; yalnız eşleşen satırlar gelir.`},{metin:`FULL JOIN`,aciklama:`İki taraftaki karşılıksız satırları da tutar ve açıkça yazılır.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`LEFT JOIN sonucunda karşılığı olmayan satırın sağ tablodan gelen sütunlarında hangi değer görünür?`,cevaplar:[`NULL`],aciklama:`Sıfır veya boş metin değildir. Sayarken ve karşılaştırırken bunu hesaba kat.`},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:`Bütün öğrenciler, varsa 2026 ödemeleriyle listelenecekti. Ödemesi olmayanlar kayboldu. Neden?`,metin:`SELECT o.ad, p.tutar
FROM ogrenci o
LEFT JOIN odeme p ON p.ogrenci_no = o.no
WHERE p.yil = 2026;`,secenekler:[{metin:`WHERE, NULL olan satırları eliyor`,dogru:!0,aciklama:"Karşılıksız satırda `p.yil` NULL'dır ve koşul doğru olmaz. Koşulu ON içine taşı: `ON p.ogrenci_no = o.no AND p.yil = 2026`."},{metin:`LEFT JOIN soldakini değil, sağdaki tabloyu korur`,aciklama:"Soldaki tabloyu korur; `ogrenci` zaten solda."},{metin:"`p.tutar` seçilemez",aciklama:`İki tablonun da sütunları seçilebilir.`}]},{id:`s4`,zorluk:`orta`,tur:`kod`,soru:`Üç tabloyu birleştir.`,dil:`sql`,yonerge:"Öğrenciler ve kulüpler `uyelik` tablosuyla bağlı. Her üyelik için öğrencinin adını `ogrenci`, kulübün adını `kulup` başlığıyla getir. Öğrenci adına, sonra kulüp adına göre sırala.",kurulum:`CREATE TABLE ogrenci (no INTEGER PRIMARY KEY, ad TEXT NOT NULL);
CREATE TABLE kulup (id INTEGER PRIMARY KEY, ad TEXT NOT NULL);
CREATE TABLE uyelik (ogrenci_no INTEGER NOT NULL, kulup_id INTEGER NOT NULL, PRIMARY KEY (ogrenci_no, kulup_id));
INSERT INTO ogrenci VALUES (1, 'Can'), (2, 'Ada'), (3, 'Ece');
INSERT INTO kulup VALUES (10, 'satranç'), (20, 'müzik');
INSERT INTO uyelik VALUES (1, 10), (2, 10), (2, 20);`,baslangic:`SELECT o.ad AS ogrenci, k.ad AS kulup
FROM ogrenci o, kulup k
ORDER BY o.ad, k.ad;`,cozum:`SELECT o.ad AS ogrenci, k.ad AS kulup
FROM uyelik u
JOIN ogrenci o ON o.no = u.ogrenci_no
JOIN kulup k ON k.id = u.kulup_id
ORDER BY o.ad, k.ad;`,ipuclari:["Ara tablodan başla: `FROM uyelik u`. Ondan iki yana birleştir.","Her birleştirmenin kendi `ON` koşulu olur."],aciklama:`Başlangıç sorgusu her öğrenciyi her kulüple eşleştirir ve 6 satır verir. Gerçekte 3 üyelik var; Ece hiçbirinde değil.`},{id:`s5`,zorluk:`orta`,tur:`log`,soru:`İki plan aynı sorguya ait. İkincisinden önce ne yapılmış olabilir?`,metin:`önce:  SCAN odunc
sonra: SEARCH odunc USING INDEX odunc_uye (uye_id=?)`,secenekler:[{metin:`Tablodaki satırların çoğu silinmiş`,aciklama:`Satır sayısı değişse de plan dizinin adını gösteriyor; dizin kurulmuş olmalı.`},{metin:"`uye_id` üzerine dizin kurulmuş",dogru:!0,aciklama:`SCAN bütün tabloyu okur. SEARCH dizinle yalnız aranan satırlara gider.`},{metin:`ORDER BY kaldırılmış`,aciklama:`Sıralama planda ayrı bir satır olarak görünür; burada yok.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:"Bir siparişin 3 kalemi ve 2 ödemesi var. `siparis`, `kalem` ve `odeme` tablolarını sipariş numarasıyla birleştirip `SUM(odeme.tutar)` aldın. Sonuç nasıl olur?",secenekler:[{metin:`Doğru toplam çıkar`,aciklama:`Birleştirme her ödemeyi her kalemle yan yana koyar.`},{metin:`Yarısı çıkar`,aciklama:`Satır eksilmiyor, çoğalıyor.`},{metin:`Üç katı çıkar`,dogru:!0,aciklama:`3 × 2 = 6 satır oluşur ve her ödeme üç kez toplanır. Ödemeleri birleştirmeden önce ayrı bir sorguda topla.`}]}],h=[{on:`INNER JOIN hangi satırları verir?`,arka:`Yalnız ON koşulu doğru olan eşleşmeleri.`},{on:`LEFT JOIN ile karşılıksızları nasıl bulursun?`,arka:"`WHERE sag.id IS NULL` ekleyerek."},{on:`LEFT JOIN'de sağ tablo koşulu nereye yazılır?`,arka:`Karşılıksız satırlar kalsın istiyorsan ON içine. WHERE onları eler.`},{on:`Satır sayısı beklenenden çoksa ilk şüphe?`,arka:`Eksik ON koşulu veya bire çok iki ilişkinin birlikte birleştirilmesi.`},{on:`SCAN ile SEARCH farkı?`,arka:`SCAN tablonun tamamını okur, SEARCH anahtar veya dizinle bir bölümüne gider.`}],g=[{terim:`Birleştirme`,en:`join`,tanim:`İki tablonun satırlarını bir koşula göre yan yana getirme.`},{terim:`Takma ad`,en:`alias`,tanim:`Sorgu içinde tabloya veya sütuna verilen kısa ad.`},{terim:`Dizin`,en:`index`,tanim:`Belirli sütunların değerlerini sıralı tutup aramayı hızlandıran ek yapı.`},{terim:`Sorgu planı`,en:`query plan`,tanim:`Veritabanının sorguyu hangi yoldan yürüteceğini gösteren adımlar.`}],_=[{ad:`SQLite belgeleri: SELECT ve birleştirmeler`,url:`https://www.sqlite.org/lang_select.html`},{ad:`PostgreSQL öğreticisi: Tabloları birleştirme`,url:`https://www.postgresql.org/docs/current/tutorial-join.html`},{ad:`SQLite belgeleri: EXPLAIN QUERY PLAN`,url:`https://www.sqlite.org/eqp.html`},{ad:`SQLite belgeleri: Sorgu planlama`,url:`https://www.sqlite.org/queryplanner.html`}],v={Sezgi:`Elinde iki liste var. Birincisinde öğrencilerin adı ve sınıf numarası yazıyor. İkincisinde sınıf numaraları ve danışmanlar. Birisi "Ada'nın danışmanı kim?" diye soruyor. Parmağını Ada'nın sınıf numarasına koyar, ikinci listede aynı numarayı bulursun. İki satırı yan yana getirdin. JOIN budur.

Can'ın sınıf numarası boşsa ne yaparsın? İki tutum var. "Eşi olmayanı listeye almam" dersen Can görünmez. "Bütün öğrencileri yazarım, danışmanı bilinmiyorsa boş bırakırım" dersen Can kalır. İlki INNER JOIN, ikincisi LEFT JOIN'dir.

Hangisinin doğru olduğunu soru belirler. "Danışmanlara ileti gönder" için ilki yeter. "Kimin danışmanı eksik?" için ikincisi gerekir.

Benzetmenin sınırı: Sen aynı numarayı bir kez bulunca durursun. Veritabanı durmaz; eşleşen her satır için ayrı bir sonuç satırı üretir. İki kitap alan üye iki kez görünür.`,"Teknik anlatım":`### Yazım

\`\`\`
SELECT o.ad, s.ad AS sinif
FROM ogrenci o
JOIN sinif s ON s.id = o.sinif_id;
\`\`\`

- \`ogrenci o\` tabloya kısa bir **takma ad** verir.
- \`ON\` hangi satırların eşleşeceğini söyler. Çoğunlukla yabancı anahtar birincil anahtara eşitlenir.
- İki tabloda da \`ad\` olduğu için \`o.ad\` ve \`s.ad\` yazmak zorundasın. Yazmazsan "ambiguous column name" hatası alırsın.
- \`AS sinif\` sonuçtaki sütunun başlığını değiştirir.

Mantığını şöyle düşün: her öğrenciyi her sınıfla yan yana koy, \`ON\` koşulu doğru olmayanları at. Veritabanı gerçekte böyle yapmaz ve kısa yollar kullanır, ama sonuç aynıdır.

### Türler

| Tür | Kalan satırlar |
|---|---|
| \`INNER JOIN\` (veya \`JOIN\`) | Yalnız eşleşenler |
| \`LEFT JOIN\` | Soldakilerin hepsi, eşleşmeyenin sağı NULL |
| \`RIGHT JOIN\` | Sağdakilerin hepsi |
| \`FULL JOIN\` | İki tarafın da hepsi |
| \`CROSS JOIN\` | Her ikili, koşulsuz |

Günlük işlerin çoğu ilk ikisiyle çözülür. \`RIGHT JOIN\` yerine tabloların yerini değiştirip \`LEFT JOIN\` yazmak okumayı kolaylaştırır.

### ON mu, WHERE mi

INNER JOIN'de koşulu iki yerden birine yazman sonucu değiştirmez. LEFT JOIN'de değiştirir.

\`ON\` **eşleşmeyi** belirler: koşul tutmazsa soldaki satır yine kalır, sağı NULL olur. \`WHERE\` ise birleştirme bittikten sonra **satırları** eler. Sağ tablonun sütununa WHERE koşulu yazarsan NULL satırlar düşer ve LEFT JOIN'in koruduğu şey kaybolur.

### Eşleşme sayısı

Bir üyenin üç ödüncü varsa üye üç satırda görünür. Bu hata değildir. Hata, bunu unutup toplam almaktır. Bir tabloyu aynı anda iki ayrı "çok" tarafla birleştirince satırlar çarpılır: 3 kalem ve 2 ödeme 6 satır eder. Böyle durumda her "çok" tarafı önce kendi içinde özetle, sonra birleştir.

### Üç tablo

Çoka çok ilişkide ara tablodan başlamak kolaydır:

\`\`\`
FROM uyelik u
JOIN ogrenci o ON o.no = u.ogrenci_no
JOIN kulup k ON k.id = u.kulup_id
\`\`\`

Her JOIN, o ana kadar oluşan sonuca bir tablo ekler.

### Hız: dizin

Üyenin ödünçlerini bulmak için veritabanı \`odunc\` tablosunda \`uye_id\` arar. Bu sütunda dizin yoksa tabloyu baştan sona okur. **Dizin**, kitabın arkasındaki dizin gibidir: değerleri sıralı tutar ve nerede geçtiklerini gösterir.

\`\`\`
CREATE INDEX odunc_uye ON odunc(uye_id);
\`\`\`

Birincil anahtar için ayrıca dizin kurman gerekmez. SQLite yabancı anahtar sütununa ise kendiliğinden dizin kurmaz. Dizinin bedeli vardır: yer kaplar ve her ekleme ile değiştirmede güncellenir. Aradığın ve birleştirdiğin sütunlara koy, hepsine değil.

\`EXPLAIN QUERY PLAN\` sorguyu çalıştırmadan planı gösterir. \`SCAN\` bütün tabloyu okuma, \`SEARCH\` ise anahtar veya dizinle bir bölümüne gitme demektir. Küçük tabloda SCAN sorun değildir.`,Örnekler:`Aynı veride iki birleştirme türünü yan yana gör.

\`\`\`sql calistir
CREATE TABLE sinif (id INTEGER PRIMARY KEY, ad TEXT);
CREATE TABLE ogrenci (no INTEGER PRIMARY KEY, ad TEXT, sinif_id INTEGER REFERENCES sinif(id));
INSERT INTO sinif VALUES (1, '9-A'), (2, '9-B'), (3, '10-A');
INSERT INTO ogrenci VALUES (101, 'Ada', 1), (102, 'Bora', 2), (103, 'Can', NULL);

SELECT o.ad, s.ad AS sinif
FROM ogrenci o JOIN sinif s ON s.id = o.sinif_id
ORDER BY o.no;

SELECT o.ad, s.ad AS sinif
FROM ogrenci o LEFT JOIN sinif s ON s.id = o.sinif_id
ORDER BY o.no;
\`\`\`
\`\`\`cikti
ad | sinif
Ada | 9-A
Bora | 9-B

ad | sinif
Ada | 9-A
Bora | 9-B
Can | NULL
\`\`\`

**Satır satır**

- Can'ın \`sinif_id\` değeri NULL. NULL hiçbir \`id\` değerine eşit olmadığı için ilk sorguda düşer.
- İkinci sorguda soldaki tablo \`ogrenci\` olduğu için Can kalır.
- 10-A sınıfı iki sonuçta da yoktur: öğrencisi yok ve sınıf sağdadır. Onu görmek için \`FROM sinif s LEFT JOIN ogrenci o\` yazardın.

Şimdi koşulun yerini değiştir. Soru: "Bütün üyeler, varsa mart ayındaki ödünçleriyle."

\`\`\`sql calistir
CREATE TABLE uye (id INTEGER PRIMARY KEY, ad TEXT);
CREATE TABLE odunc (uye_id INTEGER, kitap TEXT, ay TEXT);
INSERT INTO uye VALUES (1, 'Ada'), (2, 'Can');
INSERT INTO odunc VALUES (1, 'Taş Köprü', '2026-03'), (2, 'Uzak Deniz', '2026-01');

SELECT u.ad, o.kitap FROM uye u
LEFT JOIN odunc o ON o.uye_id = u.id
WHERE o.ay = '2026-03' ORDER BY u.id;

SELECT u.ad, o.kitap FROM uye u
LEFT JOIN odunc o ON o.uye_id = u.id AND o.ay = '2026-03'
ORDER BY u.id;
\`\`\`
\`\`\`cikti
ad | kitap
Ada | Taş Köprü

ad | kitap
Ada | Taş Köprü
Can | NULL
\`\`\`

**Satır satır**

- İlk sorguda Can ocak ödüncüyle eşleşir, sonra WHERE onu eler. LEFT yazmanın bir etkisi kalmaz.
- İkinci sorguda ocak ödüncü eşleşme sayılmaz. Can karşılıksız kalır ama satırı korunur.
- Hangisinin doğru olduğu soruya bağlıdır. "Bütün üyeler" dendiği için burada ikincisi doğrudur.

Son olarak dizinin plana etkisine bak.

\`\`\`sql calistir
CREATE TABLE odunc (id INTEGER PRIMARY KEY, uye_id INTEGER, kitap TEXT);

EXPLAIN QUERY PLAN SELECT kitap FROM odunc WHERE uye_id = 5;
CREATE INDEX odunc_uye ON odunc(uye_id);
EXPLAIN QUERY PLAN SELECT kitap FROM odunc WHERE uye_id = 5;
\`\`\`
\`\`\`cikti
id | parent | notused | detail
2 | 0 | 216 | SCAN odunc

id | parent | notused | detail
3 | 0 | 61 | SEARCH odunc USING INDEX odunc_uye (uye_id=?)
\`\`\`

**Satır satır**

- \`EXPLAIN QUERY PLAN\` sorgunun önüne yazılır. Sonuç satır verisi değil, plandır. \`detail\` sütununu oku; ilk üç sütun iç numaralardır ve sürümden sürüme değişebilir.
- İlk planda \`SCAN odunc\` var: koşula uyan satırı bulmak için tablonun tamamı okunur.
- \`CREATE INDEX\` yalnız ek bir yapı kurar. Sorgu metni ve sonucu değişmez.
- İkinci planda \`SEARCH ... USING INDEX odunc_uye\` var. Veritabanı dizinde 5 değerini bulup doğrudan ilgili satırlara gider.`,"Sık yapılan hatalar":"- **`ON` koşulunu unutmak.** Satır sayısı çarpılır. Düzeltme: Her JOIN'in yanına ON yaz, sonucu `COUNT(*)` ile denetle.\n- **LEFT JOIN sonrasında sağ tabloya WHERE koşulu koymak.** Karşılıksızlar düşer. Düzeltme: Koşulu ON içine taşı.\n- **Yanlış sütunları eşitlemek.** `o.id = s.id` hata vermez ama anlamsız eşleşme üretir. Düzeltme: Yabancı anahtarın hangi tabloyu gösterdiğine şemadan bak.\n- **Sütunları takma adsız yazmak.** Bugün çalışır, öteki tabloya aynı adlı sütun eklenince bozulur. Düzeltme: Birden çok tablo varsa hep takma ad kullan.\n- **Yinelenen satırları `DISTINCT` ile gizlemek.** Neden durur. Düzeltme: Önce hangi ilişkinin satırları çoğalttığını bul.",Özet:`- JOIN satırları anahtar üzerinden yan yana getirir.
- INNER yalnız eşleşenleri, LEFT soldakilerin hepsini verir.
- LEFT JOIN'de sağ tablonun koşulu ON içine yazılır; karşılıksızlar \`IS NULL\` ile bulunur.
- Eşleşme sayısı kadar satır oluşur; toplam almadan önce bunu düşün.
- Sık aranan yabancı anahtara dizin koy, etkisini \`EXPLAIN QUERY PLAN\` ile gör.`},y={id:e,baslik:t,sure:45,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};