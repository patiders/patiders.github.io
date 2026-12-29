var e=`0.3.4`,t=`Kullanıcılar ve izinlere ilk bakış`,n=35,r=[`0.3.2`,`0.3.3`],i=[`Olağan kullanıcı ile yönetici hesabının farkını açıklayabilirsin`,"`-rw-r--r--` gibi bir izin alanını üç gruba ayırıp okuyabilirsin",`Bir uygulamanın istediği iznin işine uygun olup olmadığını değerlendirebilirsin`,`Tek bir dosyanın iznini daraltıp sonucu denetleyebilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-A`,l=`ajan-inceleyici-4`,u=`2026-12-22`,d={tur:`izin`,baslik:`Kutuları işaretle, izin yazısının nasıl değiştiğini izle`},f=[{yonerge:"`-rw-r--r--` yazısında baştaki tür işaretini atınca kaç izin karakteri kalır?",ipucu:`Toplam on karakter var, birincisi türü gösterir.`,cevaplar:[`9`,`dokuz`],aciklama:`Dokuz karakter üçer üçer sahip, grup ve diğerlerine aittir.`},{yonerge:`Aynı yazıda dosyanın sahibine ait üç karakter hangileridir?`,ipucu:`Tür işaretinden sonraki ilk üç karakter.`,cevaplar:[`rw-`,`rw`],aciklama:"`rw-`: okuyabilir (r), yazabilir (w), çalıştıramaz (-)."},{yonerge:`Yine aynı yazıya göre, ne sahibi ne de grubun üyesi olan biri bu dosyayı değiştirebilir mi? (evet / hayır)`,ipucu:`Son üç karaktere bak. İçinde w var mı?`,cevaplar:[`hayır`,`değiştiremez`],aciklama:"Son üçlü `r--`. Diğerleri yalnız okur."},{yonerge:`Dosyayı yalnız sahibinin okuyup yazabilmesini istiyorsun. Okuma 4, yazma 2 ise sahip için hangi rakamı yazarsın?`,ipucu:`İki değeri topla.`,cevaplar:[`6`,`altı`],aciklama:`4 + 2 = 6. Grup ve diğerleri 0 olunca tamamı 600 eder.`}],p={lab:`kayip-dosya`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Linux'ta en yetkili kullanıcı hesabının adı nedir?`,secenekler:[{metin:`home`,aciklama:"`/home` kullanıcı dizinlerinin durduğu yerdir, hesap değildir."},{metin:`root`,dogru:!0,aciklama:`root hesabının kullanıcı numarası 0'dır ve izin denetimlerinin çoğu ona uygulanmaz.`},{metin:`guest`,aciklama:`Misafir hesabı, varsa, en az yetkili olandır.`},{metin:`kernel`,aciklama:`Çekirdek bir kullanıcı değil, işletim sisteminin merkezidir.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:"İzin yazısındaki `w` harfi hangi izni gösterir?",cevaplar:[`yazma`,`write`,`değiştirme`,`yazma (write)`],aciklama:`r okuma (read), w yazma (write), x çalıştırma (execute).`},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:`Bir el feneri uygulaması kişi listene ve konumuna erişmek istiyor. En uygun yanıt nedir?`,secenekler:[{metin:`İzin vermek; uygulama yoksa çalışmaz`,aciklama:`Feneri yakmak için kişi listesi gerekmez. İstek işiyle orantılı değil.`},{metin:`Yalnız konuma izin vermek`,aciklama:`Fenerin konumunu bilmesi de gerekmez.`},{metin:`Telefonu fabrika ayarlarına döndürmek`,aciklama:`İzni reddetmek yeterlidir; bu tepki aşırıdır.`},{metin:`Reddetmek ve daha az izin isteyen bir seçenek aramak`,dogru:!0,aciklama:`En az yetki ilkesi: uygulama yalnız işini yapacak kadar yetki almalıdır.`}]},{id:`s4`,zorluk:`orta`,tur:`log`,soru:`ada kullanıcısı kulup grubunun üyesi. Aşağıdaki dosyalardan hangisini okuyamaz?`,metin:`-rw-r--r-- 1 mert kulup  210 May  3 10:00 duyuru.txt
-rw-r----- 1 mert kulup  540 May  3 10:05 plan.txt
-rw------- 1 mert kulup   88 May  3 10:07 gunluk.txt`,secenekler:[{metin:`duyuru.txt`,aciklama:"Herkes okuyabiliyor; üç grupta da `r` var."},{metin:`plan.txt`,aciklama:"Diğerlerine kapalı ama grup üçlüsü `r--` ve ada grubun üyesi."},{metin:`gunluk.txt`,dogru:!0,aciklama:"Yalnız sahibinde izin var. Grup üçlüsü `---` olduğu için üyelik işe yaramaz."}]},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:`Günlük işlerde neden yönetici hesabı yerine olağan hesap kullanılması önerilir?`,secenekler:[{metin:`Çalıştırdığın her program senin yetkinle çalıştığı için`,dogru:!0,aciklama:`Yanlışlıkla açılan zararlı bir program, olağan hesapta sınırlı alana, yöneticide bütün sisteme dokunabilir.`},{metin:`Olağan hesap bilgisayarı hızlandırdığı için`,aciklama:`Hesap türü hızı belirgin biçimde değiştirmez.`},{metin:`Yönetici hesabıyla internete girmek teknik olarak engellendiği için`,aciklama:`Girilebilir; sorun da budur, gereğinden fazla yetkiyle gezilmiş olur.`},{metin:`Yönetici hesabının parolası olmadığı için`,aciklama:`Yönetici hesabının da güçlü bir parolası olmalıdır.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:"`gizli.txt` izni 600 ve sahibi ada. Mert bilgisayarın diskini söküp kendi bilgisayarına takıyor ve orada root. Dosyayı okuyabilir mi? (Disk şifreli değil.)",secenekler:[{metin:`Hayır, 600 izni dosyayla birlikte taşınır ve onu durdurur`,aciklama:`İzin bilgisi taşınır ama onu uygulayan işletim sistemidir. Mert kendi sisteminde root olduğu için denetim onu durdurmaz.`},{metin:`Evet, izinleri çalışan işletim sistemi uygular; diski ise şifreleme korur`,dogru:!0,aciklama:`Fiziksel erişime karşı izin değil disk şifreleme gerekir. İki koruma farklı tehditlere karşıdır.`},{metin:`Hayır, bir dosya yalnız oluşturulduğu bilgisayarda açılabilir; başka makinede okunamaz`,aciklama:`Dosyalar bilgisayara kilitli değildir; özel bir koruma yoksa her yerde okunur.`}]}],h=[{on:`İzin yazısındaki üç grup sırasıyla kimdir?`,arka:`Sahip, grup, diğerleri.`},{on:`r, w, x ne demektir?`,arka:`Okuma, yazma, çalıştırma.`},{on:`root kimdir?`,arka:`Linux'ta kullanıcı numarası 0 olan, izin denetimlerinin çoğundan etkilenmeyen yönetici hesabı.`},{on:`En az yetki ilkesi nedir?`,arka:`Kişiye veya programa yalnız işini yapacak kadar yetki vermek.`},{on:"`chmod 600 dosya` ne yapar?",arka:`Sahibine okuma ve yazma verir, başka herkese kapatır.`}],g=[{terim:`Kullanıcı hesabı`,en:`user account`,tanim:`Sistemde bir kişiyi veya programı temsil eden kimlik.`},{terim:`İzin`,en:`permission`,tanim:`Bir dosya üzerinde kimin ne yapabileceğini belirten kural.`},{terim:`Yönetici`,en:`administrator`,tanim:`Sistemin tamamını değiştirebilen yüksek yetkili hesap.`},{terim:`Yetki yükseltme isteği`,en:`elevation prompt`,tanim:`Bir işin yönetici yetkisi istediğini bildirip onay soran pencere veya parola sorusu.`}],_=[{ad:`NIST sözlüğü: least privilege (en az yetki)`,url:`https://csrc.nist.gov/glossary/term/least_privilege`},{ad:`Linux kılavuz sayfaları: passwd(5)`,url:`https://man7.org/linux/man-pages/man5/passwd.5.html`},{ad:`Linux kılavuz sayfaları: chmod(1)`,url:`https://man7.org/linux/man-pages/man1/chmod.1.html`},{ad:`Android belgeleri: Uygulama korumalı alanı`,url:`https://source.android.com/docs/security/app-sandbox`}],v={Sezgi:`Bir okul binasını düşün. Öğrenciler sınıflara ve kütüphaneye girer. Öğretmenler ayrıca öğretmenler odasını kullanır. Müdür yardımcısında arşivin, hizmetlide bütün kapıların anahtarı vardır. Ayrı anahtar dağıtmanın nedeni insanlara güvenmemek değil, herkese ana anahtar vermenin gereksiz bir risk olmasıdır. Ana anahtar kaybolursa bütün okul açılır; sınıf anahtarı kaybolursa yalnız bir oda.

Bilgisayarda kişiler **kullanıcı hesabı**, anahtarlar **izin**, ana anahtar da **yönetici** yetkisidir. Senin çalıştırdığın her program senin anahtarlığını taşır. Bu yüzden anahtarlığında ne olduğu, yalnız seni değil, açtığın her dosyayı ilgilendirir.

Benzetmenin sınırı: Okulda biri kapıyı zorlayabilir ve iz kalır. Bilgisayarda izni uygulayan, çalışan işletim sistemidir. Disk sökülüp başka bir makineye takılırsa bu bekçi orada değildir.`,"Teknik anlatım":`### Kullanıcı hesabı nedir

İşletim sistemi seni adınla değil, bir numarayla tanır. Linux'ta buna **UID** denir. Oturum açınca başlattığın her süreç bu numarayı taşır. Süreç bir dosyaya ulaşmak istediğinde çekirdek iki şeye bakar: süreç hangi kullanıcıya ait, dosya kime ne izin veriyor?

Her hesap bir insan değildir. Web sunucusu veya veritabanı gibi hizmetler de kendi hesaplarıyla çalışır. Böylece web sunucusunda bir açık bulunursa saldırgan yalnız o hesabın erişebildiği yerlere ulaşır. Android bu fikri ileri götürür ve her uygulamaya ayrı bir kullanıcı numarası verir; uygulamaların birbirinin dosyasını okuyamamasının temelinde bu vardır.

### Yönetici: root ve Administrator

Linux'ta en yetkili hesap **root**'tur ve numarası 0'dır. Windows'ta karşılığı **yönetici (Administrator)** yetkisidir. Yönetici program kurar, başka kullanıcıların dosyalarına ulaşır, güvenlik ayarlarını değiştirir.

Bu gücü sürekli taşımak yerine gerektiğinde istemek daha güvenlidir:

- Linux'ta \`sudo komut\` yalnız o komutu yönetici yetkisiyle çalıştırır.
- Windows'ta bir pencere "Bu uygulamanın cihazınızda değişiklik yapmasına izin veriyor musunuz?" diye sorar.

Bu soruyu bir engel gibi değil, bir durak gibi düşün. Az önce bir program kurmayı **sen** başlattıysan onaylaman olağandır. Hiçbir şey yapmadığın hâlde soru çıktıysa reddet ve nedenini araştır.

### İzin yazısını okumak

Linux'ta \`ls -l\` her dosyanın iznini gösterir:

\`\`\`
-rw-r--r-- 1 ada kulup 210 May 3 10:00 duyuru.txt
\`\`\`

Baştaki on karakteri şöyle böl:

| Parça | Örnekte | Kime ait |
|---|---|---|
| 1. karakter | \`-\` | Tür: \`-\` dosya, \`d\` klasör |
| Sonraki üç | \`rw-\` | Sahip: ada |
| Sonraki üç | \`r--\` | Grup: kulup |
| Son üç | \`r--\` | Diğer herkes |

Harfler sabit sırada durur: \`r\` okuma, \`w\` yazma, \`x\` çalıştırma. Tire, o iznin **olmadığını** gösterir. Örnekteki dosyayı ada okur ve değiştirir, geri kalan herkes yalnız okur.

**Grup**, aynı izni birden çok kişiye vermenin yoludur. Kulüp üyelerinin hepsini \`kulup\` grubuna koyarsan dosyayı tek tek değil bir kerede paylaşırsın. Biri kulüpten ayrılınca onu gruptan çıkarman yeter.

### İzni değiştirmek

\`chmod\` komutu izni değiştirir. Üç rakam kullanır: sahip, grup, diğerleri. Her rakam, okuma 4, yazma 2 ve çalıştırma 1 değerlerinin toplamıdır.

- \`chmod 644 dosya\`: sahip okur ve yazar, herkes okur. Paylaşılan belge.
- \`chmod 600 dosya\`: yalnız sahip okur ve yazar. Kişisel not, anahtar.

Bir dosyanın iznini yalnız sahibi veya root değiştirebilir. Yanlış rakam kendi dosyana erişimini kesebilir; sahibi olduğun için \`chmod\` ile geri açabilirsin. Klasörlerde harflerin anlamı biraz farklıdır. Bunu ve daha fazlasını [1.1.6 dersinde](ders:1.1.6) ayrıntılı göreceksin.

### Uygulama izinleri

Telefonda karşılaştığın "kameraya erişsin mi" sorusu da aynı düşüncedir, yalnız dosya yerine cihazın yetenekleri korunur. Karar verirken şunu sor: **Bu uygulamanın görünen işi için bu izin gerekli mi?** Harita için konum anlamlıdır, hesap makinesi için değildir. "Yalnız kullanırken izin ver" seçeneği varsa çoğu durumda o yeter. Bir izni sonradan ayarlardan geri alabilirsin.

### İzinler neyi korumaz

İzinler çalışan işletim sisteminin içinde geçerlidir. Diski söküp başka bir bilgisayarda okuyan birine karşı **disk şifreleme** gerekir. Açık bırakılan bir oturumda ise başına oturan kişi zaten senin izinlerine sahiptir; buna karşı **ekran kilidi** gerekir. Tek bir koruma her tehdidi karşılamaz.`,Örnekler:`İlk örnek kim olduğunu ve yeni bir dosyanın iznini gösterir, sonra izni daraltır.

\`\`\`bash calistir
whoami
echo "gizli hediye fikirleri" > hediye.txt
stat -c '%A %U %n' hediye.txt
chmod 600 hediye.txt
stat -c '%A %U %n' hediye.txt
cat hediye.txt
\`\`\`
\`\`\`cikti
ogrenci
-rw-r--r-- ogrenci hediye.txt
-rw------- ogrenci hediye.txt
gizli hediye fikirleri
\`\`\`

**Satır satır**

- \`whoami\` ("ben kimim") kullanıcı adını yazar.
- \`echo ... >\` dosyayı oluşturur. Dosyayı kim oluşturduysa sahibi odur.
- \`stat -c '%A %U %n'\` izin yazısını, sahibi ve adı gösterir. İlk hâlde herkes okuyabiliyor.
- \`chmod 600\` grup ve diğerlerinin iznini kaldırır. İki \`stat\` satırını karşılaştır: ortadaki ve sondaki \`r\` tireye döndü.
- \`cat\` hâlâ çalışıyor, çünkü sahibi sensin.

İkinci örnek, çekirdeğin verdiği kararı bir programla taklit eder.

\`\`\`python calistir
def karar(kisi, gruplari, dosya, istek):
    izin = dosya["izin"]
    if kisi == dosya["sahip"]:
        uclu = izin[0:3]
    elif dosya["grup"] in gruplari:
        uclu = izin[3:6]
    else:
        uclu = izin[6:9]
    return "izin var" if istek in uclu else "reddedildi"

plan = {"sahip": "mert", "grup": "kulup", "izin": "rw-r-----"}
print("mert yazma:", karar("mert", ["mert"], plan, "w"))
print("ada okuma:", karar("ada", ["ada", "kulup"], plan, "r"))
print("ada yazma:", karar("ada", ["ada", "kulup"], plan, "w"))
print("ece okuma:", karar("ece", ["ece"], plan, "r"))
\`\`\`
\`\`\`cikti
mert yazma: izin var
ada okuma: izin var
ada yazma: reddedildi
ece okuma: reddedildi
\`\`\`

**Satır satır**

- \`plan\` bir dosyanın sahibini, grubunu ve dokuz karakterlik iznini tutar.
- \`if / elif / else\` kişinin hangi üçlüye gireceğini seçer: önce sahip mi, değilse grupta mı, değilse diğerleri. Yalnız **bir** üçlü kullanılır.
- \`izin[0:3]\` ilk üç karakteri keser.
- \`istek in uclu\` aranan harfin o üçlüde olup olmadığına bakar.
- Ece grupta olmadığı için son üçlüye düşer. O üçlü \`---\` olduğundan reddedilir. Bu taklitte root yok; gerçek sistemde root için kurallar farklıdır.`,"Sık yapılan hatalar":'- **Her sorunda `sudo` yazmak.** Hatalı bir komutun etkisini bütün sisteme yayar. Düzeltme: Önce hatayı oku; gerçekten yönetici işi mi diye sor.\n- **"Permission denied" görünce herkese açmak.** `chmod 777` sorunu değil korumayı kaldırır. Düzeltme: Kimin hangi izne ihtiyacı olduğunu bul, yalnız onu ver.\n- **Hesabı aile veya iş arkadaşlarıyla paylaşmak.** Kimin ne yaptığı bilinemez. Düzeltme: Herkese ayrı hesap aç.\n- **İzin penceresini okumadan onaylamak.** Alışkanlık, korumayı etkisiz kılar. Düzeltme: "Bunu ben mi başlattım?" diye sor.',"Güvenlik döngüsü":`### Neden

Zararlı bir program çoğu zaman onu çalıştıran kişinin yetkisiyle başlar. Yetki ne kadar genişse zarar o kadar büyür. Ayrıca kazalar saldırılardan daha sıktır: yanlış klasörde çalıştırılan bir silme komutu, olağan hesapta kendi dosyalarınla sınırlı kalır. NIST en az yetkiyi, erişimi verilen görev için gereken en düşük düzeyle sınırlama ilkesi olarak tanımlar.

### Tespit

Kendi bilgisayarında hesabının türüne bak: günlük hesabın yönetici mi? Telefonunun gizlilik ayarlarında hangi uygulamanın kamera, mikrofon ve konuma eriştiğini listele. Linux'ta kişisel dosyalarını \`ls -l\` ile gözden geçir ve son üçlüde \`r\` veya \`w\` bulunanları sorgula. Sen bir şey başlatmadan çıkan yetki istekleri de bir işarettir.

### Düzeltme

Gereksiz izinleri geri al, kişisel dosyaları 600 yap ve sonucu yeniden listeleyerek doğrula. Gizli bir dosya uzun süre herkese açık kaldıysa içindeki parolayı da değiştir; izni kapatmak, önceden okunmuş olanı geri almaz.

### Önleme

Günlük iş için olağan, bakım için ayrı bir yönetici hesabı kullan. Ortak erişimi kişilere değil gruplara ver. Uygulama kurarken yalnız gereken izni ver ve birkaç ayda bir gözden geçir. Dizüstü ve telefonda disk şifrelemeyi ve ekran kilidini aç.`,Özet:`- Her süreç bir kullanıcının kimliğiyle ve onun yetkisiyle çalışır.
- root ve yönetici sistemin tamamını değiştirebilir; bu yetki yalnız gerektiğinde kullanılır.
- İzin yazısı bir tür işareti ile üç üçlüden oluşur: sahip, grup, diğerleri. r okuma, w yazma, x çalıştırmadır.
- En az yetki ilkesi kişiler, programlar ve telefon uygulamaları için aynıdır.
- İzinler çalışan sistemde geçerlidir; diske fiziksel erişime karşı şifreleme gerekir.`},y={id:e,baslik:t,sure:35,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};