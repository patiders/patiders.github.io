var e=`0.2.6`,t=`Mantık kapıları ve Boole mantığı`,n=35,r=[`0.2.1`],i=[`VE, VEYA, DEĞİL ve ÖZEL VEYA işlemlerinin doğruluk tablolarını yazabilirsin`,`Gündelik bir kuralı Boole ifadesine çevirebilirsin`,`Karmaşık bir koşulu De Morgan kuralıyla sadeleştirebilirsin`,`Kapıların bir araya gelip nasıl toplama yaptığını açıklayabilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-A`,l=`ajan-inceleyici-4`,u=`2026-12-22`,d={tur:`karsilastirma`,baslik:`Aynı iki düğme, iki farklı bağlantı`,sol:{baslik:`Art arda bağlı: VE`,metin:`Lamba yalnız iki düğmeye de basılınca yanar. Tek düğme yetmez.`,kod:`0 VE 0 = 0
0 VE 1 = 0
1 VE 0 = 0
1 VE 1 = 1`},sag:{baslik:`Yan yana bağlı: VEYA`,metin:`Akımın iki yolu vardır. Düğmelerden biri bile yeterlidir.`,kod:`0 VEYA 0 = 0
0 VEYA 1 = 1
1 VEYA 0 = 1
1 VEYA 1 = 1`}},f=[{yonerge:"`1 VE 0` işleminin sonucu nedir?",ipucu:`VE, yalnız iki taraf da 1 ise 1 verir.`,cevaplar:[`0`,`sıfır`,`yanlış`],aciklama:`Bir taraf 0 olduğu için sonuç 0.`},{yonerge:"`1 VEYA 0` işleminin sonucu nedir?",ipucu:`En az birinin 1 olması yeter.`,cevaplar:[`1`,`bir`,`doğru`],aciklama:`Sol taraf 1 olduğu için sonuç 1.`},{yonerge:"Şimdi birleştir: `(1 VE 0) VEYA (DEĞİL 0)` kaçtır?",ipucu:`Önce parantezlerin içini hesapla. DEĞİL 0 = 1.`,cevaplar:[`1`,`bir`,`doğru`],aciklama:`(1 VE 0) = 0, (DEĞİL 0) = 1. 0 VEYA 1 = 1.`},{yonerge:`Üç girişli bir devrenin doğruluk tablosunda kaç satır olur?`,ipucu:`Her giriş iki değer alır. İkili sayılar dersindeki 2ⁿ kuralını kullan.`,cevaplar:[`8`,`sekiz`,`2^3`],aciklama:`2 × 2 × 2 = 8 farklı giriş birleşimi vardır.`}],p={dil:`python`,yonerge:"Bir ev alarmının kuralı şu: **Kapı açıksa ve sistem kuruluysa çal. Ama bakım modu açıksa hiçbir zaman çalma.** Şu anki program yalnız kapıya bakıyor; ev sahibi evdeyken de çalıyor.\n\n`return kapi_acik` satırını kuralın tamamını anlatacak biçimde değiştir. Python'da VE `and`, VEYA `or`, DEĞİL `not` diye yazılır. Alttaki üç `print` satırı programını denemen içindir; `True` doğru, `False` yanlış demektir.",baslangic:`def alarm_calsin(kapi_acik, sistem_kurulu, bakim_modu):
    return kapi_acik

print(alarm_calsin(True, True, False))
print(alarm_calsin(True, False, False))
print(alarm_calsin(True, True, True))`,cozum:`def alarm_calsin(kapi_acik, sistem_kurulu, bakim_modu):
    return kapi_acik and sistem_kurulu and not bakim_modu

print(alarm_calsin(True, True, False))
print(alarm_calsin(True, False, False))
print(alarm_calsin(True, True, True))`,sinama:`for k in (False, True):
    for s in (False, True):
        for b in (False, True):
            beklenen = k and s and not b
            gelen = bool(alarm_calsin(k, s, b))
            assert gelen == beklenen, f"kapı açık={k}, sistem kurulu={s}, bakım={b} iken sonuç {beklenen} olmalı, {gelen} geldi."`,ipuclari:[`Kuralda üç koşul var ve hepsi birden sağlanmalı. Hangi sözcük "hepsi birden" demek?`,'"Bakım modu açık değilse" koşulunu `not bakim_modu` ile yazarsın.',"`return kapi_acik and sistem_kurulu and not bakim_modu`"],aciklama:`Sınama sekiz birleşimin tamamını dener. Alarm yalnız birinde çalmalıdır; kapı açık, sistem kurulu, bakım kapalı. Bütün birleşimleri denemek, güvenlik kurallarını sınamanın da temel yoludur.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Hangi işlem yalnız iki giriş birbirinden farklıyken 1 verir?`,secenekler:[{metin:`ÖZEL VEYA (XOR)`,dogru:!0,aciklama:`0-1 ve 1-0 için 1, 0-0 ve 1-1 için 0 verir.`},{metin:`VEYA (OR)`,aciklama:`VEYA, iki giriş de 1 iken de 1 verir.`},{metin:`VE (AND)`,aciklama:`VE yalnız ikisi de 1 iken 1 verir; o durumda girişler aynıdır.`},{metin:`DEĞİL (NOT)`,aciklama:`DEĞİL tek giriş alır, karşılaştırma yapmaz.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`DEĞİL kapısına 1 girerse çıkış kaç olur?`,cevaplar:[`0`,`sıfır`],aciklama:`DEĞİL kapısı girişi tersine çevirir.`},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:`"18 yaşından büyük ve bileti olan" kişileri alan kapıda Ece 20 yaşında ve biletsiz. Kural ne verir?`,secenekler:[{metin:`Girer, çünkü iki koşuldan biri sağlanıyor`,aciklama:`Bir koşulun yetmesi VEYA kuralıdır. Burada ve deniyor.`},{metin:`Giremez, çünkü iki koşul da gerekli`,dogru:!0,aciklama:`Doğru VE yanlış = yanlış.`},{metin:`Kural bu durumu tanımlamıyor`,aciklama:`Doğruluk tablosu her birleşimi kapsar; bu birleşimin sonucu yanlıştır.`}]},{id:`s4`,zorluk:`orta`,tur:`hata`,soru:`Aşağıdaki kural, yalnız yönetici olan **ve** kilitli olmayan hesapları içeri almalıydı. Kilitli bir yönetici de içeri girebiliyor. Hata nerede?`,metin:`if yonetici or not kilitli:
    print("içeri al")`,secenekler:[{metin:"`not` yanlış yerde; `yonetici` sözcüğünün önünde olmalı",aciklama:`O zaman yönetici olmayanlar aranırdı. Kilitli olmama koşulu doğru yazılmış.`},{metin:"`print` yerine başka komut gerekli",aciklama:`Sorun ne yapıldığında değil, ne zaman yapıldığında.`},{metin:"`or` yerine `and` olmalı",dogru:!0,aciklama:"`or` ile tek koşul yetiyor. Kilitli yönetici, ilk koşulu sağladığı için geçiyor."},{metin:`Hata yok, kural istenen gibi çalışıyor`,aciklama:`Kilitli yönetici için True or False = True. İstenen sonuç bu değildi.`}]},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:"`not (yağmurlu or soğuk)` ifadesi hangisiyle aynıdır?",secenekler:[{metin:"`not yağmurlu or not soğuk`",aciklama:`Yalnız biri gerçekleşmediğinde de doğru olurdu. Yağmurlu ama sıcak bir günde yanlış sonuç verir.`},{metin:"`yağmurlu and soğuk`",aciklama:`Bu, iki kötü durumun birlikte olmasıdır; aradığımızın neredeyse tersi.`},{metin:"`not yağmurlu or soğuk`",aciklama:`Değilleme yalnız ilk terime uygulanmış.`},{metin:"`not yağmurlu and not soğuk`",dogru:!0,aciklama:`De Morgan kuralı: parantez dağılırken her terim tersine döner ve VEYA, VE olur.`}]},{id:`s6`,zorluk:`zor`,tur:`bosluk`,soru:"`1100` ile `1010` bitlerine sırayla ÖZEL VEYA (XOR) uygulanırsa sonuç ne olur? (Dört bit yaz)",cevaplar:[`0110`,`110`,`0b0110`],aciklama:`Alt alta bak, farklı olan yere 1 yaz. 1-1 aynı, 1-0 farklı, 0-1 farklı, 0-0 aynı. Sonuç 0110.`}],h=[{on:`VE (AND) ne zaman 1 verir?`,arka:`Yalnız bütün girişler 1 ise.`},{on:`VEYA (OR) ne zaman 0 verir?`,arka:`Yalnız bütün girişler 0 ise.`},{on:`ÖZEL VEYA (XOR) ne zaman 1 verir?`,arka:`İki giriş birbirinden farklıysa.`},{on:"`not (A and B)` neye eşittir?",arka:"`not A or not B` (De Morgan kuralı)."},{on:`n girişli doğruluk tablosu kaç satırdır?`,arka:`2ⁿ.`}],g=[{terim:`Mantık kapısı`,en:`logic gate`,tanim:`Bir veya daha çok bit alıp kurala göre tek bit üreten devre.`},{terim:`Doğruluk tablosu`,en:`truth table`,tanim:`Bütün giriş birleşimlerini ve her birinin sonucunu gösteren tablo.`},{terim:`Boole değeri`,en:`boolean`,tanim:`Yalnız doğru veya yanlış olabilen değer.`},{terim:`Maske`,en:`bitmask`,tanim:`Bir sayının belirli bitlerini seçmek için kullanılan bit kalıbı.`}],_=[{ad:`Python belgeleri: Boole işlemleri ve bit düzeyi işlemler`,url:`https://docs.python.org/3/builtins/stdtypes.html`},{ad:`Python belgeleri: İfadeler (Boole işlemlerinin değerlendirilmesi)`,url:`https://docs.python.org/3/reference/expressions.html`},{ad:`MDN: Bit düzeyinde ÖZEL VEYA`,url:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_XOR`},{ad:`Stanford Felsefe Ansiklopedisi: George Boole`,url:`https://plato.stanford.edu/entries/boole/`}],v={Sezgi:`Çamaşır makinesi ancak kapağı kapalıysa **ve** başlat düğmesine basılmışsa çalışır. Evin zili ön kapıdaki düğmeye **veya** arka kapıdaki düğmeye basılınca çalar. Buzdolabının ışığı kapı kapalı **değilse** yanar. Her gün farkında olmadan bu üç sözcükle karar veriyorsun: ve, veya, değil.

Bilgisayarın yaptığı her şey, bu üç basit kararın çok sayıda ve çok hızlı birleştirilmesidir. İki sayıyı toplamak da, bir parolanın doğru olup olmadığına bakmak da sonunda böyle küçük evet-hayır kararlarına iner.

Benzetmenin sınırı: Günlük dilde "veya" bulanıktır. "Çay veya kahve?" sorusuna "ikisi de" demezsin. Mantıkta ise VEYA, ikisi birden doğruyken de doğrudur. "Yalnız biri" demek istiyorsan bunun ayrı bir adı vardır: ÖZEL VEYA. Bilgisayara kural yazarken bu farkı kendin söylemen gerekir.`,"Teknik anlatım":`### Doğru ve yanlış

**Boole mantığında** her ifade ya doğru (1) ya yanlıştır (0); arada bir değer yoktur. Adını on dokuzuncu yüzyılda bu cebiri kuran matematikçi George Boole'dan alır. İkili sistemdeki bitler bu iki değeri taşımaya tam uyar.

### Temel işlemler

**Doğruluk tablosu** bir işlemin bütün olası girişlerde ne verdiğini gösterir:

| A | B | A VE B | A VEYA B | A ÖZEL VEYA B |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 |

**DEĞİL** tek giriş alır ve tersine çevirir: 0 girerse 1, 1 girerse 0 çıkar.

Akılda tutmanın kolay yolu: VE seçicidir, tek bir 0 sonucu bozar. VEYA hoşgörülüdür, tek bir 1 yeter. ÖZEL VEYA "farklı mı?" diye sorar.

### Kapıdan devreye

**Mantık kapısı**, bu işlemlerden birini yapan küçük devredir. **Transistör** denen, elektrikle açılıp kapanan çok küçük anahtarlardan kurulur. Bir işlemci milyarlarca transistör içerebilir.

VE ile DEĞİL'i birleştirince **VE DEĞİL (NAND)** kapısı elde edilir: iki giriş de 1 ise 0, yoksa 1. Bu kapının ilginç bir özelliği vardır; yalnız NAND kullanarak öteki bütün kapıları kurabilirsin. Örneğin iki girişine de aynı biti verirsen DEĞİL kapısı olur.

### Kapılar nasıl toplama yapar

İki biti toplamayı düşün:

| A | B | Elde | Toplam |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 0 |

Sütunlara dikkatle bak. "Toplam" sütunu ÖZEL VEYA'nın, "Elde" sütunu VE'nin tablosudur. Demek ki iki kapı yan yana konunca iki bit toplanır. Buna **yarım toplayıcı** denir. Bir önceki basamaktan gelen eldeyi de hesaba katan devrelerden 64 tane art arda dizersen 64 bitlik sayıları toplarsın. Aritmetik ile mantık arasındaki köprü budur.

### Programlarda koşullar

Programlama dillerinde aynı işlemler sözcükle veya işaretle yazılır:

| İşlem | Python | JavaScript |
|---|---|---|
| VE | \`and\` | \`&&\` |
| VEYA | \`or\` | \`\\|\\|\` |
| DEĞİL | \`not\` | \`!\` |

Birçok dilde **kısa devre** kuralı vardır: \`A and B\` hesaplanırken A yanlışsa B'ye hiç bakılmaz, çünkü sonuç zaten bellidir. \`A or B\` için de A doğruysa durulur.

Öncelik sırasına da dikkat et. Python'da önce \`not\`, sonra \`and\`, en son \`or\` uygulanır. \`a or b and c\`, \`a or (b and c)\` demektir. Kuralı ezberlemek yerine parantez kullan; okuyan herkes aynı şeyi anlar.

### De Morgan kuralları

Bir koşulun tersini alırken en çok burada hata yapılır:

- DEĞİL (A VE B) = (DEĞİL A) VEYA (DEĞİL B)
- DEĞİL (A VEYA B) = (DEĞİL A) VE (DEĞİL B)

"Hem kimliği hem bileti olan girer" kuralının tersi, "kimliği de bileti de olmayan giremez" **değildir**. Doğrusu "kimliği olmayan veya bileti olmayan giremez"dir. Erişim kurallarında bu karışıklık, girmemesi gerekeni içeri alan bir açığa dönüşebilir.

### Bit maskesi

Aynı işlemler bir sayının bütün bitlerine sırayla uygulanabilir. Python'da bunun işaretleri \`&\` (VE), \`|\` (VEYA) ve \`^\` (ÖZEL VEYA) biçimindedir. \`1101 & 0100\` işlemi yalnız sağdan üçüncü biti seçer: sonuç \`0100\` ise o bit açıktır. Linux dosya izinleri de böyle bitler hâlinde saklanır; okuma, yazma ve çalıştırma birer bittir. ÖZEL VEYA ise iki kez uygulanınca başa döner: \`(x ^ k) ^ k = x\`. Şifrelemede bu özellikten yararlanılır.`,Örnekler:`İlk örnek doğruluk tablosunu programa yazdırır. Böylece ezberlemek yerine denetleyebilirsin.

\`\`\`python calistir
print("A B | VE VEYA OZEL")
for a in [0, 1]:
    for b in [0, 1]:
        print(a, b, "|", a & b, " ", a | b, "  ", a ^ b)
\`\`\`
\`\`\`cikti
A B | VE VEYA OZEL
0 0 | 0   0    0
0 1 | 0   1    1
1 0 | 0   1    1
1 1 | 1   1    0
\`\`\`

**Satır satır**

- İlk \`for\` a için 0 ve 1'i dener. İçteki \`for\` her a değeri için b'nin iki değerini de dener. Toplam dört birleşim eder.
- \`a & b\` VE, \`a | b\` VEYA, \`a ^ b\` ÖZEL VEYA sonucunu verir.
- Aradaki \`" "\` yalnız sütunları hizalamak içindir.

İkinci örnek, yalnız kapı işlemleriyle toplama yapar. Programda sayıları toplamak için \`+\` kullanılmıyor.

\`\`\`python calistir
def topla(a, b):
    while b != 0:
        elde = a & b
        a = a ^ b
        b = elde << 1
        print("  toplam", format(a, "05b"), "elde", format(b, "05b"))
    return a

print("Sonuç:", topla(6, 7))
\`\`\`
\`\`\`cikti
  toplam 00001 elde 01100
  toplam 01101 elde 00000
Sonuç: 13
\`\`\`

**Satır satır**

- \`elde = a & b\` iki sayının da 1 olduğu basamakları bulur; elde oralarda doğar.
- \`a ^ b\` eldeyi saymadan toplar.
- \`elde << 1\` bitleri bir basamak sola kaydırır. Onlukta eldeyi bir sola yazmanın aynısıdır.
- \`while b != 0\` elde kalmayana kadar yineler.
- 6 = 00110, 7 = 00111. İki turda 01101, yani 13 bulundu. Donanımdaki toplayıcılar da VE ile ÖZEL VEYA kapılarından kurulur.`,"Sık yapılan hatalar":`- **VEYA'yı "yalnız biri" diye okumak.** Mantıkta ikisi birden doğruyken de doğrudur. Düzeltme: Yalnız biri isteniyorsa ÖZEL VEYA kullan.
- **Koşulun tersini alırken VE'yi değiştirmemek.** Düzeltme: De Morgan kuralını uygula, sonra birkaç örnekle sına.
- **\`x == 1 or 2\` yazmak.** Python bunu "x 1'e eşit mi, yoksa 2 mi" diye okumaz; 2 tek başına doğru sayıldığı için koşul her zaman doğru çıkar. Düzeltme: \`x == 1 or x == 2\`.
- **Yalnız beklenen durumu denemek.** Kapı açıkken alarm çalıyor diye kural doğru sayılmaz. Düzeltme: Doğruluk tablosundaki bütün satırları dene.`,Özet:`- Boole mantığında değerler yalnız doğru veya yanlıştır; bitlerle birebir uyuşur.
- VE hepsini, VEYA en az birini, ÖZEL VEYA farklı olmayı ister. DEĞİL tersine çevirir.
- ÖZEL VEYA ile VE birleşince iki bit toplanır; aritmetik mantıktan kurulur.
- De Morgan: parantez dağılınca terimler tersine döner, VE ile VEYA yer değiştirir.
- Kuralı doğrulamak için bütün giriş birleşimlerini sına.`},y={id:e,baslik:t,sure:35,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};