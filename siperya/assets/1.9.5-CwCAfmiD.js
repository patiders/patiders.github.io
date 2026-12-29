var e=`1.9.5`,t=`Veri ekleme, değiştirme ve işlem (transaction)`,n=50,r=[`1.9.4`,`1.2.4`],i=[`INSERT, UPDATE ve DELETE cümlelerini sütun adları ve doğru koşulla yazabilirsin`,`Değiştirmeden önce etkilenecek satırları SELECT ile görebilirsin`,`Birbirine bağlı değişiklikleri BEGIN, COMMIT ve ROLLBACK ile tek bütün yapabilirsin`,`Dışarıdan gelen veriyi yüklemeden önce anahtar, NULL ve yineleme açısından denetleyebilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-G`,l=`ajan-inceleyici-8`,u=`2026-12-23`,d={tur:`akis`,baslik:`Güvenli bir toplu değişiklik`,adimlar:[{baslik:`Yedeği düşün`,metin:`Geri dönüş yolun var mı? Büyük değişiklikten önce kopya al.`,kod:`yedek alındı, geri yükleme denendi`},{baslik:`Önce bak`,metin:`Aynı koşulla SELECT çalıştır. Satır sayısı beklediğin kadar mı?`,kod:`SELECT COUNT(*) FROM uye WHERE durum = 'pasif';`},{baslik:`İşlem aç`,metin:`Bundan sonrası onaylanana kadar kalıcı değildir.`,kod:`BEGIN;`},{baslik:`Değiştir ve say`,metin:`Etkilenen satır sayısını ilk sayıyla karşılaştır.`,kod:`DELETE ...; SELECT changes();`},{baslik:`Karar ver`,metin:`Sayı tutuyorsa onayla, tutmuyorsa geri al.`,kod:`COMMIT;   veya   ROLLBACK;`}]},f=[{yonerge:"`kitap` tablosuna `ad` ve `fiyat` sütunlarını adıyla belirterek 'Gece Treni', 150 değerlerini ekleyen cümleyi yaz.",ipucu:`INSERT INTO tablo (sütunlar) VALUES (değerler).`,cevaplar:[`INSERT INTO kitap (ad, fiyat) VALUES ('Gece Treni', 150)`,`INSERT INTO kitap (ad, fiyat) VALUES ('Gece Treni', 150);`,`INSERT INTO kitap(ad, fiyat) VALUES('Gece Treni', 150)`,`INSERT INTO kitap (ad,fiyat) VALUES ('Gece Treni',150)`,`INSERT INTO kitap(ad,fiyat) VALUES('Gece Treni',150)`,`INSERT INTO kitap(ad, fiyat) VALUES ('Gece Treni', 150)`,`INSERT INTO kitap(ad,fiyat) VALUES ('Gece Treni',150)`,`INSERT INTO kitap (ad, fiyat) VALUES ('Gece Treni',150)`,`INSERT INTO kitap (ad, fiyat) VALUES('Gece Treni', 150)`,`INSERT INTO kitap (fiyat, ad) VALUES (150, 'Gece Treni')`],aciklama:`Sütun adlarını yazarsan tabloya sonradan sütun eklenince cümle bozulmaz.`},{yonerge:"`UPDATE kitap SET fiyat = 0` cümlesi 500 satırlık tabloda kaç satırı değiştirir?",ipucu:`Koşul yok.`,cevaplar:[`500`,`hepsini`,`500 satırı`,`bütün satırları`,`tümünü`],aciklama:`WHERE yoksa bütün satırlar değişir. Veritabanı "emin misin" diye sormaz.`},{yonerge:`BEGIN ile açılan işlemdeki değişiklikleri **vazgeçip** geri alan komutu yaz.`,ipucu:`Geri sarmak.`,cevaplar:[`ROLLBACK`,`ROLLBACK;`,`ROLLBACK TRANSACTION`],aciklama:`COMMIT ise değişiklikleri kalıcı yapar. COMMIT sonrasında ROLLBACK işe yaramaz.`},{yonerge:"Hesaptan 50 düşen cümlenin SET bölümünü yaz. Sütun adı `bakiye`.",ipucu:`Yeni değer, eski değerden hesaplanır.`,cevaplar:[`SET bakiye = bakiye - 50`,`SET bakiye=bakiye-50`,`SET bakiye = bakiye-50`,`bakiye = bakiye - 50`,`bakiye=bakiye-50`],aciklama:`Değeri önce okuyup programda hesaplayıp yazmaktan güvenlidir, çünkü arada başkası değiştirmiş olabilir.`}],p={lab:`veri-aktarimi`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Bir satırın yalnız bir sütununu değiştirmek için hangi cümle kullanılır?`,secenekler:[{metin:`INSERT`,aciklama:`Yeni satır ekler.`},{metin:`UPDATE`,dogru:!0,aciklama:`SET ile sütunu, WHERE ile satırı belirtirsin.`},{metin:`DELETE`,aciklama:`Satırın tamamını siler; sütun silmez.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Bir işlemdeki değişiklikleri kalıcı yapan komut nedir?`,cevaplar:[`COMMIT`,`COMMIT;`,`COMMIT TRANSACTION`,`END`,`END;`],aciklama:"SQLite'ta `END` da aynı işi yapar; yaygın yazım COMMIT'tir."},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:`Yalnız Can'ın adresi düzeltilecekti, bütün üyelerin adresi değişti. Nerede yanlış var?`,metin:`UPDATE uye SET sehir = 'İzmir';
WHERE ad = 'Can';`,secenekler:[{metin:"`SET` yerine `VALUES` yazılmalıydı",aciklama:`VALUES, INSERT cümlesinde kullanılır.`},{metin:`Şehir adı tek tırnakla değil, çift tırnakla yazılmalıydı`,aciklama:`SQL'de metin tek tırnakla yazılır; burada doğru.`},{metin:`Noktalı virgül cümleyi WHERE'den önce bitirmiş`,dogru:!0,aciklama:`İlk satır koşulsuz çalışır. İkinci satır yalnız sözdizimi hatası verir, ama iş işten geçmiştir.`}]},{id:`s4`,zorluk:`orta`,tur:`kod`,soru:`İki bağlı değişikliği bütünleştir.`,dil:`sql`,yonerge:`Ada, Can'a 30 kitap puanı aktarıyor. Bir işlem aç, Ada'dan 30 düş, Can'a 30 ekle ve onayla. Başlangıçtaki cümle bütün üyelerden 30 düşmeye çalışıyor; Can'ın puanı yetmediği için CHECK hatası veriyor. En sondaki SELECT yerinde kalsın.`,kurulum:`CREATE TABLE puan (uye TEXT PRIMARY KEY NOT NULL, miktar INTEGER NOT NULL CHECK (miktar >= 0));
INSERT INTO puan VALUES ('Ada', 100), ('Bora', 40), ('Can', 5);`,baslangic:`UPDATE puan SET miktar = miktar - 30;

SELECT uye, miktar FROM puan ORDER BY uye;`,cozum:`BEGIN;
UPDATE puan SET miktar = miktar - 30 WHERE uye = 'Ada';
UPDATE puan SET miktar = miktar + 30 WHERE uye = 'Can';
COMMIT;

SELECT uye, miktar FROM puan ORDER BY uye;`,ipuclari:["Her UPDATE yalnız bir üyeyi değiştirmeli: `WHERE uye = 'Ada'`.","İki cümleyi `BEGIN;` ile `COMMIT;` arasına al."],aciklama:"Toplam puan değişmedi, yalnız yer değiştirdi. İşlem olmasaydı iki cümle arasındaki bir kesinti 30 puanı yok edebilirdi. Sınama yalnız son tabloyu karşılaştırır; `BEGIN` ve `COMMIT` yazdığını kendin denetle."},{id:`s5`,zorluk:`orta`,tur:`kod`,soru:`Varsa artır, yoksa ekle.`,dil:`sql`,yonerge:"Stokta `defter` var (10), `silgi` yok. Teslimatta 5 defter ve 8 silgi geldi. Tek bir `INSERT ... ON CONFLICT` cümlesiyle defteri 15 yap, silgiyi 8 ile ekle. Yeni gelen değere `excluded.adet` ile ulaşılır.",kurulum:`CREATE TABLE stok (urun TEXT PRIMARY KEY NOT NULL, adet INTEGER NOT NULL);
INSERT INTO stok VALUES ('defter', 10), ('kalem', 3);`,baslangic:`INSERT INTO stok (urun, adet) VALUES ('defter', 5), ('silgi', 8)
ON CONFLICT (urun) DO NOTHING;

SELECT urun, adet FROM stok ORDER BY urun;`,cozum:`INSERT INTO stok (urun, adet) VALUES ('defter', 5), ('silgi', 8)
ON CONFLICT (urun) DO UPDATE SET adet = adet + excluded.adet;

SELECT urun, adet FROM stok ORDER BY urun;`,ipuclari:["`DO NOTHING` çakışan satırı atlıyor. Yerine `DO UPDATE SET ...` yaz.","`adet` tablodaki eski değer, `excluded.adet` eklenmek istenen değerdir. İkisini topla."],aciklama:`Buna upsert denir. Önce SELECT ile bakıp sonra karar vermek, iki istek aynı anda geldiğinde yanlış sonuç verebilir.`},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`SQLite'ta BEGIN sonrasında birinci UPDATE çalıştı, ikincisi CHECK kısıtına takılıp hata verdi. Hemen COMMIT yazarsan ne olur?`,secenekler:[{metin:`Birinci UPDATE kalıcı olur`,dogru:!0,aciklama:`Bu tür kısıt hatası varsayılan olarak yalnız hatalı cümleyi geri alır, işlem açık kalır. Hatada ROLLBACK çağırmak senin sorumluluğundur.`},{metin:`Hiçbiri kalıcı olmaz, SQLite hepsini kendisi geri alır`,aciklama:`Bazı ağır hatalarda olabilir, ama kısıt hatasında varsayılan davranış bu değildir.`},{metin:`İkisi de kalıcı olur`,aciklama:`Hatalı cümlenin etkisi geri alınmıştır.`}]}],h=[{on:`WHERE'siz UPDATE ve DELETE ne yapar?`,arka:`Tablodaki bütün satırları değiştirir veya siler.`},{on:`İşlemin dört özelliği (ACID)?`,arka:`Bölünmezlik, tutarlılık, yalıtım, kalıcılık.`},{on:`Değiştirmeden önceki ilk adım?`,arka:`Aynı WHERE koşuluyla SELECT çalıştırıp satırlara ve sayıya bakmak.`},{on:`Kısıt hatasından sonra ne yapılır?`,arka:`ROLLBACK. SQLite'ta işlem açık kalmış olabilir.`},{on:`Upsert nedir?`,arka:"Satır yoksa ekleyen, varsa güncelleyen tek cümle: `INSERT ... ON CONFLICT ... DO UPDATE`."}],g=[{terim:`İşlem`,en:`transaction`,tanim:`Ya tamamı uygulanan ya hiç uygulanmayan değişiklikler bütünü.`},{terim:`Onaylama`,en:`commit`,tanim:`İşlemdeki değişiklikleri kalıcı yapma.`},{terim:`Geri alma`,en:`rollback`,tanim:`İşlemdeki değişiklikleri işlem öncesine döndürme.`},{terim:`Bölünmezlik`,en:`atomicity`,tanim:`Birden çok adımın dışarıdan tek adım gibi görünmesi.`}],_=[{ad:`SQLite belgeleri: İşlemler`,url:`https://www.sqlite.org/lang_transaction.html`},{ad:`SQLite belgeleri: UPDATE`,url:`https://www.sqlite.org/lang_update.html`},{ad:`SQLite belgeleri: DELETE`,url:`https://www.sqlite.org/lang_delete.html`},{ad:`SQLite belgeleri: UPSERT`,url:`https://www.sqlite.org/lang_upsert.html`},{ad:`SQLite belgeleri: ON CONFLICT`,url:`https://www.sqlite.org/lang_conflict.html`},{ad:`PostgreSQL öğreticisi: İşlemler`,url:`https://www.postgresql.org/docs/current/tutorial-transactions.html`}],v={Sezgi:`İki kavanozun var. Birinden ötekine on bilye aktaracaksın. Bilyeleri birinci kavanozdan aldın, tam o sırada elektrik kesildi ve elindekiler yere saçıldı. Birinci kavanoz eksik, ikincisi eski hâlinde. On bilye hiçbir yerde değil.

Veritabanı sana şu sözü verebilir: "Ya aktarım bütünüyle olmuş sayılır ya da hiç başlamamış." Elektrik ortada kesilirse açılışta bilyeler birinci kavanozda durur. Bu söze **işlem** (transaction) denir.

Söz kendiliğinden gelmez. İki hareketin aynı bütüne ait olduğunu sen söylersin: "başlıyorum" ve "bitti". Söylemezsen veritabanı her hareketi ayrı bir iş sayar.

Benzetmenin sınırı: Geri alma yalnız veritabanının içini kapsar. İşlem sırasında gönderdiğin bir e-posta ROLLBACK ile geri gelmez.`,"Teknik anlatım":`### Eklemek

\`\`\`
INSERT INTO kitap (ad, tur, fiyat) VALUES
 ('Gece Treni', 'roman', 150),
 ('Kuzey Defteri', 'gezi', NULL);
\`\`\`

Sütunları adıyla yaz. Yazmazsan değerler tablodaki sıraya göre yerleşir ve şema değişince yanlış sütuna gider. Listede olmayan sütun varsayılan değerini, o da yoksa NULL alır. Bir cümleyle birden çok satır ekleyebilirsin; biri kısıta takılırsa varsayılan olarak hiçbiri eklenmez.

### Değiştirmek ve silmek

\`\`\`
UPDATE kitap SET fiyat = fiyat + 10 WHERE tur = 'roman';
DELETE FROM kitap WHERE id = 7;
\`\`\`

En pahalı hata, WHERE'i unutmaktır. Cümle geçerlidir ve bütün tabloya uygulanır. Kendine bir alışkanlık edin: Önce aynı koşulla \`SELECT\` yaz, satırlara bak, sonra SELECT bölümünü UPDATE veya DELETE ile değiştir. Tek bir satırı hedefliyorsan koşulda birincil anahtarı kullan. Adı Can olan iki üye olabilir.

\`WHERE sehir <> 'İzmir'\` koşulu şehri NULL olan satırlara dokunmaz. NULL mantığı burada da geçerlidir.

Başka tablonun başvurduğu bir satırı silersen ne olur? Yabancı anahtar denetimi açıksa silme reddedilir. Şemada \`ON DELETE CASCADE\` yazıyorsa bağlı satırlar da silinir. Kolaylıktır, ama tek bir silmenin nereye kadar uzandığını bilmeden kullanma.

### İşlem

\`\`\`
BEGIN;
UPDATE hesap SET bakiye = bakiye - 50 WHERE id = 1;
UPDATE hesap SET bakiye = bakiye + 50 WHERE id = 2;
COMMIT;
\`\`\`

\`BEGIN\` yazmazsan SQLite her cümleyi kendi başına bir işlem sayar ve bitince onaylar. \`BEGIN\` ile \`COMMIT\` arasındaki değişiklikler tek bütündür. \`ROLLBACK\` hepsini geri alır.

İşlemden beklenen dört özellik kısaca **ACID** diye anılır:

- **Bölünmezlik:** Ya hepsi ya hiçbiri.
- **Tutarlılık:** Kısıtlar işlem sonunda da geçerli.
- **Yalıtım:** Yarım kalmış değişiklikleri başka bağlantı görmez. Ayrıntısı veritabanına ve ayara göre değişir.
- **Kalıcılık:** Onaylanan veri elektrik kesilse de kalır.

Bir de dikkat edilecek nokta var. SQLite'ta bir cümle kısıta takılınca yalnız o cümlenin etkisi geri alınır, işlem **açık kalır**. Hatadan sonra COMMIT yazarsan önceki cümleler kalıcı olur. Program kodunda düzen şudur: hepsi başarılıysa COMMIT, herhangi bir hatada ROLLBACK. PostgreSQL ise hatadan sonra işlemi bozulmuş sayar; işlem veya bir kayıt noktası (savepoint) geri alınana kadar yeni cümle kabul etmez.

İşlemi kısa tut. Açıkken kullanıcıdan yanıt bekleme; yazan işlem açık kaldıkça ötekiler bekleyebilir.

### Dışarıdan veri almak

Hesap tablosundan gelen veri nadiren temizdir. Yüklemeden önce dört soru sor:

1. Anahtar olacak sütunda yineleme var mı?
2. Yabancı anahtarların hepsinin karşılığı var mı?
3. Boş alanlar NULL olarak mı gelecek, yoksa \`''\` veya \`'NULL'\` metni olarak mı?
4. Dosyada kaç satır var, yüklemeden sonra tabloda kaç satır olmalı?

Yüklemeyi tek işlemde yap. Yarısında hata çıkarsa tablo eski hâline döner ve "hangi satırda kalmıştık?" sorusu doğmaz. Bu dersin laboratuvarında bu denetimi elle yapacaksın.`,Örnekler:`Değişikliğin sayısını gör, sonra vazgeç.

\`\`\`sql calistir
CREATE TABLE uye (id INTEGER PRIMARY KEY, ad TEXT, durum TEXT);
INSERT INTO uye (ad, durum) VALUES ('Ada', 'etkin'), ('Can', 'pasif'), ('Ece', 'pasif'), ('Bora', NULL);

SELECT COUNT(*) AS silinecek FROM uye WHERE durum <> 'etkin';

BEGIN;
DELETE FROM uye WHERE durum <> 'etkin';
SELECT changes() AS silinen;
SELECT ad FROM uye ORDER BY id;
ROLLBACK;

SELECT COUNT(*) AS kalan FROM uye;
\`\`\`
\`\`\`cikti
silinecek
2

silinen
2

ad
Ada
Bora

kalan
4
\`\`\`

**Satır satır**

- Aynı koşulla önce sayıyoruz: 2. Bora'nın durumu NULL olduğu için \`<>\` koşulu onu yakalamaz.
- \`changes()\` SQLite'ta son INSERT, UPDATE veya DELETE cümlesinin etkilediği satır sayısını verir. İlk sayıyla aynı.
- İşlem içindeki SELECT değişikliği görür: iki kişi kalmış.
- \`ROLLBACK\` silmeyi geri alır. Son sayım yine 4.

Şimdi iki güncellemeyi bütünleştir ve kısıtın nasıl koruduğuna bak.

\`\`\`sql calistir
CREATE TABLE puan (uye TEXT PRIMARY KEY NOT NULL, miktar INTEGER NOT NULL CHECK (miktar >= 0));
INSERT INTO puan VALUES ('Ada', 20), ('Can', 5);

BEGIN;
UPDATE puan SET miktar = miktar + 50 WHERE uye = 'Can';
UPDATE OR ROLLBACK puan SET miktar = miktar - 50 WHERE uye = 'Ada';
COMMIT;
\`\`\`
\`\`\`cikti
CHECK constraint failed: miktar >= 0
\`\`\`

**Satır satır**

- Can'a 50 eklenir. Bu değişiklik henüz onaylanmamıştır.
- Ada'nın puanı 20. 50 düşünce −30 olur ve \`CHECK\` bunu geri çevirir.
- \`OR ROLLBACK\` SQLite'a özgü bir ektir: kısıt hatasında bütün işlemi geri alır. Yazmasaydık işlem açık kalırdı ve ROLLBACK'i bizim çağırmamız gerekirdi.
- \`COMMIT\` satırına hiç ulaşılmaz. Can'ın elinde nereden geldiği belli olmayan 50 puan kalmaz.`,"Sık yapılan hatalar":"- **WHERE'siz UPDATE veya DELETE.** Bütün tablo etkilenir. Düzeltme: Önce SELECT, sonra BEGIN, sonra değişiklik.\n- **Hatadan sonra COMMIT çağırmak.** Yarım iş kalıcı olur. Düzeltme: Hata yolunda her zaman ROLLBACK.\n- **Sütun adı yazmadan INSERT.** Şema değişince değerler kayar. Düzeltme: Sütunları tek tek yaz.\n- **`INSERT OR REPLACE` kullanıp güncelleme sanmak.** SQLite çakışan satırı siler ve yenisini ekler; yazmadığın sütunlar kaybolur. Düzeltme: `ON CONFLICT ... DO UPDATE`.\n- **Boş değeri `'NULL'` metni olarak yüklemek.** `IS NULL` onu bulamaz. Düzeltme: Tırnaksız `NULL`.",Özet:`- INSERT ekler, UPDATE değiştirir, DELETE siler; son ikisinde WHERE hayati önemdedir.
- Aynı koşulla önce SELECT çalıştır ve satır sayısını karşılaştır.
- Birbirine bağlı değişiklikleri BEGIN ile COMMIT arasına al, hatada ROLLBACK çağır.
- Kısıtlar yanlış hesabı durdurur, işlem yarım kalmasını önler.
- Dış veriyi yüklemeden önce anahtar, başvuru, NULL ve satır sayısı açısından denetle.`},y={id:e,baslik:t,sure:50,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};