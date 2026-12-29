var e=`0.1.5`,t=`Yazılım, sürücü ve donanım yazılımı (firmware)`,n=30,r=[`0.1.4`],i=[`Uygulama, işletim sistemi, sürücü ve donanım yazılımını katmanlar hâlinde açıklayabilirsin`,`Güç düğmesinden oturum ekranına kadar olan açılış adımlarını sıralayabilirsin`,`Çalışmayan bir aygıtta sorunun hangi katmanda olabileceğini ayırt edebilirsin`,`Sürücü ve donanım yazılımını güvenli kaynaktan güncellemenin nedenini söyleyebilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-A`,l=`ajan-inceleyici-4`,u=`2026-12-22`,d={tur:`akis`,baslik:`Güç düğmesinden oturum ekranına`,adimlar:[{baslik:`Donanım yazılımı`,metin:`Anakarttaki yongada duran UEFI yazılımı çalışır. İşlemciyi, belleği ve temel aygıtları kullanılır duruma getirir.`,kod:`UEFI`},{baslik:`Önyükleyici`,metin:`Diskten küçük bir program okunur. Görevi, işletim sistemi çekirdeğini bulup belleğe koymaktır.`,kod:`örnek: GRUB`},{baslik:`Çekirdek`,metin:`İşletim sisteminin çekirdeği denetimi alır, belleği ve işlemciyi yönetmeye başlar.`,kod:`örnek: Linux`},{baslik:`Sürücüler`,metin:`Çekirdek aygıtları tanır, her biri için uygun sürücüyü çalıştırır. Bazı aygıtlara kendi yazılımını da yükler.`,kod:`ağ kartı ↔ ağ sürücüsü`},{baslik:`Hizmetler ve oturum`,metin:`Arka plan programları başlar, oturum ekranı gelir. Artık uygulama açabilirsin.`,kod:`kullanıcı adı: _`}]},f=[{yonerge:`Tarayıcı, müzik çalar ve hesap makinesi hangi yazılım katmanındadır?`,ipucu:`Senin doğrudan kullandığın, belirli bir iş için açtığın programlar.`,cevaplar:[`uygulama`,`uygulama yazılımı`,`uygulamalar`,`application`],aciklama:`Uygulamalar en üst katmandır. Donanıma doğrudan değil, işletim sistemi üzerinden ulaşırlar.`},{yonerge:`Yazıcıyı taktın, bilgisayar aygıtın varlığını görüyor ama nasıl konuşacağını bilmiyor. Hangi yazılım eksik?`,ipucu:`Belirli bir aygıtın dilini işletim sistemine çeviren yazılım.`,cevaplar:[`sürücü`,`aygıt sürücüsü`,`driver`,`yazıcı sürücüsü`],aciklama:`Sürücü, işletim sisteminin genel isteğini o yazıcının anladığı komutlara çevirir.`},{yonerge:`Bilgisayarda işletim sistemi hiç kurulu değil ama açınca üretici logosu ve ayar ekranı geliyor. Bu ekranı hangi yazılım gösteriyor?`,ipucu:`Diskte değil, anakartın üzerindeki yongada durur.`,cevaplar:[`firmware`,`donanım yazılımı`,`UEFI`,`BIOS`,`uefi/bios`,`bios/uefi`],aciklama:`Donanım yazılımı aygıtın kendi içinde geldiği için disk boşken de çalışır.`}],p={dil:`bash`,yonerge:'`aygitlar.txt` dosyasında bir bilgisayarın aygıtları ve her birinin sürücü durumu yazıyor. Başlangıçtaki komut dosyanın tamamını gösterir. Senden istenen, yalnız sürücüsü **olmayan** aygıtların satırlarını göstermek.\n\nBunun için `cat` yerine `grep` komutunu kullan. `grep "aranan" dosya`, içinde aranan yazı geçen satırları ekrana yazar. Sürücüsü olmayan satırlarda `surucu=yok` yazıyor. Komut dosyayı değiştirmez, yalnız okur.',kurulum:`printf 'ekran karti  surucu=var\\nses karti    surucu=var\\nyazici       surucu=yok\\nag karti     surucu=var\\nparmak izi   surucu=yok\\n' > aygitlar.txt`,baslangic:`cat aygitlar.txt`,cozum:`grep "surucu=yok" aygitlar.txt`,sinama:`echo "$CIKTI" | grep -q "yazici" || { echo "Yazıcı satırı görünmüyor. Aradığın yazı surucu=yok olmalı."; exit 1; }
echo "$CIKTI" | grep -q "parmak izi" || { echo "Parmak izi okuyucu satırı görünmüyor."; exit 1; }
if echo "$CIKTI" | grep -q "surucu=var"; then echo "Sürücüsü olan aygıtlar da listede. Yalnız surucu=yok geçen satırları göster."; exit 1; fi`,ipuclari:["Komutun üç parçası var: `grep`, tırnak içinde aranan yazı ve dosyanın adı. Aralarında birer boşluk olur.","Aranan yazı `surucu=yok`. Dosyada Türkçe harf kullanılmadığı için sen de `ü` yerine `u` yaz.",'`grep "surucu=yok" aygitlar.txt`'],aciklama:"`grep` beş satırdan yalnız ikisini seçer: yazıcı ve parmak izi okuyucu. Gerçek sistemlerde de uzun aygıt listelerinden sorunlu olanı böyle ayıklarsın."},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Aygıt sürücüsünün görevi nedir?`,secenekler:[{metin:`Aygıta elektrik sağlamak`,aciklama:`Güç, güç kaynağından veya USB bağlantısından gelir. Sürücü bir yazılımdır.`},{metin:`İşletim sistemi ile belirli bir aygıt arasında çeviri yapmak`,dogru:!0,aciklama:`İşletim sistemi "şunu yazdır" der, sürücü bunu o aygıtın komutlarına çevirir.`},{metin:`Aygıtın zamanla aşınan fiziksel parçalarını kendiliğinden onarmak`,aciklama:`Yazılım bozuk bir parçayı onaramaz.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Aygıtın kendi içindeki kalıcı bellekte duran ve o aygıtı çalıştıran yazılıma ne ad verilir? (Türkçe veya İngilizce)`,cevaplar:[`donanım yazılımı`,`firmware`,`donanım yazılımı (firmware)`,`bellenim`],aciklama:`Firmware, donanım ile olağan yazılım arasında durur. Klavye, SSD ve yönlendirici gibi aygıtların da kendi donanım yazılımı vardır.`},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:`Bilgisayar açılırken hangisi önce çalışır?`,secenekler:[{metin:`Tarayıcı`,aciklama:`Tarayıcı bir uygulamadır; oturum açıldıktan sonra başlar.`},{metin:`İşletim sistemi çekirdeği`,aciklama:`Çekirdeğin belleğe yüklenmesi için önce başka yazılımların çalışması gerekir.`},{metin:`Önyükleyici`,aciklama:`Önyükleyiciyi bulup başlatan bir yazılım daha vardır.`},{metin:`Anakarttaki donanım yazılımı`,dogru:!0,aciklama:`İşlemci güç alınca ilk komutlarını buradan alır; disk ve bellek henüz hazır değildir.`}]},{id:`s4`,zorluk:`orta`,tur:`log`,soru:`Linux açılış kayıtlarından bir bölüm aşağıda. Kablosuz ağın çalışmamasının en olası nedeni nedir?`,metin:`[ 2.10] usb 1-2: new high-speed USB device
[ 3.42] kwifi 0000:04:00.0: enabling device
[ 3.58] kwifi 0000:04:00.0: firmware file kwifi-7.bin not found
[ 3.58] kwifi 0000:04:00.0: probe failed with error -2`,secenekler:[{metin:`Kablosuz kart fiziksel olarak takılı değil`,aciklama:"Sürücü kartı `0000:04:00.0` adresinde görüp etkinleştirmeyi denemiş. Kart yerinde."},{metin:`Sürücü, karta yüklenecek donanım yazılımı dosyasını bulamamış`,dogru:!0,aciklama:`Üçüncü satır eksik dosyayı açıkça söylüyor. Dağıtımın resmî firmware paketi kurulunca çözülmesi beklenir.`},{metin:`Wi-Fi parolası yanlış girilmiş`,aciklama:`Aygıt daha başlatılamadı. Parola aşamasına gelinmedi.`},{metin:`USB aygıtı bozuk`,aciklama:`İlk satır olağan bir USB tanıma iletisidir ve kablosuz kartla ilgili değildir.`}]},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:`Bir site "Bilgisayarında 14 eski sürücü bulundu, hemen indir" diyen bir pencere açtı. En doğru davranış hangisidir?`,secenekler:[{metin:`Programı indirip riski azaltmak için onunla yalnız ses sürücüsünü güncellemek`,aciklama:`Tek sürücü için de olsa bilinmeyen bir programa yüksek yetki vermiş olursun.`},{metin:`Pencereyi kapatıp güncellemeyi işletim sisteminden veya üreticinin sitesinden denetlemek`,dogru:!0,aciklama:`Web sayfası sürücülerini güvenilir biçimde denetleyemez. Sürücüyü yalnız bilinen kaynaktan al.`},{metin:`Sürücüleri tamamen silmek`,aciklama:`Sürücü silmek aygıtların çalışmamasına yol açar.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`Donanım yazılımına yerleşen zararlı bir yazılım, işletim sistemini silip yeniden kurunca neden kalabilir?`,secenekler:[{metin:`İşletim sistemi kurulumu eski dosyaların bir kopyasını her zaman sakladığı için`,aciklama:`Diski biçimlendiren bir kurulum eski dosyaları kullanmaz. Neden bu değil.`},{metin:`Zararlı yazılımlar silinemediği için`,aciklama:`Silinebilirler. Önemli olan nerede durduklarıdır.`},{metin:`Yeniden kurulum diski değiştirir, anakarttaki yongaya dokunmaz`,dogru:!0,aciklama:`Donanım yazılımı ayrı bir bellekte durur. Bu yüzden imzalı güncelleme ve bütünlük denetimi önemlidir.`},{metin:`RAM elektrik kesilince silinmediği için`,aciklama:`RAM elektrik kesilince silinir. Kalıcılık başka bir bellekten gelir.`}]}],h=[{on:`Yazılım katmanları yukarıdan aşağıya nasıl dizilir?`,arka:`Uygulama, işletim sistemi, sürücü, donanım yazılımı, donanım.`},{on:`Sürücü ile donanım yazılımı arasındaki fark nedir?`,arka:`Sürücü bilgisayarın işlemcisinde, işletim sisteminin parçası gibi çalışır. Donanım yazılımı aygıtın kendi içinde çalışır.`},{on:`Önyükleyici ne yapar?`,arka:`İşletim sistemi çekirdeğini bulup belleğe yükler ve başlatır.`},{on:`Sürücüyü nereden almalısın?`,arka:`İşletim sisteminin güncellemesinden veya aygıt üreticisinin resmî sitesinden.`},{on:`Donanım yazılımı güncellenirken neden güç kesilmemeli?`,arka:`Yarım yazılan yazılım aygıtı açılmaz duruma getirebilir.`}],g=[{terim:`Sürücü`,en:`device driver`,tanim:`İşletim sisteminin belirli bir aygıtla konuşmasını sağlayan yazılım.`},{terim:`Donanım yazılımı`,en:`firmware`,tanim:`Aygıtın kendi kalıcı belleğinde duran ve aygıtı çalıştıran yazılım.`},{terim:`Önyükleyici`,en:`boot loader`,tanim:`Açılışta işletim sistemi çekirdeğini belleğe yükleyen küçük program.`},{terim:`Çekirdek`,en:`kernel`,tanim:`İşletim sisteminin donanımı yöneten en yetkili bölümü. İşlemci çekirdeği (core) ile karıştırılmamalıdır.`}],_=[{ad:`NIST sözlüğü: firmware`,url:`https://csrc.nist.gov/glossary/term/firmware`},{ad:`NIST SP 800-193: Platform donanım yazılımı dayanıklılığı`,url:`https://csrc.nist.gov/pubs/sp/800/193/final`},{ad:`Linux çekirdek belgeleri: Donanım yazılımı arayüzüne giriş`,url:`https://docs.kernel.org/driver-api/firmware/introduction.html`},{ad:`Microsoft Learn: Sürücü nedir`,url:`https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/what-is-a-driver-`},{ad:`Microsoft Learn: Güvenli önyükleme (Secure Boot)`,url:`https://learn.microsoft.com/en-us/windows-hardware/design/device-experiences/oem-secure-boot`}],v={Sezgi:`Büyük bir otelde misafirsin ve odana çay istiyorsun. Resepsiyonu ararsın; mutfağın nerede olduğunu bilmen gerekmez. Resepsiyon isteği kat görevlisine iletir. Görevli, o mutfaktaki eski çay makinesinin nasıl çalıştığını bilir. Makinenin de içinde, suyu kaç derecede keseceğini belirleyen küçük bir düzenek vardır.

Sen **uygulama**sın, resepsiyon **işletim sistemi**, makinenin dilini bilen görevli **sürücü**, makinenin içindeki düzenek **donanım yazılımı**dır. Her katman yalnız komşusuyla konuşur. Çay makinesi değişirse görevlinin yeni makineyi öğrenmesi yeter, senin isteme biçimin değişmez.

Benzetmenin sınırı: Otelde görevli sana zarar verecek kadar yetkili değildir. Bilgisayarda ise sürücüler çoğu zaman çok yüksek yetkiyle çalışır. Hatalı bir sürücü bütün sistemi durdurabilir, kötü niyetli olanı ise her şeyi görebilir.`,"Teknik anlatım":`### Katmanlar

| Katman | Örnek | Nerede durur |
|---|---|---|
| Uygulama | Tarayıcı, oyun, hesap makinesi | Disk |
| İşletim sistemi | Windows, Linux, Android, macOS, iOS | Disk |
| Sürücü | Ekran kartı veya yazıcı sürücüsü | Disk, işletim sistemiyle birlikte |
| Donanım yazılımı | UEFI, SSD'nin veya klavyenin iç yazılımı | Aygıtın kendi belleği |
| Donanım | İşlemci, ekran kartı, yazıcı | Fiziksel parça |

Katmanların amacı karmaşıklığı saklamaktır. Müzik uygulamasını yazan kişi piyasadaki her ses kartını tanımak zorunda değildir. İşletim sistemine "bu sesi çal" der, gerisini alt katmanlar halleder.

### Sürücü

**Sürücü (device driver)**, işletim sisteminin genel isteğini belirli bir aygıtın anlayacağı komutlara çevirir. Linux'ta sürücülerin büyük bölümü çekirdekle birlikte gelir. Windows'ta birçoğu otomatik bulunur, bazıları üreticiden alınır. Aygıtı takınca işletim sistemi onun kimlik numarasını okur ve bu numarayı tanıyan bir sürücü arar.

Sürücü eksikse aygıt ya hiç çalışmaz ya da temel düzeyde çalışır. Örneğin ekran kartının kendi sürücüsü yokken görüntü gelebilir ama düşük çözünürlükte ve yavaştır.

### Donanım yazılımı

**Donanım yazılımı (firmware)** aygıtın içindeki kalıcı bellekte durur. NIST sözlüğü onu, donanımda saklanan ve çalışma sırasında değiştirilemeyen program ve veri olarak tanımlar. "Çalışma sırasında" sözü önemlidir: bugün birçok aygıtta donanım yazılımı özel bir güncelleme işlemiyle yenilenebilir.

Bilgisayarında tek bir donanım yazılımı yoktur. Anakartın, SSD'nin, ağ kartının, hatta klavyenin kendi yazılımı olabilir. Bazı aygıtlar yazılımını kalıcı tutmaz; her açılışta sürücüsü bir dosyadan yükler. Linux'ta bunun için ayrı bir arayüz vardır, dosya bulunamazsa aygıt başlatılamaz.

Anakartın donanım yazılımına eskiden **BIOS** denirdi. Bugünkü bilgisayarların çoğunda yerini **UEFI** almıştır, ama insanlar hâlâ alışkanlıkla BIOS der.

### Açılış zinciri

Güç düğmesine bastığında RAM boştur ve işletim sistemi diskte bekler. İşlemcinin çalıştıracak bir şeye ihtiyacı vardır. Bu yüzden iş sırayla ilerler:

1. Donanım yazılımı temel parçaları hazırlar ve açılış diskini bulur.
2. **Önyükleyici** diskten okunur ve çekirdeği belleğe koyar.
3. **Çekirdek (kernel)** denetimi alır, sürücüleri başlatır.
4. Arka plan hizmetleri ve oturum ekranı gelir.

Her halka bir sonrakini başlatır. Bu yüzden arıza ararken zincirin **nerede koptuğuna** bakarsın. Üretici logosu bile gelmiyorsa işletim sistemini yeniden kurmanın yararı yoktur. Oturum ekranı geliyor ama ses çıkmıyorsa donanım yazılımından değil, ses sürücüsünden veya ayarından başlarsın.

"Çekirdek" sözcüğünün iki anlamına dikkat et: işlemcideki hesap birimi (core) ve işletim sisteminin merkezi (kernel). Hangisinin kastedildiği cümleden anlaşılır.`,Örnekler:`İlk örnek, \`grep\` ile Linux'a benzer bir açılış kaydından sürücü iletilerini ayıklar. Kayıt, örnek için komutun içinde oluşturuluyor.

\`\`\`bash calistir
echo "1.02 cekirdek basladi" > acilis.txt
echo "2.10 surucu yuklendi: usb" >> acilis.txt
echo "2.95 surucu yuklendi: ses" >> acilis.txt
echo "3.58 HATA: kablosuz icin firmware dosyasi yok" >> acilis.txt
grep "surucu" acilis.txt
echo "--- hatalar ---"
grep "HATA" acilis.txt
\`\`\`
\`\`\`cikti
2.10 surucu yuklendi: usb
2.95 surucu yuklendi: ses
--- hatalar ---
3.58 HATA: kablosuz icin firmware dosyasi yok
\`\`\`

**Satır satır**

- \`echo "..." > acilis.txt\` yazıyı ekrana değil dosyaya gönderir. Dosya yoksa oluşturulur, varsa **üzerine yazılır**.
- \`>>\` ise dosyanın sonuna ekler, eskisini silmez. Tek ve çift okun farkını karıştırmak dosya kaybettirir.
- \`grep "surucu" acilis.txt\` içinde bu yazı geçen satırları gösterir.
- Baştaki sayılar açılıştan bu yana geçen saniyedir. Gerçek Linux'ta bu kayıtları \`dmesg\` veya \`journalctl -b\` gösterir; bazı sistemler bunun için yönetici yetkisi ister.

İkinci örnek, katmanların birbirinden nasıl ayrıldığını gösterir.

\`\`\`python calistir
def lazer_surucu(yazi):
    return "LAZER<" + yazi + ">"

def etiket_surucu(yazi):
    return "ETIKET[" + yazi.upper() + "]"

suruculer = {"Lazer yazıcı": lazer_surucu, "Etiket yazıcı": etiket_surucu}

def yazdir(aygit, yazi):
    if aygit not in suruculer:
        return "Hata: " + aygit + " için sürücü yok"
    return suruculer[aygit](yazi)

print(yazdir("Lazer yazıcı", "merhaba"))
print(yazdir("Etiket yazıcı", "merhaba"))
print(yazdir("Eski yazıcı", "merhaba"))
\`\`\`
\`\`\`cikti
LAZER<merhaba>
ETIKET[MERHABA]
Hata: Eski yazıcı için sürücü yok
\`\`\`

**Satır satır**

- İlk iki \`def\`, iki ayrı aygıtın sürücüsünü taklit eder. Aynı yazıyı farklı biçimde hazırlarlar.
- \`suruculer\` hangi aygıtın hangi sürücüyü kullanacağını tutan bir listedir. İşletim sistemi de böyle bir eşleştirme yapar.
- \`yazdir\` işletim sistemi katmanıdır: aygıta uygun sürücüyü bulur ve işi ona verir.
- Son üç satır uygulamadır. Uygulama her yazıcı için aynı isteği yazar, farkı bilmez.
- Eski yazıcı için eşleşme yoktur; işletim sisteminin "sürücü bulunamadı" demesinin karşılığı budur.`,"Sık yapılan hatalar":`- **Sürücü ile donanım yazılımını aynı şey sanmak.** Biri işletim sisteminin yanında, öteki aygıtın içinde çalışır. Düzeltme: Güncelleme iletisinde hangisinin yazdığını oku.
- **"Sürücü güncelleyici" programlara güvenmek.** Çoğuna gerek yoktur, bazıları istenmeyen yazılım getirir. Düzeltme: İşletim sisteminin kendi güncellemesini ve üreticinin sitesini kullan.
- **Donanım yazılımı güncellenirken bilgisayarı kapatmak.** Aygıt açılmaz duruma gelebilir. Düzeltme: Dizüstünü prize tak, işlem bitene kadar dokunma.
- **Model numarasına bakmadan yazılım indirmek.** Benzer adlı modelin yazılımı uymayabilir. Düzeltme: Etiketteki tam modeli ve sürümü karşılaştır.`,"Güvenlik döngüsü":`### Neden

Sürücüler yüksek yetkiyle çalışır, donanım yazılımı ise işletim sisteminden **önce** çalışır. Alttaki katman üsttekini denetler; tersi zordur. Bu yüzden saldırgan için değerli hedeflerdir. NIST SP 800-193, platform donanım yazılımını yıkıcı saldırılara karşı üç başlıkta ele alır: koruma, tespit ve kurtarma. Günlük hayatta daha sık görülen yol ise basittir: kullanıcıya sahte bir "sürücü güncellemesi" kurdurmak.

### Tespit

Aygıt yöneticisinde tanımadığın veya uyarı işareti taşıyan aygıtlara bak. Güncelleme geçmişinde senin başlatmadığın bir sürücü kurulumu olup olmadığını denetle. Tarayıcıda açılan "sürücülerin eski" penceresi bir tespit değildir; web sayfası bunu güvenilir biçimde ölçemez. Kurum bilgisayarında beklenmedik donanım yazılımı sürümlerini envanterle karşılaştır.

### Düzeltme

Şüpheli bir sürücü kurduysan ağ bağlantısını kes, sürücüyü kaldır ve güvenilir bir güvenlik taraması yap. Kurum bilgisayarındaysan önce bilgi işlem birimine haber ver, kanıt silinmesin. Donanım yazılımından kuşkulanıyorsan üreticinin resmî kurtarma yöntemini izle. İşletim sistemini yeniden kurmak bu katmanı temizlemez.

### Önleme

Otomatik güncellemeyi açık tut. Sürücü ve donanım yazılımını yalnız işletim sisteminden veya üreticinin resmî sitesinden al. **Güvenli önyükleme (Secure Boot)** açıksa kapatma; açılış zincirindeki yazılımların imzasını denetler. Bu imzaların dayandığı sertifikaların da süresi vardır: Microsoft, 2011 tarihli olanların Haziran 2026'dan başlayarak dolduğunu duyurdu ve yenilerini dağıtıyor. Güncellemeleri ertelememek için bir neden daha. Destek süresi biten yönlendirici ve kamera gibi aygıtları yenilemeyi planla, çünkü artık düzeltme almazlar.`,Özet:`- Uygulama, işletim sistemi, sürücü, donanım yazılımı ve donanım üst üste duran katmanlardır; her biri komşusuyla konuşur.
- Sürücü, genel isteği belirli bir aygıtın diline çevirir. Donanım yazılımı aygıtın içinde durur.
- Açılış zinciri donanım yazılımı, önyükleyici, çekirdek, sürücüler ve oturum sırasıyla ilerler.
- Arızada zincirin nerede koptuğunu bul, sonra o katmana odaklan.
- Alt katmanlar çok yetkilidir; yazılımlarını yalnız resmî kaynaktan güncelle.`},y={id:e,baslik:t,sure:30,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};