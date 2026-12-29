var e=`0.2.1`,t=`İkili (binary) sayılar`,n=25,r=[`0.1.1`],i=[`İkili bir sayıyı basamak değerlerini kullanarak onluğa çevirebilirsin`,`Onluk bir sayıyı bölme veya çıkarma yöntemiyle ikiliye çevirebilirsin`,`n bitle kaç farklı değer yazılabileceğini hesaplayabilirsin`,`Sabit genişlikli bir sayıda taşmanın neden olduğunu açıklayabilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-ana`,l=`ajan-inceleyici-1`,u=`2026-12-22`,d={tur:`bit`,baslik:`Bitlere dokun, değeri izle`},f=[{yonerge:"`1010` sayısında açık olan basamak değerlerini topla. Sonuç kaç eder?",ipucu:`Sağdan sola 1, 2, 4, 8 yaz. Altında 1 olanları topla.`,cevaplar:[`10`,`on`,`8+2=10`],aciklama:`8'ler ve 2'ler basamağı açık, 8 + 2 = 10.`},{yonerge:"Şimdi ters yöne git. Onluk `13` sayısını dört bitle yaz.",ipucu:`13'ün içine sığan en büyük ikinin kuvveti 8. Geriye 5 kalır. 5'in içine 4 sığar.`,cevaplar:[`1101`,`0b1101`],aciklama:`13 = 8 + 4 + 1. 2'ler basamağı kapalı kaldığı için 1101.`},{yonerge:`4 bitle kaç farklı değer yazabilirsin?`,ipucu:`Her yeni bit olasılık sayısını ikiye katlar. 2 × 2 × 2 × 2.`,cevaplar:[`16`,`on altı`,`2^4`],aciklama:`2⁴ = 16 değer. En küçüğü 0, en büyüğü 15.`},{yonerge:"`1111` dört bitlik sayısına 1 ekledin ama yalnız dört bit saklayabiliyorsun. Saklanan değer onluk olarak kaç?",ipucu:`Gerçek sonuç 10000. En soldaki bite yer yok.`,cevaplar:[`0`,`sıfır`,`0000`],aciklama:`Beşinci bit atılır, geriye 0000 kalır. Buna taşma denir.`}],p={dil:`python`,yonerge:'`ikiliden_onluga(metin)` işlevini yaz. İşlev `"1101"` gibi bir metin alsın ve onluk değerini sayı olarak döndürsün. Python\'un hazır `int(metin, 2)` çevirisini kullanma; basamakları kendin işle.',baslangic:`def ikiliden_onluga(metin):
    toplam = 0
    # Her basamak için toplamı güncelle
    return toplam

print(ikiliden_onluga("1101"))`,cozum:`def ikiliden_onluga(metin):
    toplam = 0
    for basamak in metin:
        toplam = toplam * 2 + (1 if basamak == "1" else 0)
    return toplam

print(ikiliden_onluga("1101"))`,sinama:`for ikili, beklenen in [("0", 0), ("1", 1), ("1101", 13), ("10000000", 128), ("11111111", 255), ("0000101", 5)]:
    gelen = ikiliden_onluga(ikili)
    assert gelen == beklenen, f"{ikili} için {beklenen} bekleniyordu, {gelen} geldi."`,ipuclari:["Metni soldan sağa gezmek için `for basamak in metin:` yaz.",`Sağa yeni bir basamak eklendiğinde eldeki sayı ikiye katlanır. Onlukta 1'in yanına 3 yazınca 1 × 10 + 3 olması gibi.`,"Her adımda `toplam = toplam * 2 + yeni_basamak` hesapla. Basamak metin olduğu için önce sayıya çevir."],aciklama:`Her yeni basamakta eldeki toplam ikiyle çarpılır ve basamağın değeri eklenir. Aynı yöntem 2 yerine 16 yazılarak onaltılık için de çalışır.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Bir bit en fazla kaç farklı değer tutabilir?`,secenekler:[{metin:`1`,aciklama:`Tek değer tutan bir şey bilgi taşıyamaz; her zaman aynı olurdu.`},{metin:`2`,dogru:!0,aciklama:`Bit ya 0'dır ya 1. Bilginin en küçük birimi olması buradan gelir.`},{metin:`8`,aciklama:`8, bir bayttaki bit sayısıdır; bir bitin değer sayısı değildir.`},{metin:`10`,aciklama:`10 farklı rakam onluk sistemde vardır.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:"`110` ikili sayısı onlukta kaçtır?",cevaplar:[`6`,`altı`],aciklama:`4 + 2 + 0 = 6.`},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:`8 bitlik işaretsiz bir sayının en büyük değeri neden 256 değil 255'tir?`,secenekler:[{metin:`Bir bit her zaman boş bırakılır`,aciklama:`Boş bırakılan bit yok; 8 bitin hepsi kullanılır.`},{metin:`256 değer vardır ama sayma sıfırdan başlar`,dogru:!0,aciklama:`2⁸ = 256 farklı değer 0'dan 255'e kadar dizilir.`},{metin:`Bilgisayarlar çift sayıları saklayamaz`,aciklama:`Çift sayılar saklanır; son biti 0 olan her sayı çifttir.`},{metin:`Son bit işaret için ayrılmıştır`,aciklama:`İşaretli sayılarda en soldaki bit böyle kullanılır. Soru işaretsiz sayıyı soruyor.`}]},{id:`s4`,zorluk:`orta`,tur:`bosluk`,soru:"Onluk `37` sayısını ikili olarak yaz (başına 0 ekleme).",cevaplar:[`100101`,`0b100101`,`00100101`],aciklama:`37 = 32 + 4 + 1, yani 100101.`},{id:`s5`,zorluk:`orta`,tur:`hata`,soru:"Bir arkadaşın `1001` sayısını 10 buldu. Nerede yanıldı?",metin:`1    0    0    1
2    4    6    8
2 + 8 = 10`,secenekler:[{metin:`Basamak değerlerini ikişer artırdı ve soldan başladı`,dogru:!0,aciklama:`Değerler sağdan başlar ve her adımda ikiye katlanır: 8, 4, 2, 1. Doğru sonuç 8 + 1 = 9.`},{metin:`Ortadaki sıfırları da toplaması gerekirdi`,aciklama:`Altında 0 olan basamak toplama katılmaz.`},{metin:`Sayının başına 0 yazması gerekirdi`,aciklama:`Baştaki sıfırlar değeri değiştirmez.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`Bir oyunda can puanı 8 bitlik işaretsiz bir sayıda tutuluyor. Canı 250 olan oyuncu 10 puanlık iksir içiyor ve programda sınır kontrolü yok. Can kaç olur?`,secenekler:[{metin:`260`,aciklama:`260, 8 bite sığmaz; en büyük değer 255'tir.`},{metin:`255`,aciklama:`Değerin tavanda kalması için programcının ayrıca sınır koyması gerekir. Soruda böyle bir kontrol yok.`},{metin:`4`,dogru:!0,aciklama:`260 − 256 = 4. Dokuzuncu bit saklanamadığı için sayı başa döner.`},{metin:`0`,aciklama:`Sıfıra dönmek yalnız sonuç tam 256 olduğunda görülürdü.`}]}],h=[{on:`İkili sistemde basamak değerleri sağdan sola nasıl artar?`,arka:`Her adımda ikiye katlanır: 1, 2, 4, 8, 16, 32, 64, 128.`},{on:`n bitle kaç farklı değer yazılır?`,arka:`2ⁿ. İşaretsiz sayıda en büyük değer 2ⁿ − 1.`},{on:`8 bitin en büyük işaretsiz değeri kaç?`,arka:`255 (11111111).`},{on:`Taşma (overflow) nedir?`,arka:`Sonucun ayrılan bit sayısına sığmaması. Fazla bit atılır ve değer başa döner.`},{on:`Son biti 1 olan ikili sayı için ne söylersin?`,arka:`Tek sayıdır; 1'ler basamağı açıktır.`}],g=[{terim:`Bit`,en:`bit`,tanim:`0 veya 1 değerini alan en küçük bilgi birimi.`},{terim:`İkili sayı sistemi`,en:`binary`,tanim:`Yalnız 0 ve 1 kullanan, basamak değerleri ikinin kuvvetleri olan sayı sistemi.`},{terim:`Basamak değeri`,en:`place value`,tanim:`Bir rakamın bulunduğu konuma göre kazandığı çarpan.`},{terim:`Taşma`,en:`overflow`,tanim:`Bir hesabın sonucunun ayrılan bit sayısına sığmaması.`}],_=[{ad:`Python belgeleri: Tamsayı değişmezleri`,url:`https://docs.python.org/3/reference/lexical_analysis.html#integer-literals`},{ad:`Python belgeleri: bin() işlevi`,url:`https://docs.python.org/3/library/functions.html#bin`},{ad:`CWE-190: Tamsayı taşması`,url:`https://cwe.mitre.org/data/definitions/190.html`}],v={Sezgi:`Bir koridorda yan yana sekiz lamba düşün. Her lambanın düğmesi ya açık ya kapalıdır; yarı açık lamba yoktur. Komşunla anlaşıyorsun: en sağdaki lamba 1, yanındaki 2, sonraki 4 anlamına gelsin. Komşun hangi lambaların yandığına bakıp anlamlarını toplayınca ona yalnız ışıkla sayı söylemiş olursun.

Bilgisayar da tam olarak bunu yapar. Bir devre için "elektrik var" ile "elektrik yok" arasındaki farkı ayırmak kolaydır. On ayrı gerilim düzeyini ayırmak ise zordur ve küçük bir gürültüde karışır. Bu yüzden iki durumla yetinir, sayıyı çok sayıda lambaya yayar. Sen onluk sistemde on parmağın olduğu için sayıyorsun; bilgisayarın iki parmağı var.

Benzetmenin sınırı: Gerçek bellekte lamba yoktur ve bitlerin anlamı sabit değildir. Aynı sekiz bit bir sayı, bir harf veya bir renk olabilir. Anlamı, onu okuyan program verir.`,"Teknik anlatım":`Önce bildiğin sisteme bak. Onlukta \`352\` yazınca aslında şunu söylüyorsun: 3 × 100 + 5 × 10 + 2 × 1. Her basamak sağındakinin **on** katıdır çünkü on rakam var.

İkili sistemde iki rakam var: 0 ve 1. Bu yüzden her basamak sağındakinin **iki** katıdır.

| Basamak değeri | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|---|---|
| Örnek: 00101101 | 0 | 0 | 1 | 0 | 1 | 1 | 0 | 1 |

Altında 1 olanları topla: 32 + 8 + 4 + 1 = 45. İkiliden onluğa çevirme bundan ibarettir. Bir rakam ya vardır ya yoktur, çarpma yapmana gerek kalmaz.

### Onluktan ikiliye

İki yöntem var, ikisi de aynı sonucu verir.

**Çıkarma yöntemi.** Sayının içine sığan en büyük ikinin kuvvetini bul, 1 yaz ve çıkar. Kalanla devam et. 45 için: 32 sığar (kalan 13), 16 sığmaz, 8 sığar (kalan 5), 4 sığar (kalan 1), 2 sığmaz, 1 sığar. Sonuç \`101101\`.

**Bölme yöntemi.** Sayıyı ikiye böl, kalanı not al, bölüm 0 olana dek sürdür. Kalanları **tersten** okursun. İlk kalan en sağdaki bittir, çünkü bir sayının tek mi çift mi olduğunu 1'ler basamağı belirler.

### Bit sayısı neyi belirler

Bir bit iki değer tutar. İkinci bit eklenince her eski değer iki kez yazılabilir, yani olasılık ikiye katlanır. n bit **2ⁿ** farklı değer tutar. Sayma sıfırdan başladığı için işaretsiz en büyük değer **2ⁿ − 1** olur.

- 4 bit: 16 değer, 0-15
- 8 bit (bir bayt): 256 değer, 0-255
- 16 bit: 65.536 değer
- 32 bit: 4.294.967.296 değer

Bu sayılar ileride hep karşına çıkacak. IPv4 adresindeki her bölüm 0 ile 255 arasındadır çünkü 8 bittir. Ağ kapıları 65535'te biter çünkü 16 bittir.

### Sığmayınca ne olur

İşlemcideki sayıların genişliği sabittir. 8 bitlik bir alanda 255'e 1 eklersen gerçek sonuç \`1 0000 0000\` dokuz bittir. Dokuzuncu bite yer olmadığı için geriye \`0000 0000\` kalır. Buna **taşma** denir. Kilometre sayacının 999999'dan sonra 000000 göstermesi gibidir.

Taşma sık görülen bir hata kaynağıdır ve CWE listesinde 190 numarayla geçer. Program bir uzunluğu yanlış hesaplayıp küçük bir alan ayırırsa sonraki veri o alanın dışına yazılabilir. Python tamsayıları gerektiğinde kendisi büyüttüğü için bunu Python'da görmezsin. C gibi dillerde ise programcının denetlemesi gerekir.`,Örnekler:`İlk örnek, Python'un çeviriyi nasıl yazdığını gösterir.

\`\`\`python calistir
sayi = 0b101101
print(sayi)
print(bin(45))
print(format(5, "08b"))
\`\`\`
\`\`\`cikti
45
0b101101
00000101
\`\`\`

**Satır satır**

- \`0b\` öneki Python'a "bundan sonrası ikili" der. Tırnak yoktur; bu bir sayıdır.
- \`print(sayi)\` onluk gösterir, çünkü sayının kendisi aynıdır, yalnız yazımı farklıdır.
- \`bin(45)\` sayıyı ikili **metne** çevirir ve önek ekler.
- \`format(5, "08b")\` 8 karakterlik alanı baştan 0 ile doldurur. Biti saymak böyle kolaylaşır.

İkinci örnek bölme yöntemini adım adım yazar.

\`\`\`python calistir
n = 13
basamaklar = ""
while n > 0:
    kalan = n % 2
    print(n, "/ 2 =", n // 2, "kalan", kalan)
    basamaklar = str(kalan) + basamaklar
    n = n // 2
print(basamaklar)
\`\`\`
\`\`\`cikti
13 / 2 = 6 kalan 1
6 / 2 = 3 kalan 0
3 / 2 = 1 kalan 1
1 / 2 = 0 kalan 1
1101
\`\`\`

**Satır satır**

- \`n % 2\` bölümden kalanı verir: tek sayıda 1, çift sayıda 0.
- \`str(kalan) + basamaklar\` yeni basamağı **sola** ekler. Kalanları tersten okuma kuralı burada saklıdır.
- \`n // 2\` tamsayı bölmesidir, küsuratı atar.
- \`n\` 0 olunca döngü biter.`,"Sık yapılan hatalar":`- **Basamak değerlerini soldan başlatmak.** En sağdaki basamak her zaman 1'dir. Düzeltme: Değerleri sağdan sola yaz, sonra topla.
- **Kalanları bulunduğu sırayla okumak.** Bölme yönteminde ilk kalan en sağdaki bittir. Düzeltme: Sonucu onluğa geri çevirip sağlamasını yap.
- **"10" görünce on demek.** İkili \`10\` iki demektir. Düzeltme: Karışabilecek yerde \`0b10\` yaz veya "ikilik" olduğunu belirt.
- **8 bitin en büyük değerini 256 sanmak.** 256 değer vardır ama ilki 0'dır. Düzeltme: En büyük değer için 2ⁿ − 1 kullan.`,Özet:`- İkili sistemde iki rakam vardır, basamak değerleri sağdan sola ikiye katlanır.
- Onluğa çevirmek için altında 1 olan basamak değerlerini topla.
- İkiliye çevirmek için en büyük kuvveti çıkar veya ikiye bölüp kalanları tersten oku.
- n bit 2ⁿ değer tutar; işaretsiz en büyük değer 2ⁿ − 1'dir.
- Sonuç bitlere sığmazsa taşar ve değer başa döner.`},y={id:e,baslik:t,sure:25,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};