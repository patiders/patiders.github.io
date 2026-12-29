var e=`0.3.1`,t=`İşletim sistemi ne yapar`,n=30,r=[`0.1.5`],i=[`İşletim sisteminin beş temel görevini örnekle açıklayabilirsin`,`Çekirdek ile kullanıcı alanı arasındaki sınırın neden var olduğunu anlatabilirsin`,`Bir programın dosya açarken işletim sisteminden ne istediğini adım adım izleyebilirsin`,`Tek çekirdekte birden çok programın nasıl aynı anda çalışıyor göründüğünü gösterebilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-A`,l=`ajan-inceleyici-4`,u=`2026-12-22`,d={tur:`akis`,baslik:`Bir düzenleyici dosya açmak istediğinde`,adimlar:[{baslik:`Uygulama`,metin:`Düzenleyici diske kendisi dokunamaz. İşletim sisteminden dosyayı açmasını ister.`,kod:`open("/home/ada/not.txt")`},{baslik:`Denetim`,metin:`Çekirdek dosyanın var olup olmadığına ve bu kullanıcının okuma izni bulunup bulunmadığına bakar.`,kod:`ada → okuma izni var mı?`},{baslik:`Aygıt`,metin:`İzin varsa çekirdek, disk sürücüsü üzerinden gerekli baytları okur.`,kod:`çekirdek → sürücü → SSD`},{baslik:`Yanıt`,metin:`Veri uygulamanın belleğine kopyalanır. İzin yoksa veri yerine hata döner.`,kod:`"Bugün..."  veya  Permission denied`}]},f=[{yonerge:`İşletim sisteminin donanımı yöneten, en yüksek yetkiyle çalışan bölümünün adı nedir?`,ipucu:`Bir meyvenin ortasındaki sert parçayla aynı ad.`,cevaplar:[`çekirdek`,`kernel`],aciklama:`Çekirdek (kernel) işlemciyi, belleği ve aygıtları yönetir. Uygulamalar ondan hizmet ister.`},{yonerge:`Bir programın çekirdekten hizmet istemesine ne ad verilir? (iki sözcük)`,ipucu:`Program sistemi bir iş için "çağırır".`,cevaplar:[`sistem çağrısı`,`system call`,`syscall`,`sistem cagrisi`],aciklama:`Dosya açmak, ağdan veri almak veya yeni süreç başlatmak sistem çağrısıyla olur.`},{yonerge:`Tek çekirdekte üç program sırayla 10'ar milisaniye çalışıyor. Bir programın sırası yeniden gelene kadar en fazla kaç milisaniye bekler?`,ipucu:`Kendisi dışındaki programların sürelerini topla.`,cevaplar:[`20`,`20 ms`,`20 milisaniye`,`yirmi`],aciklama:`Öteki iki program 10'ar ms kullanır. 20 ms'lik bekleme insana kesintisiz gelir.`}],p={dil:`python`,yonerge:'Bu program bir dosya oluşturup içine yazıyor, sonra dosyayı yeniden okuyup ekrana yazdırıyor. Her adımda Python, işletim sisteminden hizmet istiyor. Dosya yalnız uygulamanın içindeki sanal alanda oluşur.\n\nŞu anda dosyada tek satır var. Senden istenen, ikinci satır olarak `Ikinci satir` yazdırman. Var olan `dosya.write(...)` satırını örnek al ve hemen altına, **aynı girintiyle**, yani başında dört boşlukla, bir satır daha ekle. `\\n` "burada satır bitti" demektir.',baslangic:`with open("gunluk.txt", "w", encoding="utf-8") as dosya:
    dosya.write("Birinci satir\\n")

with open("gunluk.txt", encoding="utf-8") as dosya:
    print(dosya.read())`,cozum:`with open("gunluk.txt", "w", encoding="utf-8") as dosya:
    dosya.write("Birinci satir\\n")
    dosya.write("Ikinci satir\\n")

with open("gunluk.txt", encoding="utf-8") as dosya:
    print(dosya.read())`,sinama:`with open("gunluk.txt", encoding="utf-8") as d:
    satirlar = d.read().split("\\n")
assert satirlar[0].strip() == "Birinci satir", "İlk satır değişmiş. Onu olduğu gibi bırak."
assert len(satirlar) > 1 and satirlar[1].strip() == "Ikinci satir", "Dosyanın ikinci satırı 'Ikinci satir' olmalı. İlk satırın sonundaki \\\\n işaretini de koru."`,ipuclari:['`dosya.write("Birinci satir\\n")` satırını kopyalayıp hemen altına yapıştır.',"Yapıştırdığın satırda yalnız `Birinci` sözcüğünü `Ikinci` yap. Başındaki dört boşluk kalmalı.",'Eklenecek satır: `    dosya.write("Ikinci satir\\n")`'],aciklama:'`open` dosyayı açmayı, `write` yazmayı ister. `with` bloğu bitince dosya kapanır ve bekleyen veri işletim sistemine teslim edilir. `"w"` dosyayı sıfırdan yazar; var olan bir dosyada kullanırsan eski içeriği siler.'},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Aşağıdakilerden hangisi işletim sistemidir?`,secenekler:[{metin:`Tarayıcı`,aciklama:`Tarayıcı, işletim sistemi üzerinde çalışan bir uygulamadır.`},{metin:`UEFI`,aciklama:`UEFI donanım yazılımıdır; işletim sistemini başlatmaya yardım eder.`},{metin:`Android`,dogru:!0,aciklama:`Android telefon ve tabletlerde donanımı yönetir, uygulamaları çalıştırır.`},{metin:`SSD`,aciklama:`SSD bir donanım parçasıdır.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Çalışmakta olan bir programa işletim sistemi dilinde ne ad verilir?`,cevaplar:[`süreç`,`process`,`proses`],aciklama:`Program diskteki dosyadır, süreç onun çalışan hâlidir. Aynı programdan birden çok süreç olabilir.`},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:`Bir uygulama çöktüğünde öteki uygulamalar neden genellikle çalışmayı sürdürür?`,secenekler:[{metin:`Her uygulama ayrı bir işlemci kullandığı için`,aciklama:`Uygulamalar aynı çekirdekleri paylaşır. Ayrılık işlemcide değil bellektedir.`},{metin:`İşletim sistemi çöken uygulamanın yedeğini hemen devreye soktuğu için`,aciklama:`İşletim sistemi çalışan uygulamaların yedeğini tutmaz.`},{metin:`İşletim sistemi süreçlerin belleğini birbirinden ayırdığı için`,dogru:!0,aciklama:`Bir süreç başkasının belleğine doğrudan yazamaz. Hata kendi sınırları içinde kalır.`}]},{id:`s4`,zorluk:`orta`,tur:`log`,soru:`Bir program çalıştırıldığında aşağıdaki kayıt oluştu. Program neden dosyayı okuyamadı?`,metin:`program : rapor-okuyucu   kullanıcı: ada
istek   : open("/home/mert/rapor.txt", okuma)
yanıt   : Permission denied`,secenekler:[{metin:`ada kullanıcısının okuma izni yok`,dogru:!0,aciklama:`Çekirdek isteği aldı ve izin denetiminde reddetti. "Permission denied" tam olarak bunu söyler.`},{metin:`Dosya silinmiş`,aciklama:`Dosya olmasaydı yanıt "No such file or directory" olurdu.`},{metin:`Disk bozulmuş`,aciklama:`Donanım hatasında "Input/output error" gibi başka bir ileti beklenir.`},{metin:`Programda yazım hatası var`,aciklama:`İstek çekirdeğe düzgün ulaşmış; reddedilme nedeni yetkidir.`}]},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:`Tek çekirdekli eski bir bilgisayarda hem müzik çalıp hem yazı yazabiliyorsun. Bu nasıl oluyor?`,secenekler:[{metin:`İşlemci çekirdeği iki programın komutlarını aynı vuruşta yürütüyor`,aciklama:`Tek çekirdek belirli bir anda bir süreci yürütür. Aynı anda görünmesinin nedeni hızlı geçiştir.`},{metin:`İşletim sistemi süreçler arasında çok hızlı geçiş yapıyor`,dogru:!0,aciklama:`Her sürece kısa zaman dilimleri verilir. Geçişler insanın fark edemeyeceği kadar sıktır.`},{metin:`Müzik işlemci kullanmadan çalıyor`,aciklama:`Ses aygıtı yardım eder ama sesi hazırlayan program işlemciye düzenli olarak ihtiyaç duyar.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`Uygulamaların donanıma doğrudan erişmesine izin verilseydi en ciddi sonuç ne olurdu?`,secenekler:[{metin:`Her uygulama kendi sürücüsünü taşıyacağı için diskte daha büyük yer kaplardı`,aciklama:`Her uygulama kendi sürücüsünü taşısaydı bu da olurdu ama en ciddi sonuç değildir.`},{metin:`Ekran çözünürlüğü düşerdi`,aciklama:`Erişim biçimi çözünürlüğü belirlemez.`},{metin:`Bilgisayar daha yavaş açılırdı`,aciklama:`Açılış süresi bu sınırla doğrudan ilgili değildir.`},{metin:`Her uygulama bütün dosyaları izin denetimi olmadan okuyabilirdi`,dogru:!0,aciklama:`İzinleri uygulayan çekirdektir. Diske doğrudan ulaşan program bu denetimin yanından geçerdi.`}]}],h=[{on:`İşletim sisteminin beş temel görevi nedir?`,arka:`Süreçleri yönetmek, belleği paylaştırmak, dosyaları düzenlemek, aygıtlarla konuşmak, kullanıcıları ve izinleri denetlemek.`},{on:`Çekirdek (kernel) nedir?`,arka:`İşletim sisteminin donanımı yöneten, en yüksek yetkiyle çalışan bölümü.`},{on:`Sistem çağrısı nedir?`,arka:`Bir programın çekirdekten hizmet istemesi: dosya açma, ağ kullanma, süreç başlatma gibi.`},{on:`Program ile süreç arasındaki fark nedir?`,arka:`Program diskteki dosyadır. Süreç, onun bellekte çalışan hâlidir.`}],g=[{terim:`İşletim sistemi`,en:`operating system`,tanim:`Donanımı yöneten ve uygulamalara ortak hizmet veren yazılım.`},{terim:`Sistem çağrısı`,en:`system call`,tanim:`Uygulamanın çekirdekten bir işi yapmasını istediği denetimli geçit.`},{terim:`Zamanlayıcı`,en:`scheduler`,tanim:`Hangi sürecin hangi çekirdekte ne kadar çalışacağına karar veren çekirdek bölümü.`},{terim:`Kullanıcı alanı`,en:`user space`,tanim:`Uygulamaların kısıtlı yetkiyle çalıştığı bölüm.`}],_=[{ad:`Linux kılavuz sayfaları: syscalls(2), sistem çağrıları`,url:`https://man7.org/linux/man-pages/man2/syscalls.2.html`},{ad:`Linux kılavuz sayfaları: open(2)`,url:`https://man7.org/linux/man-pages/man2/open.2.html`},{ad:`Linux kılavuz sayfaları: fork(2), süreç oluşturma`,url:`https://man7.org/linux/man-pages/man2/fork.2.html`},{ad:`Linux çekirdek belgeleri: Bellek yönetimi kavramları (sanal bellek)`,url:`https://docs.kernel.org/admin-guide/mm/concepts.html`}],v={Sezgi:`Büyük bir apartmanda yönetici olduğunu düşün. Asansörün sırasını, ortak suyun paylaşımını, depoların kime ait olduğunu, kimin hangi kapıyı açabileceğini sen düzenlersin. Daire sahipleri kazan dairesine kendileri inip vanaları çevirmez; senden ister. Böylece biri sıcak suyu tek başına bitiremez, kimse de komşusunun deposuna giremez.

**İşletim sistemi** bilgisayarın yöneticisidir. Uygulamalar daire sakinleri, donanım ise ortak tesisattır. İyi bir yönetici göze batmaz. Varlığını çoğunlukla bir isteğin reddedildiğinde veya bir şey bozulduğunda fark edersin.

Benzetmenin sınırı: Apartman yöneticisi günde birkaç istek alır ve unutabilir. İşletim sistemi saniyede binlerce isteği aynı kurallarla yanıtlar. Ayrıca apartman sakini yöneticiyi atlayıp kazan dairesine inebilir; bilgisayarda ise işlemcinin kendisi uygulamaları bu sınırda durdurur.`,"Teknik anlatım":`Windows, Linux, macOS, Android ve iOS birer **işletim sistemidir (operating system)**. Görünüşleri farklıdır ama hepsi aynı temel işleri yapar.

### Beş temel görev

| Görev | Olmasaydı |
|---|---|
| **Süreç yönetimi:** programları başlatır, durdurur, işlemciyi paylaştırır | Aynı anda tek program çalışırdı |
| **Bellek yönetimi:** her sürece ayrı alan verir | Bir programın hatası ötekini bozardı |
| **Dosya sistemi:** diskteki baytları ad ve klasörle düzenler | "Rapor 2.417.664. bayttan başlıyor" demen gerekirdi |
| **Aygıt yönetimi:** sürücüler aracılığıyla donanımla konuşur | Her uygulama her yazıcıyı tanımak zorunda kalırdı |
| **Kullanıcı ve izinler:** kimin neye erişeceğini denetler | Herkes herkesin dosyasını okurdu |

### Çekirdek ve kullanıcı alanı

İşletim sisteminin merkezinde **çekirdek (kernel)** bulunur. Çekirdek donanıma tam erişimle çalışır. Senin açtığın uygulamalar ise **kullanıcı alanında (user space)**, kısıtlı yetkiyle çalışır.

Bu ayrım yalnız bir anlaşma değildir. İşlemcinin farklı yetki düzeyleri vardır. Kısıtlı düzeydeki bir program yasak bir komut yürütmeye veya kendisine ait olmayan bir belleğe ulaşmaya kalkarsa işlemci onu durdurur ve denetimi çekirdeğe verir. Çekirdek çoğu zaman programı sonlandırır. "Program beklenmedik biçimde kapandı" iletisinin arkasında sıklıkla bu vardır.

Masaüstü, dosya gezgini ve ayarlar penceresi de işletim sistemiyle birlikte gelir ama çoğunlukla kullanıcı alanında çalışan programlardır. Dosya gezginin donduğunda bilgisayarın tamamının durmaması bundandır.

### Sistem çağrısı: denetimli geçit

Bir uygulama dosya açmak, ağdan veri almak veya yeni bir program başlatmak istediğinde çekirdeğe başvurur. Bu başvuruya **sistem çağrısı (system call)** denir. Linux belgeleri onu, uygulama ile çekirdek arasındaki temel arayüz olarak tanımlar.

Bir metin dosyasını okumak yaklaşık şöyle ilerler:

1. Program \`open\` çağrısıyla dosyayı açmak ister.
2. Çekirdek yolu izler, dosyayı bulur ve izni denetler.
3. İzin varsa programa küçük bir numara verir. Program bundan sonra dosyadan bu numarayla söz eder.
4. Program \`read\` ile baytları ister, işi bitince \`close\` ile kapatır.

Bu çağrıları genellikle kendin yazmazsın. Python'daki \`open(...)\` işlevi senin yerine yapar. Ama hata iletileri bu katmandan gelir. "Permission denied" veya "No such file or directory" gördüğünde konuşan, çoğu zaman çekirdektir.

### Aynı anda çalışıyor görünmek

Bilgisayarında aynı anda yüzlerce süreç bulunabilir, ama çekirdek sayısı bundan çok daha azdır. **Zamanlayıcı (scheduler)** her sürece kısa bir zaman dilimi verir, sonra ötekine geçer. Geçişler çok sık olduğu için hepsi birlikte ilerliyormuş gibi görünür.

Süreçlerin çoğu aslında bekler: tuşa basmanı, ağdan yanıt gelmesini, diskin okumasını. Bekleyen süreç işlemci harcamaz. Bu yüzden 200 sürecin açık olması bilgisayarın yorgun olduğu anlamına gelmez; önemli olan kaçının gerçekten çalışmak istediğidir.

### Belleği paylaştırmak

Her süreç, belleğin tamamı kendisininmiş gibi çalışır. Gerçekte çekirdek ve işlemci, sürecin kullandığı adresleri fiziksel bellekteki yerlere çevirir. Buna **sanal bellek** denir. İki program aynı adres numarasını kullanabilir, ama ikisi farklı fiziksel yerlere bağlanır. Bu düzenin üç yararı vardır:

- Süreçler birbirinin verisini doğrudan okuyamaz ve bozamaz.
- Çekirdek, az kullanılan bölümleri takas alanına taşıyabilir; program bunu fark etmez.
- Süreç kapanınca kullandığı bellek topluca geri alınır. Programı kapatmanın bellek açmasının nedeni budur.

Bir tarayıcı sekmesindeki sayfanın bankacılık uygulamanın belleğini okuyamaması da bu ayrıma dayanır. Aynı kullanıcının programları arasında dosya düzeyinde her zaman böyle bir duvar yoktur. Masaüstünde çalıştırdığın bir program çoğu zaman senin okuyabildiğin dosyaları okuyabilir.

### Farklı işletim sistemleri

- **Windows:** Microsoft geliştirir. Masaüstü ve kurum bilgisayarlarında yaygındır.
- **Linux:** Açık kaynaklı bir çekirdektir. Ubuntu ve Debian gibi dağıtımlar bu çekirdeği araçlarla birleştirir. Sunucularda çok yaygındır.
- **Android:** Linux çekirdeği üzerine kuruludur.
- **macOS ve iOS:** Apple'ın kendi cihazları için geliştirdiği sistemlerdir.

Birinde öğrendiğin kavramlar ötekilere taşınır. Süreç, dosya, izin ve sürücü her yerde vardır, yalnız komutların ve menülerin adları değişir. Bu uygulamada Linux'u temel alacağız, çünkü açık belgelidir ve güvenlik işlerinde sık kullanılır.`,Örnekler:`İlk örnek, çekirdeğin bir isteği nasıl yanıtladığını gösterir. Program önce var olmayan, sonra var olan bir dosyayı açmak ister.

\`\`\`python calistir
def ac_ve_oku(ad):
    try:
        with open(ad, encoding="utf-8") as dosya:
            return dosya.read()
    except FileNotFoundError:
        return "işletim sistemi: böyle bir dosya yok"

print(ac_ve_oku("olmayan.txt"))

with open("merhaba.txt", "w", encoding="utf-8") as dosya:
    dosya.write("selam")

print(ac_ve_oku("merhaba.txt"))
\`\`\`
\`\`\`cikti
işletim sistemi: böyle bir dosya yok
selam
\`\`\`

**Satır satır**

- \`def ac_ve_oku(ad):\` adını verdiğin dosyayı okumayı deneyen bir işlev tanımlar.
- \`try\` "bunu dene", \`except\` "şu hata gelirse bunu yap" demektir. Program çökmek yerine yanıtı ele alır.
- \`FileNotFoundError\`, Python'un işletim sisteminden gelen "böyle bir dosya yok" yanıtını adlandırma biçimidir.
- \`open("merhaba.txt", "w")\` yazmak için açar. Dosya yoksa işletim sistemi oluşturur.
- Aynı istek ikinci kez yapıldığında yanıt değişti, çünkü artık dosya var.

İkinci örnek, küçük bir zamanlayıcıyı taklit eder. Üç işin her tur en çok iki birim çalışmasına izin verilir.

\`\`\`python calistir
isler = [["müzik", 3], ["indirme", 5], ["saat", 1]]
while isler:
    ad, kalan = isler.pop(0)
    calisan = min(2, kalan)
    kalan = kalan - calisan
    print(ad, calisan, "birim çalıştı, kalan", kalan)
    if kalan > 0:
        isler.append([ad, kalan])
\`\`\`
\`\`\`cikti
müzik 2 birim çalıştı, kalan 1
indirme 2 birim çalıştı, kalan 3
saat 1 birim çalıştı, kalan 0
müzik 1 birim çalıştı, kalan 0
indirme 2 birim çalıştı, kalan 1
indirme 1 birim çalıştı, kalan 0
\`\`\`

**Satır satır**

- \`isler\` her işin adını ve kalan iş miktarını tutan bir sıradır.
- \`isler.pop(0)\` sıranın başındakini alır.
- \`min(2, kalan)\` en çok iki birim çalışmasını sağlar; daha az iş kaldıysa o kadar çalışır.
- İşi bitmeyen süreç sıranın sonuna döner.
- "saat" işi yalnız bir birim istiyordu ve uzun süren indirmenin bitmesini beklemeden tamamlandı. Zaman dilimlerinin yararı budur. Gerçek zamanlayıcılar öncelikleri de hesaba katar.`,"Sık yapılan hatalar":`- **İşletim sistemini masaüstü görüntüsünden ibaret sanmak.** Pek çok sunucuda masaüstü yoktur. Düzeltme: Görevlerine bak: süreç, bellek, dosya, aygıt, izin.
- **"Permission denied" iletisini arıza sanmak.** Çoğu zaman sistem doğru çalışıyordur. Düzeltme: Önce hangi kullanıcı olduğuna ve dosyanın iznine bak.
- **Her sorunda yönetici olarak çalıştırmak.** Denetimi ortadan kaldırır, asıl nedeni gizler. Düzeltme: Eksik olan tek izni bul.
- **Çok süreç görünce endişelenmek.** Çoğu bekliyordur. Düzeltme: Sayıya değil, işlemci ve bellek kullanımına bak.`,Özet:`- İşletim sistemi süreçleri, belleği, dosyaları, aygıtları ve izinleri yönetir.
- Çekirdek tam yetkiyle, uygulamalar kısıtlı yetkiyle çalışır. Sınırı işlemci de uygular.
- Uygulama donanıma dokunmaz, sistem çağrısıyla çekirdekten ister ve çekirdek izni denetler.
- Zamanlayıcı kısa dilimlerle geçiş yaparak programları aynı anda çalışıyor gösterir.
- Kavramlar bütün işletim sistemlerinde ortaktır; adlar ve menüler değişir.`},y={id:e,baslik:t,sure:30,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};