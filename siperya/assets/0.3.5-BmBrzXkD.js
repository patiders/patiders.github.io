var e=`0.3.5`,t=`Programlar, süreçler ve güncellemeler`,n=35,r=[`0.3.1`,`0.3.4`],i=[`Program ile süreç arasındaki farkı örnekle açıklayabilirsin`,`Süreç listesinde kullanıcı, PID ve işlemci sütunlarını okuyabilirsin`,`Donmuş bir programı önce nazikçe, gerekirse zorla kapatabilirsin`,`Güncellemenin neden ertelenmemesi gerektiğini ve güvenli kaynağını söyleyebilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-A`,l=`ajan-inceleyici-4`,u=`2026-12-22`,d={tur:`akis`,baslik:`Bir güvenlik açığının kapanana kadar geçirdiği aşamalar`,adimlar:[{baslik:`Bulunur`,metin:`Bir araştırmacı veya geliştirici programda hata bulur ve üreticiye bildirir.`,kod:`sürüm 2.4 → hata`},{baslik:`Yama hazırlanır`,metin:`Üretici hatayı düzeltir ve yeni sürümü sınar.`,kod:`sürüm 2.5 hazır`},{baslik:`Yayımlanır`,metin:`Güncelleme duyurulur. Artık hatayı kötüye kullanmak isteyenler de nerede olduğunu öğrenebilir.`,kod:`duyuru + sürüm 2.5`},{baslik:`Açık pencere`,metin:`Yayımlanma ile senin kurman arasındaki süre. Risk burada büyür.`,kod:`sende hâlâ 2.4`},{baslik:`Kurarsın`,metin:`Güncelleme kurulup program yeniden başlayınca düzeltme etkin olur.`,kod:`sende 2.5`}]},f=[{yonerge:"Diskte duran `muzik.exe` dosyası program mı, süreç mi?",ipucu:`Çalışmıyor, yalnız duruyor.`,cevaplar:[`program`],aciklama:`Çalıştırınca işletim sistemi ondan bir süreç oluşturur.`},{yonerge:`Aynı programı iki kez açtın ve iki ayrı pencere, iki ayrı süreç oluştu. Süreçleri birbirinden ayıran numaranın üç harfli adı nedir?`,ipucu:`İngilizce process ID sözünün kısaltması.`,cevaplar:[`PID`],aciklama:`Her sürecin o anda benzersiz bir numarası vardır. Kapatma komutu bu numarayı kullanır.`},{yonerge:"`ps aux` çıktısında bir sürecin %CPU değeri 98.0 ve program yanıt vermiyor. PID değeri 2210. Nazikçe kapatmak için komutu yaz.",ipucu:`Kapatma komutu kill, yanına süreç numarası gelir.`,cevaplar:[`kill 2210`,`kill -15 2210`,`kill -TERM 2210`,`kill -SIGTERM 2210`,`kill -s SIGTERM 2210`,`kill -s 15 2210`,`kill -s TERM 2210`],aciklama:"`kill` varsayılan olarak TERM sinyali gönderir. Program kendini toparlayıp kapanma fırsatı bulur."},{yonerge:`Bir güncelleme 3 Mayıs'ta yayımlandı, sen 24 Mayıs'ta kurdun. Bilinen açıkla kaç gün geçirdin?`,ipucu:`24'ten 3'ü çıkar.`,cevaplar:[`21`,`21 gün`,`yirmi bir`],aciklama:`21 gün boyunca hatanın yeri herkesçe biliniyordu ama sende düzeltme yoktu.`}],p={dil:`sql`,yonerge:"`yazilimlar` tablosunda bir ofisteki programların kurulu ve güncel sürümleri var. Aşağıdaki sorgu bütün programları listeliyor. Senden istenen, yalnız **güncellenmesi gereken** programları listelemek.\n\n`WHERE` satırı bir koşul ekler: yalnız koşulu sağlayan satırlar gelir. İki değerin farklı olduğunu `<>` işaretiyle sorarsın. Noktalı virgülden önce, `FROM yazilimlar` satırının altına koşulu yaz. `ORDER BY ad` satırı en sonda kalsın.",kurulum:`CREATE TABLE yazilimlar (ad TEXT, kurulu TEXT, guncel TEXT);
INSERT INTO yazilimlar VALUES ('Belge okuyucu', '11.2', '11.4'), ('Tarayıcı', '140', '140'), ('Arşivleyici', '6.0', '7.1'), ('Müzik çalar', '3.0', '3.0'), ('Uzak masaüstü', '9.8', '9.9');`,baslangic:`SELECT ad, kurulu, guncel
FROM yazilimlar
ORDER BY ad;`,cozum:`SELECT ad, kurulu, guncel
FROM yazilimlar
WHERE kurulu <> guncel
ORDER BY ad;`,ipuclari:["Güncel olmayan programda iki sütunun değeri farklıdır: `kurulu` ve `guncel`.","Koşul satırı `WHERE` ile başlar, ardından karşılaştırma gelir. Eşit değil işareti `<>`.","Eklenecek satır: `WHERE kurulu <> guncel`"],aciklama:`Sonuçta üç program kalır. Kurumlar bu listeyi envanter araçlarıyla otomatik çıkarır. Önce dışarıdan erişilebilen programlar, örneğin uzak masaüstü güncellenir.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Süreç nedir?`,secenekler:[{metin:`Bir programın çalışmakta olan hâli`,dogru:!0,aciklama:`Kendi belleği, kullanıcısı ve numarası vardır.`},{metin:`Diskteki kurulum dosyası`,aciklama:`Bu programın kendisidir; çalıştırılmadıkça süreç oluşmaz.`},{metin:`Bilgisayarın açılması için geçen süre`,aciklama:`Günlük dilde süreç "zaman aralığı" anlamına gelir, burada teknik bir terimdir.`},{metin:`Güncellemelerin listesi`,aciklama:`Güncelleme geçmişi ayrı bir kayıttır.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Yazılımdaki bir hatayı veya güvenlik açığını düzelten küçük güncellemeye ne ad verilir?`,cevaplar:[`yama`,`patch`,`güvenlik yaması`],aciklama:`Yama var olan programın hatalı bölümünü düzeltir. Büyük sürüm yükseltmeleri ise yeni özellikler de getirebilir.`},{id:`s3`,zorluk:`orta`,tur:`log`,soru:`Bilgisayar yavaşladı. Aşağıdaki listede önce hangi süreci araştırırsın?`,metin:`USER         PID %CPU COMMAND
root           1  0.0 /sbin/init
root         410  0.3 /usr/sbin/sshd
ada         1520  2.1 /usr/bin/muzik-calar
ada         1733 97.6 /usr/bin/video-donusturucu`,secenekler:[{metin:`1 numaralı init`,aciklama:`İlk başlayan süreçtir, öteki hizmetleri yönetir ve işlemci kullanmıyor.`},{metin:`410 numaralı sshd`,aciklama:`Uzaktan bağlantı hizmeti; kullanımı çok düşük.`},{metin:`1733 numaralı video-donusturucu`,dogru:!0,aciklama:`İşlemcinin neredeyse tamamını kullanıyor. Senin başlattığın bir dönüştürme de olabilir; kapatmadan önce sor.`},{metin:`1520 numaralı muzik-calar`,aciklama:`Yüzde 2 kullanım yavaşlamayı açıklamaz.`}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:"`kill PID` ile `kill -9 PID` arasındaki fark nedir?",secenekler:[{metin:`İkincisi dokuz süreci birden kapatır`,aciklama:`9 bir sinyal numarasıdır, adet değildir.`},{metin:`İkincisi programa toparlanma fırsatı vermez`,dogru:!0,aciklama:`KILL sinyali yakalanamaz ve ertelenemez. Kaydedilmemiş veri kaybolabilir, bu yüzden son çaredir.`},{metin:`Birincisi programı diskten siler, ikincisi yalnız pencereyi kapatır`,aciklama:"`kill` yalnız çalışan sürece sinyal gönderir, dosyaya dokunmaz."}]},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:`Bir film sitesinde "Video oynatıcınız eski, güncellemek için tıklayın" yazısı çıktı. Ne yaparsın?`,secenekler:[{metin:`Tıklarım, inen dosyayı çalıştırırım`,aciklama:`Sahte güncelleme, zararlı yazılım yaymanın yaygın yollarındandır.`},{metin:`Tıklarım ama inen dosyayı çalıştırmadan önce adının tanıdık bir programa benzediğini kontrol ederim`,aciklama:`Ad kolayca taklit edilir. Kaynak güvenilir değilse ad bir şey kanıtlamaz.`},{metin:`Güncellemeleri tamamen kapatırım`,aciklama:`Bu, gerçek düzeltmeleri de engeller ve riski artırır.`},{metin:`Sayfayı kapatırım, güncellemeyi programın veya sistemin kendi menüsünden denetlerim`,dogru:!0,aciklama:`Güncelleme isteğini sen başlatırsan kaynağı da sen seçmiş olursun.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`Güvenlik güncellemesi kuruldu ama güvenlik taraması programı hâlâ eski sürüm olarak gösteriyor. En olası neden hangisidir?`,secenekler:[{metin:`Güncelleme programı bozmuştur`,aciklama:`Program çalışıyor ve sürüm bildiriyor; bozulma belirtisi yok.`},{metin:`Tarama araçları her zaman bir sürüm geriden geldiği için sonucu dikkate almaya gerek yoktur`,aciklama:`Araçlar gördüğünü bildirir. Eski sürüm görünüyorsa önce sistemi denetle.`},{metin:`Diskteki dosya yenilendi ama çalışan süreç hâlâ eski kodu kullanıyor`,dogru:!0,aciklama:`Süreç, başlarken belleğe yüklenen kodla çalışır. Programı veya bilgisayarı yeniden başlatmak gerekir.`}]}],h=[{on:`Program ile süreç arasındaki fark nedir?`,arka:`Program diskteki dosya, süreç onun çalışan hâlidir.`},{on:`PID nedir?`,arka:`İşletim sisteminin her sürece verdiği numara.`},{on:`TERM ile KILL sinyalinin farkı nedir?`,arka:`TERM kapanmasını ister, program toparlanabilir. KILL hemen sonlandırır, yakalanamaz.`},{on:`Güncelleme kurulduktan sonra neden yeniden başlatmak gerekebilir?`,arka:`Çalışan süreç eski kodu bellekte tutar; yeni kod ancak yeniden başlayınca yüklenir.`},{on:`Güncellemeyi nereden almalısın?`,arka:`İşletim sisteminin güncelleme aracından, resmî mağazadan veya programın kendi menüsünden.`}],g=[{terim:`Süreç`,en:`process`,tanim:`Bir programın çalışan, kendi belleği ve numarası olan örneği.`},{terim:`Hizmet`,en:`service, daemon`,tanim:`Penceresi olmadan arka planda çalışan süreç.`},{terim:`Sinyal`,en:`signal`,tanim:`Bir sürece gönderilen kısa bildirim: kapan, dur, sürdür gibi.`},{terim:`Yama`,en:`patch`,tanim:`Yazılımdaki bir hatayı veya açığı düzelten güncelleme.`}],_=[{ad:`NIST SP 800-40 Rev. 4: Kurumsal yama yönetimi rehberi`,url:`https://csrc.nist.gov/pubs/sp/800/40/r4/final`},{ad:`Linux kılavuz sayfaları: ps(1)`,url:`https://man7.org/linux/man-pages/man1/ps.1.html`},{ad:`Linux kılavuz sayfaları: kill(1)`,url:`https://man7.org/linux/man-pages/man1/kill.1.html`},{ad:`Linux kılavuz sayfaları: signal(7)`,url:`https://man7.org/linux/man-pages/man7/signal.7.html`}],v={Sezgi:`Bir yemek tarifi defterde durduğu sürece kimseyi doyurmaz. Biri mutfağa girip pişirmeye başlayınca ocak yanar, tezgâh dolar, iş ilerler. Aynı tariften iki kişi iki ayrı tencerede yemek yapabilir. Tarif **program**, pişirme işi **süreç**tir.

Şimdi tarifte bir hata olduğunu düşün: fırın derecesi yanlış yazılmış. Yayınevi düzeltme gönderir. Defterdeki sayfayı değiştirmen gerekir. Ama o sırada mutfakta eski tarifle pişen yemek kendiliğinden düzelmez; yeni tarifle yeniden başlamak gerekir. **Güncelleme** sonrası yeniden başlatmanın nedeni budur.

Benzetmenin sınırı: Yanlış derece yalnız senin yemeğini bozar. Bir programdaki güvenlik açığını ise uzaktan başkaları kullanabilir. Bu yüzden düzeltmeyi geciktirmenin bedeli farklıdır.`,"Teknik anlatım":`### Programdan sürece

**Program**, diskte duran bir dosyadır. Çalıştırdığında işletim sistemi ona bellek ayırır, kodu yükler ve bir numara verir. Artık bir **süreç (process)** vardır. Her sürecin şunları bulunur:

- **PID:** o anda benzersiz numarası.
- **Kullanıcısı:** kimin yetkisiyle çalıştığı. [Önceki derste](ders:0.3.4) gördüğün izinler buna göre uygulanır.
- **Üst süreci:** onu başlatan süreç. Terminalden açtığın programın üst süreci kabuktur.
- **Kendi belleği:** başka süreçler doğrudan dokunamaz.

Bir uygulama tek süreç olmak zorunda değildir. Tarayıcılar sekmeleri ayrı süreçlere bölebilir. Böylece bir sekmenin çökmesi ötekileri etkilemez. Listede aynı addan çok sayıda satır görmek bu yüzden olağandır.

Bazı süreçlerin penceresi yoktur. Arka planda çalışan bu süreçlere **hizmet (service)** denir: yazdırma, ağ bağlantısı, saat eşitleme gibi.

### Süreçlere bakmak

| Sistem | Nerede |
|---|---|
| Windows | Görev Yöneticisi (Ctrl + Shift + Esc) |
| macOS | Etkinlik Monitörü |
| Linux | \`ps aux\`, \`top\` |
| Android, iOS | Ayarlarda pil ve uygulama kullanımı |

\`ps aux\` o andaki süreçlerin fotoğrafını çeker, \`top\` ise listeyi sürekli yeniler ve \`q\` tuşuyla kapanır. İkisi de yalnız okur. Gerçek \`ps aux\` çıktısında bellek ve başlangıç zamanı gibi ek sütunlar da bulunur; başlangıçta dördüne bak: \`USER\`, \`PID\`, \`%CPU\` ve \`COMMAND\`.

Tanımadığın bir ad görmek tek başına tehlike işareti değildir. Sistemde adını bilmediğin çok sayıda olağan süreç vardır. Şunları sor: Hangi kullanıcıyla çalışıyor? Dosyası nerede duruyor? Ne zaman başladı? Senin yaptığın bir işle ilgili mi?

### Süreci kapatmak

Önce programı kendi menüsünden kapatmayı dene. Yanıt vermiyorsa Linux'ta \`kill PID\` kullanılır. Adı sert olsa da \`kill\` bir **sinyal** gönderir:

- **TERM (15):** varsayılandır, "lütfen kapan" demektir. Program dosyalarını kaydedip kapanabilir.
- **KILL (9):** \`kill -9 PID\`. Program bunu yakalayamaz, hemen sonlandırılır. Kaydedilmemiş veri kaybolabilir.

Riski azaltmak için numarayı iki kez oku; yanlış PID başka bir programı kapatır. Yalnız kendi süreçlerini kapatabilirsin, başkasınınki için yönetici yetkisi gerekir.

### Güncelleme neden gereklidir

Yazılımı insanlar yazar ve büyük programlarda hata kalır. Bazı hatalar yalnız can sıkar. Bazıları ise başkasının izinsiz iş yapmasına yol açar; bunlara **güvenlik açığı (vulnerability)** denir. Üretici hatayı düzeltip **yama (patch)** yayımlar.

Burada sezgiye ters bir nokta var. Yama yayımlanınca açığın yeri de belli olur, çünkü eski ve yeni sürüm karşılaştırılabilir. Yani risk yamanın çıkmasıyla bitmez, **sen kurunca** biter. NIST yama yönetimini bir onarım değil, önleyici bakım olarak ele alır; arabanın yağını motor bozulmadan değiştirmek gibi.

Güncelleme türlerini ayırt et:

- **Güvenlik güncellemesi:** açık kapatır. Geciktirme.
- **Hata düzeltmesi:** çökme gibi sorunları giderir.
- **Sürüm yükseltmesi:** yeni özellik getirir, bazen görünüm veya uyum değişir. Önce yedek al.
- **Destek sonu:** üretici artık yama vermez. O programı veya cihazı değiştirmeyi planla.

### Paket yöneticisi ve mağaza

Linux'ta programlar çoğunlukla **paket yöneticisi** ile kurulur. Debian ve Ubuntu'da \`sudo apt update\` listeyi yeniler, \`sudo apt upgrade\` güncellemeleri kurar. Bu komutlar gerçek sistemde program dosyalarını değiştirir, yönetici yetkisi ister ve neyin değişeceğini gösterip onay sorar. Telefonda aynı işi uygulama mağazası yapar. Ortak yarar şudur: tek ve denetlenen bir kaynak, imzası doğrulanan dosyalar.`,Örnekler:`İlk örnek eğitim kabuğundaki süreçleri listeler ve bir programın kimliğiyle çalıştığını gösterir.

\`\`\`bash calistir
ps aux
echo "---"
whoami
pgrep bash
\`\`\`
\`\`\`cikti
USER         PID %CPU COMMAND
root           1  0.0 /sbin/init
ogrenci      812  0.0 -bash
---
ogrenci
812
\`\`\`

**Satır satır**

- \`ps aux\` bütün kullanıcıların süreçlerini listeler. Eğitim sisteminde yalnız iki süreç var, gerçek bilgisayarda yüzlerce olabilir.
- \`1\` numaralı süreç açılışta ilk başlayandır ve root yetkisiyle çalışır.
- \`-bash\` şu anda komut yazdığın kabuktur. Kullanıcısı \`ogrenci\` olduğu için senin izinlerinle çalışır.
- \`pgrep bash\` adında "bash" geçen süreçlerin numarasını verir. Uzun listede tek tek aramaktan kolaydır.

İkinci örnek, bir envanterde sürümleri karşılaştırıp önceliği belirler.

\`\`\`python calistir
def surum(yazi):
    return [int(p) for p in yazi.split(".")]

envanter = [
    ("Tarayıcı", "9.10", "9.10", True),
    ("Uzak masaüstü", "9.8", "9.10", True),
    ("Çizim programı", "2.0", "2.1", False),
]
for ad, kurulu, guncel, internete_acik in envanter:
    if surum(kurulu) >= surum(guncel):
        print(ad, "-> güncel")
    elif internete_acik:
        print(ad, "-> HEMEN güncelle")
    else:
        print(ad, "-> bu hafta güncelle")

print("9.8" > "9.10", surum("9.8") > surum("9.10"))
\`\`\`
\`\`\`cikti
Tarayıcı -> güncel
Uzak masaüstü -> HEMEN güncelle
Çizim programı -> bu hafta güncelle
True False
\`\`\`

**Satır satır**

- \`surum\` işlevi \`"9.10"\` yazısını \`[9, 10]\` sayılarına ayırır.
- \`envanter\` her programın kurulu ve güncel sürümünü, internete açık olup olmadığını tutar.
- \`if\` güncel mi diye bakar, \`elif\` eski olanlar arasından dışarıya açık olanı öne alır.
- Son satır neden ayırdığımızı gösterir. Yazı olarak karşılaştırınca \`"9.8"\`, \`"9.10"\`'dan büyük çıkar, çünkü 8 karakteri 1 karakterinden sonra gelir. Sayı olarak 8, 10'dan küçüktür. Sürüm karşılaştıran gerçek araçlarda da görülen bir hatadır.`,"Sık yapılan hatalar":"- **Pencereyi kapatınca programın bittiğini sanmak.** Bazıları arka planda sürer. Düzeltme: Süreç listesine bak.\n- **Hemen `kill -9` kullanmak.** Dosya yarım kalabilir. Düzeltme: Önce `kill PID`, birkaç saniye bekle, sonra gerekirse zorla.\n- **Güncellemeyi kurup yeniden başlatmamak.** Eski kod çalışmayı sürdürür. Düzeltme: Program veya sistem istiyorsa yeniden başlat.\n- **Adını tanımadığın her süreci kapatmak.** Sistem hizmetini durdurabilirsin. Düzeltme: Önce ne olduğunu üreticinin belgesinden öğren.","Güvenlik döngüsü":`### Neden

Bilinen ve yaması çıkmış açıklar saldırganlar için ucuzdur: yeni bir hata aramaları gerekmez, güncellenmemiş cihaz aramaları yeter. NIST SP 800-40, yamayı teknolojiye olan bağımlılık nedeniyle işletmenin olağan bir parçası sayar. Kötü niyetli kişiler bu alışkanlığı da taklit eder ve "güncelleme" adı altında zararlı program sunar. Bu yüzden iki soru birlikte sorulur: güncel mi, kaynağı doğru mu?

### Tespit

İşletim sisteminin güncelleme ekranında son denetim tarihine bak. Kurulu programların listesini çıkar ve destek süresi bitenleri işaretle. Süreç listesinde uzun süredir yüksek işlemci kullanan, geçici klasörden çalışan veya senin başlatmadığın süreçleri not al. Kurumda envanter ile üretici duyurularını düzenli karşılaştır.

### Düzeltme

Önce internete açık olanı, sonra tarayıcı ve belge okuyucu gibi dışarıdan içerik açanları güncelle. Kurduktan sonra yeniden başlat ve sürüm numarasını kontrol ederek doğrula. Yama henüz yoksa üreticinin önerdiği geçici önlemi uygula veya ilgili özelliği kapat. Şüpheli bir "güncelleme" çalıştırdıysan ağdan ayrıl ve yardım iste.

### Önleme

Otomatik güncellemeyi aç. Kullanmadığın programı kaldır; olmayan programın açığı da olmaz. Programı yalnız resmî mağaza, paket yöneticisi veya üretici sitesinden al. Büyük yükseltmeden önce yedek al. Yönlendirici, kamera ve televizyon gibi cihazları da listene ekle.`,Özet:"- Program diskteki dosyadır, süreç onun çalışan hâlidir. Süreç bir kullanıcının yetkisiyle çalışır.\n- `ps aux` süreçleri listeler; USER, PID ve %CPU ilk bakılacak sütunlardır.\n- `kill PID` kapanmasını ister, `kill -9 PID` zorlar ve son çaredir.\n- Yama yayımlanınca açığın yeri de öğrenilir; risk sen kurup yeniden başlatınca biter.\n- Güncellemeyi yalnız resmî kaynaktan al, açılan pencerelerden değil."},y={id:e,baslik:t,sure:35,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};