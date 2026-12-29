var e=`0.1.4`,t=`Donanım parçaları ve birbirine bağlanması`,n=35,r=[`0.1.3`],i=[`Kasanın içindeki ana parçaları tanıyıp her birinin görevini söyleyebilirsin`,`İki parçanın uyumlu olup olmadığını etiketlerinden denetleyebilirsin`,`Veri yolu, yuva ve bağlantı noktası kavramlarını ayırt edebilirsin`,`Açılmayan bir bilgisayarda parçaları sırayla eleyerek neden arayabilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-A`,l=`ajan-inceleyici-4`,u=`2026-12-22`,d={tur:`akis`,baslik:`Bir fotoğraf diskten ekrana giderken geçtiği parçalar`,adimlar:[{baslik:`SSD`,metin:`Fotoğraf dosyası kalıcı olarak burada durur. Açma isteği gelince okunur.`,kod:`SSD → veri yolu`},{baslik:`RAM`,metin:`Dosyanın içeriği anakarttaki yollar üzerinden belleğe kopyalanır.`,kod:`veri yolu → RAM`},{baslik:`İşlemci`,metin:`Sıkıştırılmış dosyayı çözer ve her nokta için renk değerlerini hesaplar.`,kod:`RAM ↔ işlemci`},{baslik:`Grafik birimi`,metin:`Renk değerlerini ekran çözünürlüğüne göre düzenler ve görüntü sinyali üretir.`,kod:`GPU → HDMI / DisplayPort`},{baslik:`Ekran`,metin:`Sinyali ışığa çevirir. Fotoğrafı görürsün.`,kod:`sinyal → ışık`}]},f=[{yonerge:`Bütün parçaların takıldığı ve birbirine bağlandığı büyük devre kartının adı nedir?`,ipucu:`Adında "ana" sözcüğü geçer.`,cevaplar:[`anakart`,`ana kart`,`motherboard`],aciklama:`Anakart hem parçaları taşır hem aralarındaki veri ve güç yollarını içerir.`},{yonerge:`Anakartın bellek türü DDR5. Elinde DDR4 yazan bir bellek modülü var. Takılır mı? (evet / hayır)`,ipucu:`Türün adı farklıysa çentiğin yeri ve elektriksel özellikler de farklıdır.`,cevaplar:[`hayır`,`takılmaz`,`olmaz`],aciklama:`DDR4 ve DDR5 birbirinin yerine geçmez. Modülü zorlamak yuvaya zarar verir.`},{yonerge:`Parçaların güç gereksinimi: işlemci 120 W, ekran kartı 220 W, diğerleri 60 W. Toplam kaç watt eder?`,ipucu:`Üç sayıyı topla.`,cevaplar:[`400`,`400 w`,`400 watt`],aciklama:`120 + 220 + 60 = 400 W. Güç kaynağı seçerken bunun üzerine pay bırakılır, çünkü anlık çekiş artabilir.`},{yonerge:`Fare ve klavyeyi takmak için bugün en yaygın kullanılan kablolu bağlantı noktasının üç harfli adı nedir?`,ipucu:`Telefonunu şarj eden kablonun ucunda da bu ad geçer.`,cevaplar:[`USB`,`usb-a`,`usb-c`],aciklama:`USB, birçok farklı aygıtı ortak bir bağlantı ve ortak kurallarla bağlar.`}],p={lab:`bilgisayar-parcalari`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Güç kaynağının (PSU) temel görevi nedir?`,secenekler:[{metin:`Prizdeki akımı parçaların kullanabileceği gerilimlere çevirmek`,dogru:!0,aciklama:`Prizdeki alternatif akımı, parçaların istediği düşük gerilimli doğru akıma dönüştürür.`},{metin:`Bilgisayar kapalıyken diskteki belgelerin silinmesini önlemek için elektrik depolamak`,aciklama:`Belgeler kalıcı depolamada durur; bunun için sürekli güç gerekmez.`},{metin:`İşlemciyi soğutmak`,aciklama:`Soğutma, soğutucu ve fanların işidir.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Görüntü hesaplarını yapan, çok sayıda basit işlemi aynı anda yürütmeye uygun birimin üç harfli kısaltması nedir?`,cevaplar:[`GPU`,`gpu (graphics processing unit)`,`grafik işlemci`],aciklama:`GPU (graphics processing unit), her noktanın rengini hesaplamak gibi paralel işlerde güçlüdür.`},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:`Yeni aldığın işlemci, güçlü olduğu hâlde anakarta oturmuyor. İlk denetleyeceğin şey nedir?`,secenekler:[{metin:`Monitörün çözünürlüğü`,aciklama:`Monitör, işlemcinin fiziksel olarak oturmasını etkilemez.`},{metin:`İşletim sisteminin sürümü`,aciklama:`Yazılım, parça takıldıktan sonra devreye girer.`},{metin:`Diskte boş yer olup olmadığı`,aciklama:`Disk alanının işlemci yuvasıyla ilgisi yoktur.`},{metin:`İki üründe yazan yuva (soket) adı`,dogru:!0,aciklama:`Yuva adı aynı değilse pin düzeni uymaz. Zorlamak pinleri büker.`}]},{id:`s4`,zorluk:`orta`,tur:`log`,soru:"Linux'ta `lspci` çıktısından bir bölüm aşağıda. Kablolu ağ bağlantısını sağlayan aygıt hangi satırda?",metin:`00:02.0 VGA compatible controller: Kurgu Grafik K1
00:14.0 USB controller: Kurgu USB 3.2
03:00.0 Non-Volatile memory controller: Kurgu NVMe SSD
04:00.0 Ethernet controller: Kurgu Ag Karti`,secenekler:[{metin:`00:02.0`,aciklama:`VGA satırı grafik birimidir; görüntü üretir.`},{metin:`00:14.0`,aciklama:`USB denetleyicisi fare, klavye ve belleklerin bağlandığı birimdir.`},{metin:`03:00.0`,aciklama:`NVMe satırı SSD'dir, yani kalıcı depolama.`},{metin:`04:00.0`,dogru:!0,aciklama:`Ethernet, kablolu yerel ağ bağlantısının adıdır.`}]},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:`Dizüstü bilgisayarlarda bellek modülü veya depolama neden bazen değiştirilemez?`,secenekler:[{metin:`İşletim sistemi yeni parçayı reddettiği için`,aciklama:`İşletim sistemleri yeni belleği genellikle kendiliğinden kullanır.`},{metin:`Parça anakarta lehimlenmiş olabildiği için`,dogru:!0,aciklama:`İnce tasarımlarda yer kazanmak için yuva yerine lehim kullanılabilir. Satın almadan önce belgesine bak.`},{metin:`Dizüstünde bellek kullanılmadığı için`,aciklama:`Her bilgisayarın çalışmak için belleğe ihtiyacı vardır.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`Yeni toplanan bilgisayarda fanlar dönüyor ama ekranda görüntü yok. Aşağıdakilerden hangisi en iyi sonraki adımdır?`,secenekler:[{metin:`İşletim sistemini yeniden kurmak`,aciklama:`Açılış ekranı bile gelmiyorsa sorun işletim sisteminden önceki aşamadadır.`},{metin:`Zaman kazanmak için bütün parçaları aynı anda yenileriyle değiştirmek`,aciklama:`Sorun giderilse bile nedeni öğrenemezsin ve gereksiz para harcarsın.`},{metin:`Monitör kablosunu ve bellek modüllerinin oturuşunu tek tek denetlemek`,dogru:!0,aciklama:`Güç geldiği belli. En kolay ve en sık karşılaşılan nedenlerden başlayıp her seferinde tek şeyi değiştirmek nedeni ortaya çıkarır.`},{metin:`Güç kaynağının kapağını açıp içine bakmak`,aciklama:`Güç kaynağının içinde fiş çekiliyken de tehlikeli gerilim kalabilir. Kapağı açılmaz.`}]}],h=[{on:`Anakart ne yapar?`,arka:`Parçaları taşır, aralarındaki veri ve güç yollarını sağlar.`},{on:`GPU hangi tür işte güçlüdür?`,arka:`Aynı basit hesabın çok sayıda veri üzerinde aynı anda yapıldığı işlerde; görüntü üretmek gibi.`},{on:`Parça alırken uyum için neye bakılır?`,arka:`İşlemci yuvası, bellek türü, depolama bağlantısı, güç kaynağının gücü ve kasaya sığması.`},{on:`PCI aygıtlarını Linux'ta hangi komut listeler?`,arka:"`lspci`. Yalnız okur, ayar değiştirmez."},{on:`Arıza ararken temel kural nedir?`,arka:`Her seferinde tek şeyi değiştir ve sonucu gözle.`}],g=[{terim:`Anakart`,en:`motherboard`,tanim:`Parçaların takıldığı ve birbirine bağlandığı ana devre kartı.`},{terim:`Veri yolu`,en:`bus`,tanim:`Parçalar arasında veri taşıyan bağlantı ve bu taşımanın kuralları.`},{terim:`Güç kaynağı`,en:`PSU (power supply unit)`,tanim:`Prizdeki akımı parçaların istediği gerilimlere çeviren birim.`},{terim:`Yuva`,en:`socket, slot`,tanim:`Belirli türde bir parçanın takıldığı yer.`}],_=[{ad:`Linux çekirdek belgeleri: PCI sürücüleri`,url:`https://docs.kernel.org/PCI/pci.html`},{ad:`Linux kılavuz sayfaları: lspci(8)`,url:`https://man7.org/linux/man-pages/man8/lspci.8.html`},{ad:`Linux kılavuz sayfaları: lsblk(8)`,url:`https://man7.org/linux/man-pages/man8/lsblk.8.html`},{ad:`Corsair: M.2, PCIe, SATA ve NVMe arasındaki fark`,url:`https://www.corsair.com/us/en/explorer/diy-builder/storage/whats-the-difference-between-m2-pcie-sata-and-nvme-for-ssds/`},{ad:`Corsair: DDR5 ile DDR4 birbirinin yerine geçer mi`,url:`https://www.corsair.com/us/en/explorer/diy-builder/memory/is-ddr5-backwards-compatible/`},{ad:`Apex: ATX güç kaynağı güvenlik uyarısı (fişten sonra kalan yük)`,url:`https://apexgamingpcs.com/blogs/news/important-safety-notice-manik-and-apex-atx-computer-power-supply-units`}],v={Sezgi:`Küçük bir şehir düşün. Belediye binası kararları verir, depolar malı saklar, atölyeler üretim yapar, elektrik santrali hepsini besler. Ama bunların bir şehir olması için aralarında yollar gerekir. Yol yoksa depodaki mal atölyeye ulaşmaz.

Bilgisayarda belediye **işlemci**, atölye **grafik birimi**, depo **SSD**, santral **güç kaynağı**dır. Yolları ve arsaları sağlayan ise **anakart**tır. Yolların genişliği de önemlidir: hızlı bir depo, dar bir yolun ucundaysa hızını gösteremez.

Benzetmenin sınırı: Şehirde bir kamyon her yola girebilir. Bilgisayarda her yuva belirli bir türü kabul eder. DDR5 yuvasına DDR4 bellek takılmaz, çünkü biçimi ve elektriksel kuralları farklıdır. Uyum, "biraz zorlarsam olur" denecek bir konu değildir.`,"Teknik anlatım":`### Kasanın içindekiler

| Parça | Görevi | Etikette bakılacak |
|---|---|---|
| Anakart | Parçaları taşır ve bağlar | İşlemci yuvası, bellek türü, yuva sayısı |
| İşlemci (CPU) | Komutları yürütür | Yuva adı, çekirdek sayısı, güç |
| Bellek (RAM) | Çalışan işleri tutar | Tür (DDR4, DDR5), boyut |
| Depolama | Dosyaları kalıcı tutar | SSD veya HDD, bağlantı (SATA, M.2), boyut |
| Grafik birimi (GPU) | Görüntüyü hesaplar | Güç gereksinimi, görüntü çıkışları |
| Güç kaynağı (PSU) | Prizdeki akımı dönüştürür | Toplam güç (watt) |
| Soğutucu ve fanlar | Isıyı uzaklaştırır | İşlemci yuvasına uygunluk |

Bazı işlemcilerin içinde grafik birimi de bulunur. O zaman ayrı bir ekran kartı takmadan görüntü alınabilir. Telefonlarda işlemci, grafik birimi ve başka denetleyiciler tek bir yongada toplanır. Buna **yonga üzerinde sistem (SoC, system on a chip)** denir. Parçalar ayrı görünmese de görevleri aynıdır.

### Parçalar nasıl konuşur

**Veri yolu (bus)** hem fiziksel bağlantıdır hem de onun üzerinden konuşma kuralıdır. Sık karşılaşacakların:

- **Bellek yolu.** İşlemci ile RAM arasındadır, çok hızlıdır.
- **PCI Express (PCIe).** Ekran kartı, hızlı SSD ve ağ kartı gibi parçaları bağlar. Yan yana çalışan "şerit"lerden oluşur; şerit sayısı arttıkça taşınabilecek veri artar.
- **SATA.** Disk ve SSD'ler için kullanılan daha eski ve daha yavaş yol.
- **USB.** Dışarıdan takılan aygıtlar için ortak bağlantı.

**M.2** çoğu zaman bir hız türü sanılır. Oysa M.2 küçük kartın biçimini ve yuvasını anlatır. M.2 biçimindeki bir SSD, modeline göre PCIe veya SATA kullanabilir. Bu yüzden yalnız biçime değil, hangi yolu kullandığına da bakılır.

**Yuva**, kasanın içinde parçanın takıldığı yerdir. **Bağlantı noktası (port)** ise dışarıdan kablo taktığın yerdir: USB, HDMI, Ethernet gibi. "Port" sözcüğünü ileride ağ dersinde başka bir anlamda, bir sayı olarak da göreceksin. İkisini karıştırma.

### Darboğaz

Bir işin hızını en yavaş halka belirler. Çok hızlı işlemcisi ama az belleği olan bir bilgisayar sürekli takas yapar ve yavaş hissedilir. Buna **darboğaz (bottleneck)** denir. Yükseltme yapmadan önce hangi parçanın beklettiğini ölçmek gerekir; yoksa para, beklemeyen bir parçaya gider.

### Uyum denetimi

Parça seçerken şu sırayı izle:

1. İşlemcinin yuva adı anakartınkiyle aynı mı? Anakart üreticisinin desteklenen işlemci listesinde var mı?
2. Belleğin türü anakartın istediği tür mü?
3. Diskin bağlantısı için boş yuva var mı?
4. Güç kaynağı toplam gereksinimi pay bırakarak karşılıyor mu?
5. Ekran kartı ve soğutucu kasaya sığıyor mu?

### Açılmayan bilgisayarda sırayla ilerlemek

Arıza aramak tahmin yarışı değildir, eleme işidir. Belirtiye göre aşağıdan yukarı çık:

1. **Hiç yaşam belirtisi yok.** Priz, güç kablosu ve güç kaynağının arkasındaki düğme.
2. **Fan dönüyor, görüntü yok.** Monitörün gücü ve kablosu, belleğin yuvaya tam oturması, ekran kartının ek güç kablosu.
3. **Üretici logosu geliyor, işletim sistemi gelmiyor.** Diskin görünüp görünmediği. Bunu donanım yazılımının ayar ekranından anlayabilirsin.
4. **Açılıyor ama yük altında kapanıyor.** Isı ve güç: tozlu soğutucu, duran fan, yetersiz güç kaynağı.

Her adımda tek bir şeyi değiştir ve sonucu not al. Sorunu çözen değişikliği geri alıp belirtinin döndüğünü görmek, nedeni bulduğunun en iyi kanıtıdır.

### Elini sürmeden önce

Kasayı açacaksan bilgisayarı kapat ve fişini çek. Vücudunda biriken **durağan elektrik** devrelere zarar verebilir; parçalara dokunmadan önce kasanın boyasız metaline dokunarak boşalt. Güç kaynağının kapağını hiç açma, çünkü içindeki kondansatörler fiş çekildikten sonra da tehlikeli gerilim taşıyabilir. Garanti koşullarını da önceden oku.

### Linux'ta parçaları görmek

Parçaları görmek için kasayı açman gerekmez. Şu komutların hepsi yalnız okur:

- \`lscpu\` işlemciyi gösterir.
- \`lspci\` PCI ve PCIe aygıtlarını listeler.
- \`lsblk\` diskleri ve bölümlerini ağaç biçiminde yazar.
- \`free -h\` belleği gösterir.`,Örnekler:`İlk örnek, uyum denetiminin aslında birkaç basit karşılaştırma olduğunu gösterir.

\`\`\`python calistir
anakart = {"yuva": "K1", "bellek": "DDR5"}
islemci = {"yuva": "K2", "cekirdek": 12}
bellek = {"tur": "DDR5", "gib": 16}

if islemci["yuva"] == anakart["yuva"]:
    print("İşlemci uyumlu")
else:
    print("İşlemci uymuyor:", islemci["yuva"], "yuvası", anakart["yuva"], "yuvaya takılmaz")

if bellek["tur"] == anakart["bellek"]:
    print("Bellek uyumlu")
else:
    print("Bellek uymuyor")
\`\`\`
\`\`\`cikti
İşlemci uymuyor: K2 yuvası K1 yuvaya takılmaz
Bellek uyumlu
\`\`\`

**Satır satır**

- Süslü ayraç \`{...}\` etiketli bilgiler tutar. \`"yuva": "K1"\` ifadesi "yuva etiketinin değeri K1" demektir. K1 ve K2 bu ders için uydurulmuş adlardır.
- \`islemci["yuva"]\` o etiketin değerini okur.
- \`==\` "eşit mi" diye sorar. Tek \`=\` ise değer atar; ikisi farklıdır.
- \`else\` soru yanlış çıkarsa çalışır.
- 12 çekirdek kulağa etkileyici gelir ama program çekirdeğe hiç bakmadı. Yuva uymuyorsa geri kalanın önemi yoktur.

İkinci örnek, darboğazı bulur. Bir oyunun tek kareyi hazırlaması için her parçanın harcadığı süre milisaniye olarak verilmiş; parçaların aynı anda çalıştığını varsayıyoruz.

\`\`\`python calistir
sureler = {"işlemci": 6, "grafik birimi": 20, "disk": 1}
en_yavas = max(sureler, key=sureler.get)
print("Darboğaz:", en_yavas)
print("Saniyede kare:", 1000 // sureler[en_yavas])

sureler["işlemci"] = 3
print("İşlemci iki kat hızlı:", 1000 // max(sureler.values()))
\`\`\`
\`\`\`cikti
Darboğaz: grafik birimi
Saniyede kare: 50
İşlemci iki kat hızlı: 50
\`\`\`

**Satır satır**

- \`max(sureler, key=sureler.get)\` süresi en büyük olan parçanın adını verir.
- Bir saniye 1000 milisaniyedir. Kare başına 20 ms gerekiyorsa saniyede 50 kare çıkar.
- \`sureler["işlemci"] = 3\` işlemciyi iki kat hızlandırır.
- Sonuç değişmedi: 50. Çünkü herkes hâlâ grafik birimini bekliyor. Sayılar örnektir, gerçek oyunlarda ölçerek bulursun.`,"Sık yapılan hatalar":`- **Parçayı yalnız gücüne bakarak seçmek.** Yuva veya tür uymuyorsa takılamaz. Düzeltme: Önce uyum, sonra ihtiyaç, en son bütçe.
- **M.2 yazan her SSD'yi aynı hızda sanmak.** M.2 biçimdir, hız değil. Düzeltme: PCIe mi SATA mı kullandığını belgesinden oku.
- **Güç kaynağını ucuza getirmek veya payı unutmak.** Yetersiz güç, yük altında ani kapanma yapar. Düzeltme: Toplamın üzerine pay bırak.
- **Arıza ararken birkaç şeyi birden değiştirmek.** Düzelirse neden düzeldiğini bilemezsin. Düzeltme: Tek değişiklik, tek gözlem.
- **Takılmayan parçayı zorlamak.** Pin bükülür, yuva kırılır. Düzeltme: Dur, çentiğin yönünü ve türünü yeniden karşılaştır.`,Özet:"- Anakart parçaları taşır ve veri yollarıyla birbirine bağlar.\n- İşlemci hesaplar, RAM geçici tutar, SSD kalıcı saklar, GPU görüntü üretir, güç kaynağı hepsini besler.\n- Uyumda yuva adı, bellek türü, bağlantı ve güç birlikte denetlenir.\n- Hızı en yavaş halka belirler; yükseltmeden önce darboğazı ölç.\n- Linux'ta `lscpu`, `lspci`, `lsblk` ve `free -h` parçaları kasayı açmadan gösterir."},y={id:e,baslik:t,sure:35,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};