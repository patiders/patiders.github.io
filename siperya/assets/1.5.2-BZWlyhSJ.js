var e=`1.5.2`,t=`Koşullar ve döngüler`,n=40,r=[`1.5.1`],i=["`if`, `elif` ve `else` ile programı dallandırabilirsin","`and`, `or`, `not` ile birleşik koşul yazıp sınır değerlerini sınayabilirsin","`for` ve `while` arasında gerekçeli seçim yapabilirsin",`Bir döngünün ne zaman biteceğini kod çalışmadan söyleyebilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-E`,l=`ajan-inceleyici-6`,u=`2026-12-23`,d={tur:`akis`,baslik:`Üç deneme hakkı olan giriş döngüsü`,adimlar:[{baslik:`Başla`,metin:`Kalan hak 3 olarak ayarlanır.`,kod:`kalan = 3`},{baslik:`Koşulu sına`,metin:`Hak varsa gövdeye girilir, yoksa döngü biter.`,kod:`while kalan > 0:`},{baslik:`Karar ver`,metin:`Parola doğruysa break ile hemen çıkılır.`,kod:`if dogru: break`},{baslik:`İlerle`,metin:`Yanlışsa hak bir azalır ve koşula dönülür. Bu adım unutulursa döngü bitmez.`,kod:`kalan = kalan - 1`}]},f=[{yonerge:"`yas = 18` iken `if yas > 18:` bloğu çalışır mı? evet veya hayır yaz.",ipucu:`18, 18'den büyük mü?`,cevaplar:[`hayır`,`çalışmaz`,`hayır çalışmaz`,`hayır, çalışmaz`],aciklama:"`>` eşitliği kapsamaz. 18 dahil olsun istiyorsan `>=` yazarsın. Hataların çoğu tam bu sınırda saklanır."},{yonerge:"`for i in range(4):` döngüsünde `i` en son hangi değeri alır?",ipucu:"`range(4)` dört değer üretir ve sıfırdan başlar.",cevaplar:[`3`,`üç`],aciklama:`0, 1, 2, 3. Bitiş değeri olan 4 dahil değildir.`},{yonerge:"`range(1, 10, 3)` hangi sayıları üretir? Virgülle ayırarak yaz.",ipucu:`1'den başla, 3'er ilerle, 10'a ulaşma.`,cevaplar:[`1, 4, 7`,`1,4,7`,`1 4 7`],aciklama:`7'den sonraki sayı 10 olurdu, bitiş dahil edilmediği için üretilmez.`},{yonerge:"`n = 10` ile başlayan `while n > 0: n = n - 3` döngüsünün gövdesi kaç kez çalışır?",ipucu:`n değerlerini sırayla yaz, 10, 7, 4, ...`,cevaplar:[`4`,`dört`],aciklama:`n sırayla 7, 4, 1, -2 olur. -2 koşulu bozduğu için dördüncü turdan sonra biter.`}],p={dil:`python`,yonerge:'Bir giriş günlüğü kısaltılarak yazılmış: her `B` başarısız, her `K` kabul edilen denemedir. `en_uzun_seri(girisler)` işlevi **arka arkaya** gelen en uzun başarısız deneme sayısını bulsun. `"BBKBBBK"` için sonuç 3\'tür.\n\n`def` satırını sonraki derste ayrıntılı öğreneceksin. Şimdilik yalnız gövdeyi tamamla, `return` satırındaki değer sonuçtur.',baslangic:`def en_uzun_seri(girisler):
    seri = 0
    en_uzun = 0
    for g in girisler:
        if g == "B":
            seri = seri + 1
    return seri

print(en_uzun_seri("BBKBBBK"))`,cozum:`def en_uzun_seri(girisler):
    seri = 0
    en_uzun = 0
    for g in girisler:
        if g == "B":
            seri = seri + 1
            if seri > en_uzun:
                en_uzun = seri
        else:
            seri = 0
    return en_uzun

print(en_uzun_seri("BBKBBBK"))`,sinama:`for g, b in [("BBKBBBK", 3), ("", 0), ("KKK", 0), ("BBBB", 4), ("BBBKB", 3), ("KBKB", 1), ("KBBBBBKBB", 5)]:
    gelen = en_uzun_seri(g)
    assert gelen == b, f"{g!r} için {b} bekleniyordu, {gelen} geldi."`,ipuclari:["Başlangıç kodu bütün başarısızları sayıyor. `K` görünce serinin ne olması gerektiğini düşün.","`else` dalında `seri = 0` yaz.","Seriyi her artırdığında o ana kadarki en büyük değerle karşılaştır ve `en_uzun` değişkenini güncelle."],aciklama:"İki sayaç gerekir. Biri o anki durumu, öbürü görülen en büyük değeri tutar. En büyüğü yalnız `K` görünce güncelleseydin günlüğün sonundaki seriyi, yalnız döngüden sonra güncelleseydin ortadaki seriyi kaçırırdın."},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:"Python hangi satırların `if` bloğuna ait olduğunu nereden anlar?",secenekler:[{metin:`Girintiden`,dogru:!0,aciklama:`Aynı miktarda girintilenen satırlar bir blok oluşturur. Girinti bitince blok biter.`},{metin:`Süslü parantezlerden`,aciklama:`C ve JavaScript böyle yapar. Python'da süslü parantez sözlük ve küme içindir.`},{metin:`end sözcüğünden`,aciklama:`Python'da bloğu kapatan bir sözcük yoktur.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:"`range(5)` kaç değer üretir?",cevaplar:[`5`,`beş`],aciklama:`0'dan 4'e kadar beş değer.`},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:`Bu döngü neden hiç bitmiyor?`,metin:`sayac = 5
while sayac > 0:
    print(sayac)
sayac = sayac - 1`,secenekler:[{metin:`while içinde print kullanılamaz`,aciklama:`Döngü gövdesinde her deyim kullanılabilir.`},{metin:`Koşul >= olmalıydı`,aciklama:"`>= 0` yazmak da döngüyü bitirmez, çünkü `sayac` gövdede hiç değişmiyor."},{metin:`Azaltma satırı girintisiz, döngünün dışında kalmış`,dogru:!0,aciklama:"Gövdede yalnız `print` var. `sayac` 5'te kalır ve koşul hep doğru olur."},{metin:`Sayaç 5 yerine 0'dan başlayıp yukarı doğru saymalıydı`,aciklama:`0'dan başlasa döngü hiç çalışmazdı. Sorun başlangıçta değil, ilerlemede.`}]},{id:`s4`,zorluk:`orta`,tur:`hata`,soru:`Kapı numarası denetimi her değer için "standart" yazıyor. Neden?`,metin:`kapi = 9999
if kapi == 80 or 443:
    print("standart web kapısı")`,secenekler:[{metin:`İki koşulun birlikte sağlanması için or yerine and yazılmalıydı`,aciklama:"`and` ile `kapi == 80 and 443` olurdu. Bu da `kapi` ile 443'ü karşılaştırmaz."},{metin:`443 tek başına bir koşul olarak hep doğrudur`,dogru:!0,aciklama:"İfade `(kapi == 80) or (443)` olarak okunur. Doğrusu `kapi in (80, 443)` veya iki ayrı karşılaştırmadır."},{metin:`9999 geçerli bir kapı değildir`,aciklama:`9999, 65535'ten küçük geçerli bir kapıdır. Sorun koşulun yazılışında.`}]},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:`Bir dosyanın satırlarını tek tek işleyeceksin. Hangi döngü daha uygun?`,secenekler:[{metin:`while, çünkü satır sayısını bilmiyorsun`,aciklama:"Sayıyı bilmen gerekmez. `for` öğeler bitince kendisi durur."},{metin:`for, çünkü elinde gezilecek bir öğe dizisi var`,dogru:!0,aciklama:"`for` sıradaki öğeyi kendisi alır. İlerleme adımını unutma tehlikesi kalmaz."},{metin:`Fark etmez, ikisi aynı kodu üretir`,aciklama:"İkisi de yazılabilir ama `while` ile ilerlemeyi ve bitişi senin yönetmen gerekir."}]},{id:`s6`,zorluk:`zor`,tur:`bosluk`,soru:"Aşağıdaki kod ekrana hangi sayıyı yazar?\n\n`t = 0`, ardından `for i in range(1, 6):` döngüsünde sırasıyla `if i == 4: break`, `if i % 2 == 0: continue`, `t = t + i`. Döngüden sonra `print(t)`.",cevaplar:[`4`,`dört`],aciklama:`1 eklenir, 2 atlanır, 3 eklenir, 4'te döngü biter. 1 + 3 = 4.`}],h=[{on:"`range(a, b)` hangi sayıları üretir?",arka:"a dahil, b hariç. `range(2, 5)`: 2, 3, 4."},{on:"`break` ile `continue` farkı nedir?",arka:"`break` döngüyü tamamen bitirir. `continue` yalnız o turu bırakıp sıradakine geçer."},{on:"`if x == 1 or 2:` neden yanlıştır?",arka:"2 tek başına koşul sayılır ve hep doğrudur. Doğrusu `x in (1, 2)`."},{on:"Bir `while` döngüsünde neyi denetlersin?",arka:`Koşulu bozacak değişikliğin gövdede ve her yolda yapıldığını.`},{on:"`elif` zincirinde kaç dal çalışır?",arka:`En çok bir. İlk doğru koşulun dalı çalışır, sonrakilere bakılmaz.`}],g=[{terim:`Koşul`,en:`condition`,tanim:`Sonucu doğru veya yanlış sayılan ifade.`},{terim:`Döngü`,en:`loop`,tanim:`Bir kod bloğunu öğeler bitene veya koşul bozulana dek yineleyen yapı.`},{terim:`Yineleme`,en:`iteration`,tanim:`Döngü gövdesinin bir kez çalışması, bir tur.`},{terim:`Girinti`,en:`indentation`,tanim:`Satır başındaki boşluk. Python'da bloğun sınırlarını belirler.`}],_=[{ad:`Python eğitimi: Akış denetimi`,url:`https://docs.python.org/3/tutorial/controlflow.html`},{ad:`Python başvurusu: for deyimi`,url:`https://docs.python.org/3/reference/compound_stmts.html#the-for-statement`},{ad:`PEP 8: Python kod biçimi`,url:`https://peps.python.org/pep-0008/`}],v={Sezgi:'Okul kapısındaki görevliyi düşün. Kartı olan girer. Kartı olmayan ama velisi yanında olan ziyaretçi defterine yazılır. İkisi de değilse bekletilir. Görevli her kişi için **bir** karar verir ve kuralları yukarıdan aşağı dener.\n\nSıra bitene dek aynı işi yineler: sıradaki kişi, karar, sıradaki kişi. Kuyrukta kaç kişi olduğunu bilmesi gerekmez. Kuyruk boşalınca durur. Bu bir `for` döngüsüdür. "Zil çalana kadar kapıda dur" emri ise bir `while` döngüsüdür. Orada bitişi kuyruk değil bir koşul belirler. Zil bozuksa görevli akşama kadar kapıda kalır.\n\nBenzetmenin sınırı: Görevli garip bir durum sezip kural dışına çıkabilir. Program yalnız yazdığın koşullara bakar. Hiçbiri tutmazsa ve `else` yazmadıysan sessizce geçip gider.',"Teknik anlatım":'### Karşılaştırma\n\nKarşılaştırma işleçleri `True` veya `False` üretir: `==` eşit, `!=` farklı, `<`, `<=`, `>`, `>=`. Python aralık yazımına izin verir: `1 <= kapi <= 65535` her iki sınırı birden denetler. `in` bir öğenin bir topluluğun içinde olup olmadığını sorar: `kapi in (80, 443)`, `"a" in "elma"`.\n\n`None` ile karşılaştırırken `is None` yazılır. Bu, "aynı nesne mi" sorusudur ve PEP 8 böyle önerir.\n\n### Dallanma\n\n```\nif puan >= 85:\n    harf = "A"\nelif puan >= 70:\n    harf = "B"\nelse:\n    harf = "C"\n```\n\nİki nokta bloğun başladığını, girinti bloğun içini gösterir. PEP 8 dört boşluk önerir. Koşullar sırayla denenir ve **ilk doğru** olan dal çalışır. Sıra bu yüzden önemlidir. Yukarıda önce `>= 70` yazsaydın 90 alan da B alırdı. `else` geri kalan her durumu yakalar. Beklemediğin değerler oraya düşer, o yüzden içini boş bırakmak yerine en güvenli davranışı yaz.\n\n### Mantık işleçleri\n\n`and` iki taraf da doğruysa, `or` en az biri doğruysa doğrudur. `not` tersine çevirir. Python soldan sağa bakar ve sonuç belli olunca durur. `payda != 0 and pay / payda > 2` ifadesinde payda sıfırsa bölme hiç yapılmaz. Buna **kısa devre** denir ve denetimi önce yazmanın nedeni budur.\n\n`and` ile `or` birlikteyse `and` önce işlenir. Ezberlemek yerine parantez koy. Yetki denetiminde yanlış okunan bir koşul açık kapı demektir.\n\n### for döngüsü\n\n`for` bir topluluğun öğelerini sırayla alır: metnin harfleri, listenin öğeleri, dosyanın satırları. Sayı dizisi gerekirse `range` kullanılır.\n\n| Çağrı | Üretir |\n|---|---|\n| `range(4)` | 0, 1, 2, 3 |\n| `range(2, 5)` | 2, 3, 4 |\n| `range(0, 10, 5)` | 0, 5 |\n| `range(3, 0, -1)` | 3, 2, 1 |\n\nBitiş değeri dahil değildir. Böylece `range(n)` tam n değer üretir. Hem sıra numarası hem öğe gerekiyorsa `enumerate` ikisini birlikte verir.\n\n### while döngüsü\n\n`while` koşul doğru oldukça gövdeyi yineler. Koşul her turun **başında** sınanır. Kaç tur gerektiğini önceden bilmediğinde kullanılır: sayı sıfırlanana dek böl, haklar bitene dek sor. Gövdede koşulu bozacak bir ilerleme bulunmalıdır. Unutulursa döngü bitmez. Kendi bilgisayarında Ctrl+C ile durdurursun.\n\n### break ve continue\n\n`break` döngüden hemen çıkar. Aradığını bulduğunda geri kalanı gezmenin anlamı yoktur. `continue` o turun kalanını atlar ve sıradaki öğeye geçer. Boş satırları elemek için uygundur. İkisi de yalnız **en içteki** döngüyü etkiler.',Örnekler:`İlk örnek aynı değeri birkaç koşuldan geçirir. Sınırdaki değerler bilerek seçildi.

\`\`\`python calistir
for kapi in [0, 22, 443, 1023, 1024, 70000]:
    if not 1 <= kapi <= 65535:
        sonuc = "geçersiz"
    elif kapi in (80, 443):
        sonuc = "web"
    elif kapi < 1024:
        sonuc = "sistem aralığı"
    else:
        sonuc = "diğer"
    print(kapi, sonuc)
\`\`\`
\`\`\`cikti
0 geçersiz
22 sistem aralığı
443 web
1023 sistem aralığı
1024 diğer
70000 geçersiz
\`\`\`

**Satır satır**

- Döngü altı kapı numarasını sırayla \`kapi\` adına bağlar.
- İlk koşul geçersizleri eler. Bundan sonraki dallar değerin aralıkta olduğunu bilir.
- 443, 1024'ten küçük olduğu hâlde "web" çıktı. Web koşulu önce yazıldığı için ona ilk o dal sahip çıktı.
- 1023 ve 1024 sınırın iki yanıdır. İkisini de denemek \`<\` ile \`<=\` karışıklığını ortaya çıkarır.

İkinci örnek deneme hakkını sayar. Gelen denemeler bir listede duruyor.

\`\`\`python calistir
denemeler = ["1234", "", "kedi", "mavi-tren-42", "fazladan"]
kalan = 3
giris = False
for no, deneme in enumerate(denemeler, start=1):
    if deneme == "":
        print(no, "boş, sayılmadı")
        continue
    if deneme == "mavi-tren-42":
        giris = True
        print(no, "kabul")
        break
    kalan = kalan - 1
    print(no, "yanlış, kalan hak", kalan)
    if kalan == 0:
        break
print("Giriş:", giris)
\`\`\`
\`\`\`cikti
1 yanlış, kalan hak 2
2 boş, sayılmadı
3 yanlış, kalan hak 1
4 kabul
Giriş: True
\`\`\`

**Satır satır**

- \`enumerate(..., start=1)\` öğeyle birlikte 1'den başlayan sıra numarasını verir.
- Boş deneme \`continue\` ile atlanır. Alttaki satırlar o tur için çalışmaz, hak eksilmez.
- Doğru deneme bulununca \`break\` döngüyü bitirir. "fazladan" hiç işlenmez.
- \`giris\` döngüden önce \`False\` yapıldı. Doğru deneme hiç gelmezse sonuç yine tanımlı ve güvenli tarafta olur.
- Düz metin parola yalnız döngüyü göstermek içindir. Gerçek sistem parolayı böyle saklamaz ve karşılaştırmaz.`,"Sık yapılan hatalar":"- **`=` ile `==` karıştırmak.** `if x = 5:` yazınca `SyntaxError` alırsın. Düzeltme: Soruyu iki eşittirle sor.\n- **`x == 80 or 443` yazmak.** İkinci parça tek başına değerlendirilir ve hep doğrudur. Düzeltme: `x in (80, 443)`.\n- **Sınırı denememek.** `>` ile `>=` farkı yalnız sınır değerinde görünür. Düzeltme: Her eşik için bir altını, kendisini ve bir üstünü dene.\n- **İlerleme satırını döngünün dışında bırakmak.** Girinti bir satır kayınca döngü sonsuz olur. Düzeltme: Koşuldaki değişkenin gövdede değiştiğini parmağınla göster.\n- **Gezerken listeyi değiştirmek.** Öğe silince döngü bir sonrakini atlar. Düzeltme: Yeni bir liste kur.",Özet:"- `if`, `elif`, `else` zincirinde ilk doğru dal çalışır, sıra anlam taşır.\n- Python bloğu girintiden anlar.\n- Öğeleri gezmek için `for`, koşul sürdükçe yinelemek için `while` kullan.\n- `range` bitiş değerini kapsamaz.\n- `break` döngüyü bitirir, `continue` turu atlar.\n- Koşulları sınır değerleriyle dene."},y={id:e,baslik:t,sure:40,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};