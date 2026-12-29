var e=`0.1.2`,t=`İşlemci (CPU) ve komut döngüsü`,n=30,r=[`0.1.1`],i=[`İşlemcinin getir, çöz, yürüt döngüsünü kendi sözlerinle anlatabilirsin`,`Yazmaç, program sayacı ve bellek arasındaki farkı söyleyebilirsin`,`Saat hızı ile çekirdek sayısının neyi etkilediğini ayırt edebilirsin`,`Küçük bir komut listesini adım adım izleyip sonucunu bulabilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-A`,l=`ajan-inceleyici-4`,u=`2026-12-22`,d={tur:`akis`,baslik:`Bir komutun işlemciden geçişi`,adimlar:[{baslik:`Getir`,metin:`Program sayacı sıradaki komutun adresini tutar. İşlemci o adresteki komutu bellekten alır.`,kod:`sayac = 2
bellek[2] → EKLE 3`},{baslik:`Çöz`,metin:`Komut parçalarına ayrılır: hangi işlem yapılacak, hangi değerlerle?`,kod:`islem = EKLE
deger = 3`},{baslik:`Yürüt`,metin:`Aritmetik birim hesabı yapar. Sonuç yazmaca yazılır.`,kod:`yazmac: 5 → 8`},{baslik:`İlerle`,metin:`Program sayacı bir sonraki komutu gösterir ve döngü baştan başlar.`,kod:`sayac: 2 → 3`}]},f=[{yonerge:"Bir işlemcinin yazmacında 5 var. Sıradaki komut `EKLE 3`. Komut yürütüldükten sonra yazmaçta hangi sayı bulunur?",ipucu:`Komut, yazmaçtaki sayının üstüne ekler ve sonucu yine oraya yazar.`,cevaplar:[`8`,`sekiz`],aciklama:`5 + 3 = 8. Eski değer 5 artık yazmaçta yoktur.`},{yonerge:`Bu komut programdaki 2 numaralı komuttu ve atlama yapmıyordu. Program sayacı şimdi kaçı gösterir?`,ipucu:`Atlama yoksa sıradaki komuta geçilir.`,cevaplar:[`3`,`üç`],aciklama:`Atlama olmadıkça sayaç bir sonraki komuta ilerler.`},{yonerge:"3 numaralı komut `ATLA 0`. Bu komut yürütülünce sıradaki getirilecek komutun numarası kaç olur?",ipucu:`Atlama komutu hesap yapmaz, yalnız program sayacını değiştirir.`,cevaplar:[`0`,`sıfır`],aciklama:`Sayaç 0 olur ve program baştan sürer. Döngüler böyle kurulur.`},{yonerge:`1 GHz hızındaki bir saat saniyede kaç kez vurur? Rakamla veya sözle yaz.`,ipucu:`Giga öneki milyar demektir.`,cevaplar:[`1000000000`,`1.000.000.000`,`1 000 000 000`,`1 milyar kez`,`1 milyar`,`bir milyar`,`milyar`,`10^9`],aciklama:`Hertz saniyedeki vuruş sayısıdır. 1 GHz saniyede bir milyar vuruştur.`}],p={dil:`python`,yonerge:'Aşağıda oyuncak bir işlemci var. Yalnız üç komut tanıyor: `YUKLE` yazmaca sayı koyar, `EKLE` yazmaçtakine ekler, `CARP` yazmaçtakini çarpar. Şu anki program 5 yükleyip 3 ekliyor ve 8 yazıyor.\n\nSenden istenen, sonucun **40** olması. Yalnız `program` listesine bir komut satırı ekle; mevcut iki satırı ve alttaki döngüyü değiştirme. Her komut satırı `("AD", sayı),` biçimindedir; sondaki virgülü unutma.',baslangic:`program = [
    ("YUKLE", 5),
    ("EKLE", 3),
    # Yeni komutu bu satırın altına yaz

]

yazmac = 0
for islem, deger in program:
    if islem == "YUKLE":
        yazmac = deger
    elif islem == "EKLE":
        yazmac = yazmac + deger
    elif islem == "CARP":
        yazmac = yazmac * deger
    print(islem, deger, "-> yazmac =", yazmac)`,cozum:`program = [
    ("YUKLE", 5),
    ("EKLE", 3),
    # Yeni komutu bu satırın altına yaz
    ("CARP", 5),
]

yazmac = 0
for islem, deger in program:
    if islem == "YUKLE":
        yazmac = deger
    elif islem == "EKLE":
        yazmac = yazmac + deger
    elif islem == "CARP":
        yazmac = yazmac * deger
    print(islem, deger, "-> yazmac =", yazmac)`,sinama:`assert program[:2] == [("YUKLE", 5), ("EKLE", 3)], "İlk iki komutu değiştirme; yeni komutu onların altına ekle."
assert len(program) > 2, "Programda hâlâ iki komut var. Listeye bir komut daha ekle."
assert yazmac == 40, f"Yazmaçta 40 olmalıydı, {yazmac} var. 8'den 40'a nasıl gidersin?"`,ipuclari:[`İlk iki komuttan sonra yazmaçta 8 var. 8'i 40 yapmanın iki yolu var: çarpmak veya eklemek.`,"8 × 5 = 40. Komutun adı `CARP`, değeri 5.",'Eklenecek satır: `("CARP", 5),`'],aciklama:'`("CARP", 5)` yazmaçtaki 8\'i 40 yapar. `("EKLE", 32)` de doğrudur. Aynı sonuca farklı komutlarla ulaşılabilmesi, programların birbirinden hızlı veya yavaş olabilmesinin nedenidir.'},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Komut döngüsünün doğru sırası hangisidir?`,secenekler:[{metin:`Çöz, getir, yürüt`,aciklama:`Elinde olmayan komutu çözemezsin. Önce bellekten getirilmesi gerekir.`},{metin:`Yürüt, getir, çöz`,aciklama:`Ne olduğu anlaşılmamış komut yürütülemez.`},{metin:`Getir, yürüt, çöz`,aciklama:`Yürütmeden önce komutun hangi işlem olduğu çözülmelidir.`},{metin:`Getir, çöz, yürüt`,dogru:!0,aciklama:`Önce komut alınır, sonra anlamı belirlenir, en son işi yapılır.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`İşlemcinin içinde, o anda hesaplanan değerleri tutan çok küçük ve çok hızlı saklama yerine ne ad verilir?`,cevaplar:[`yazmaç`,`register`,`yazmaçlar`,`kütük`],aciklama:`Yazmaçlar işlemcinin içindedir. Hesap onların üzerinde yapılır.`},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:`Program sayacı neyi tutar?`,secenekler:[{metin:`O anda açık olan programların toplam sayısını`,aciklama:`Adı çağrıştırsa da değil. Açık programların listesini işletim sistemi tutar.`},{metin:`Yürütülecek komutun bellekteki adresini`,dogru:!0,aciklama:`İşlemci neyi getireceğini bu adresten bilir. Atlama komutları bu değeri değiştirir.`},{metin:`Son hesabın sonucunu`,aciklama:`Hesap sonuçları genel amaçlı yazmaçlara yazılır.`},{metin:`Bilgisayarın açık kaldığı süreyi`,aciklama:`Süre ölçümü başka devrelerin ve işletim sisteminin işidir.`}]},{id:`s4`,zorluk:`orta`,tur:`log`,soru:`Oyuncak işlemcinin izleme kaydı aşağıda. Kaç numaralı satırda program sırayla ilerlemek yerine atlama yapmış?`,metin:`satır 1: sayac=0  YUKLE 1
satır 2: sayac=1  CARP 2
satır 3: sayac=2  ATLA 1
satır 4: sayac=1  CARP 2`,secenekler:[{metin:`Satır 2`,aciklama:`Sayaç 0'dan 1'e geçmiş; bu olağan ilerlemedir.`},{metin:`Satır 3`,dogru:!0,aciklama:"Bu satırdaki `ATLA 1` komutu sayacı 3 yerine 1 yaptı. Satır 4'te sayaç 1'dir."},{metin:`Satır 4`,aciklama:`Bu satır atlamanın sonucudur. Atlamayı yapan komut bir önceki satırdadır.`}]},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:`Tek bir işi sırayla yapan, işini parçalara bölmeyen eski bir program var. 4 çekirdekli işlemciden aynı hızda 8 çekirdekli işlemciye geçersen ne beklersin?`,secenekler:[{metin:`Bu program yaklaşık aynı sürede biter`,dogru:!0,aciklama:`İş bölünmediği için aynı anda tek çekirdek çalışır. Fazla çekirdekler bu programa yaramaz.`},{metin:`Program iki kat hızlanır, çünkü çekirdek sayısı iki katına çıktı`,aciklama:`Bunun için programın işi çekirdeklere bölmesi gerekirdi.`},{metin:`Program iki kat yavaşlar`,aciklama:`Boşta duran çekirdekler çalışan çekirdeği yarı hıza düşürmez.`},{metin:`Program açılmaz`,aciklama:`Çekirdek sayısının artması programın çalışmasını engellemez.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`A işlemcisi 4 GHz, B işlemcisi 3 GHz. Tek çekirdekte aynı programı B daha kısa sürede bitiriyor. Bu nasıl olabilir?`,secenekler:[{metin:`Olamaz; ölçüm hatalıdır`,aciklama:`Saat hızı tek ölçü değildir, bu sonuç gerçekte sık görülür.`},{metin:`B'nin çekirdek sayısı fazladır`,aciklama:`Soru tek çekirdekte ölçüldüğünü söylüyor. Çekirdek sayısı bu farkı açıklamaz.`},{metin:`B her vuruşta ortalama daha çok iş bitiriyordur`,dogru:!0,aciklama:`Hız, saniyedeki vuruş ile vuruş başına bitirilen işin çarpımıdır. İkinci çarpan B'de yeterince büyükse B öne geçer.`},{metin:`B daha az elektrik harcıyordur`,aciklama:`Güç tüketimi önemli bir özelliktir ama tek başına programı hızlandırmaz.`}]}],h=[{on:`Komut döngüsünün üç adımı nedir?`,arka:`Getir, çöz, yürüt.`},{on:`Program sayacı ne tutar?`,arka:`Yürütülecek komutun bellekteki adresini.`},{on:`Yazmaç nedir?`,arka:`İşlemcinin içinde, hesaplanan değerleri tutan çok küçük ve çok hızlı saklama yeri.`},{on:`3 GHz ne demektir?`,arka:`Saatin saniyede 3 milyar kez vurması. Vuruş başına yapılan iş işlemciye göre değişir.`},{on:`Çok çekirdek ne zaman işe yarar?`,arka:`İş parçalara bölünebiliyorsa veya aynı anda birden çok program çalışıyorsa.`}],g=[{terim:`İşlemci`,en:`CPU (central processing unit)`,tanim:`Programın komutlarını sırayla getirip yürüten birim.`},{terim:`Yazmaç`,en:`register`,tanim:`İşlemcinin içindeki, üzerinde doğrudan hesap yapılan küçük saklama yeri.`},{terim:`Program sayacı`,en:`program counter`,tanim:`Yürütülecek komutun adresini tutan özel yazmaç.`},{terim:`Çekirdek`,en:`core`,tanim:`Kendi komut döngüsünü bağımsız yürütebilen işlemci birimi.`}],_=[{ad:`RISC-V komut kümesi belirtimi: RV32I temel tamsayı komutları`,url:`https://docs.riscv.org/reference/isa/v20260120/unpriv/rv32.html`},{ad:`Linux kılavuz sayfaları: lscpu(1)`,url:`https://man7.org/linux/man-pages/man1/lscpu.1.html`}],v={Sezgi:`Çok hızlı ama hiç inisiyatif almayan bir memur düşün. Önünde numaralı bir iş listesi var. Parmağını ilk satıra koyar, satırı okur, ne istendiğini anlar, yapar, parmağını bir alt satıra kaydırır. Satırda "4'e dön" yazıyorsa parmağını 4'e götürür. Masasında üstünde hesap yaptığı birkaç küçük not kâğıdı vardır, geri kalan her şey arşivdedir.

İşlemci bu memurdur. İş listesi **program**, parmak **program sayacı**, not kâğıtları **yazmaçlar**, arşiv **bellek**tir. Yaptığı işler şaşırtıcı derecede basittir: iki sayıyı topla, karşılaştır, bir yerden al, bir yere koy. Etkileyici olan, bunu saniyede milyarlarca kez yapabilmesidir.

Benzetmenin sınırı: Memur bir satırı bitirmeden ötekine geçmez. Günümüz işlemcileri ise birçok komutu üst üste bindirir, bazılarının sırasını değiştirir, hatta sonucu tahmin ederek önden çalışır. Dışarıdan bakınca sonuç, komutlar sırayla yapılmış gibi görünür.`,"Teknik anlatım":`**İşlemci (CPU, central processing unit)** programın komutlarını yürüten birimdir. Program ona bir film gibi bütün hâlde gelmez, küçük **makine komutları** dizisi olarak gelir. Bir komut tek bir küçük iş söyler. Açık bir standart olan RISC-V'den üç örnek:

| Komut | Anlamı |
|---|---|
| \`addi x5, x5, 3\` | 5 numaralı yazmaçtaki sayıya 3 ekle, sonucu yine oraya yaz |
| \`lw x6, 0(x7)\` | 7 numaralı yazmaçta yazan bellek adresinden bir değer al, 6 numaralı yazmaca koy |
| \`beq x5, x6, etiket\` | İki yazmaç eşitse programın başka bir yerine atla |

Senin yazacağın Python veya JavaScript satırları sonunda böyle küçük komutların çalışmasına dönüşür. Tek bir Python satırı pek çok makine komutu gerektirebilir.

### Getir, çöz, yürüt

İşlemci çalıştığı sürece aynı döngüyü yineler:

1. **Getir (fetch).** Program sayacındaki adrese bak, oradaki komutu bellekten al.
2. **Çöz (decode).** Komutun hangi işlem olduğunu ve hangi yazmaçları kullandığını belirle.
3. **Yürüt (execute).** Hesabı, bellek erişimini veya atlamayı yap; sonucu yerine yaz.

Ardından program sayacı sıradaki komutu gösterir ve döngü baştan başlar. **Atlama komutu** sayacı doğrudan değiştirir. "Şu olursa bunu yap" ve "bunu on kez yinele" gibi bütün davranışlar, bu basit sayaç değişikliğiyle kurulur.

### İçerideki parçalar

- **Yazmaçlar (register).** İşlemcinin içindeki küçük saklama yerleri. Sayıları azdır; RISC-V'nin temel kümesinde 32 tane bulunur. Hesap bunların üzerinde yapılır.
- **Aritmetik mantık birimi (ALU).** Toplama, çıkarma ve karşılaştırma gibi işlemleri yapan devre.
- **Denetim birimi.** Çözülen komuta göre hangi devrenin çalışacağını ayarlar.
- **Önbellek (cache).** Sık kullanılan bellek içeriğinin yakındaki kopyası. Neden gerektiğini [sonraki derste](ders:0.1.3) göreceksin.

RISC-V gibi tasarımlarda hesap komutları belleğe doğrudan dokunmaz. Bellekteki bir sayıyı artırmak için önce sayıyı yazmaca al, sonra hesapla, sonra geri yaz. Bu üç adım, basit görünen bir işin neden birden çok komut tuttuğunu açıklar.

### Her işlemci aynı dili konuşmaz

Bir işlemcinin tanıdığı komutların tümüne **komut kümesi** denir. Masaüstü bilgisayarlarda x86-64, telefonlarda ARM yaygındır; RISC-V ise herkesin kullanabileceği açık bir standarttır. Birinin makine komutları ötekine anlamsız gelir. Bir programı indirirken "x64 mü, ARM64 mü" diye sorulmasının nedeni budur. Bazı sistemler yabancı komutları çalışma sırasında çevirebilir ama bu ek iş gerektirir.

### Saat hızı ve çekirdek

İşlemcinin adımlarını bir **saat sinyali** eşler. **Hertz (Hz)** saniyedeki vuruş sayısıdır; 3 GHz, saniyede üç milyar vuruş demektir. Vuruş ile komut aynı şey değildir. Bazı komutlar birkaç vuruş sürer, bazen de tek vuruşta birden çok komut biter. Bu yüzden iki farklı işlemciyi yalnız GHz değerine bakarak karşılaştıramazsın.

**Çekirdek (core)**, kendi komut döngüsünü bağımsız yürüten birimdir. Dört çekirdek, dört memurun yan yana çalışması gibidir. İşler ayrıysa kazanç büyüktür: biri müzik çalarken öteki sayfa açar. Ama tek bir iş sırayla yapılmak zorundaysa fazladan memur işe yaramaz. Dokuz kişinin bir mektubu aynı anda okuması mektubu kısaltmaz.

Kutunun üzerinde "8 çekirdek, 16 iş parçacığı" gibi iki sayı görebilirsin. Bazı işlemcilerde bir çekirdek işletim sistemine iki **mantıksal işlemci** gibi görünür ve boş kalan birimlerini ikinci bir işe ayırır. Bu, çekirdek sayısını gerçekten iki katına çıkarmaz.

### Kendi bilgisayarında bakmak

Linux'ta \`lscpu\` komutu işlemcinin modelini, çekirdek sayısını ve önbelleklerini yazar. Yalnız okur, hiçbir ayarı değiştirmez. Windows'ta Görev Yöneticisi'nin Performans sekmesi benzer bilgiyi gösterir.`,Örnekler:`Aşağıdaki program, oyuncak bir işlemcinin döngüsünü taklit eder. Kodu ezberlemene gerek yok; çıktıda sayacın ve yazmacın nasıl değiştiğini izle.

\`\`\`python calistir
bellek = [("YUKLE", 5), ("EKLE", 3), ("EKLE", 10), ("DUR", 0)]
sayac = 0
yazmac = 0
while True:
    islem, deger = bellek[sayac]
    print("sayac", sayac, "komut", islem, deger)
    sayac = sayac + 1
    if islem == "YUKLE":
        yazmac = deger
    elif islem == "EKLE":
        yazmac = yazmac + deger
    elif islem == "DUR":
        break
print("Sonuç:", yazmac)
\`\`\`
\`\`\`cikti
sayac 0 komut YUKLE 5
sayac 1 komut EKLE 3
sayac 2 komut EKLE 10
sayac 3 komut DUR 0
Sonuç: 18
\`\`\`

**Satır satır**

- \`bellek = [...]\` komutların sırayla durduğu listedir. İlk komutun numarası 0'dır; bilgisayarlar saymaya çoğunlukla sıfırdan başlar.
- \`while True:\` "durdurulana kadar yinele" demektir. Komut döngüsünün kendisi budur.
- \`bellek[sayac]\` getirme adımıdır: sayacın gösterdiği komutu alır.
- \`sayac = sayac + 1\` parmağı sonraki satıra kaydırır.
- \`if\` ve \`elif\` satırları çözme adımıdır: hangi komut geldiyse onun işi yapılır. \`elif\`, "değilse ve şuysa" anlamına gelir.
- \`break\` döngüden çıkar. Gerçek işlemci durmaz; iş kalmadığında işletim sistemi onu uyku durumuna geçirir.

Şimdi aynı makineye koşullu bir atlama ekleyelim. Program 3'ten geriye sayacak.

\`\`\`python calistir
bellek = [("YUKLE", 3), ("YAZ", 0), ("EKLE", -1), ("SIFIR_DEGILSE_ATLA", 1), ("DUR", 0)]
sayac = 0
yazmac = 0
while bellek[sayac][0] != "DUR":
    islem, deger = bellek[sayac]
    sayac = sayac + 1
    if islem == "YUKLE":
        yazmac = deger
    elif islem == "EKLE":
        yazmac = yazmac + deger
    elif islem == "YAZ":
        print(yazmac)
    elif islem == "SIFIR_DEGILSE_ATLA" and yazmac != 0:
        sayac = deger
print("bitti")
\`\`\`
\`\`\`cikti
3
2
1
bitti
\`\`\`

**Satır satır**

- \`("EKLE", -1)\` çıkarma yerine geçer: eksi bir eklemek bir azaltmaktır.
- \`("SIFIR_DEGILSE_ATLA", 1)\` yazmaç 0 değilse sayacı 1 yapar, yani \`YAZ\` komutuna geri döner.
- \`yazmac != 0\` "sıfıra eşit değilse" demektir. Yazmaç 0 olunca atlama yapılmaz ve sıradaki \`DUR\` komutuna geçilir.
- Bellekte beş komut var ama on bir komut yürütüldü: başta bir \`YUKLE\`, sonra üç turda üçer komut, en sonda \`DUR\`. Kısa bir program uzun süre çalışabilir.`,"Sık yapılan hatalar":`- **GHz değerini hızın kendisi sanmak.** Vuruş başına yapılan iş işlemciden işlemciye değişir. Düzeltme: Aynı programın iki makinede kaç saniyede bittiğini karşılaştır.
- **Çekirdek sayısını iki katına çıkarınca her şeyin iki kat hızlanacağını beklemek.** Bölünemeyen iş hızlanmaz. Düzeltme: Önce programın birden çok çekirdek kullanıp kullanmadığına bak.
- **İşlemci ile kasayı karıştırmak.** Kasaya "CPU" demek yaygındır ama CPU, içerideki tek bir parçadır. Düzeltme: Kutu için "kasa", hesap yapan parça için "işlemci" de.
- **Yazmaç ile belleği aynı sanmak.** Bellek milyarlarca bayt tutar ve işlemcinin dışındadır; yazmaçlar içeridedir ve sayıları azdır. Düzeltme: Arşiv ile masadaki not kâğıdı farkını hatırla.`,Özet:`- İşlemci komutları getirir, çözer, yürütür ve bunu durmadan yineler.
- Program sayacı yürütülecek komutu gösterir; atlama komutları onu değiştirerek karar ve döngü kurar.
- Hesap yazmaçlarda yapılır, veri bellekte bekler.
- GHz saniyedeki vuruş sayısıdır, tek başına hız ölçüsü değildir.
- Fazla çekirdek, yalnız iş bölünebildiğinde veya birden çok iş olduğunda kazandırır.`},y={id:e,baslik:t,sure:30,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};