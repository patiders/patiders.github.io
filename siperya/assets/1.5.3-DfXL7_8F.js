var e=`1.5.3`,t=`İşlevler ve kapsam`,n=40,r=[`1.5.2`],i=[`Parametre alan ve değer döndüren bir işlev yazabilirsin`,"`return` ile `print` arasındaki farkı açıklayabilirsin",`Bir adın hangi kapsamda arandığını söyleyebilirsin`,`Değişebilir varsayılan değer tuzağını tanıyıp düzeltebilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-E`,l=`ajan-inceleyici-6`,u=`2026-12-23`,d={tur:`karsilastirma`,baslik:`Yazdırmak ve döndürmek`,sol:{baslik:`print ile`,metin:`Değeri insan görür. Çağıran kod eline None alır.`,kod:`def topla(a, b):
    print(a + b)

x = topla(2, 3)   # x: None`},sag:{baslik:`return ile`,metin:`Değeri çağıran kod alır, saklar ve sınar.`,kod:`def topla(a, b):
    return a + b

x = topla(2, 3)   # x: 5`}},f=[{yonerge:"`def kare(n): return n * n` tanımlandı. `kare(kare(2))` kaç verir?",ipucu:`Önce içteki çağrıyı hesapla, sonucunu dıştakine ver.`,cevaplar:[`16`,`on altı`],aciklama:`İçteki çağrı 4 döndürür, dıştaki 4'ün karesini alır.`},{yonerge:"`return` satırı olmayan bir işlev ne döndürür?",ipucu:`"Değer yok" anlamına gelen özel değer.`,cevaplar:[`None`],aciklama:"`return` yazılmazsa Python işlevin sonunda `None` döndürür."},{yonerge:'`def selam(ad, isaret="!"): return ad + isaret` için `selam("Ece")` ne döndürür?',ipucu:`Verilmeyen parametre varsayılan değerini kullanır.`,cevaplar:[`Ece!`,`"Ece!"`,`'Ece!'`],aciklama:"`isaret` verilmediği için `!` kullanıldı."},{yonerge:"İşlev dışında `x = 1` var. İşlevin içinde `x = 2` yazıp işlevi çağırdın. Sonra dışarıda `print(x)` ne yazar?",ipucu:`İşlev içindeki atama yeni bir yerel ad oluşturur.`,cevaplar:[`1`,`bir`],aciklama:"İçerideki `x` ayrı bir addır ve işlev bitince kaybolur. Dıştaki `x` değişmedi."}],p={dil:`python`,yonerge:'Destek ekranında müşteri numarasının yalnız son birkaç karakteri görünecek. `maskele(metin, acik=4)` işlevini yaz:\n\n- Son `acik` karakter dışındaki her karakter `*` olsun: `maskele("5501234567")` sonucu `******4567`.\n- `acik` 0 ise hepsi `*` olsun.\n- Metin `acik` kadar veya daha kısaysa hiçbir şey açığa çıkmasın, hepsi `*` olsun.\n\nİşlev sonucu **döndürsün**.',baslangic:`def maskele(metin, acik=4):
    print("*" * (len(metin) - acik) + metin[-acik:])

maskele("5501234567")`,cozum:`def maskele(metin, acik=4):
    """Son \`acik\` karakter dışında her şeyi yıldızla gizler."""
    if acik <= 0 or len(metin) <= acik:
        return "*" * len(metin)
    gizli = len(metin) - acik
    return "*" * gizli + metin[gizli:]

print(maskele("5501234567"))`,sinama:`gelen = maskele("5501234567")
assert gelen is not None, "İşlev None döndürdü. print yerine return kullan."
for (m, a), b in [(("5501234567", 4), "******4567"), (("5501234567", 0), "**********"), (("123", 4), "***"), (("1234", 4), "****"), (("12345", 4), "*2345"), (("", 4), ""), (("abcdef", 2), "****ef")]:
    gelen = maskele(m, a)
    assert gelen == b, f"maskele({m!r}, {a}) için {b!r} bekleniyordu, {gelen!r} geldi."
assert maskele("5501234567") == "******4567", "acik verilmediğinde 4 kabul edilmeli."`,ipuclari:["`print` yerine `return` yaz, yoksa çağıran kod sonucu alamaz.","`metin[-0:]` bütün metni verir, çünkü -0 ile 0 aynıdır. `acik` 0 durumunu baştan ayır.",'Kısa metin için önce uzunluğu denetle ve `"*" * len(metin)` döndür.'],aciklama:`Sıfır ve kısa metin sınırdaki durumlardır. Denetlenmezse maskeleme tam tersini yapıp her şeyi gösterir. Gizleme yapan kodda belirsiz durumda gizli tarafta kal.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:"`def` ile bir işlev tanımladığında gövdesi ne zaman çalışır?",secenekler:[{metin:`Tanım satırına gelindiğinde bir kez`,aciklama:`Tanım yalnız işlevi bir ada bağlar. Gövde beklemede kalır.`},{metin:`Program biterken`,aciklama:`Hiç çağrılmayan işlevin gövdesi hiçbir zaman çalışmaz.`},{metin:`Her çağrıldığında`,dogru:!0,aciklama:"`islev()` yazımındaki parantez çağrıdır. Her çağrı gövdeyi baştan çalıştırır."}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:'`x = print("a")` satırından sonra `x` değişkeninin değeri nedir?',cevaplar:[`None`],aciklama:"`print` ekrana yazar ama değer döndürmez, bu yüzden `x` `None` olur."},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:`Neden hata alınıyor?`,metin:`sayac = 0
def artir():
    sayac = sayac + 1
artir()

UnboundLocalError: cannot access local variable 'sayac'
where it is not associated with a value`,secenekler:[{metin:`sayac içeride atandığı için yerel sayılıyor`,dogru:!0,aciklama:"Python bir işlevde atanan adı bütün gövdede yerel kabul eder. Sağdaki `sayac` dıştakine bakmaz."},{metin:`İşlevler dıştaki değişkenleri hiçbir koşulda okuyamaz`,aciklama:`Yalnız okuyan bir işlev dıştaki adı görebilir. Sorun aynı adın içeride atanması.`},{metin:`sayac sıfır olduğu için toplanamaz`,aciklama:`0 + 1 olağan bir toplamadır. İleti değerin hiç bağlanmadığını söylüyor.`}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:"`def baglan(adres, guvenli=True)` işlevini güvenli olmayan kipte çağırmanın en okunur yolu hangisi?",secenekler:[{metin:`baglan("a.lab", False)`,aciklama:"Çalışır, ama okuyan `False` değerinin neyi kapattığını tanıma bakmadan anlayamaz."},{metin:`baglan("a.lab", guvenli=False)`,dogru:!0,aciklama:`Adıyla verilen argüman niyeti gösterir. Güvenliği azaltan bir seçim kodda açıkça görünmelidir.`},{metin:`baglan(guvenli=False, "a.lab")`,aciklama:"Adsız argüman adlı argümandan sonra gelemez, `SyntaxError` oluşur."}]},{id:`s5`,zorluk:`zor`,tur:`hata`,soru:"İkinci çağrı neden `['a', 'b']` döndürüyor?",metin:`def ekle(oge, liste=[]):
    liste.append(oge)
    return liste

print(ekle("a"))   # ['a']
print(ekle("b"))   # ['a', 'b']`,secenekler:[{metin:`append eski listelerin hepsini birleştirir`,aciklama:"`append` tek bir listeye tek bir öğe ekler."},{metin:`return listeyi genel değişkene çevirir`,aciklama:"`return` kapsamı değiştirmez, yalnız değeri verir."},{metin:`print çağrıları arasında liste temizlenmeliydi`,aciklama:`Belirti böyle görünür ama asıl neden listenin neden ortak olduğudur.`},{metin:`Varsayılan liste bir kez oluşur ve paylaşılır`,dogru:!0,aciklama:"Çözüm: varsayılanı `None` yap, gövdede `if liste is None: liste = []` yaz."}]},{id:`s6`,zorluk:`orta`,tur:`kod`,soru:`Paylaşılan varsayılanı düzelt.`,dil:`python`,yonerge:"`olay_ekle(olay, kayitlar=None)` verilen listeye olayı ekleyip listeyi döndürsün. Liste verilmezse her çağrıda **yeni** bir liste kullansın.",baslangic:`def olay_ekle(olay, kayitlar=[]):
    kayitlar.append(olay)
    return kayitlar

print(olay_ekle("giris"))
print(olay_ekle("cikis"))`,cozum:`def olay_ekle(olay, kayitlar=None):
    if kayitlar is None:
        kayitlar = []
    kayitlar.append(olay)
    return kayitlar

print(olay_ekle("giris"))
print(olay_ekle("cikis"))`,sinama:`a = olay_ekle("x")
b = olay_ekle("y")
assert a == ["x"] and b == ["y"], f"Çağrılar listeyi paylaşıyor: {a}, {b}"
ortak = []
olay_ekle("z", ortak)
assert ortak == ["z"], "Verilen boş listeye de ekleme yapılmalı. \`if not kayitlar\` boş listeyi de yenisiyle değiştirir."`,ipuclari:["Varsayılanı `None` yap ve yeni listeyi gövdede oluştur.","`is None` ile denetle. Boş liste de yanlış sayıldığı için `not kayitlar` yetmez."],aciklama:`Gövde her çağrıda çalıştığı için liste her seferinde yeniden oluşur.`}],h=[{on:"`return` ile `print` farkı nedir?",arka:"`return` değeri çağıran koda verir ve işlevi bitirir. `print` yalnız ekrana yazar."},{on:`Parametre ile argüman farkı nedir?`,arka:`Parametre tanımdaki addır, argüman çağrıda verilen değerdir.`},{on:`Python bir adı hangi sırayla arar?`,arka:`Yerel, dıştaki işlev, modül (genel), yerleşik.`},{on:`Varsayılan değer ne zaman hesaplanır?`,arka:`Tanım çalıştığında bir kez. Bu yüzden liste veya sözlük varsayılan yapılmaz.`},{on:`Saf işlev nedir?`,arka:`Yalnız argümanlarına bakan, dışarıyı değiştirmeyen işlev. Aynı girdi hep aynı sonucu verir, sınaması kolaydır.`}],g=[{terim:`İşlev`,en:`function`,tanim:`Ad verilmiş, çağrıldığında çalışan ve değer döndürebilen kod bloğu.`},{terim:`Parametre`,en:`parameter`,tanim:`İşlev tanımında, gelecek değeri karşılayan ad.`},{terim:`Kapsam`,en:`scope`,tanim:`Bir adın geçerli olduğu kod bölgesi.`},{terim:`Yan etki`,en:`side effect`,tanim:`İşlevin değer döndürmek dışında dışarıda yaptığı değişiklik: dosyaya yazmak, listeyi değiştirmek gibi.`}],_=[{ad:`Python eğitimi: Varsayılan argüman değerleri`,url:`https://docs.python.org/3/tutorial/controlflow.html#default-argument-values`},{ad:`Python başvurusu: Adlandırma ve bağlama`,url:`https://docs.python.org/3/reference/executionmodel.html#naming-and-binding`},{ad:`Python SSS: Varsayılan değerler neden paylaşılır`,url:`https://docs.python.org/3/faq/programming.html#why-are-default-values-shared-between-objects`}],v={Sezgi:`Mahalledeki terziyi düşün. Kumaşı ve ölçüyü verirsin, birkaç gün sonra pantolonu alırsın. İçeride hangi makineyi kullandığını bilmen gerekmez. Terzinin masasındaki makaslar senin evine karışmaz, senin çekmecendekiler de onun masasına. Aynı terziye başka bir kumaş verirsen başka bir pantolon alırsın.

**İşlev** de böyledir. Girdiyi verirsin, sonucu alırsın. İçerideki geçici adlar içeride kalır. Bu kapalılığa **kapsam** denir. Bir kez doğru yazılan işlev yüz yerde kullanılır. Hata bulunursa tek yerde düzeltilir.

Benzetmenin sınırı: Terziye verdiğin kumaş artık sende değildir. İşleve verdiğin liste ise ortaktır. İşlev listeyi içeride değiştirirse değişikliği dışarıda da görürsün. Bu dersin tuzaklarından biri buradan çıkar.`,"Teknik anlatım":'### Tanım ve çağrı\n\n```\ndef alan(en, boy):\n    """Dikdörtgenin alanını döndürür."""\n    return en * boy\n```\n\n`def` işlevi oluşturur ve `alan` adına bağlar. Gövde henüz çalışmaz. `alan(3, 4)` yazınca `en` 3\'e, `boy` 4\'e bağlanır, gövde çalışır, `return` sonucu geri verir. Tanımdaki adlara **parametre**, çağrıda verdiğin değerlere **argüman** denir.\n\nÜç tırnaklı ilk satır belge metnidir (docstring). `help(alan)` onu gösterir. İşlevin ne yaptığını, ne aldığını ve ne döndürdüğünü yaz.\n\n### return ve print\n\n`return` iki iş yapar: değeri çağıran koda verir ve işlevi o anda bitirir. Altındaki satırlar çalışmaz. `print` ise yalnız ekrana yazar. Yazdırılan değeri program kullanamaz, saklayamaz, sınayamaz. `return` yoksa işlev `None` döndürür.\n\nKural olarak hesaplayan işlev döndürsün, ekrana yazma işini çağıran yapsın. Böylece aynı işlevi hem ekranda, hem dosyada, hem sınamada kullanırsın.\n\n### Argüman verme yolları\n\nArgümanlar sırayla veya adıyla verilir: `alan(3, 4)`, `alan(boy=4, en=3)`. Parametreye varsayılan değer koyarsan çağıran onu atlayabilir: `def baglan(adres, sure=10)`. Varsayılanı olan parametreler sona yazılır. Doğru/yanlış alan parametreleri adıyla vermek kodu okunur kılar.\n\nGüvenliği etkileyen bir seçeneğin varsayılanı güvenli taraf olmalıdır. Çoğu kişi varsayılanı değiştirmez.\n\n### Kapsam\n\nİşlevin içinde atanan ad **yereldir** (local). Çağrı başlayınca oluşur, bitince kaybolur. Python bir adı okurken dört yere sırayla bakar:\n\n1. Yerel: bu çağrının kendi adları\n2. Dıştaki işlev: iç içe tanımda bir üst işlev\n3. Genel (global): dosyanın en üst düzeyi\n4. Yerleşik: `print`, `len` gibi hazır adlar\n\nOkuma dışarı doğru gider, **atama** gitmez. Gövdede bir ada atama varsa Python o adı bütün gövdede yerel sayar. Dışarıdaki `sayac` değişkenini içeride `sayac = sayac + 1` ile artırmaya çalışmak bu yüzden `UnboundLocalError` verir. Çözüm genellikle `global` yazmak değildir. Değeri parametre olarak al, yenisini döndür. Böyle bir işlev kendi başına sınanabilir.\n\n### Değişebilir varsayılan tuzağı\n\nVarsayılan değer her çağrıda değil, `def` satırı çalıştığında **bir kez** hesaplanır. Sayı ve metin için fark etmez, çünkü onlar değiştirilemez. Liste ve sözlük değiştirilebilir. Varsayılanı `[]` olan bir işlev, önceki çağrılardan kalan öğeleri taşır. Bir web uygulamasında bu, bir kullanıcının verisinin öbürüne görünmesi demektir. Doğru kalıp şudur: varsayılanı `None` yap, gövdede yeni liste oluştur.\n\n### Tür ipuçları\n\n`def alan(en: float, boy: float) -> float:` yazımı beklenen türleri belgeler. Python çalışırken bunları denetlemez, düzenleyiciler ve denetim araçları kullanır. Yanlış türle çağrıldığında hata almak istiyorsan denetimi kendin yazarsın.',Örnekler:`İlk örnek hesaplama ile yazdırmayı ayırır.

\`\`\`python calistir
def ortalama(notlar):
    """Notların ortalamasını döndürür, liste boşsa None döndürür."""
    if not notlar:
        return None
    return sum(notlar) / len(notlar)

def durum(ort, gecme=50):
    if ort is None:
        return "not yok"
    return "geçti" if ort >= gecme else "kaldı"

print(ortalama([70, 50, 90]))
print(durum(ortalama([70, 50, 90])))
print(durum(ortalama([40, 58]), gecme=45))
print(durum(ortalama([])))
\`\`\`
\`\`\`cikti
70.0
geçti
geçti
not yok
\`\`\`

**Satır satır**

- Boş listede \`return None\` işlevi hemen bitirir. Alttaki bölme çalışmaz, sıfıra bölme hatası oluşmaz.
- \`durum\` ortalamayı hesaplamaz, hazır alır. İki işlev ayrı ayrı sınanabilir.
- \`"geçti" if ... else "kaldı"\` tek satırlık seçimdir. Kısa durumlarda kullan.
- \`gecme=45\` varsayılanı yalnız bu çağrı için değiştirir.

İkinci örnek kapsamı gösterir.

\`\`\`python calistir
mesaj = "dışarıdaki"

def oku():
    return mesaj

def ata():
    mesaj = "içerideki"
    return mesaj

def degistir(liste):
    liste.append("yeni")

print(oku())
print(ata())
print(mesaj)
kayitlar = ["ilk"]
degistir(kayitlar)
print(kayitlar)
\`\`\`
\`\`\`cikti
dışarıdaki
içerideki
dışarıdaki
['ilk', 'yeni']
\`\`\`

**Satır satır**

- \`oku\` içinde \`mesaj\` atanmıyor, yalnız okunuyor. Python dışarıya bakıp genel adı bulur.
- \`ata\` kendi yerel \`mesaj\` adını oluşturur. Aynı yazılan iki ayrı addır.
- Üçüncü \`print\`, dıştaki \`mesaj\` değerinin değişmediğini kanıtlar.
- \`degistir\` listeye yeni bir ad atamadı, **aynı** listenin içini değiştirdi. Bu yüzden etki dışarıda görünür. Buna yan etki denir.`,"Sık yapılan hatalar":"- **Parantezi unutmak.** `sonuc = ortalama` çağrı değildir, işlevin kendisini `sonuc` adına bağlar. Düzeltme: `ortalama(notlar)`.\n- **`return` yerine `print` yazmak.** Ekranda doğru sayı görünür, ama değişkene `None` düşer. Düzeltme: Hesaplayan işlev döndürsün.\n- **`return` satırını döngünün içine koymak.** İlk turda işlev biter. Düzeltme: Girintiyi denetle, döngü bitince dönmesi gerekeni dışarı al.\n- **Varsayılan olarak `[]` veya `{}` yazmak.** Çağrılar aynı nesneyi paylaşır. Düzeltme: `None` ve gövdede yeni nesne.\n- **Her şeyi genel değişkende tutmak.** Hangi satırın değiştirdiğini bulmak zorlaşır. Düzeltme: Girdiyi parametreyle al, sonucu döndür.",Özet:"- `def` işlevi tanımlar, parantez onu çağırır.\n- `return` değeri çağırana verir ve işlevi bitirir. Yazılmazsa sonuç `None` olur.\n- İşlev içinde atanan adlar yereldir ve çağrı bitince kaybolur.\n- Verilen liste içeride değiştirilirse değişiklik dışarıda da görülür.\n- Varsayılan değer bir kez hesaplanır, değişebilir nesne kullanma.\n- Hesaplamayı yazdırmadan ayırırsan işlevi sınayabilirsin."},y={id:e,baslik:t,sure:40,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};