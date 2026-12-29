var e=`0.1.3`,t=`Bellek (RAM), depolama ve hız farkları`,n=30,r=[`0.1.2`],i=[`RAM ile kalıcı depolama arasındaki farkı bir örnekle açıklayabilirsin`,`Yazmaç, önbellek, RAM, SSD ve HDD'yi hız ve kapasiteye göre sıralayabilirsin`,`Önbelleğin neden işe yaradığını yerellik kavramıyla anlatabilirsin`,`Yavaşlayan bir bilgisayarda belleğin yetip yetmediğini anlamak için nereye bakacağını söyleyebilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-A`,l=`ajan-inceleyici-4`,u=`2026-12-22`,d={tur:`karsilastirma`,baslik:`Aynı belge iki ayrı yerde`,sol:{baslik:`RAM (çalışma belleği)`,metin:`Belgenin şu anda düzenlediğin hâli. İşlemci buraya hızla ulaşır. Elektrik kesilince silinir.`,kod:`Rapor: 'Bugün hava güneşliydi.'`},sag:{baslik:`SSD (kalıcı depolama)`,metin:`Belgenin en son kaydettiğin hâli. Ulaşmak daha uzun sürer. Elektrik kesilse de kalır.`,kod:`Rapor: 'Bugün hava'`}},f=[{yonerge:`Bir belge yazdın, hiç kaydetmedin ve elektrik kesildi. Belge o anda yalnız hangi bellekteydi? (Kısaltmasını yaz.)`,ipucu:`Elektrik kesilince içeriği silinen bellek.`,cevaplar:[`RAM`,`ram bellek`,`bellek`],aciklama:`Açık belge RAM'de durur. Kaydetmek, onu kalıcı depolamaya kopyalamaktır. Bazı programlar bunu senin yerine aralıklarla yapar.`},{yonerge:`Drepper'ın aktardığı ölçümde birinci düzey önbelleğe erişim yaklaşık 3, ana belleğe erişim yaklaşık 240 işlemci vuruşu sürüyor. Bellek kaç kat yavaş?`,ipucu:`240'ı 3'e böl.`,cevaplar:[`80`,`80 kat`,`seksen`],aciklama:`240 / 3 = 80. İşlemci belleği beklerken yapabileceği çok sayıda işi kaçırır.`},{yonerge:`Bir program 100 kez veri istiyor. 90'ı önbellekte (3 vuruş), 10'u bellekte (240 vuruş) bulunuyor. Toplam kaç vuruş geçer?`,ipucu:`90 × 3 ile 10 × 240'ı topla.`,cevaplar:[`2670`,`2.670`],aciklama:`270 + 2400 = 2670. İsteklerin yalnız onda biri belleğe gitti ama sürenin yaklaşık yüzde 90'ını o onda bir harcadı.`},{yonerge:`Aynı 100 isteğin hepsi belleğe gitseydi kaç vuruş geçerdi?`,ipucu:`100 × 240.`,cevaplar:[`24000`,`24.000`],aciklama:`24.000 vuruş. Yüzde 90 isabetli bir önbellek bekleme süresini yaklaşık dokuzda bire indirdi.`}],p={dil:`sql`,yonerge:'Aşağıdaki sorgu, `bellekler` adlı tablodan ad ve bekleme sütunlarını getiriyor. SQL, tablolara soru sormak için kullanılan bir dildir; şimdilik yalnız son satırla ilgileneceksin.\n\n`ORDER BY` "şuna göre sırala" demektir. Sorgu şu anda ada göre, yani alfabetik sıralıyor. Son satırdaki `ad` sözcüğünü değiştirerek listeyi en hızlıdan (en az bekleme) en yavaşa sırala. Bekleme değerleri işlemci vuruşu cinsindendir.',kurulum:`CREATE TABLE bellekler (ad TEXT, bekleme INTEGER);
INSERT INTO bellekler VALUES ('Ana bellek (RAM)', 240), ('Yazmaç', 1), ('L2 önbellek', 14), ('L1 önbellek', 3);`,baslangic:`SELECT ad, bekleme
FROM bellekler
ORDER BY ad;`,cozum:`SELECT ad, bekleme
FROM bellekler
ORDER BY bekleme;`,ipuclari:["Tabloda iki sütun var: `ad` ve `bekleme`. Hız bilgisi hangisinde?",`Sıralama küçükten büyüğe yapılır. En az bekleyen en hızlıdır, bu yüzden ters çevirmen gerekmez.`,"Son satır: `ORDER BY bekleme;`"],aciklama:`Sıralama yazmaç (1), L1 (3), L2 (14), RAM (240) olur. İşlemciden uzaklaştıkça bekleme artar. Değerler Pentium M adlı eski bir işlemciye aittir; yeni işlemcilerde sayılar değişir ama sıralama aynı kalır.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Bilgisayarı kapatınca hangisinin içeriği kaybolur?`,secenekler:[{metin:`SSD`,aciklama:`SSD kalıcıdır; veriyi elektrik olmadan da saklar.`},{metin:`RAM`,dogru:!0,aciklama:`RAM içeriğini koruyabilmek için sürekli elektriğe ihtiyaç duyar.`},{metin:`HDD`,aciklama:`Sabit disk veriyi mıknatıslanmış yüzeyde tutar, elektrik kesilince silinmez.`},{metin:`USB bellek`,aciklama:`Adında bellek geçse de kalıcı depolamadır.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`İşlemcinin sık kullandığı verilerin kopyasını tutan, RAM'den küçük ve hızlı belleğe ne ad verilir?`,cevaplar:[`önbellek`,`ön bellek`,`cache`,`önbellek (cache)`],aciklama:`Önbellek, tekrar gerekecek veriyi işlemcinin yakınında tutar.`},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:`"Telefonumda 128 GB bellek var" diyen biri büyük olasılıkla neyi söylüyor?`,secenekler:[{metin:`RAM boyutunu`,aciklama:`Telefon RAM'leri bundan çok daha küçüktür; örneğin 8 veya 12 GB.`},{metin:`Önbellek boyutunu`,aciklama:`Önbellek megabaytlarla ölçülür ve ilanlarda böyle anılmaz.`},{metin:`Kalıcı depolama alanını`,dogru:!0,aciklama:`Günlük dilde ikisine de "bellek" denir. 128 GB, fotoğraf ve uygulamaların durduğu alandır.`}]},{id:`s4`,zorluk:`orta`,tur:`log`,soru:"Yavaşlayan bir Linux bilgisayarda `free -h` çıktısı aşağıda. En olası darboğaz hangisidir?",metin:`$ free -h
               total   used   free  shared  buff/cache  available
Mem:           3.8Gi  3.6Gi   90Mi    40Mi       210Mi      120Mi
Swap:          2.0Gi  1.9Gi  100Mi`,secenekler:[{metin:`İşlemcinin çekirdek sayısı`,aciklama:`Bu çıktı işlemci hakkında bir şey söylemez.`},{metin:`Diskin dolması`,aciklama:"`free` dosyalar için ayrılan disk alanını göstermez. Onun için `df -h` kullanılır."},{metin:`Ağ bağlantısı`,aciklama:`Tabloda ağla ilgili bir ölçüm yok.`},{metin:`Belleğin yetmemesi`,dogru:!0,aciklama:`Kullanılabilir bellek yalnız 120 MiB ve takas alanı neredeyse dolu. Sistem sürekli diske taşıma yapıyor olabilir.`}]},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:"`free` çıktısında `free` sütunu düşük ama `available` sütunu yüksek. Bu ne anlatır?",secenekler:[{metin:`Belleğin bir bölümü gerektiğinde boşaltılabilecek önbellek olarak kullanılıyor`,dogru:!0,aciklama:`Linux boş duran belleği dosya kopyaları için kullanır. Program isteyince geri verir.`},{metin:`Bellek modülü bozuk`,aciklama:`Bu iki sütunun farklı olması arıza değil, olağan durumdur.`},{metin:`Bellek bitmek üzere, bu yüzden bilgisayara hemen yeni bir RAM modülü eklenmeli`,aciklama:"Karar için `available` değerine bakılır; o yüksekse yeni programlara yer vardır."}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`Milyonlarca sayıyı toplayan iki program var. Biri sayıları bellekteki sırasıyla, öteki rastgele konumlardan okuyor. Toplama sayısı aynı. Neden sırayla okuyan genellikle çok daha hızlıdır?`,secenekler:[{metin:`Rastgele konumlardan okunan sayılar genellikle daha büyük olduğu için`,aciklama:`Sayılar aynı; yalnız okunma sırası farklı.`},{metin:`Bellek komşu verileri birlikte önbelleğe getirdiği için`,dogru:!0,aciklama:`Bir değer istenince yanındakiler de aynı blokla gelir. Sırayla okuyan bunları hazır bulur, rastgele okuyan sık sık belleği bekler.`},{metin:`Sırayla okuma daha az toplama gerektirdiği için`,aciklama:`Soruda toplama sayısının aynı olduğu belirtiliyor.`},{metin:`Rastgele okuma diski kullandığı için`,aciklama:`İki program da bellekten okuyor. Fark önbellek isabetinden gelir.`}]}],h=[{on:`RAM ile SSD arasındaki temel fark nedir?`,arka:`RAM hızlıdır ve elektrik kesilince silinir. SSD daha yavaştır ama kalıcıdır.`},{on:`Hızlıdan yavaşa bellek sıradüzeni?`,arka:`Yazmaç, önbellek, RAM, SSD, HDD. Hız azaldıkça kapasite büyür.`},{on:`Zamansal yerellik nedir?`,arka:`Az önce kullanılan verinin yakında yeniden kullanılma eğilimi.`},{on:`Uzamsal yerellik nedir?`,arka:`Kullanılan verinin komşularının da yakında kullanılma eğilimi.`},{on:`Takas alanı (swap) ne işe yarar?`,arka:`RAM yetmeyince az kullanılan bellek içeriğini diske taşır. Çökmeyi önler ama yavaştır.`}],g=[{terim:`Bellek`,en:`RAM (random access memory)`,tanim:`Çalışan programların ve verilerinin durduğu, elektrik kesilince silinen hızlı bellek.`},{terim:`Kalıcı depolama`,en:`persistent storage`,tanim:`Elektrik olmadan da veriyi saklayan birim: SSD, HDD, USB bellek.`},{terim:`Önbellek`,en:`cache`,tanim:`Yavaş bir kaynaktan alınan verinin hızlı bir yerde tutulan kopyası.`},{terim:`Takas alanı`,en:`swap`,tanim:`RAM'e sığmayan bellek içeriğinin taşındığı disk alanı.`}],_=[{ad:`Ulrich Drepper, Memory part 2: CPU caches (LWN)`,url:`https://lwn.net/Articles/252125/`},{ad:`Linux kılavuz sayfaları: free(1)`,url:`https://man7.org/linux/man-pages/man1/free.1.html`},{ad:`Linux kılavuz sayfaları: proc_meminfo(5)`,url:`https://man7.org/linux/man-pages/man5/proc_meminfo.5.html`},{ad:`Linux çekirdek belgeleri: Bellek yönetimi kavramları (sayfa önbelleği, takas)`,url:`https://docs.kernel.org/admin-guide/mm/concepts.html`}],v={Sezgi:`Çalışma masanı düşün. Elindeki kalemle yazdığın kâğıt tam önünde. Masanın üzerinde birkaç açık kitap var. Diğer kitapların odadaki rafta, çok eskiler ise bodrumdaki kolilerde duruyor. Önündeki kâğıda bakmak bir an, masadaki kitabı açmak birkaç saniye, bodruma inmek dakikalar sürer. Yine de her şeyi masaya yığamazsın; masa küçüktür.

Bilgisayar da aynı uzlaşmayı yapar. Önündeki kâğıt **yazmaç**, masa **önbellek** ve **RAM**, raf ile bodrum **kalıcı depolama**dır. Hızlı yer küçük, büyük yer yavaştır. İyi bir düzen, gerekecek şeyi önceden masaya koyar.

Benzetmenin sınırı: Masandaki kitaplar gece de orada kalır. RAM'in içeriği elektrik kesilince silinir. Yani her akşam masanın tamamen boşaldığını, yalnız rafa kaldırdıklarının kaldığını düşün.`,"Teknik anlatım":`### İki ayrı görev

**RAM**, çalışan programların ve üzerinde çalıştıkları verilerin durduğu yerdir. İşlemci RAM'deki her adrese doğrudan ulaşabilir. RAM **uçucudur**: içeriğini korumak için sürekli elektrik ister.

**Kalıcı depolama** dosyaların, uygulamaların ve işletim sisteminin durduğu yerdir. Elektrik olmadan da saklar. İki yaygın türü vardır:

- **HDD (sabit disk).** Dönen plakaların üzerinde hareketli bir kafa okur ve yazar. Kafanın doğru yere gitmesi zaman alır, bu yüzden dağınık küçük dosyalarda yavaştır.
- **SSD (katı hâl sürücüsü).** Hareketli parçası yoktur, veriyi flash bellek yongalarında tutar. Dağınık okumada HDD'den çok daha hızlıdır.

Bir programı açtığında dosyaları depolamadan RAM'e kopyalanır. "Kaydet" dediğinde ters yönde kopya yapılır. Bir uygulamanın ilk açılışı yavaş, hemen ardından ikinci açılışı hızlıysa nedeni çoğu zaman dosyaların bir kopyasının hâlâ RAM'de durmasıdır.

### Hız farkı ne kadar

Ulrich Drepper'ın bellek üzerine yazdığı ve LWN'de yayımlanan incelemede, Intel'in Pentium M işlemcisi için verdiği yaklaşık değerler şöyledir:

| Nereden | Yaklaşık bekleme (işlemci vuruşu) | 1 vuruş 1 saniye olsaydı |
|---|---|---|
| Yazmaç | 1 veya daha az | 1 saniye |
| L1 önbellek | 3 | 3 saniye |
| L2 önbellek | 14 | 14 saniye |
| Ana bellek (RAM) | 240 | 4 dakika |

Bu eski bir işlemcidir; bugünkü sayılar modele göre değişir. Kalıcı olan, aradaki farkın büyüklüğüdür. SSD ve HDD tabloda yok ama ikisi de RAM'den çok daha yavaştır, HDD en yavaşlarıdır.

### Önbellek neden işe yarar

Önbellek RAM'in küçük bir bölümünü tutabilir. Yine de isteklerin çoğunu karşılar, çünkü programlar belleği rastgele kullanmaz. Buna **yerellik** denir:

- **Zamansal yerellik.** Az önce kullanılan veri yakında yine kullanılır. Döngüdeki sayaç buna örnektir.
- **Uzamsal yerellik.** Kullanılan verinin komşusu da yakında kullanılır. Bir listeyi baştan sona gezmek buna örnektir. Bu yüzden önbellek tek bir baytı değil, komşularıyla birlikte bir bloğu getirir.

İstenen veri önbellekte varsa **isabet**, yoksa **ıska** denir. Alıştırmada göreceğin gibi az sayıda ıska bile toplam sürenin büyük bölümünü oluşturabilir.

Önbellek fikri yalnız işlemciye özgü değildir. Tarayıcın sayfadaki resimleri, işletim sistemi disk dosyalarını aynı nedenle yakında tutar.

### Bellek yetmezse

RAM dolduğunda işletim sistemi az kullanılan bölümleri diskteki **takas alanına (swap)** taşıyabilir. Bu, programların hemen kapanmasını önler. Ama taşınan veri yeniden gerektiğinde diskten geri okunur ve bilgisayar belirgin biçimde yavaşlar. Çok sayıda sekme açıkken her tıklamanın geç yanıt vermesi bunun tipik belirtisidir.

Linux'ta \`free -h\` belleğin durumunu gösterir. Yalnız okur, ayar değiştirmez. \`-h\`, sayıları okunur birimlerle yazdırır. Bakman gereken sütun \`available\`, yani yeni programlara takas yapmadan verilebilecek tahmini bellektir. \`free\` sütununun düşük olması tek başına sorun değildir: Linux boştaki belleği dosya önbelleği olarak kullanır, gerektiğinde geri verir.

### "Kaydet" dediğinde ne olur

Kaydetme bile göründüğü kadar tek adımlı değildir. İşletim sistemi dosyayı çoğu zaman önce kendi RAM'indeki yazma kuyruğuna alır, diske biraz sonra yazar. Böylece program beklemez. Ama arada elektrik kesilirse "kaydettim" sandığın son değişiklik kaybolabilir. USB belleği çıkarmadan önce "güvenle kaldır" demenin nedeni de budur: bekleyen yazmaların bitmesini sağlar.

### Kapasite ile hızı birlikte düşünmek

Daha çok RAM, işlemciyi hızlandırmaz; yalnız masayı genişletir. Bütün işlerin zaten sığıyorsa ek bellek fark ettirmez. Sığmıyorsa etkisi büyüktür, çünkü takas biter. Daha büyük SSD de programları kendiliğinden hızlandırmaz, daha çok dosya saklatır. HDD'den SSD'ye geçmek ise farklı bir değişikliktir: kapasiteyi değil, erişim süresini iyileştirir. Yükseltmeden önce hangi sorunu çözdüğünü söyleyebilmelisin.`,Örnekler:`İlk örnek, önbellek isabetinin toplam süreye etkisini hesaplar. Yukarıdaki tablodan L1 için 3, RAM için 240 vuruş alıyoruz.

\`\`\`python calistir
def toplam_vurus(istek, isabet_yuzdesi):
    isabet = istek * isabet_yuzdesi // 100
    iska = istek - isabet
    return isabet * 3 + iska * 240

for yuzde in [0, 50, 90, 99]:
    print("isabet %", yuzde, "->", toplam_vurus(1000, yuzde), "vuruş")
\`\`\`
\`\`\`cikti
isabet % 0 -> 240000 vuruş
isabet % 50 -> 121500 vuruş
isabet % 90 -> 26700 vuruş
isabet % 99 -> 5370 vuruş
\`\`\`

**Satır satır**

- \`def toplam_vurus(...)\` adı olan küçük bir tarif tanımlar. Buna işlev denir. Parantezdeki adlar dışarıdan verilecek bilgilerdir.
- \`isabet\` önbellekte bulunan, \`iska\` belleğe gitmek zorunda kalan istek sayısıdır. \`//\` küsuratsız bölmedir.
- \`return\` sonucu geri verir: her isabet 3, her ıska 240 vuruş sayılır.
- \`for yuzde in [...]\` listedeki her değer için alttaki satırı yineler.
- Yüzde 90'dan yüzde 99'a çıkmak küçük görünür, oysa süreyi beşte bire indirir. Iska sayısı 100'den 10'a düşmüştür.

İkinci örnek, en son kullanılan üç şeyi tutan küçük bir önbelleği taklit eder.

\`\`\`python calistir
onbellek = []
for sayfa in ["A", "B", "A", "C", "D", "A", "B"]:
    if sayfa in onbellek:
        print(sayfa, "isabet")
        onbellek.remove(sayfa)
    else:
        print(sayfa, "ıska, bellekten getirildi")
    onbellek.append(sayfa)
    if len(onbellek) > 3:
        onbellek.pop(0)
print("Önbellekte:", onbellek)
\`\`\`
\`\`\`cikti
A ıska, bellekten getirildi
B ıska, bellekten getirildi
A isabet
C ıska, bellekten getirildi
D ıska, bellekten getirildi
A isabet
B ıska, bellekten getirildi
Önbellekte: ['D', 'A', 'B']
\`\`\`

**Satır satır**

- \`onbellek = []\` boş bir liste açar.
- \`if sayfa in onbellek\` "bu sayfa listede var mı" diye sorar.
- \`append\` sayfayı listenin sonuna, yani "en son kullanılan" konumuna ekler. \`remove\` eski konumundan çıkarır.
- Listede üçten çok öge olunca \`pop(0)\` en baştakini, yani en uzun süredir kullanılmayanı atar.
- \`B\` ilk gelişinde önbelleğe alınmıştı ama araya C ve D girince atıldı. Son satırlarda yeniden ıska olması bundandır.`,"Sık yapılan hatalar":`- **RAM ile depolamaya aynı adı vermek.** "Belleğim doldu" iki farklı soruna işaret edebilir. Düzeltme: "RAM" veya "depolama alanı" diyerek hangisini kastettiğini söyle.
- **Yavaşlayan bilgisayarda dosya silerek RAM açmaya çalışmak.** Fotoğraf silmek depolamayı boşaltır, RAM'i değil. Düzeltme: Kullanmadığın programları ve sekmeleri kapat.
- **Boş RAM görünce sevinmek, az görünce korkmak.** Linux boş belleği önbellek yapar. Düzeltme: \`free\` yerine \`available\` sütununa bak.
- **Kaydetmeden uzun süre çalışmak.** Kaydedilmemiş iş yalnız RAM'dedir. Düzeltme: Sık kaydet veya otomatik kaydetmeyi aç.`,Özet:`- RAM çalışan işleri tutar, hızlıdır ve elektrik kesilince silinir. SSD ve HDD kalıcıdır ama daha yavaştır.
- İşlemciye yaklaştıkça bellek hızlanır ve küçülür: yazmaç, önbellek, RAM, depolama.
- Önbellek yerellik sayesinde işe yarar; az sayıda ıska bile süreyi belirleyebilir.
- RAM yetmezse takas alanı kullanılır ve sistem yavaşlar.
- Linux'ta karar için \`free -h\` çıktısındaki \`available\` sütununa bak.`},y={id:e,baslik:t,sure:30,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};