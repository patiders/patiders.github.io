var e=`1.5.1`,t=`İlk program, değişkenler ve türler`,n=35,r=[`0.2.4`],i=[`Bir Python dosyasının hangi sırayla çalıştığını açıklayabilirsin`,`Değere ad verip o adı daha sonra başka bir değere bağlayabilirsin`,"`int`, `float`, `str`, `bool` ve `None` türlerini ayırt edebilirsin",`Metin olarak gelen sayıyı hesaba katmadan önce doğru türe çevirebilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-E`,l=`ajan-inceleyici-6`,u=`2026-12-23`,d={tur:`karsilastirma`,baslik:`Aynı görünen iki değer`,sol:{baslik:`Sayı: 12`,metin:`Üstünde hesap yapılır. Artı işareti toplar.`,kod:`12 + 3  ->  15`},sag:{baslik:`Metin: "12"`,metin:`Yan yana iki karakterdir. Artı işareti uç uca ekler.`,kod:`"12" + "3"  ->  "123"`}},f=[{yonerge:"`adet = 4` satırından sonra `adet = adet + 1` çalışıyor. `adet` şimdi kaç?",ipucu:`Önce eşittirin sağı hesaplanır, sonra sonuç soldaki ada bağlanır.`,cevaplar:[`5`,`beş`],aciklama:"Sağ taraf eski değerle hesaplandı, 4 + 1 = 5. Ardından `adet` adı 5'e bağlandı."},{yonerge:'`type("5")` hangi türü bildirir? Türün kısa adını yaz.',ipucu:`Tırnak işaretlerine bak.`,cevaplar:[`str`,`<class 'str'>`,`string`,`metin`],aciklama:"Tırnak içindeki her şey, rakam bile olsa metindir (`str`)."},{yonerge:'`"5" * 3` ifadesinin sonucu nedir?',ipucu:`Metni bir tamsayıyla çarpmak onu yineler.`,cevaplar:[`555`,`"555"`,`'555'`],aciklama:`Metin üç kez yan yana yazıldı. Hata çıkmadığı için bu yanlış kolayca gözden kaçar.`},{yonerge:'`"5"` metnini 3 ile çarpıp 15 elde etmek istiyorsun. İfadenin tamamını yaz.',ipucu:"Önce metni `int(...)` ile tamsayıya çevir.",cevaplar:[`int("5") * 3`,`int('5') * 3`,`int("5")*3`,`int('5')*3`,`3 * int("5")`,`3*int("5")`,`3 * int('5')`,`3*int('5')`],aciklama:'`int("5")` yeni bir tamsayı üretir. Çarpma artık sayılar arasında yapılır.'}],p={dil:`python`,yonerge:"Bir kantin fişinin toplamını hesapla. Verilenler: `urun`, metin olarak gelen `adet_metni` ve kuruş cinsinden `birim_kurus`.\n\n1. Toplamı kuruş olarak `toplam_kurus` adında bir **tamsayıya** yaz.\n2. Şu biçimde tek satır yazdır: `Simit x 3 = 37.50 TL`\n\nÜrün, adet ve tutar değişkenlerden gelmeli. Tutarda noktadan sonra her zaman iki basamak bulunsun.",baslangic:`urun = "Simit"
adet_metni = "3"
birim_kurus = 1250

toplam_kurus = adet_metni * birim_kurus
print(urun, "x", adet_metni)`,cozum:`urun = "Simit"
adet_metni = "3"
birim_kurus = 1250

adet = int(adet_metni)
toplam_kurus = adet * birim_kurus
print(f"{urun} x {adet} = {toplam_kurus / 100:.2f} TL")`,sinama:`assert type(toplam_kurus) is int, f"toplam_kurus tamsayı olmalı, şimdi {type(toplam_kurus).__name__}. adet_metni bir metin; çarpmadan önce çevir."
assert toplam_kurus == int(adet_metni) * birim_kurus, f"Toplam {int(adet_metni) * birim_kurus} kuruş olmalı, {toplam_kurus} geldi."
beklenen = f"{urun} x {int(adet_metni)} = {toplam_kurus / 100:.2f} TL"
assert beklenen in cikti, f"Çıktıda şu satır bekleniyordu: {beklenen}"`,ipuclari:["Başlangıç kodu metni 1250 kez yineliyor. `int(adet_metni)` ile sayıya çevir.",`Kuruşu liraya çevirmek için 100'e böl. Bunu yalnız yazdırırken yap.`,"f-string içinde `{deger:.2f}` noktadan sonra iki basamak yazar."],aciklama:`Hesap boyunca kuruş tamsayı olarak kaldı, liraya yalnız gösterirken çevrildi. Böylece ondalık yuvarlama hatası toplama karışmaz.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:"`puan = 10` satırındaki `=` ne yapar?",secenekler:[{metin:`puan ile 10'un eşit olup olmadığını sorar`,aciklama:"Eşitlik sorusu iki eşittirle sorulur: `puan == 10`."},{metin:`puan adını 10 değerine bağlar`,dogru:!0,aciklama:`Atama budur: sağdaki değer hesaplanır, soldaki ad ona bağlanır.`},{metin:`puan adını sonsuza dek 10'a kilitler`,aciklama:`Aynı ada daha sonra başka bir değer atayabilirsin.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:"`7 // 2` işleminin sonucu nedir?",cevaplar:[`3`,`üç`],aciklama:"`//` tamsayı bölmesidir. `7 / 2` ise 3.5 verir."},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:`Bu program neden duruyor?`,metin:`yas_metni = "17"
print(yas_metni + 1)

TypeError: can only concatenate str (not "int") to str`,secenekler:[{metin:`Değişken adında alt çizgi kullanılamaz`,aciklama:`Alt çizgi adlarda serbesttir ve sözcükleri ayırmak için önerilir.`},{metin:`17 sayısı çok küçük`,aciklama:`Değerin büyüklüğü sorun değil. İleti türden söz ediyor.`},{metin:`print aynı anda yalnız metin alabilir`,aciklama:"`print` her türden değeri yazar. Hata `print` çağrılmadan önce, toplama sırasında oluştu."},{metin:`Metin ile sayı toplanıyor`,dogru:!0,aciklama:"`str` ve `int` arasında `+` tanımlı değildir. `int(yas_metni) + 1` yazmak gerekir."}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:'`bool("False")` ne döndürür?',secenekler:[{metin:`True`,dogru:!0,aciklama:`Boş olmayan her metin doğru sayılır. Python metnin ne dediğine bakmaz.`},{metin:`False`,aciklama:'Yalnız boş metin `""` yanlış sayılır. İçindeki sözcüğün anlamı değerlendirilmez.'},{metin:`ValueError`,aciklama:"`bool` her değeri kabul eder, bu çağrıda hata oluşmaz."}]},{id:`s5`,zorluk:`zor`,tur:`secmeli`,soru:"`0.1 + 0.2 == 0.3` neden `False` verir?",secenekler:[{metin:`Python toplamayı soldan değil sağdan yapar`,aciklama:`İki sayının toplamında yön sonucu değiştirmez.`},{metin:`== yalnız tamsayılarda çalışır`,aciklama:"`==` bütün türlerde çalışır. Sonuç doğru hesaplandı, sayılar gerçekten farklı."},{metin:`0.1 ikili sistemde tam yazılamaz, yaklaşık değeri saklanır`,dogru:!0,aciklama:`1/3'ün onlukta bitmemesi gibi 1/10 da ikilide bitmez. Küçük yuvarlama farkları toplamda görünür olur.`},{metin:`Bu, Python'a özgü bir hatadır ve yeni sürümde giderilmiştir`,aciklama:`Aynı sayı biçimini kullanan bütün diller aynı sonucu verir. Bir hata değil, gösterimin sınırıdır.`}]},{id:`s6`,zorluk:`orta`,tur:`kod`,soru:`Dakikayı saat ve dakikaya ayır.`,dil:`python`,yonerge:"`toplam_dakika` 135. Tam saat sayısını `saat`, artan dakikayı `dakika` değişkenine yaz ve `2 sa 15 dk` biçiminde yazdır.",baslangic:`toplam_dakika = 135
saat = toplam_dakika / 60
dakika = 0
print(saat, dakika)`,cozum:`toplam_dakika = 135
saat = toplam_dakika // 60
dakika = toplam_dakika % 60
print(f"{saat} sa {dakika} dk")`,sinama:`assert saat == 2 and type(saat) is int, f"saat 2 (tamsayı) olmalı, {saat!r} geldi."
assert dakika == 15, f"dakika 15 olmalı, {dakika!r} geldi."
assert "2 sa 15 dk" in cikti, "Çıktı \`2 sa 15 dk\` biçiminde olmalı."`,ipuclari:["`//` tam bölümü verir.","`%` bölmeden kalanı verir."],aciklama:"`//` ve `%` birlikte bir büyüklüğü birimlere ayırır. Saniyeyi dakikaya, baytı kilobayta ayırırken de aynı ikiliyi kullanırsın."}],h=[{on:"Python'da `=` ile `==` farkı nedir?",arka:"`=` bir adı değere bağlar. `==` iki değerin eşit olup olmadığını sorar."},{on:`Kullanıcıdan veya dosyadan gelen sayı hangi türdedir?`,arka:"`str`. Hesaptan önce `int()` veya `float()` ile çevrilir."},{on:"`/`, `//` ve `%` ne verir?",arka:`Bölüm (float), tam bölüm, kalan. 7 için 2'ye bölme: 3.5, 3, 1.`},{on:"`None` neyi anlatır?",arka:"Değer yok. 0, boş metin ve `False` ile aynı şey değildir."},{on:"Para neden `float` ile tutulmaz?",arka:"Ondalık kesirlerin çoğu ikilide tam yazılamaz. Kuruş gibi tamsayı birim veya `decimal` kullanılır."}],g=[{terim:`Değişken`,en:`variable`,tanim:`Bir değere bağlanmış ad. Aynı ad sonradan başka bir değere bağlanabilir.`},{terim:`Tür`,en:`type`,tanim:`Bir değerin ne olduğunu ve onunla hangi işlemlerin yapılabileceğini belirleyen sınıf.`},{terim:`Atama`,en:`assignment`,tanim:`Sağdaki ifadeyi hesaplayıp sonucu soldaki ada bağlama.`},{terim:`Tür dönüşümü`,en:`type conversion`,tanim:'Bir değerden başka türde yeni bir değer üretme, örneğin `int("12")`.'}],_=[{ad:`Python eğitimi: Giriş`,url:`https://docs.python.org/3/tutorial/introduction.html`},{ad:`Python belgeleri: Yerleşik türler`,url:`https://docs.python.org/3/builtins/stdtypes.html`},{ad:`Python eğitimi: Kayan noktalı sayıların sınırları`,url:`https://docs.python.org/3/tutorial/floatingpoint.html`},{ad:`PEP 8: Python kod biçimi`,url:`https://peps.python.org/pep-0008/`}],v={Sezgi:`Mutfakta bir yemek tarifi düşün. Tarif yukarıdan aşağı okunur. "Soğanı kavur" satırı "soğanı doğra" satırından önce gelirse iş yürümez. Kavanozların üstünde etiketler vardır: tuz, un, şeker. Tarif "iki kaşık un" dediğinde hangi kavanoza uzanacağını etiketten bilirsin.

Python programı da böyle bir tariftir. Satırlar sırayla işlenir. **Değişken**, bir değere yapıştırdığın etikettir. Etiketi söküp başka bir kavanoza yapıştırabilirsin, o zaman aynı ad başka bir şeyi gösterir. Kavanozun içindekinin cinsi de önemlidir. Unla yapılan işlem suyla yapılmaz. Programlamada bu cinse **tür** denir.

Benzetmenin sınırı: Aşçı "bir tutam" ifadesini yorumlar, eksik adımı tahmin eder. Python tahmin etmez. Yazmadığın adımı yapmaz, belirsiz bir istekte durup hata verir. Ayrıca bir değerin üstünde aynı anda birden çok etiket olabilir. Bunun sonuçlarını listelerde göreceksin.`,"Teknik anlatım":'Python kodu `.py` uzantılı düz bir metin dosyasıdır. Bilgisayarında `python3 ilk.py` yazınca **yorumlayıcı** (interpreter) dosyayı okur ve satırları yukarıdan aşağı çalıştırır. Bu uygulamada Çalıştır düğmesi aynı işi cihazının içinde yapar, ağ kullanmaz.\n\n### Yazdırma ve açıklama satırı\n\n`print(...)` parantez içindekileri ekrana yazar. Virgülle ayırdığın değerlerin arasına bir boşluk koyar. `#` işaretinden satır sonuna kadar olan bölüm açıklamadır, Python onu atlar. Açıklamada **ne** yaptığını değil **neden** yaptığını yaz. Ne yapıldığını kod zaten söyler.\n\n### Değişken\n\n`adet = 3` satırı iki adımda işler: Önce sağ taraf hesaplanır, sonra sonuç soldaki ada bağlanır. Bu yüzden `adet = adet + 1` matematikte saçma, Python\'da olağandır. Sağdaki `adet` eski değerdir.\n\nAdlar harf veya alt çizgiyle başlar, rakamla başlayamaz. Büyük ve küçük harf ayrıdır: `Adet` ile `adet` iki farklı addır. Türkçe harf kullanabilirsin ama `sayı` ile `sayi` de farklı adlardır ve karışır. Bu derslerde adları Türkçe harf kullanmadan yazıyoruz. PEP 8 değişkenler için küçük harf ve alt çizgi önerir: `toplam_kurus`.\n\n### Temel türler\n\n| Tür | Örnek | Ne tutar |\n|---|---|---|\n| `int` | `42`, `-7` | Tamsayı. Boyutu gerektikçe büyür |\n| `float` | `3.5`, `0.1` | Kesirli sayı, yaklaşık değer |\n| `str` | `"selam"`, `\'42\'` | Metin, Unicode karakterleri |\n| `bool` | `True`, `False` | Doğru veya yanlış |\n| `NoneType` | `None` | "Değer yok" bilgisi |\n\nBir değerin türünü `type(deger)` ile öğrenirsin. Tür ada değil **değere** aittir. Aynı ad önce sayıya, sonra metne bağlanabilir. Python buna izin verir, ama okuyan kişi şaşırır. Bir ada tek görev ver.\n\n### İşleçler türe göre davranır\n\n`+` iki sayıyı toplar, iki metni uç uca ekler. `*` iki sayıyı çarpar, bir metni yineler. Metinle sayıyı toplamaya kalkarsan `TypeError` alırsın. Python burada bilerek durur. `"5" + 3` için 8 mi "53" mü istediğini bilemez.\n\nBölmede üç işleç var. `7 / 2` her zaman `float` verir (3.5). `7 // 2` tam bölümü (3), `7 % 2` kalanı (1) verir.\n\n### Dönüştürme\n\nKlavyeden okunan değer her zaman metindir. Metin dosyasından okuduğun sayılar da öyle gelir. Hesaptan önce dönüştürürsün: `int("12")`, `float("3.5")`, `str(12)`. `int("on iki")` anlamlı bir sayı bulamaz ve `ValueError` verir. Bu iyi bir şeydir, bozuk veri sessizce ilerlemez.\n\n`bool()` dönüşümü şaşırtabilir. `False`, sıfır, `None` ve boş metin, boş liste gibi boş topluluklar yanlış sayılır. Geri kalan değerler doğru sayılır. Bu yüzden `bool("False")` sonucu `True` olur.\n\n### Kesirli sayı yaklaşıktır\n\n`float` sayıları ikili sistemde saklar. Onda bir, ikilide sonsuza dek uzar ve bir yerde kesilir. `0.1 + 0.2` bu yüzden `0.30000000000000004` verir. Uzunluk ölçerken sorun değildir. Para gibi kuruşu kuruşuna tutması gereken yerde tamsayı birim (kuruş) veya standart kitaplıktaki `decimal` modülü kullanılır.',Örnekler:`İlk örnek değişken, tür ve biçimli yazdırmayı bir araya getirir.

\`\`\`python calistir
ad = "Defne"
yas = 16
boy = 1.68
print(ad, type(ad))
print(yas, type(yas))
print(boy, type(boy))
yas = yas + 1
print(f"{ad} gelecek yıl {yas} yaşında olacak.")
\`\`\`
\`\`\`cikti
Defne <class 'str'>
16 <class 'int'>
1.68 <class 'float'>
Defne gelecek yıl 17 yaşında olacak.
\`\`\`

**Satır satır**

- İlk üç satır üç adı üç değere bağlar. Türü sen yazmadın, Python değerden anladı.
- \`type(ad)\` türü verir. Çıktıdaki \`class\` sözcüğü, türlerin sınıf olmasından gelir.
- \`yas = yas + 1\` eski değeri okur, bir ekler ve adı yeni değere bağlar.
- Tırnaktan önceki \`f\`, süslü parantez içindeki adların yerine değerlerini koyar. Buna f-string denir.

İkinci örnek metin olarak gelen sayının nasıl yanıltabileceğini gösterir.

\`\`\`python calistir
adet = "3"
print(adet * 4)
print(int(adet) * 4)
print(7 / 2, 7 // 2, 7 % 2)
print(0.1 + 0.2)
print(round(0.1 + 0.2, 2) == 0.3)
\`\`\`
\`\`\`cikti
3333
12
3.5 3 1
0.30000000000000004
True
\`\`\`

**Satır satır**

- \`adet\` tırnak içinde, yani metin. \`* 4\` onu dört kez yineler ve hata vermez. Yanlış sonuç sessizce ilerler.
- \`int(adet)\` yeni bir tamsayı üretir. \`adet\` hâlâ metindir, çünkü sonucu ona atamadın.
- Üç bölme işleci yan yana: kesirli bölüm, tam bölüm, kalan.
- \`0.1 + 0.2\` satırı yaklaşık saklamanın izini gösterir.
- Kesirli sayıları karşılaştırmadan önce yuvarlamak bu farkı ortadan kaldırır.`,"Sık yapılan hatalar":'- **Tırnağı unutmak.** `ad = Defne` yazınca Python `Defne` adında bir değişken arar ve `NameError` verir. Düzeltme: Metni tırnak içine al.\n- **Gelen veriyi çevirmeden kullanmak.** `"3" * 4` hata vermez, `3333` üretir. Düzeltme: Veriyi programa girdiği yerde çevir, sonra hep sayı olarak kullan.\n- **Dönüşümün değişkeni değiştirdiğini sanmak.** `int(adet)` tek başına bir işe yaramaz. Düzeltme: Sonucu bir ada bağla, `adet = int(adet)`.\n- **Yerleşik adları ezmek.** `print = 5` yazarsan bir sonraki `print(...)` çalışmaz. Düzeltme: `list`, `str`, `sum`, `print` gibi adları değişken yapma.\n- **Parayı kesirli sayıyla toplamak.** Küçük farklar birikir. Düzeltme: Kuruşla hesapla, liraya yalnız gösterirken çevir.',Özet:"- Program yukarıdan aşağı çalışır, `print` değerleri ekrana yazar.\n- `=` bir adı değere bağlar. Önce sağ taraf hesaplanır.\n- Tür değere aittir ve işlecin ne yapacağını belirler.\n- Dışarıdan gelen veri çoğunlukla metindir, hesaptan önce `int()` veya `float()` ile çevrilir.\n- `float` yaklaşıktır. Para için tamsayı birim kullan."},y={id:e,baslik:t,sure:35,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};