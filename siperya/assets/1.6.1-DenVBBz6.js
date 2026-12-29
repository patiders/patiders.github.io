var e=`1.6.1`,t=`Hata türleri ve hata iletisini okuma`,n=35,r=[`1.5.6`],i=[`Sözdizimi, çalışma ve mantık hatalarını birbirinden ayırabilirsin`,`Bir hata iletisinden türü, yeri ve ayrıntıyı çıkarabilirsin`,`İletinin gösterdiği satır ile asıl nedenin aynı yer olmayabileceğini açıklayabilirsin`,`İleti vermeyen mantık hatasını beklenen değerle yakalayabilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-E`,l=`ajan-inceleyici-6`,u=`2026-12-23`,d={tur:`akis`,baslik:`Hata iletisini okuma sırası`,adimlar:[{baslik:`En alt satır`,metin:`Önce türü ve açıklamayı oku. Ne olduğunu burası söyler.`,kod:`ValueError: invalid literal for int() ...`},{baslik:`En alttaki kendi dosyan`,metin:`Yukarı doğru çıkıp sana ait ilk satırı bul. Nerede olduğunu burası söyler.`,kod:`File "rapor.py", line 12, in oku`},{baslik:`Değerler`,metin:`O satırdaki adların o andaki değerini öğren.`,kod:`print(repr(metin), type(metin))`},{baslik:`Neden`,metin:`Yanlış değer oraya nereden geldi? Çağıran satıra geç.`,kod:`in main: oku(satir)`}]},f=[{yonerge:"İletinin son satırı `KeyError: 'fiyat'`. İstisnanın türü nedir?",ipucu:`İki noktanın solundaki sözcük.`,cevaplar:[`KeyError`],aciklama:`Tür solda, ayrıntı sağdadır. Burada ayrıntı, bulunamayan anahtarın kendisidir.`},{yonerge:`Aynı iletide hangi anahtar aranmış?`,ipucu:`İki noktanın sağına bak.`,cevaplar:[`fiyat`,`'fiyat'`,`"fiyat"`],aciklama:"Şimdi sözlüğün gerçek anahtarlarını yazdırırsın. Çoğu kez `Fiyat` veya `fiyat ` gibi bir fark çıkar."},{yonerge:`Program hata vermeden bitti ama 3 kişinin ortalaması yerine toplamını yazdı. Hangi hata türü: sözdizimi, çalışma, mantık?`,ipucu:`Python'un şikâyet edeceği bir şey olmadı.`,cevaplar:[`mantık`,`mantık hatası`],aciklama:`Kod geçerli ve çalışıyor, yalnız istediğin işi yapmıyor. Bunu ancak beklenen sonucu bilen biri fark eder.`},{yonerge:"`SyntaxError` 8. satırı gösteriyor ama o satır doğru görünüyor. Önce hangi satıra bakarsın?",ipucu:`Kapanmamış bir parantezin etkisi ne zaman ortaya çıkar?`,cevaplar:[`7`,`7. satır`,`önceki satır`,`bir önceki satır`,`bir önceki`,`yedinci satır`],aciklama:`Ayrıştırıcı sorunu ancak devam edemediği yerde fark eder. Asıl eksik çoğu kez bir önceki satırdadır.`}],p={dil:`python`,yonerge:'`rapor(notlar)` bir sözlük alıyor (`{"Ece": "70", ...}`, notlar metin) ve `"en yüksek: Ece 90, ortalama: 80.0"` biçiminde metin döndürmesi gerekiyor. Kodda **üç** hata var: ikisi ileti verir, biri vermez.\n\nTek tek ilerle: çalıştır, iletinin son satırını oku, bir hatayı düzelt, yeniden çalıştır. Hepsi bitince sonucu elle hesapladığınla karşılaştır. Notlar en çok üç basamaklıdır (0-100).',baslangic:`def rapor(notlar):
    toplam = 0
    for ad, puan in notlar.items():
        toplam = toplam + puan
    en_iyi = max(notlar, key=notlar.get)
    ortalama = toplam / len(notlar)
    return f"en yüksek: {en_iyi} {notlar[en_iyi]}, ortalama: {ortlama}"

print(rapor({"Ece": "90", "Can": "70", "Ada": "80"}))`,cozum:`def rapor(notlar):
    sayilar = {ad: int(puan) for ad, puan in notlar.items()}
    en_iyi = max(sayilar, key=sayilar.get)
    ortalama = sum(sayilar.values()) / len(sayilar)
    return f"en yüksek: {en_iyi} {sayilar[en_iyi]}, ortalama: {ortalama}"

print(rapor({"Ece": "90", "Can": "70", "Ada": "80"}))
print(rapor({"Ece": "90", "Can": "100"}))`,sinama:`g = rapor({"Ece": "90", "Can": "70", "Ada": "80"})
assert g == "en yüksek: Ece 90, ortalama: 80.0", f"Beklenen 'en yüksek: Ece 90, ortalama: 80.0', gelen {g!r}"
g = rapor({"Ece": "90", "Can": "100"})
assert g == "en yüksek: Can 100, ortalama: 95.0", f"90 ve 100 için en yüksek Can olmalı, gelen {g!r}. Metinler harf sırasıyla karşılaştırılır: '90' > '100'."
g = rapor({"Ada": "9", "Can": "85"})
assert g == "en yüksek: Can 85, ortalama: 47.0", f"9 ve 85 için gelen {g!r}"`,ipuclari:["İlk ileti `TypeError`. `puan` metin, `toplam` sayı. Nerede çevirmelisin?","İkinci ileti `NameError` ve sana doğru adı öneriyor.",'Üçüncüsü sessizdir: `max` metinleri karşılaştırıyor. `"90" > "100"` doğrudur, çünkü ilk harfler karşılaştırılır. Bütün puanları baştan `int` yap.'],aciklama:`Üç hatanın ikisi tek kökten geliyordu, sayılar metin olarak taşınıyordu. Veriyi girişte bir kez çevirmek hem görünür hem sessiz hatayı kaldırdı.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Python bir hata yazdığında ilk hangi satırı okumalısın?`,secenekler:[{metin:"En üstteki `Traceback` satırını",aciklama:`Bu satır yalnız dökümün başladığını söyler, her hatada aynıdır.`},{metin:`En alttaki satırı`,dogru:!0,aciklama:`Türü ve açıklamayı içerir. Ne olduğunu bilmeden yere bakmak seni yanıltabilir.`},{metin:`Ortadaki satırlardan en uzununu`,aciklama:`Uzunluk önem göstermez. Uzun satırlar çoğu kez kitaplık içindeki yollardır.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:"`print(toplm)` satırında değişkenin adı yanlış yazılmış. Hangi istisna oluşur?",cevaplar:[`NameError`],aciklama:"Tanımlı olmayan ad `NameError` verir. Yakın bir ad varsa Python onu önerir."},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:`Hatanın asıl nedeni nerede?`,metin:`1  ayar = {
2      "sure": 30,
3      "dil": "tr"
4
5  print(ayar)

  File "ayar.py", line 1
    ayar = {
           ^
SyntaxError: '{' was never closed`,secenekler:[{metin:`Sözlük değerlerinin biri sayı, öbürü metin olduğu için`,aciklama:`Sözlükte farklı türler bir arada bulunabilir.`},{metin:`5. satırdaki print yanlış yazılmış`,aciklama:"`print(ayar)` doğru. Ayrıştırıcı oraya hâlâ sözlüğün içindeymiş gibi geldi."},{metin:`3. satırdan sonra kapatan süslü parantez yok`,dogru:!0,aciklama:`İleti açılan parantezi gösterir. Eksik olan ise sözlüğün bittiği yerdir.`}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:`Hangi durum mantık hatasıdır?`,secenekler:[{metin:"Yaşı 18 olan kişi `yas > 18` koşulu yüzünden reddediliyor",dogru:!0,aciklama:"Kod sorunsuz çalışır, kural yanlış yazılmıştır. `>=` gerekirdi."},{metin:"`if yas > 18` satırının sonunda iki nokta unutulmuş",aciklama:`Bu bir sözdizimi hatasıdır, program hiç başlamaz.`},{metin:'`"18" > 17` satırı TypeError veriyor',aciklama:`Bu çalışma hatasıdır. Satıra gelindiğinde ileti görünür.`}]},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:"Son satır `TypeError: 'NoneType' object is not subscriptable`. En olası öykü hangisi?",secenekler:[{metin:`Listenin sıra numarası çok büyük`,aciklama:"O zaman `IndexError` görürdün."},{metin:`Sözlükte aranan anahtar yok`,aciklama:"O zaman `KeyError` görürdün."},{metin:`None adında bir değişken tanımlanmamış`,aciklama:"`None` hazır bir değerdir ve tanımsız ad `NameError` verirdi."},{metin:`Bir işlev beklenen değeri döndürmedi`,dogru:!0,aciklama:"`return` unutulunca sonuç `None` olur. Hata, sonucu kullanan satırda görünür, neden işlevin içindedir."}]},{id:`s6`,zorluk:`zor`,tur:`hata`,soru:`Program ileti vermiyor ama sonuç yanlış. Neden?`,metin:`surumler = ["1.9", "1.10", "1.2"]
print(max(surumler))     # 1.9   (beklenen 1.10)`,secenekler:[{metin:`max listenin ilk öğesini verir`,aciklama:"`max` bütün öğeleri karşılaştırır. Listenin sırasını değiştirsen de sonuç 1.9 olur."},{metin:`Metinler karakter karakter karşılaştırılıyor, '9' > '1'`,dogru:!0,aciklama:"Üçüncü karakterde 9 ile 1 karşılaştırılır. Sürümü sayılara ayırmak gerekir: `key=lambda s: [int(p) for p in s.split('.')]`."},{metin:`1.10 kesirli sayı olarak okunup 1.1'e yuvarlanıyor, 1.9 büyük kalıyor`,aciklama:`Değerler tırnak içinde, yani metin. Yuvarlama yapılmaz.`}]},{id:`s7`,zorluk:`orta`,tur:`kod`,soru:`İletiyi okuyup düzelt.`,dil:`python`,yonerge:"`toplam_sure(satirlar)` işlevi `\"ders=30\"` gibi satırlardaki sayıları toplayacak. Kod `ValueError: invalid literal for int() with base 10: 'ders=30'` veriyor. Düzelt. Boş satırlar atlanmalı.",baslangic:`def toplam_sure(satirlar):
    toplam = 0
    for satir in satirlar:
        toplam += int(satir)
    return toplam

print(toplam_sure(["ders=30", "", "mola=10"]))`,cozum:`def toplam_sure(satirlar):
    toplam = 0
    for satir in satirlar:
        if not satir.strip():
            continue
        toplam += int(satir.partition("=")[2])
    return toplam

print(toplam_sure(["ders=30", "", "mola=10"]))`,sinama:`assert toplam_sure(["ders=30", "", "mola=10"]) == 40
assert toplam_sure([]) == 0
assert toplam_sure(["a=1", "  ", "b= 2"]) == 3, "Yalnız boşluk içeren satır da atlanmalı."
try:
    toplam_sure(["a=otuz"])
except ValueError:
    pass
else:
    raise AssertionError("Gerçekten bozuk değer gizlenmemeli, ValueError görünmeli.")`,ipuclari:["İleti `int`e verilen metni tırnak içinde gösteriyor: bütün satır gitmiş.",'`satir.partition("=")[2]` eşittirden sonrasını verir.'],aciklama:`Hata iletisi sana değerin kendisini gösterdi. Oradan "neden bütün satır geldi" sorusuna geçmek tek adımdır.`}],h=[{on:`Üç hata türü nedir?`,arka:`Sözdizimi: program başlamaz. Çalışma: bir satırda durur. Mantık: çalışır ama yanlış sonuç verir.`},{on:`Hata iletisi hangi sırayla okunur?`,arka:`Son satır (ne), sana ait en alttaki satır (nerede), değerler, sonra çağıran (neden).`},{on:"`SyntaxError` satırı doğru görünüyorsa nereye bakarsın?",arka:`Bir önceki satıra. Kapanmamış parantez veya tırnak olabilir.`},{on:"`'NoneType' object ...` iletisi neyi düşündürür?",arka:"Değer beklenen yerde `None` var. Çoğu kez bir işlevde `return` eksiktir."},{on:`Mantık hatası nasıl yakalanır?`,arka:`Yanıtı elle bilinen küçük girdiyle beklenen ve gelen değeri karşılaştırarak.`}],g=[{terim:`Sözdizimi hatası`,en:`syntax error`,tanim:`Kodun dil kurallarına uymaması. Program hiç çalışmaz.`},{terim:`Çalışma hatası`,en:`runtime error`,tanim:`Geçerli kodun çalışırken tamamlayamadığı işlem.`},{terim:`Mantık hatası`,en:`logic error`,tanim:`Program ileti vermeden çalışır ama istenen işi yapmaz.`},{terim:`Belirti`,en:`symptom`,tanim:`Hatanın görüldüğü yer ve biçim. Neden başka yerde olabilir.`}],_=[{ad:`Python eğitimi: Hatalar ve istisnalar`,url:`https://docs.python.org/3/tutorial/errors.html`},{ad:`Python belgeleri: Yerleşik istisnalar`,url:`https://docs.python.org/3/builtins/exceptions.html`}],v={Sezgi:`Arabanın gösterge panelini düşün. "Yağ basıncı düşük" lambası yanıyor. Lambayı sökersen uyarı kaybolur, motor yine zarar görür. Lamba düşman değildir, sana nereye bakacağını söyler.

Bazen de hiçbir lamba yanmaz ama araba yavaşça sağa çeker. Panel bunu bilmez. Fark etmek için düz gitmenin nasıl bir şey olduğunu bilmen gerekir.

Hata iletisi o lambadır. Çoğu yeni başlayan, kırmızı yazıyı görünce okumadan kodu değiştirmeye başlar. Oysa iletide genellikle üç bilgi vardır: ne oldu, nerede oldu, hangi değerle oldu. İleti vermeyen hatalar ise sağa çeken arabadır. Onları beklenen sonuçla karşılaştırarak bulursun.

Benzetmenin sınırı: Lamba hep aynı parçayı gösterir. Python ise hatanın **fark edildiği** satırı gösterir. Yanlış değer çok daha önce, başka bir işlevde doğmuş olabilir.`,"Teknik anlatım":`### Üç tür

| Tür | Ne zaman görünür | Python ne der |
|---|---|---|
| Sözdizimi | Program başlamadan | \`SyntaxError\`, \`IndentationError\` |
| Çalışma | Sorunlu satıra gelince | \`TypeError\`, \`KeyError\`, \`ValueError\` ve ötekiler |
| Mantık | Hiçbir zaman kendiliğinden | Bir şey demez |

**Sözdizimi hatası** dilin kurallarını bozar: eksik parantez, unutulan iki nokta, karışık girinti. Python dosyayı çalıştırmadan önce bütünüyle okur, bu yüzden ilk satırdaki \`print\` bile işlemez.

**Çalışma hatası** kuralları doğru ama yapılamayan bir iştir. Yalnız o satıra ulaşılırsa görünür. Seyrek çalışan bir \`else\` dalındaki hata aylarca saklanabilir. "Bende çalıştı" cümlesi, o dala hiç girilmediği anlamına gelebilir.

**Mantık hatası** en sinsisidir. Program biter, sonuç yazar, sonuç yanlıştır. Yakalamanın yolu yanıtı önceden bilmektir. Elle hesaplayabileceğin kadar küçük bir girdi seç ve beklenen değeri **çalıştırmadan önce** yaz.

### İletinin parçaları

\`\`\`
Traceback (most recent call last):
  File "rapor.py", line 14, in <module>
    print(ozet(satirlar))
  File "rapor.py", line 9, in ozet
    toplam += int(alan)
ValueError: invalid literal for int() with base 10: '12,5'
\`\`\`

En alttan başla. \`ValueError\` türdür: \`int\` bir metin aldı, tür uygun, değeri uygun değil. İki noktanın sağında ayrıntı, yani **değerin kendisi** var: \`'12,5'\`. Virgüllü ondalık yazım tamsayı değildir.

Bir üstte yer var: \`rapor.py\`, 9. satır, \`ozet\` işlevi. Onun da üstünde bu işlevi kimin çağırdığı yazıyor. Python 3.11 ve sonrası kod satırlarının altına \`^^^^\` gibi işaretler de koyar. Yığın izini sonraki derste ayrıntılı okuyacaksın.

Bu uygulamada kodun bir dosyada durmadığı için dosya adı yerine \`<exec>\` görürsün ve kod satırının kendisi yazılmaz. Satır numarası doğrudur.

### Sık iletiler ve ilk sorular

| İleti | İlk soru |
|---|---|
| \`name 'x' is not defined\` | Yazım yanlışı mı, tanım daha mı aşağıda? |
| \`unsupported operand type(s) for +: 'int' and 'str'\` | Hangisi metin, nerede çevrilmeliydi? |
| \`list index out of range\` | Liste boş mu, sayma 0'dan mı başlıyor? |
| \`KeyError: 'ad'\` | Sözlüğün gerçek anahtarları neler? |
| \`'NoneType' object has no attribute ...\` | Hangi işlev değer döndürmedi? |
| \`expected an indented block\` | İki noktadan sonraki satır girintili mi? |

Yeni Python sürümleri yakın bir ad bulursa "Did you mean" ile önerir. Öneri bir tahmindir, doğru olduğunu sen denetlersin.

### Gösterilen satır ve asıl neden

Üç durumda ileti seni nedenin yanına değil, sonucuna götürür.

1. **Sözdizimi:** Kapanmayan parantez ancak devam edilemeyen yerde fark edilir. Satır doğruysa bir öncekine bak.
2. **Taşınan değer:** \`None\` döndüren işlev hata vermez. Sonucu kullanan satır verir.
3. **Yanlış tür:** Dosyadan metin gelen sayı on işlev boyunca sorunsuz taşınır, ilk toplamada patlar.

Bu yüzden "bu satırı nasıl susturayım" yerine "bu değer buraya nasıl geldi" diye sor. Değeri görmek için \`print(repr(x), type(x))\` yaz. \`repr\` tırnakları ve görünmeyen boşlukları gösterir. \`12\` ile \`'12 '\` ancak böyle ayrılır.

### İletiyi arama

İletiyi aratacaksan tür ve genel cümleyi al, kendi dosya adını ve değerlerini çıkar. Parola, adres veya müşteri verisi içeren iletiyi hiçbir siteye yapıştırma. Bulduğun yanıtı da neden işe yaradığını anlamadan kopyalama.`,Örnekler:`İlk örnek bir çalışma hatasını olduğu gibi gösterir.

\`\`\`python calistir
def ozet(satirlar):
    toplam = 0
    for satir in satirlar:
        ad, alan = satir.split(";")
        toplam += int(alan)
    return toplam

print(ozet(["kalem;12", "defter;30"]))
print(ozet(["kalem;12", "silgi;12,5"]))
\`\`\`
\`\`\`cikti
42

Traceback (most recent call last):
  File "<exec>", line 9, in <module>
  File "<exec>", line 5, in ozet
ValueError: invalid literal for int() with base 10: '12,5'
\`\`\`

**Satır satır**

- İlk çağrı 42 verdi. Kodun çalışması her girdide çalışacağını göstermez.
- Son satır türü ve değeri verir: \`int\`, \`'12,5'\` metnini çeviremedi.
- \`line 5, in ozet\` hatanın görüldüğü yerdir. \`line 9, in <module>\` onu çağıran satırdır. \`<module>\` dosyanın en üst düzeyi demektir.
- Sorunlu olan 5. satır değil, veridir. Çözüm bir karardır: virgülü kabul edip kuruşa mı çevireceksin, yoksa satırı bozuk mu sayacaksın?

İkinci örnek hiçbir ileti vermeyen bir hatayı beklenen değerle yakalar.

\`\`\`python calistir
def ortalama(sayilar):
    toplam = 0
    for i in range(1, len(sayilar)):
        toplam += sayilar[i]
    return toplam / len(sayilar)

for girdi, beklenen in [([0, 10, 20], 10), ([10, 20, 30], 20), ([7], 7)]:
    gelen = ortalama(girdi)
    print("tamam " if gelen == beklenen else "YANLIŞ", girdi, "beklenen", beklenen, "gelen", gelen)
\`\`\`
\`\`\`cikti
tamam  [0, 10, 20] beklenen 10 gelen 10.0
YANLIŞ [10, 20, 30] beklenen 20 gelen 16.666666666666668
YANLIŞ [7] beklenen 7 gelen 0.0
\`\`\`

**Satır satır**

- \`range(1, ...)\` ilk öğeyi atlar, çünkü sıra numarası 0'dan başlar.
- İlk sınama yanlışlıkla geçti. Atlanan öğe 0 olduğu için toplam değişmedi. Tek bir sınama bu yüzden yetmez.
- İkinci sınamada fark, atlanan 10'un üçte biridir. Farkın kendisi ipucudur.
- \`[7]\` en küçük girdidir ve hatayı en açık biçimde gösterir. Düzeltme \`for sayi in sayilar:\` yazmaktır.`,"Sık yapılan hatalar":'- **İletiyi okumadan kodu değiştirmek.** Düzeltme: Önce son satırı kendi cümlenle söyle, sonra düzenle.\n- **İletiyi susturmak.** `try: ... except: pass` lambayı söker. Düzeltme: Değerin nereden geldiğini bul.\n- **Aynı anda birkaç şeyi değiştirmek.** Hangisinin işe yaradığını bilemezsin. Düzeltme: Bir değişiklik, bir çalıştırma.\n- **Beklenen değeri sonucu gördükten sonra belirlemek.** Göz gördüğünü doğru sayar. Düzeltme: Önce yaz, sonra çalıştır.\n- **`print(x)` ile yetinmek.** `12` ile `"12"` aynı görünür. Düzeltme: `print(repr(x), type(x))`.',Özet:`- Sözdizimi hatası başlatmaz, çalışma hatası durdurur, mantık hatası sessizce yanıltır.
- İletiyi alttan yukarı oku: ne, nerede, hangi değerle.
- Gösterilen satır belirtidir, neden daha önce olabilir.
- Mantık hatasını önceden yazılmış beklenen değer yakalar.
- Her seferinde tek şeyi değiştir.`},y={id:e,baslik:t,sure:35,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};