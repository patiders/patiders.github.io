var e=`1.9.6`,t=`Parametreli sorgu alışkanlığı`,n=45,r=[`1.9.5`,`1.8.4`],i=[`Programdan gelen değeri sorgu metnine katmadan yer tutucuyla gönderebilirsin`,`İsteğe bağlı süzgeçleri ve IN listesini parametreli kurabilirsin`,`Sütun adı ve sıralama yönü için izinli liste kullanabilirsin`,`Uygulamanın veritabanı hesabına en az yetkiyi seçebilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-G`,l=`ajan-inceleyici-8`,u=`2026-12-23`,d={tur:`akis`,baslik:`Parametreli sorgunun iki ayrı yolu`,adimlar:[{baslik:`Metni yaz`,metin:`Sorgu kodda sabittir. Değerin yeri soru işaretiyle ayrılır.`,kod:`SELECT ad FROM kitap WHERE yazar = ?`},{baslik:`Hazırla`,metin:`Veritabanı metni ayrıştırır. Yapı burada kesinleşir.`,kod:`prepare(sql)`},{baslik:`Bağla`,metin:`Değer ayrıca verilir. SQL olarak okunmaz.`,kod:`bind(1, "O'Brien")`},{baslik:`Çalıştır`,metin:`Karşılaştırma verilen metnin kendisiyle yapılır.`,kod:`yazar değeri O'Brien olan satırlar`}]},f=[{yonerge:"`SELECT ad FROM kitap WHERE yazar = '...'` sorgusunu parametreli yaz. Yalnız WHERE bölümünü ver.",ipucu:`Yer tutucu tırnağa alınmaz.`,cevaplar:[`WHERE yazar = ?`,`WHERE yazar=?`,`yazar = ?`,`yazar=?`],aciklama:"`'?'` yazarsan içinde soru işareti olan bir metin aramış olursun."},{yonerge:"Üç kimlik için `IN` listesinin parametreli hâlini yaz. `id IN` ile başla.",ipucu:`Her değer için ayrı bir yer tutucu.`,cevaplar:[`id IN (?, ?, ?)`,`id IN (?,?,?)`,`id IN(?,?,?)`,`id IN(?, ?, ?)`,`WHERE id IN (?, ?, ?)`],aciklama:"Tek bir `?` bütün listeyi taşıyamaz. Yer tutucu sayısını listenin uzunluğundan üretirsin."},{yonerge:`Kullanıcının seçtiği sıralama sütunu parametreyle gönderilebilir mi? (evet/hayır)`,ipucu:`Parametre neyi taşır, neyi taşımaz?`,cevaplar:[`hayır`,`gönderilemez`,`hayır, gönderilemez`],aciklama:`Parametre değer taşır. Sütun adı yapının parçasıdır ve kendi izinli listenden seçilmelidir.`},{yonerge:`Yalnız rapor okuyan bir programın veritabanı hesabına hangi yetkiyi verirsin? (tek SQL sözcüğü)`,ipucu:`Okuma cümlesinin adı.`,cevaplar:[`SELECT`,`SELECT yetkisi`,`yalnız SELECT`],aciklama:`Kodda bir hata kalsa bile bu hesapla veri değiştirilemez.`}],p={dil:`js`,yonerge:"`kitapSorgusu(filtre)` işlevi `{ sql, degerler }` döndürsün. Taban sorgu: `SELECT id, ad, fiyat FROM kitap`. `filtre.tur` verilmişse `tur = ?`, `filtre.enCok` verilmişse (0 da geçerli) `fiyat <= ?` koşulu eklensin; ikisi varsa bu sırayla ` AND ` ile bağlansın. Sonuna ` ORDER BY ` ve sütun gelsin: `filtre.sirala` yalnız `ad` veya `fiyat` olabilir, başka her değerde `id`. Kullanıcıdan gelen hiçbir metin `sql` içine girmesin.",baslangic:`function kitapSorgusu(filtre) {
  let sql = 'SELECT id, ad, fiyat FROM kitap';
  if (filtre.tur) sql += \` WHERE tur = '\${filtre.tur}'\`;
  sql += \` ORDER BY \${filtre.sirala}\`;
  return { sql, degerler: [] };
}

console.log(kitapSorgusu({ tur: 'roman', sirala: 'ad' }));`,cozum:`const SIRALAMA = new Map([['ad', 'ad'], ['fiyat', 'fiyat']]);

function kitapSorgusu(filtre) {
  const kosullar = [];
  const degerler = [];
  if (filtre.tur !== undefined) {
    kosullar.push('tur = ?');
    degerler.push(filtre.tur);
  }
  if (filtre.enCok !== undefined) {
    kosullar.push('fiyat <= ?');
    degerler.push(filtre.enCok);
  }
  const nerede = kosullar.length ? \` WHERE \${kosullar.join(' AND ')}\` : '';
  const sutun = SIRALAMA.get(filtre.sirala) ?? 'id';
  return { sql: \`SELECT id, ad, fiyat FROM kitap\${nerede} ORDER BY \${sutun}\`, degerler };
}

console.log(kitapSorgusu({ tur: 'roman', sirala: 'ad' }));`,sinama:"const T = 'SELECT id, ad, fiyat FROM kitap';\nconst es = (f, sql, d, m) => {\n  const s = kitapSorgusu(f);\n  bekle(s.sql === sql && JSON.stringify(s.degerler) === JSON.stringify(d), `${m} Gelen: ${s.sql} ${JSON.stringify(s.degerler)}`);\n};\nes({ tur: 'roman', sirala: 'ad' }, `${T} WHERE tur = ? ORDER BY ad`, ['roman'], 'Tür değeri parametre olmalı.');\nes({}, `${T} ORDER BY id`, [], 'Süzgeç yoksa WHERE olmamalı.');\nes({ tur: 'şiir', enCok: 100, sirala: 'fiyat' }, `${T} WHERE tur = ? AND fiyat <= ? ORDER BY fiyat`, ['şiir', 100], 'İki koşul AND ile bağlanmalı.');\nes({ enCok: 0 }, `${T} WHERE fiyat <= ? ORDER BY id`, [0], '0 geçerli bir sınırdır.');\nes({ tur: \"O'Brien\" }, `${T} WHERE tur = ? ORDER BY id`, [\"O'Brien\"], 'Kesme işareti değerin içinde kalmalı.');\nfor (const sirala of ['parola', 'fiyat DESC, id', 'constructor'])\n  es({ sirala }, `${T} ORDER BY id`, [], 'İzinli olmayan sıralama id olmalı.');",ipuclari:["İki dizi tut: `kosullar` ve `degerler`. Birine her ekleme yaptığında ötekine de ekle; sıra böyle korunur.","`if (filtre.enCok)` 0 değerini atlar. `!== undefined` ile sor.","Sıralama için bir `Map` kullan: `SIRALAMA.get(filtre.sirala) ?? 'id'`. Sorguya giren metin kullanıcıdan değil, senin tablondan gelir."],aciklama:"Sorgu metni sınırlı sayıda biçim alır ve hepsini sen yazdın. Düz nesne yerine `Map` kullanmak, `constructor` gibi hazır özellik adlarının yanlışlıkla bulunmasını önler."},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Parametreli sorguda değer veritabanına nasıl ulaşır?`,secenekler:[{metin:`Sorgu metnine tırnak içinde, kaçışlanarak eklenir`,aciklama:`Bu metin birleştirmedir; parametre bundan kaçınmak içindir.`},{metin:`Sorgu metninden ayrı olarak bağlanır`,dogru:!0,aciklama:`Yapı önceden ayrıştırılmıştır, değer yalnız karşılaştırılır veya saklanır.`},{metin:`Şifrelenmiş olarak gider`,aciklama:`Parametre şifreleme yapmaz. Yoldaki gizlilik ayrı bir konudur.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`SQLite'ta adsız yer tutucu olarak kullanılan karakteri yaz.`,cevaplar:[`?`,`soru işareti`],aciklama:"SQLite `:ad`, `@ad` ve `$ad` biçiminde adlı yer tutucuları da tanır. PostgreSQL `$1`, `$2` kullanır."},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:`Geliştirici "parametreli yazdım" diyor. Bu Python kodunda sorun nerede?`,metin:`1  ad = istek["ad"]
2  sql = f"SELECT id FROM uye WHERE ad = '{ad}'"
3  satir = db.execute(sql, ()).fetchone()`,secenekler:[{metin:"3. satırda `fetchall` kullanılmalıydı",aciklama:`Tek satır beklenen yerde fetchone uygundur.`},{metin:`1. satırda girdi okunmamalıydı`,aciklama:`Arama için girdiyi okumak gerekir; önemli olan nereye konduğudur.`},{metin:`2. satırda değer metne gömülmüş, parametre boş`,dogru:!0,aciklama:"`WHERE ad = ?` yazıp `(ad,)` göndermek gerekir. Boş demet vermek sorguyu parametreli yapmaz."}]},{id:`s4`,zorluk:`orta`,tur:`kod`,soru:`Değişken uzunlukta IN listesi kur.`,dil:`js`,yonerge:"`kimlikSorgusu(kimlikler)` işlevi `{ sql, degerler }` döndürsün: `SELECT id, ad FROM uye WHERE id IN (?, ?, ...)`. Yer tutucu sayısı dizinin uzunluğu kadar olsun, araları `, ` ile ayrılsın. Dizi boşsa sorgu üretmeden `null` döndür.",baslangic:`function kimlikSorgusu(kimlikler) {
  return { sql: \`SELECT id, ad FROM uye WHERE id IN (\${kimlikler.join(', ')})\`, degerler: [] };
}

console.log(kimlikSorgusu([4, 9]));`,cozum:`function kimlikSorgusu(kimlikler) {
  if (kimlikler.length === 0) return null;
  const yer = kimlikler.map(() => '?').join(', ');
  return { sql: \`SELECT id, ad FROM uye WHERE id IN (\${yer})\`, degerler: [...kimlikler] };
}

console.log(kimlikSorgusu([4, 9]));`,sinama:`const s = kimlikSorgusu([4, 9]);
bekle(s.sql === 'SELECT id, ad FROM uye WHERE id IN (?, ?)' && s.degerler.join() === '4,9', 'İki kimlik için iki yer tutucu olmalı ve değerler ayrı dönmeli.');
bekle(kimlikSorgusu(['7']).sql === 'SELECT id, ad FROM uye WHERE id IN (?)', 'Tek kimlikte tek yer tutucu olmalı.');
bekle(!kimlikSorgusu(['0) OR (1=1']).sql.includes('1=1'), 'Girdi sorgu metnine karışmamalı.');
bekle(kimlikSorgusu([]) === null, 'Boş listede null dönmeli.');`,ipuclari:["`kimlikler.map(() => '?')` her öge için bir soru işareti üretir.","Değerleri `degerler` alanında döndür; metne yalnız soru işaretleri girsin."],aciklama:`Metnin uzunluğu listeye göre değişir ama içeriği yalnız soru işaretidir. Veritabanlarının parametre sayısında üst sınırı olduğu için çok uzun listeleri böl.`},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:"Kullanıcı arama kutusuna `%` yazınca bütün kitaplar geliyor. Sorgu `WHERE ad LIKE ?` ve parametreli. Bu ne anlama gelir?",secenekler:[{metin:"SQL enjeksiyonu var; `%` işareti sorgunun yapısını değiştiriyor",aciklama:"Sorgunun yapısı değişmedi. `%` LIKE örüntüsünün içinde özel anlam taşır."},{metin:`Parametre çalışmıyor`,aciklama:`Değer doğru taşınmış; LIKE onu örüntü olarak yorumluyor.`},{metin:"Joker karakter kaçışlanmamış; `ESCAPE` ile düz karakter yapılabilir",dogru:!0,aciklama:"`LIKE ? ESCAPE '!'` yazılır ve değerdeki `!`, `%`, `_` karakterlerinin önüne `!` konur."}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`Bütün sorgular parametreli. Uygulama yine de veritabanına en yetkili hesapla bağlanıyor. Neden değiştirmelisin?`,secenekler:[{metin:`Gerek yok; parametre veritabanıyla ilgili bütün riskleri kaldırır`,aciklama:`Parametre enjeksiyonu önler. Çalınan bağlantı bilgisi veya gözden kaçan bir ham sorgu ayrı risklerdir.`},{metin:`Bir hata veya sızıntı olursa zararı sınırlamak için`,dogru:!0,aciklama:`En az yetki ikinci katmandır. Uygulamanın tablo silmesi gerekmiyorsa hesabı bunu yapamamalı.`},{metin:`Yetkili hesap sorguları yavaşlattığı için`,aciklama:`Yetki düzeyi hız için seçilmez.`}]}],h=[{on:`Parametre hangi parçaların yerine geçemez?`,arka:`Tablo adı, sütun adı, ASC/DESC ve anahtar sözcükler.`},{on:`Kullanıcının seçtiği sıralama nasıl yapılır?`,arka:`Girdi izinli listede aranır, sorguya listedeki metin yazılır; bulunmazsa varsayılan.`},{on:`IN listesi nasıl parametrelenir?`,arka:`Öge sayısı kadar yer tutucu üretilir, değerler ayrı dizide gönderilir. Boş liste ayrıca ele alınır.`},{on:"`LIKE` aramasında ek adım nedir?",arka:"Kullanıcının `%` ve `_` karakterlerini kaçışlamak ve sorguya `ESCAPE` yazmak."},{on:`Sayısal değerde parametre gerekir mi?`,arka:`Evet. Tırnak olmaması değeri güvenli yapmaz; bütün değerler aynı yoldan gider.`}],g=[{terim:`Yer tutucu`,en:`placeholder`,tanim:`Sorguda sonradan bağlanacak değerin yerini gösteren işaret.`},{terim:`Bağlama`,en:`binding`,tanim:`Bir değeri hazırlanmış sorgudaki yer tutucuya atama.`},{terim:`İzinli liste`,en:`allowlist`,tanim:`Yalnız önceden belirlenmiş değerleri kabul eden denetim.`},{terim:`En az yetki`,en:`least privilege`,tanim:`Bir hesaba yalnız işini yapmasına yeten izinleri verme ilkesi.`}],_=[{ad:`SQLite belgeleri: Değer bağlama`,url:`https://www.sqlite.org/c3ref/bind_blob.html`},{ad:`SQLite belgeleri: İfadeler, parametreler ve LIKE`,url:`https://www.sqlite.org/lang_expr.html`},{ad:`OWASP Query Parameterization Cheat Sheet`,url:`https://cheatsheetseries.owasp.org/cheatsheets/Query_Parameterization_Cheat_Sheet.html`},{ad:`OWASP SQL Injection Prevention Cheat Sheet (izinli liste)`,url:`https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html`},{ad:`PostgreSQL belgeleri: GRANT`,url:`https://www.postgresql.org/docs/current/sql-grant.html`},{ad:`OWASP Database Security Cheat Sheet`,url:`https://cheatsheetseries.owasp.org/cheatsheets/Database_Security_Cheat_Sheet.html`},{ad:`Python belgeleri: sqlite3`,url:`https://docs.python.org/3/library/sqlite3.html`},{ad:`CWE-89: SQL enjeksiyonu`,url:`https://cwe.mitre.org/data/definitions/89.html`}],v={Sezgi:`Bankada bir havale formu dolduruyorsun. Formun üstünde basılı yazılar var: "Alıcı", "Tutar". Sen yalnız kutuların içini dolduruyorsun. "Alıcı" kutusuna ne yazarsan yaz, memur onu alıcı adı olarak okur. Kutuya "tutarı iki katına çıkar" yazsan, bu adda birini arar ve bulamaz.

Şimdi formu kaldır, memura boş bir kâğıda serbest yazıyla talimat verdiğini düşün. Adın yazıldığı cümle ile talimatın cümlesi birbirine karışır. Kâğıdı okuyan kişi hangisinin ad, hangisinin emir olduğunu yazıdan çıkarmak zorundadır.

Parametreli sorgu basılı formdur. Yazılar senindir ve değişmez. Kutuları kullanıcı doldurur.

Benzetmenin sınırı: Formda kutunun yanına yeni bir başlık yazamazsın, ama kodda sütun adını kullanıcıya seçtirmen gerekebilir. O durumda form yetmez; bunun için ayrı bir yöntem öğreneceksin.`,"Teknik anlatım":'### Alışkanlığın kuralı\n\nKural tektir: **Programdan gelen hiçbir değer sorgu metnine yapıştırılmaz.** Kullanıcıdan mı geldi, veritabanından mı okundu, sayı mı, tarih mi, fark etmez. Her seferinde "bu güvenli mi?" diye düşünmek zorunda kalmazsın.\n\nPython\'un `sqlite3` modülünde:\n\n```\n1  db.execute("SELECT id, ad FROM uye WHERE ad = ?", (ad,))\n2  db.execute("SELECT id FROM uye WHERE ad = :ad AND yas >= :yas", {"ad": ad, "yas": 18})\n3  db.executemany("INSERT INTO uye (ad, yas) VALUES (?, ?)", kayitlar)\n```\n\n- **1:** `?` yer tutucudur, tırnağa alınmaz. Değer ikinci bağımsız değişkendir.\n- **2:** Adlı yer tutucu, çok değer olduğunda sırayı karıştırmanı önler.\n- **3:** Aynı cümle birçok satır için kullanılır. Metni her satırda yeniden kurmazsın.\n\nYer tutucunun yazımı sürücüye göre değişir. SQLite `?` ve `:ad`, PostgreSQL `$1` kullanır. Kendi sürücünün belgesine bak.\n\nGüvenlik dışında iki kazancı daha vardır. `O\'Brien` gibi adlar sorguyu bozmaz. Değerin türü korunur: `None` gerçek NULL olur, `\'None\'` metni olmaz. Dikkat: `WHERE iade = ?` için NULL göndermek satır getirmez. NULL aramak yine `IS NULL` ister.\n\n### İsteğe bağlı süzgeçler\n\nArama sayfalarında bazı alanlar boş kalır. Burada birleştirmeye dönmek çekicidir. Bunun yerine iki liste tut: sabit koşul metinleri ve değerler.\n\n```\nkosullar.push(\'fiyat <= ?\');\ndegerler.push(enCok);\n```\n\nMetin parçalarını sen yazarsın, değerler ayrı gider. En sonda koşulları ` AND ` ile bağlarsın. İki listeye hep birlikte ekleme yaparsan sıra bozulmaz.\n\n### IN listesi\n\n`WHERE id IN (?)` tek değer taşır. Üç değer için `(?, ?, ?)` gerekir. Yer tutucuları listenin uzunluğundan üret. Boş listeyi ayrı ele al: hiçbir kimlik istenmediyse sorgu çalıştırmaya gerek yoktur.\n\n### Ad ve yön: izinli liste\n\n`ORDER BY ?` beklediğini yapmaz. Bağlanan değer bir sütun adı değil, her satırda aynı olan bir metindir; bu yüzden sıralama değişmez. Tablo adı, sütun adı, `ASC` ve `DESC` parametre olamaz.\n\nÇözüm izinli listedir. Kullanıcının seçimini kendi tablonda ararsın. Bulursan **kendi yazdığın** metni kullanırsın, bulamazsan varsayılanı.\n\n### LIKE jokerleri\n\n`LIKE ?` parametresi enjeksiyonu önler, ama değerin içindeki `%` ve `_` yine jokerdir. Kullanıcı `100%` ararken `1000` de gelebilir. Düz karakter olsunlar istiyorsan bir kaçış karakteri seç, değerdeki özel karakterlerin önüne koy ve sorguya `ESCAPE` ekle.\n\n### En az yetki\n\nUygulamanın hesabı yalnız gereken tablolarda gereken işi yapabilsin. PostgreSQL gibi sunuculu veritabanlarında bu `GRANT SELECT, INSERT ON siparis TO uygulama` benzeri cümlelerle verilir. SQLite\'ta kullanıcı hesabı yoktur; koruma dosya izinleri ve bağlantıyı salt okunur açmakla sağlanır.',Örnekler:`İlk örnek SQL motoruna giden metni karşılaştırır. Kod sorgu çalıştırmaz, yalnız neyin gönderildiğini gösterir.

\`\`\`js calistir
const birlestir = (ad) => ({ sql: \`SELECT id FROM uye WHERE ad = '\${ad}'\`, degerler: [] });
const parametreli = (ad) => ({ sql: 'SELECT id FROM uye WHERE ad = ?', degerler: [ad] });

for (const ad of ['Ada', "O'Brien"]) {
  console.log('birleştirme:', birlestir(ad).sql);
  console.log('parametreli:', parametreli(ad).sql, parametreli(ad).degerler);
}
\`\`\`
\`\`\`cikti
birleştirme: SELECT id FROM uye WHERE ad = 'Ada'
parametreli: SELECT id FROM uye WHERE ad = ? ["Ada"]
birleştirme: SELECT id FROM uye WHERE ad = 'O'Brien'
parametreli: SELECT id FROM uye WHERE ad = ? ["O'Brien"]
\`\`\`

**Satır satır**

- \`birlestir\` her ad için farklı bir SQL metni üretir. Üçüncü satırda metin \`'O'\` ile kapanır, \`Brien'\` açıkta kalır. Veritabanı sözdizimi hatası verir.
- \`parametreli\` iki ad için de **aynı** metni üretir. Değişen yalnız değer dizisidir.
- Masum bir ad bile yapıyı bozabiliyorsa, bilerek yazılmış bir girdi yapıyı istediği gibi değiştirebilir.

İkinci örnek LIKE jokerlerini SQLite'ta gösterir. Değerler burada parametreyle bağlanmış gibi düşünülmeli.

\`\`\`sql calistir
CREATE TABLE etiket (ad TEXT);
INSERT INTO etiket VALUES ('%50 indirim'), ('50 sayfa'), ('yeni_ürün'), ('yeni ürün');

SELECT ad FROM etiket WHERE ad LIKE '%' || '%50' || '%' ORDER BY ad;
SELECT ad FROM etiket WHERE ad LIKE '%' || '!%50' || '%' ESCAPE '!' ORDER BY ad;
\`\`\`
\`\`\`cikti
ad
%50 indirim
50 sayfa

ad
%50 indirim
\`\`\`

**Satır satır**

- \`||\` SQL'de metin birleştirir. Baştaki ve sondaki \`%\` "içinde geçen" aramasını kurar.
- Kullanıcının yazdığı \`%50\` ilk sorguda örüntü sayılır ve \`50 sayfa\` da gelir.
- İkinci sorguda \`!%\` düz yüzde işareti anlamına gelir. \`ESCAPE '!'\` hangi karakterin kaçış olduğunu söyler.
- Program, kullanıcının metninde önce \`!\`, sonra \`%\` ve \`_\` karakterlerinin önüne \`!\` ekler ve sonucu parametre olarak gönderir.`,"Sık yapılan hatalar":"- **Yer tutucuyu tırnağa almak.** `'?'` bir metindir. Düzeltme: `ad = ?`.\n- **\"Bu değer sayı, sorun olmaz\" demek.** Türü denetlenmemiş değer metin olabilir. Düzeltme: Sayıyı da bağla.\n- **Python'da tek değeri demet yapmamak.** `(ad)` demet değildir. Düzeltme: `(ad,)`.\n- **Sıralama sütununu doğrudan yapıştırmak.** Düzeltme: İzinli liste ve varsayılan değer.\n- **Veritabanından okunan değere güvenip birleştirmek.** O değer de bir zamanlar bir kullanıcının girdisiydi. Düzeltme: Kaynağına bakmadan hepsini bağla.","Güvenlik döngüsü":`### Neden

Metin birleştirmek kısa ve okunaklı görünür, olağan girdiyle doğru çalışır. Sorgu metni girdiye bağlı olduğunda ise girdiyi yazan kişi sorgunun yapısını da etkiler. Bu zafiyet SQL enjeksiyonudur ve CWE-89 olarak kayıtlıdır. Saldırının ayrıntısını Seviye 4'te, izole laboratuvarda göreceksin.

### Tespit

Kodda \`execute\`, \`query\` ve \`raw\` çağrılarını tara. Sorgu metninin yanında \`+\`, \`\${\`, \`f"\` veya \`format\` varsa incele. Her sorgu için kesme işareti içeren bir ad ile sınama yaz; hata veriyorsa değer metne karışıyordur. Günlükte olağan bir adla gelen "syntax error" kayıtları da aynı şeyi gösterir.

### Düzeltme

Değerleri yer tutucuya taşı, yapısal seçimleri izinli listeyle eşle. Sonra üç şeyi dene: olağan arama, kesme işaretli ad, listede olmayan sıralama. Hepsi hatasız ve doğru sonuç vermeli. Tırnak silmek veya elle kaçışlamak düzeltme sayılmaz.

### Önleme

Sorguları tek bir veri erişim katmanında topla. Ham metin birleştirmeyi kod denetiminde yakalayan bir kural koy. Uygulama hesabını en az yetkiyle çalıştır. Hata ayrıntısını kullanıcıya gösterme, günlüğe yaz.`,Özet:`- Değer sorgu metnine girmez, ayrıca bağlanır; sayı ve tarih de buna dâhildir.
- İsteğe bağlı süzgeçte sabit koşul metinleri ve değerler iki ayrı listede tutulur.
- IN listesinde yer tutucu sayısı ögelerden üretilir, boş liste ayrıca ele alınır.
- Sütun adı ve yön için izinli liste, LIKE için \`ESCAPE\` kullanılır.
- En az yetkili hesap, gözden kaçan bir hatanın zararını sınırlar.`},y={id:e,baslik:t,sure:45,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};