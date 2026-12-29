var e=`1.9.4`,t=`Gruplama ve özetleme`,n=40,r=[`1.9.3`],i=[`COUNT, SUM, AVG, MIN ve MAX ile bir tabloyu özetleyebilirsin`,`GROUP BY ile her grup için ayrı bir sonuç satırı üretebilirsin`,`WHERE ile HAVING arasında doğru seçimi yapabilirsin`,`NULL değerlerinin sayım ve ortalamayı nasıl etkilediğini öngörebilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-G`,l=`ajan-inceleyici-8`,u=`2026-12-23`,d={tur:`akis`,baslik:`Gruplu bir sorgu hangi sırayla işlenir`,adimlar:[{baslik:`1 WHERE`,metin:`Tek tek satırlar elenir. Gruplar henüz yoktur.`,kod:`WHERE yil = 2026  -- 6 satırdan 5'i kaldı`},{baslik:`2 GROUP BY`,metin:`Aynı değeri taşıyan satırlar bir araya gelir.`,kod:`GROUP BY tur  -- 3 grup`},{baslik:`3 Özet işlevleri`,metin:`Her grup için bir sayı hesaplanır.`,kod:`COUNT(*), SUM(adet)`},{baslik:`4 HAVING`,metin:`Grupların kendisi elenir.`,kod:`HAVING SUM(adet) > 10  -- 2 grup kaldı`},{baslik:`5 SELECT ve ORDER BY`,metin:`Kalan grupların sütunları yazılır ve sıralanır.`,kod:`ORDER BY SUM(adet) DESC`}]},f=[{yonerge:`Bir tablodaki **bütün satırları** sayan özet işlevini yaz.`,ipucu:`Ayraç içinde yıldız var.`,cevaplar:[`COUNT(*)`,`COUNT( * )`,`SELECT COUNT(*)`],aciklama:"`COUNT(sütun)` ise yalnız o sütunu NULL olmayan satırları sayar."},{yonerge:"Puanlar 80, NULL ve 40. `AVG(puan)` kaç verir?",ipucu:`NULL hem toplamdan hem kişi sayısından çıkar.`,cevaplar:[`60`,`60.0`,`60,0`],aciklama:`(80 + 40) / 2 = 60. NULL sıfır sayılsaydı 40 çıkardı.`},{yonerge:"Her `tur` için ayrı sonuç satırı üreten parçayı yaz.",ipucu:`Gruplamak.`,cevaplar:[`GROUP BY tur`,`GROUP BY tur;`],aciklama:`Sonuçta farklı tür sayısı kadar satır olur.`},{yonerge:`Yalnız en az 3 satırı olan grupları tutan parçayı yaz.`,ipucu:`Gruplar oluştuktan sonra çalışan koşul.`,cevaplar:[`HAVING COUNT(*) >= 3`,`HAVING COUNT(*)>=3`,`HAVING COUNT(*) > 2`,`HAVING COUNT(*)>2`,`HAVING COUNT(*) >= 3;`],aciklama:`WHERE burada kullanılamaz, çünkü o aşamada sayım yapılmamıştır.`}],p={dil:`sql`,yonerge:"Kurguardıç Kütüphanesi'nin müdürü şunu soruyor: \"Hangi üyelerin geri getirmediği **en az iki** kitap var?\" `odunc` tablosundan `uye` ve bu kitapların sayısını (`acik`) getir. Çoktan aza, eşitse üye adına göre sırala. Geri gelmemiş kitapta `iade` NULL'dır.",kurulum:`CREATE TABLE odunc (id INTEGER PRIMARY KEY, uye TEXT NOT NULL, kitap TEXT NOT NULL, iade TEXT);
INSERT INTO odunc (uye, kitap, iade) VALUES
 ('Elif', 'Rüzgâr Atlası', NULL), ('Elif', 'Taş Köprü', NULL), ('Elif', 'Uzak Deniz', '2026-03-01'),
 ('Can', 'Taş Köprü', NULL), ('Can', 'Gece Treni', '2026-02-11'), ('Can', 'Uzak Deniz', '2026-02-20'),
 ('Bora', 'Kuzey Defteri', NULL), ('Bora', 'Gece Treni', NULL), ('Bora', 'Taş Köprü', NULL);`,baslangic:`SELECT uye, COUNT(*) AS acik
FROM odunc
GROUP BY uye
HAVING COUNT(*) >= 2
ORDER BY acik DESC, uye;`,cozum:`SELECT uye, COUNT(*) AS acik
FROM odunc
WHERE iade IS NULL
GROUP BY uye
HAVING COUNT(*) >= 2
ORDER BY acik DESC, uye;`,ipuclari:[`Başlangıç sorgusu geri gelen kitapları da sayıyor.`,`İade koşulu satıra aittir, gruba değil. Hangi bölüme yazılmalı?`,"`GROUP BY` satırından önce `WHERE iade IS NULL` ekle."],aciklama:`Önce WHERE geri gelenleri eler, sonra kalanlar sayılır, en son HAVING sayıya bakar. Can'ın açıkta bir kitabı olduğu için listede yoktur.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:"`SELECT tur, COUNT(*) FROM kitap GROUP BY tur;` sonucunda kaç satır olur?",secenekler:[{metin:`Tablodaki kitap sayısı kadar`,aciklama:`GROUP BY satırları toplar; her kitap ayrı görünmez.`},{metin:`Her zaman bir`,aciklama:`GROUP BY yazılmasaydı tek satır çıkardı.`},{metin:"Farklı `tur` değeri sayısı kadar",dogru:!0,aciklama:`Türü NULL olan kitaplar da kendi aralarında bir grup oluşturur.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:"Bir sütundaki **farklı** değerleri saymak için `COUNT(... uye)` içinde hangi sözcük kullanılır?",cevaplar:[`DISTINCT`],aciklama:"`COUNT(DISTINCT uye)` üç kez kitap alan üyeyi bir kez sayar."},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:`Bu sorgu hata veriyor. Neden?`,metin:`SELECT tur, AVG(fiyat)
FROM kitap
WHERE AVG(fiyat) > 150
GROUP BY tur;`,secenekler:[{metin:`WHERE çalışırken ortalama henüz hesaplanmamıştır`,dogru:!0,aciklama:"Gruba ait koşul `HAVING AVG(fiyat) > 150` olarak GROUP BY'dan sonra yazılır."},{metin:"`AVG` yalnız küsuratlı (REAL) sütunlarda kullanılabilir",aciklama:`Tamsayı sütununda da kullanılır; sonucu küsuratlı çıkabilir.`},{metin:"`tur` sütunu SELECT'te bulunamaz",aciklama:`Gruplanan sütun SELECT'te yer alabilir ve genellikle almalıdır.`}]},{id:`s4`,zorluk:`orta`,tur:`kod`,soru:`Öğrencisi olmayan sınıfı da say.`,dil:`sql`,yonerge:"Her sınıfın adını ve öğrenci sayısını (`sayi`) getir. Öğrencisi olmayan sınıf **0** ile görünmeli. Sınıf adına göre sırala.",kurulum:`CREATE TABLE sinif (id INTEGER PRIMARY KEY, ad TEXT);
CREATE TABLE ogrenci (no INTEGER PRIMARY KEY, ad TEXT, sinif_id INTEGER);
INSERT INTO sinif VALUES (1, '9-A'), (2, '9-B'), (3, '9-C');
INSERT INTO ogrenci VALUES (101, 'Ada', 1), (102, 'Bora', 1), (103, 'Can', 3);`,baslangic:`SELECT s.ad, COUNT(*) AS sayi
FROM sinif s
LEFT JOIN ogrenci o ON o.sinif_id = s.id
GROUP BY s.id
ORDER BY s.ad;`,cozum:`SELECT s.ad, COUNT(o.no) AS sayi
FROM sinif s
LEFT JOIN ogrenci o ON o.sinif_id = s.id
GROUP BY s.id
ORDER BY s.ad;`,ipuclari:["Başlangıç sorgusu 9-B için 1 veriyor. LEFT JOIN orada NULL'larla dolu bir satır üretti ve `COUNT(*)` onu saydı.","Sağ tablonun birincil anahtarını say: `COUNT(o.no)`."],aciklama:"`COUNT(sütun)` NULL değerleri atlar. Karşılıksız satırda `o.no` NULL olduğu için sonuç 0 olur."},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:"SQLite'ta `satilan` ve `adet` sütunları tamsayı tutuyor, satılan hep adetten az. Oranı `SUM(satilan) / SUM(adet)` ile hesapladın ve hep 0 çıktı. Neden?",secenekler:[{metin:`SUM aynı sorguda iki kez kullanılınca sıfırlanır`,aciklama:`Aynı sorguda istediğin kadar özet işlevi kullanabilirsin.`},{metin:`İki tamsayının bölümünde küsurat atılır`,dogru:!0,aciklama:"`1.0 * SUM(satilan) / SUM(adet)` yazınca işlem küsuratlı yapılır."},{metin:`Bölme işleci SQL'de yoktur`,aciklama:`Vardır; hata da alınmamış.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:"SQLite'ta `SELECT tur, ad, COUNT(*) FROM kitap GROUP BY tur;` hata vermeden çalıştı. `ad` sütununda ne görünür?",secenekler:[{metin:`Gruptaki bütün kitapların adları, aralarında virgülle`,aciklama:"Bunun için `group_concat(ad, ', ')` gerekir."},{metin:`Alfabetik olarak ilk ad`,aciklama:"Böyle bir söz yoktur. İstersen `MIN(ad)` yaz."},{metin:`Gruptan rastgele seçilmiş sayılması gereken bir kitabın adı`,dogru:!0,aciklama:`Hangi satırın seçileceği belirli değildir. PostgreSQL bu sorguyu geri çevirir.`}]}],h=[{on:"`COUNT(*)` ile `COUNT(sütun)` farkı?",arka:`İlki satırları, ikincisi o sütunu NULL olmayan satırları sayar.`},{on:`WHERE mi, HAVING mi?`,arka:`Koşul tek satıra aitse WHERE, grubun özetine aitse HAVING.`},{on:`AVG, NULL değerleri ne yapar?`,arka:`Yok sayar: ne toplama ne kişi sayısına katar.`},{on:"Hiç satır yokken `SUM` ne verir?",arka:"NULL. 0 istiyorsan `COALESCE(SUM(x), 0)` yaz. `COUNT` ise 0 verir."},{on:`SELECT'te hangi sütunlar bulunmalı?`,arka:`Gruplanan sütunlar, özet işlevleri ve birincil anahtarla grupladıysan o tablonun sütunları. Ötekilerin hangi satırdan geleceği belirsizdir.`}],g=[{terim:`Özet işlevi`,en:`aggregate function`,tanim:`Birçok satırdan tek bir değer üreten işlev.`},{terim:`Gruplama`,en:`grouping`,tanim:`Aynı değeri taşıyan satırları tek sonuç satırında toplama.`},{terim:`HAVING`,en:`HAVING`,tanim:`Grupları özet değerlerine göre süzen bölüm.`}],_=[{ad:`SQLite belgeleri: Özet işlevleri`,url:`https://www.sqlite.org/lang_aggfunc.html`},{ad:`SQLite belgeleri: SELECT`,url:`https://www.sqlite.org/lang_select.html`},{ad:`SQLite belgeleri: Kendine özgü davranışlar`,url:`https://www.sqlite.org/quirks.html`},{ad:`PostgreSQL belgeleri: SELECT ve GROUP BY`,url:`https://www.postgresql.org/docs/current/sql-select.html`},{ad:`PostgreSQL öğreticisi: Özet işlevleri`,url:`https://www.postgresql.org/docs/current/tutorial-agg.html`}],v={Sezgi:'Pazardan döndün, masaya bütün meyveleri döktün. "Kaç meyve var?" sorusuna hepsini sayıp tek bir sayı söylersin. "Her meyveden kaç tane var?" sorusunda ise önce yığınlar yaparsın: elmalar bir yana, armutlar bir yana. Sonra her yığını ayrı sayarsın.\n\nYığın yapmak `GROUP BY`, saymak `COUNT` demektir.\n\nİki tür eleme vardır. Yığın yapmadan önce çürükleri atarsın: bu tek tek meyvelere bakmaktır, yani `WHERE`. Yığınları kurduktan sonra "üçten az olan yığınları sayma" dersin: bu yığına bakmaktır, yani `HAVING`. Sıra önemlidir. Çürükler atılmadan sayarsan yığınlar olduğundan büyük görünür.\n\nBenzetmenin sınırı: Meyve yığınında her meyve gözünün önünde durur. Gruplu sorguda satırlar kaybolur, geriye yalnız özet kalır. "Bu yığındaki elmanın markası ne?" sorusunun tek bir yanıtı artık yoktur.',"Teknik anlatım":`### Özet işlevleri

| İşlev | Verdiği | Hiç satır yoksa |
|---|---|---|
| \`COUNT(*)\` | Satır sayısı | 0 |
| \`COUNT(x)\` | x'i NULL olmayan satır sayısı | 0 |
| \`SUM(x)\` | Toplam | NULL |
| \`AVG(x)\` | Ortalama | NULL |
| \`MIN(x)\`, \`MAX(x)\` | En küçük, en büyük | NULL |

\`GROUP BY\` olmadan kullanırsan bütün tablo tek gruptur ve bir satır alırsın.

\`COUNT(*)\` dışındaki işlevler NULL değerleri **atlar**. Bu çoğu zaman istediğindir: sınava girmemiş öğrenci ortalamayı düşürmez. Ama rapora "ortalama 60" yazarken kaç kişinin ortalaması olduğunu da yaz. \`COUNT(puan)\` bunu verir.

### Grup kurmak

\`\`\`
SELECT tur, COUNT(*) AS sayi, AVG(fiyat) AS ortalama
FROM kitap
GROUP BY tur
ORDER BY sayi DESC;
\`\`\`

Aynı \`tur\` değerine sahip satırlar bir grup olur. Türü NULL olanlar da birlikte tek bir grup oluşturur. \`GROUP BY tur, yil\` yazarsan her tür ve yıl ikilisi ayrı bir gruptur.

SELECT listesinde yalnız gruplanan sütunlar ve özet işlevleri bulunsun. SQLite başka sütunlara da izin verir, ama değeri gruptaki belirsiz bir satırdan alır. Standarda daha yakın veritabanları bu sorguyu geri çevirir. Hata almaman sorgunun doğru olduğunu göstermez.

### WHERE ve HAVING

Mantıksal sıra şudur: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT.

- \`WHERE\` satırları gruplardan **önce** eler. İçinde \`COUNT\` gibi özet işlevi kullanılamaz.
- \`HAVING\` grupları **sonra** eler.

Koşul tek bir satıra bakarak yanıtlanabiliyorsa WHERE'e yaz. Böylece hem doğru sayarsın hem de veritabanı daha az satır gruplar.

### Birleştirmeyle birlikte

Gruplama çoğu zaman JOIN'in ardından gelir: "her sınıfta kaç öğrenci var?" Boş sınıf da görünsün istiyorsan LEFT JOIN kullan ve **sağ tablonun anahtarını** say. \`COUNT(*)\` boş sınıf için 1 verir, çünkü LEFT JOIN orada NULL'larla dolu bir satır üretmiştir.

Aynı adı taşıyan iki sınıf olabilir. Gruplamayı ada göre değil, birincil anahtara göre yap: \`GROUP BY s.id\`. Bu durumda \`s.ad\` sütununu SELECT'e yazabilirsin. Gruplanmamıştır ama birincil anahtar tek bir sınıfı belirlediği için her grupta tek değeri vardır. PostgreSQL de bu istisnayı tanır.

### Bölme ve yuvarlama

SQLite'ta iki tamsayının bölümü tamsayıdır: \`5 / 2\` sonucu 2'dir. Oran hesaplarken bir yanı küsuratlı yap: \`100.0 * gecen / toplam\`. Gösterirken \`ROUND(x, 1)\` kullan.`,Örnekler:`Önce NULL'ların sayım ve ortalamaya etkisini gör.

\`\`\`sql calistir
CREATE TABLE sinav (ogrenci TEXT, ders TEXT, puan INTEGER);
INSERT INTO sinav VALUES
 ('Ada', 'fizik', 80), ('Can', 'fizik', NULL), ('Ece', 'fizik', 40),
 ('Ada', 'tarih', 90), ('Can', 'tarih', 70);

SELECT COUNT(*) AS kayit, COUNT(puan) AS giren, AVG(puan) AS ortalama FROM sinav;

SELECT ders, COUNT(puan) AS giren, AVG(puan) AS ortalama
FROM sinav
GROUP BY ders
ORDER BY ders;
\`\`\`
\`\`\`cikti
kayit | giren | ortalama
5 | 4 | 70

ders | giren | ortalama
fizik | 2 | 60
tarih | 2 | 80
\`\`\`

**Satır satır**

- İlk sorguda GROUP BY yok, bütün tablo tek satıra iner.
- \`COUNT(*)\` 5, \`COUNT(puan)\` 4 verir. Fark, sınava girmeyen Can'dır.
- Ortalama 280 / 4 = 70'tir. NULL sıfır sayılsaydı 56 çıkardı.
- İkinci sorguda her ders bir satırdır. Fizik ortalaması 120 / 2 = 60.

Şimdi WHERE ile HAVING'i aynı sorguda kullan.

\`\`\`sql calistir
CREATE TABLE satis (urun TEXT, tur TEXT, yil INTEGER, adet INTEGER);
INSERT INTO satis VALUES
 ('defter', 'kırtasiye', 2026, 9), ('kalem', 'kırtasiye', 2026, 6),
 ('atlas', 'kitap', 2026, 12), ('roman', 'kitap', 2025, 50),
 ('çanta', 'aksesuar', 2026, 4), ('kemer', 'aksesuar', 2026, 3);

SELECT tur, COUNT(*) AS kayit, SUM(adet) AS toplam
FROM satis
WHERE yil = 2026
GROUP BY tur
HAVING SUM(adet) > 10
ORDER BY toplam DESC;
\`\`\`
\`\`\`cikti
tur | kayit | toplam
kırtasiye | 2 | 15
kitap | 1 | 12
\`\`\`

**Satır satır**

- \`WHERE yil = 2026\` romanın 50 adetlik satırını gruplardan önce çıkarır. Kitap toplamı bu yüzden 62 değil 12'dir.
- \`GROUP BY tur\` kalan beş satırdan üç grup kurar.
- \`HAVING\` toplamı 7 olan aksesuar grubunu eler.
- \`ORDER BY toplam\` takma adı kullanabilir, çünkü sıralama SELECT'ten sonra gelir.`,"Sık yapılan hatalar":"- **Özet koşulunu WHERE'e yazmak.** Hata alırsın. Düzeltme: `HAVING` kullan.\n- **Satır koşulunu unutup yalnız HAVING yazmak.** Sayılar olduğundan büyük çıkar ve hata iletisi gelmez. Düzeltme: Önce \"hangi satırlar sayılmalı?\" diye sor.\n- **LEFT JOIN sonrasında `COUNT(*)` kullanmak.** Boş grup 1 görünür. Düzeltme: Sağ tablonun anahtarını say.\n- **Boş toplamı 0 sanmak.** `SUM` hiç değer yoksa NULL verir. Düzeltme: `COALESCE(SUM(x), 0)`.\n- **Gruplanmayan sütunu SELECT'e eklemek.** SQLite belirsiz bir satırın değerini gösterir. Düzeltme: Onu da grupla veya `MIN`, `MAX` ile hangisini istediğini söyle.",Özet:"- Özet işlevi çok satırdan tek değer üretir; GROUP BY bunu her grup için yapar.\n- `COUNT(*)` satırı, `COUNT(sütun)` NULL olmayan değeri sayar.\n- WHERE satırları gruplamadan önce, HAVING grupları sonra eler.\n- AVG ve SUM NULL'ları atlar; kaç değerin hesaba girdiğini de bildir.\n- Tamsayı bölmesi küsuratı atar; oranlarda `1.0 *` kullan."},y={id:e,baslik:t,sure:40,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};