var e=`1.5.4`,t=`Listeler, sözlükler ve kümeler`,n=45,r=[`1.5.3`],i=[`Bir veri için liste, demet, sözlük veya küme arasında gerekçeli seçim yapabilirsin`,`Sözlükle sayma ve gruplama yapabilirsin`,`Aynı listeyi gösteren iki ad ile kopyayı ayırt edebilirsin`,`Kavrayış yazımıyla süzme ve dönüştürme yapabilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-E`,l=`ajan-inceleyici-6`,u=`2026-12-23`,d={tur:`karsilastirma`,baslik:`Aynı soruya iki yapı`,sol:{baslik:`Liste: sırayla ara`,metin:`Aranan öğe bulunana dek baştan sona bakılır. Öğe sayısı arttıkça uzar.`,kod:`["ada", "can", "ece"]
"ece" in liste   # 3 bakış`},sag:{baslik:`Sözlük: doğrudan git`,metin:`Anahtardan yer hesaplanır. Öğe sayısı arama süresini genelde değiştirmez.`,kod:`{"ada": 1, "can": 2, "ece": 3}
sozluk["ece"]   # 3`}},f=[{yonerge:"`l = [10, 20, 30, 40]` için `l[-1]` kaçtır?",ipucu:`Eksi sayılar sondan sayar.`,cevaplar:[`40`,`kırk`],aciklama:`-1 son öğe, -2 sondan ikinci öğedir.`},{yonerge:"Aynı liste için `l[1:3]` ne verir?",ipucu:`1 numaralı öğeden başla, 3 numaralı öğeyi alma. Sayma sıfırdan başlar.`,cevaplar:[`[20, 30]`,`[20,30]`,`20, 30`,`20,30`,`20 30`],aciklama:"Dilimde başlangıç dahil, bitiş hariçtir. `range` ile aynı kural."},{yonerge:'`len({"a", "b", "a"})` kaçtır?',ipucu:`Küme aynı öğeyi bir kez tutar.`,cevaplar:[`2`,`iki`],aciklama:`İkinci "a" yeni bir öğe eklemez.`},{yonerge:'`d = {"ada": 3}` sözlüğünde olmayan `"can"` anahtarı için hata almadan 0 döndüren ifadeyi yaz.',ipucu:"`get` yöntemi ikinci argüman olarak yedek değer alır.",cevaplar:[`d.get("can", 0)`,`d.get('can', 0)`,`d.get("can",0)`,`d.get('can',0)`],aciklama:'`d["can"]` ise `KeyError` verirdi. `get` yokluğun olağan olduğu yerde kullanılır.'}],p={dil:`python`,yonerge:'Giriş kayıtları `(ip, hesap)` demetlerinden oluşan bir liste hâlinde geliyor. `hesaplara_gore(kayitlar)` işlevi her IP adresini, o adresten denenen **farklı** hesapların alfabetik sıralı listesine eşleyen bir sözlük döndürsün.\n\nÖrnek: `[("192.0.2.5", "ece"), ("192.0.2.5", "ada"), ("192.0.2.5", "ece")]` için sonuç `{"192.0.2.5": ["ada", "ece"]}`.',baslangic:`def hesaplara_gore(kayitlar):
    sonuc = {}
    for ip, hesap in kayitlar:
        sonuc[ip] = [hesap]
    return sonuc

print(hesaplara_gore([("192.0.2.5", "ece"), ("192.0.2.5", "ada"), ("192.0.2.5", "ece")]))`,cozum:`def hesaplara_gore(kayitlar):
    gruplar = {}
    for ip, hesap in kayitlar:
        gruplar.setdefault(ip, set()).add(hesap)
    return {ip: sorted(hesaplar) for ip, hesaplar in gruplar.items()}

print(hesaplara_gore([("192.0.2.5", "ece"), ("192.0.2.5", "ada"), ("192.0.2.5", "ece")]))`,sinama:`assert hesaplara_gore([]) == {}, "Boş kayıtta boş sözlük bekleniyor."
k = [("192.0.2.5", "ece"), ("198.51.100.7", "can"), ("192.0.2.5", "ada"), ("192.0.2.5", "ece")]
kopya = list(k)
g = hesaplara_gore(k)
assert set(g) == {"192.0.2.5", "198.51.100.7"}, f"Anahtarlar IP adresleri olmalı: {list(g)}"
assert len(g["192.0.2.5"]) == 2, f"192.0.2.5 için 2 farklı hesap bekleniyordu, {g['192.0.2.5']} geldi."
assert g == {"192.0.2.5": ["ada", "ece"], "198.51.100.7": ["can"]}, f"Hesaplar sıralı liste olmalı: {g}"
assert k == kopya, "Gelen listeyi değiştirme."`,ipuclari:[`Başlangıç kodu her kayıtta eskisinin üstüne yazıyor. IP ilk kez görülüyorsa boş bir küme oluştur, sonra ekle.`,"`gruplar.setdefault(ip, set()).add(hesap)` ikisini bir satırda yapar.","Sonda `sorted(kume)` kümeyi sıralı listeye çevirir."],aciklama:`Küme yinelenenleri kendiliğinden eler, sözlük her IP'ye doğrudan ulaşır. "Bir adresten kaç farklı hesap denendi" sorusu parola püskürtmeyi fark etmek için de sorulur.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Öğrenci numarasından ada hızlıca ulaşmak istiyorsun. Hangi yapı uygun?`,secenekler:[{metin:`Liste`,aciklama:`Numara sıra konumu değildir, eşleşeni bulmak için listeyi gezmen gerekir.`},{metin:`Küme`,aciklama:`Küme yalnız öğeyi tutar, yanına bir değer bağlamaz.`},{metin:`Sözlük`,dogru:!0,aciklama:`Numara anahtar, ad değer olur. Anahtarla erişim öğe sayısından bağımsız denecek kadar hızlıdır.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:"`l = [5, 6, 7]` listesinin ilk öğesine hangi sıra numarasıyla ulaşırsın?",cevaplar:[`0`,`sıfır`,`l[0]`],aciklama:`Sıra numaraları sıfırdan başlar.`},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:`Yedek alındığı sanılan liste neden değişti?`,metin:`asil = [1, 2, 3]
yedek = asil
asil.append(4)
print(yedek)      # [1, 2, 3, 4]`,secenekler:[{metin:`append bütün listelere ekleme yapar`,aciklama:"`append` yalnız çağrıldığı listeyi değiştirir. Burada tek bir liste var."},{metin:`İki ad da aynı listeyi gösteriyor`,dogru:!0,aciklama:"Kopya için `asil.copy()`, `list(asil)` veya `asil[:]` yazılır."},{metin:`print her zaman en son listeyi yazar`,aciklama:"`print` kendisine verilen değeri yazar. İki ad aynı değeri gösteriyor."}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:'`d = {"a": 1}` için `d["b"]` yazmak ne yapar?',secenekler:[{metin:`KeyError verir`,dogru:!0,aciklama:"Köşeli parantezle okuma anahtarın var olmasını bekler. Yokluk olağansa `get` kullan."},{metin:`None döndürür`,aciklama:'`d.get("b")` böyle davranır, köşeli parantez davranmaz.'},{metin:`b anahtarını boş değerle ekler`,aciklama:"Bunu `defaultdict` yapar. Olağan sözlükte okuma ekleme yapmaz."}]},{id:`s5`,zorluk:`orta`,tur:`hata`,soru:`Bu satır neden hata veriyor?`,metin:`gorulen = {}
gorulen.add("ada")

AttributeError: 'dict' object has no attribute 'add'`,secenekler:[{metin:`Kümeye metin eklenemez`,aciklama:`Metinler değiştirilemez olduğu için kümeye uygundur.`},{metin:`add yerine append yazılmalı`,aciklama:"`append` listeye aittir. Sözlükte o da yoktur."},{metin:`Süslü parantez en az bir öğe ister`,aciklama:"`{}` geçerlidir ama küme değil sözlük oluşturur."},{metin:`{} boş küme değil boş sözlüktür`,dogru:!0,aciklama:'Boş küme `set()` ile kurulur. İçinde öğe varsa `{"ada"}` küme olur.'}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:"`sorted(liste)` ile `liste.sort()` arasındaki fark programı nasıl bozabilir?",secenekler:[{metin:`liste = liste.sort() yazılırsa liste None olur`,dogru:!0,aciklama:"`sort` listeyi yerinde sıralar ve `None` döndürür. `sorted` ise yeni liste döndürür, eskisine dokunmaz."},{metin:`sorted yalnız sayıları sıralar`,aciklama:`İkisi de karşılaştırılabilen her türü sıralar.`},{metin:`sort eşit öğeleri her çağrıda rastgele bir sıraya koyar`,aciklama:`Sıralama kararlıdır, eşit öğelerin sırası korunur.`}]},{id:`s7`,zorluk:`orta`,tur:`kod`,soru:`Kavrayışla süz.`,dil:`python`,yonerge:"`dis_adresler(adresler)` işlevi `192.0.2.` ile **başlamayan** adresleri, sırasını bozmadan ve yinelenenleri atarak liste hâlinde döndürsün.",baslangic:`def dis_adresler(adresler):
    return list(set(adresler))

print(dis_adresler(["203.0.113.9", "192.0.2.4", "198.51.100.7", "203.0.113.9"]))`,cozum:`def dis_adresler(adresler):
    benzersiz = dict.fromkeys(adresler)
    return [a for a in benzersiz if not a.startswith("192.0.2.")]

print(dis_adresler(["203.0.113.9", "192.0.2.4", "198.51.100.7", "203.0.113.9"]))`,sinama:`g = dis_adresler(["203.0.113.9", "192.0.2.4", "198.51.100.7", "203.0.113.9", "192.0.2.77"])
assert g == ["203.0.113.9", "198.51.100.7"], f"Beklenen sıra korunmalı ve iç adres atılmalı, {g} geldi."
assert dis_adresler([]) == []`,ipuclari:["`metin.startswith(...)` yalnız başlangıcı sınar. Başlamayanları almak için önüne `not` yaz.","Küme sırayı korumaz. `dict.fromkeys(liste)` hem yinelenenleri atar hem ilk görülme sırasını korur."],aciklama:`Sözlükler ekleme sırasını korur. Bu özellik, sırayı bozmadan yinelenen atmak için kısa bir yol verir.`}],h=[{on:`Liste ile demet (tuple) farkı nedir?`,arka:`Liste değiştirilebilir. Demet kurulduktan sonra değiştirilemez, sözlük anahtarı olabilir.`},{on:`Boş küme nasıl yazılır?`,arka:"`set()`. `{}` boş sözlüktür."},{on:"`b = a` listeyi kopyalar mı?",arka:"Hayır, aynı listeye ikinci ad verir. Kopya için `a.copy()`."},{on:`Sözlükte olmayan anahtarı hata almadan nasıl okursun?`,arka:"`d.get(anahtar, yedek)`."},{on:`Öğeleri saymanın hazır yolu nedir?`,arka:"`collections.Counter`. `most_common(n)` en sık n öğeyi verir."}],g=[{terim:`Liste`,en:`list`,tanim:`Sıralı ve değiştirilebilir öğe topluluğu.`},{terim:`Demet`,en:`tuple`,tanim:`Sıralı, kurulduktan sonra değiştirilemeyen öğe topluluğu.`},{terim:`Sözlük`,en:`dictionary`,tanim:`Anahtarları değerlere eşleyen yapı. Her anahtar bir kez bulunur.`},{terim:`Küme`,en:`set`,tanim:`Yinelenmeyen, sırasız öğe topluluğu.`},{terim:`Kavrayış`,en:`comprehension`,tanim:`Bir topluluktan süzerek veya dönüştürerek yenisini üreten tek ifadelik yazım.`}],_=[{ad:`Python eğitimi: Veri yapıları`,url:`https://docs.python.org/3/tutorial/datastructures.html`},{ad:`Python belgeleri: collections.Counter`,url:`https://docs.python.org/3/library/collections.html#collections.Counter`},{ad:`Python belgeleri: Yerleşik türler`,url:`https://docs.python.org/3/builtins/stdtypes.html`}],v={Sezgi:`Bir pazar alışverişi düşün. Kâğıda alacaklarını alt alta yazarsın: domates, peynir, ekmek. Sırası vardır, aynı şeyi iki kez yazabilirsin. Bu bir **liste**dir.

Telefon rehberinde ise sırayla gezmezsin. Adı bilirsin, numaraya doğrudan ulaşırsın. Bu bir **sözlük**tür: ad anahtar, numara değerdir. Aynı addan iki kayıt olmaz, yenisi eskisinin yerine geçer.

Konser kapısındaki "girenler" kutusunu düşün. İki kez basılan bilet ikinci kez kabul edilmez. Kutuda kimin önce girdiği değil, kimin **içeride olduğu** önemlidir. Bu bir **küme**dir.

Benzetmenin sınırı: Rehberde aradığın adı bulmak için harf sırasını izlersin. Python sözlüğü sıralama kullanmaz. Anahtardan bir sayı hesaplar ve değerin yerini oradan bulur. Bu yüzden on kayıtla on milyon kayıt arasında arama süresi pek değişmez.`,"Teknik anlatım":'### Liste\n\nKöşeli parantezle kurulur: `notlar = [70, 85, 60]`. Sıra numarası sıfırdan başlar, `notlar[0]` ilk öğedir. Eksi sayılar sondan sayar, `notlar[-1]` son öğedir. Olmayan sıraya erişmek `IndexError` verir.\n\nDilimle bir bölüm alırsın: `notlar[1:3]`. Başlangıç dahil, bitiş hariçtir ve sonuç yeni bir listedir. Dilim sınırı aşarsa hata vermez, elindekini döndürür.\n\nSık kullanılan yöntemler: `append` sona ekler, `extend` başka bir topluluğun öğelerini ekler, `pop` son öğeyi çıkarıp döndürür, `remove` ilk eşleşen değeri siler. `sort` listeyi **yerinde** sıralar ve `None` döndürür. `sorted(notlar)` ise yeni bir liste verir.\n\n### Demet\n\nYuvarlak parantezle yazılır: `konum = (41, 29)`. Kurulduktan sonra değişmez. Birlikte anlam taşıyan sabit sayıda değer için uygundur, örneğin bir IP ve hesap çifti. `ip, hesap = kayit` yazımı demeti parçalarına ayırır. İçindeki öğeler de değişmez türdense sözlük anahtarı olabilir, liste olamaz.\n\n### Sözlük\n\n`yas = {"ada": 17, "can": 16}`. `yas["ada"]` değeri okur, `yas["ece"] = 18` ekler veya değiştirir. Olmayan anahtarı köşeli parantezle okumak `KeyError` verir. `yas.get("ali", 0)` ise yedek değeri döndürür.\n\nHangisini seçeceğin bir karardır. Anahtarın olmaması bir **hata** ise köşeli parantez kullan, sorun erken görünür. Yokluk **olağan** ise `get` kullan.\n\n`for ad, y in yas.items():` anahtarla değeri birlikte gezer. Python 3.7\'den beri sözlük, öğelerin eklenme sırasını korur.\n\n### Küme\n\n`gorulen = {"ada", "can"}`. Aynı öğeyi iki kez eklemek bir şey değiştirmez. Boş küme `set()` ile kurulur, çünkü `{}` boş sözlüktür. İki kümeyi karşılaştırmak küme işleçleriyle tek satırdır:\n\n| İfade | Sonuç |\n|---|---|\n| `a & b` | İkisinde de olan |\n| `a \\| b` | En az birinde olan |\n| `a - b` | a\'da olup b\'de olmayan |\n\n"Bugün görülen ama dün görülmeyen cihazlar" sorusu `bugun - dun` ifadesidir.\n\n### Seçim tablosu\n\n| İhtiyaç | Yapı |\n|---|---|\n| Sıra önemli, yineleme olabilir | Liste |\n| Sabit sayıda ilişkili değer | Demet |\n| Anahtardan değere ulaşma | Sözlük |\n| Var mı yok mu, benzersizlik | Küme |\n\nListede `x in liste` öğeleri tek tek dener. Kümede ve sözlükte yer hesaplanır. Yüz bin satırlık bir günlükte her satır için listede arama yapmak dakikalar sürebilir, kümede saniyeden kısa sürer.\n\n### Ortak nesne ve kopya\n\n`b = a` kopya üretmez. İki ad aynı listeyi gösterir, biri üzerinden yapılan değişiklik öbüründe görünür. `a.copy()` yeni bir liste kurar, ama bu **yüzeysel** kopyadır. İç içe listelerde içteki listeler hâlâ ortaktır. Tam ayrım gerekiyorsa `copy.deepcopy` kullanılır.\n\n### Kavrayış\n\n`[n for n in notlar if n >= 50]` ifadesi "notlardan 50 ve üstünü al" demektir. Aynı yazım sözlük ve küme için de vardır: `{ad: len(ad) for ad in adlar}`. İki koşul ve iki döngü iç içe girdiyse açık bir `for` yaz. Kısa olmak okunur olmaktan önemli değildir.',Örnekler:`İlk örnek sözlükle sayma yapar, ardından aynı işi hazır araçla yineler.

\`\`\`python calistir
from collections import Counter

olaylar = ["giris", "cikis", "giris", "hata", "giris", "hata"]

sayim = {}
for olay in olaylar:
    sayim[olay] = sayim.get(olay, 0) + 1
print(sayim)

for olay, adet in sorted(sayim.items(), key=lambda cift: cift[1], reverse=True):
    print(f"{olay:<6} {adet}")

print(Counter(olaylar).most_common(1))
\`\`\`
\`\`\`cikti
{'giris': 3, 'cikis': 1, 'hata': 2}
giris  3
hata   2
cikis  1
[('giris', 3)]
\`\`\`

**Satır satır**

- \`sayim.get(olay, 0) + 1\` ilk karşılaşmada 0'dan başlar. \`get\` yerine köşeli parantez yazsaydın ilk olayda \`KeyError\` alırdın.
- \`items()\` anahtar ve değer çiftlerini verir. \`key=\` sıralamanın neye göre yapılacağını söyler. \`lambda\` tek ifadelik adsız işlevdir ve burada çiftin ikinci öğesini, yani adedi seçer.
- \`{olay:<6}\` metni altı karakterlik alana sola yaslar, sütunlar hizalanır.
- \`Counter\` bu kalıbın hazır hâlidir. \`most_common(1)\` en sık öğeyi bir liste içinde demet olarak verir.

İkinci örnek kopya ile ortak adı ve küme farkını gösterir.

\`\`\`python calistir
dun = {"kapi-1", "kapi-2", "yazici"}
bugun = {"kapi-1", "yazici", "bilinmeyen-tablet"}
print(sorted(bugun - dun))
print(sorted(dun - bugun))

a = [3, 1, 2]
b = a
c = a.copy()
a.sort()
print(a, b, c)
print(b is a, c is a)
print([n * 10 for n in a if n > 1])
\`\`\`
\`\`\`cikti
['bilinmeyen-tablet']
['kapi-2']
[1, 2, 3] [1, 2, 3] [3, 1, 2]
True False
[20, 30]
\`\`\`

**Satır satır**

- \`bugun - dun\` yeni görülen cihazı, ters yöndeki fark kaybolanı bulur. Yön değişince soru da değişir.
- Kümeler sırasızdır. Çıktının her çalıştırmada aynı olması için \`sorted\` kullandık.
- \`a.sort()\` listeyi yerinde sıraladı. \`b\` aynı liste olduğu için o da sıralı görünür, \`c\` ayrı kopya olduğu için eski hâlinde kaldı.
- \`is\` iki adın aynı nesneyi gösterip göstermediğini sorar.
- Son satır süzme (\`if\`) ve dönüştürmeyi (\`n * 10\`) birlikte yapar.`,"Sık yapılan hatalar":"- **`liste = liste.sort()` yazmak.** `sort` `None` döndürür, liste kaybolur. Düzeltme: `liste.sort()` tek başına veya `liste = sorted(liste)`.\n- **`b = a` ile yedek aldığını sanmak.** Düzeltme: `b = a.copy()`.\n- **`{}` ile küme kurmak.** Sözlük oluşur ve `add` bulunamaz. Düzeltme: `set()`.\n- **Gezerken silmek.** Listede öğe atlanır, sözlükte `RuntimeError` oluşur. Düzeltme: Kavrayışla yeni topluluk kur.\n- **Kümenin sırasına güvenmek.** Sıra tanımlı değildir. Düzeltme: Gösterirken `sorted`, sırayı korurken `dict.fromkeys` kullan.",Özet:"- Liste sıralıdır, sözlük anahtardan değere götürür, küme benzersizliği sağlar, demet değişmez.\n- Sayma ve gruplama için sözlük veya `Counter` kullan.\n- Büyük veride üyelik sorusunu kümeye sor.\n- `=` kopyalamaz, aynı nesneye ikinci ad verir.\n- Yokluk hataysa `d[k]`, olağansa `d.get(k, yedek)`."},y={id:e,baslik:t,sure:45,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};