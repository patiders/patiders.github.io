var e=`0.5.5`,t=`Gizlilik ayarları ve dijital ayak izi`,n=35,r=[`0.4.3`],i=[`Bilerek bıraktığın iz ile farkında olmadan bıraktığın izi ayırabilirsin`,`Çerezin ne olduğunu ve üçüncü taraf izlemenin nasıl çalıştığını anlatabilirsin`,`Uygulama izinlerini işin gereğine göre daraltabilirsin`,`Kişisel verin hakkında bilgi veya silme istemenin yasal yolunu söyleyebilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-B`,l=`ajan-inceleyici-3`,u=`2026-12-22`,d={tur:`karsilastirma`,baslik:`Gizli pencere neyi gizler, neyi gizlemez`,sol:{baslik:`Bu bilgisayarı kullananlardan gizler`,metin:`Bütün gizli pencereleri kapatınca o oturumun geçmişi ve çerezleri silinir. Aynı bilgisayarı kullanan kişi nereye girdiğini geçmişte göremez.`,kod:`geçmiş: boş   çerez: silindi`},sag:{baslik:`Ağdan ve siteden gizlemez`,metin:`Siteler adresini görür. Hesabına giriş yaparsan kim olduğunu bilirler. İnternet sağlayıcın, okulun veya iş yerin de bağlantını görebilir.`,kod:`IP adresi: aynı   giriş yaptıysan: biliniyorsun`}},f=[{yonerge:`Bir el feneri uygulaması rehberine erişmek istiyor. İzin verir misin? (evet/hayır)`,ipucu:`Işığı açmak için kişilerine ihtiyaç var mı?`,cevaplar:[`hayır`,`vermem`,`hayır vermem`],aciklama:`İstenen izin yapılan işle uyuşmuyor. Reddet; uygulama bu yüzden çalışmıyorsa başka uygulama seç.`},{yonerge:`Paylaştığın fotoğrafın içinde, görünmeyen bölümde çekim yeri yazıyor. Bu tür "veri hakkında veri"ye ne denir?`,ipucu:`Türkçesi iki sözcüktür ve ikincisi "veri"dir. İngilizcesi m ile başlar.`,cevaplar:[`üst veri`,`üstveri`,`metadata`,`meta veri`,`metaveri`],aciklama:`Üst veri; tarih, cihaz modeli ve konum gibi bilgileri taşır. Paylaşmadan önce konumu kaldırabilirsin.`},{yonerge:"Haber sitesindesin. Sayfadaki reklam `reklam.lab` sunucusundan geliyor ve çerez bırakıyor. Bu çerez birinci taraf mı, üçüncü taraf mı?",ipucu:`Adres çubuğundaki site ile çerezi bırakan site aynı mı?`,cevaplar:[`üçüncü taraf`,`üçüncü`,`3. taraf`,`üçüncü taraf çerez`],aciklama:`Çerezi, ziyaret ettiğin siteden farklı bir site bıraktı. Aynı reklam sunucusu başka sitelerde de varsa ziyaretlerini birleştirebilir.`}],p={dil:`python`,yonerge:"Uygulamaların istediği izinler ile işleri için gerekli olanlar verilmiş. `fazla_izinler(istenen, gerekli)` işlevi, istenen ama gerekli olmayan izinleri liste olarak döndürsün. Döngüdeki koşul eksik.",baslangic:`def fazla_izinler(istenen, gerekli):
    fazla = []
    for izin in istenen:
        fazla.append(izin)     # yalnız gerekli olmayanlar eklenmeli
    return fazla

print(fazla_izinler(["kamera", "rehber", "konum"], ["kamera"]))`,cozum:`def fazla_izinler(istenen, gerekli):
    fazla = []
    for izin in istenen:
        if izin not in gerekli:
            fazla.append(izin)
    return fazla

print(fazla_izinler(["kamera", "rehber", "konum"], ["kamera"]))`,sinama:`assert fazla_izinler(["kamera", "rehber", "konum"], ["kamera"]) == ["rehber", "konum"], "Kamera gerekli olduğu için listede olmamalı; rehber ve konum fazla."
assert fazla_izinler(["konum"], ["konum", "internet"]) == [], "İstenen izin gerekliyse sonuç boş liste olmalı."
assert fazla_izinler(["rehber"], []) == ["rehber"], "Hiç gerekli izin yoksa istenenlerin hepsi fazladır."`,ipuclari:["Bir değerin listede **olmadığını** `not in` ile sorarsın.","`append` satırının üstüne bir `if` ekle ve `append` satırını bir girinti sağa al.","`if izin not in gerekli:`"],aciklama:`Bu düşüncenin adı veri en aza indirmedir: iş için gerekmeyen veri istenmez ve verilmez. Aynı soru bir form doldururken de işe yarar.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Hangisi farkında olmadan bıraktığın ize örnektir?`,secenekler:[{metin:`Bir videonun altına yazdığın yorum`,aciklama:`Yorumu bilerek yazdın; bu etkin izdir.`},{metin:`Profiline eklediğin doğum günü`,aciklama:`Bilgiyi sen girdin. Kimlerin gördüğünü ayarlardan daraltabilirsin.`},{metin:`Sitenin IP adresini ve ziyaret saatini kaydetmesi`,dogru:!0,aciklama:`Sen bir şey yazmadan, yalnız sayfayı açman bu kaydı oluşturur. Buna edilgen iz denir.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Bir sitenin tarayıcında sakladığı ve sonraki isteklerde geri aldığı küçük metin kaydına ne denir?`,cevaplar:[`çerez`,`cookie`,`çerez (cookie)`],aciklama:`Çerez oturumunu açık tutmak gibi gerekli işlere yarar. Aynı düzenek izleme için de kullanılabilir.`},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:`Okul bilgisayarında gizli pencere açtın. Aşağıdakilerden hangisi doğrudur?`,secenekler:[{metin:`Okul ağı bağlantını görebilir`,dogru:!0,aciklama:`Gizli pencere yalnız o cihazda kalan izi siler: sonraki kullanıcı geçmişte seni görmez ama ağdan geçen bağlantı gizlenmez.`},{metin:`Kimse nereye girdiğini bilemez`,aciklama:`Site, okul ağı ve internet sağlayıcısı bağlantıyı görebilir.`},{metin:`İndirdiğin dosyalar pencere kapanınca silinir`,aciklama:`İndirilen dosyalar bilgisayarda kalır. Kendin silmen gerekir.`}]},{id:`s4`,zorluk:`orta`,tur:`log`,soru:`Bir reklam sunucusunun kaydı şöyle. Sunucu ziyaretçi hakkında ne öğrenebilir?`,metin:`cerez=k71  gelinen_site=haber.lab     sayfa=/spor/kosu
cerez=k71  gelinen_site=saglik.lab    sayfa=/diz-agrisi
cerez=k71  gelinen_site=alisveris.lab sayfa=/kosu-ayakkabisi`,secenekler:[{metin:`Hiçbir şey, çünkü kayıtta ad ve soyad yazmıyor`,aciklama:`Ad olmasa da aynı çerez üç ziyareti tek kişiye bağlıyor. Bu bir profildir.`},{metin:`Aynı tarayıcının üç sitedeki ilgi alanını`,dogru:!0,aciklama:"`k71` ortak bağdır. Koşu ve diz ağrısı birlikte sağlıkla ilgili bir çıkarıma bile götürür."},{metin:`Ziyaretçinin parolalarını`,aciklama:`Kayıtta parola yok ve üçüncü taraf çerez parolaları okuyamaz.`}]},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:`Bir alışveriş sitesinden hakkında hangi kişisel verileri tuttuğunu öğrenmek istiyorsun. Türkiye'deki ilk adım nedir?`,secenekler:[{metin:`Doğrudan mahkemeye gitmek`,aciklama:`6698 sayılı Kanun'da öğrenme hakkı için önce veri sorumlusuna başvuru yolu vardır.`},{metin:`Siteye girip başkalarının kayıtlarına bakmak`,aciklama:`İzinsiz erişim suçtur ve senin hakkınla ilgisi yoktur.`},{metin:`Tarayıcı geçmişini silmek`,aciklama:`Bu yalnız kendi cihazındaki kaydı siler; sitenin tuttuğu veriyi etkilemez.`},{metin:`Siteyi işleten kuruma başvurmak`,dogru:!0,aciklama:`Bu kurum veri sorumlusudur. Kanunun 13. maddesine göre başvuru en geç otuz günde sonuçlandırılır. Sonuç yetersizse Kurul'a şikâyet yolu açılır.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`Bütün çerezleri sildin ve giriş yapmadın. Bir site seni yine de tanıyabilir mi?`,secenekler:[{metin:`Hayır, tanımanın tek yolu çerezdir`,aciklama:`Çerez en bilinen yoldur ama tek yol değildir.`},{metin:`Evet, cihaz özelliklerinden`,dogru:!0,aciklama:`Ekran boyutu, dil, saat dilimi gibi özellikler birleşince parmak izi gibi kullanılabilir. Tarayıcı koruması bunu zorlaştırır, bütünüyle önlemez.`},{metin:`Evet, çünkü site bilgisayarındaki dosyaları okur`,aciklama:`Tarayıcı, sitenin dosyalarını izinsiz okumasına engel olur.`}]}],h=[{on:`Etkin ve edilgen dijital iz nedir?`,arka:`Etkin iz bilerek paylaştığındır. Edilgen iz, kullanırken kendiliğinden oluşan kayıttır.`},{on:`Üçüncü taraf çerez nedir?`,arka:`Ziyaret ettiğin siteden farklı bir sitenin bıraktığı çerez. Siteler arasında izlemede kullanılabilir.`},{on:`Gizli pencere neyi gizlemez?`,arka:`IP adresini, ağdaki bağlantını, giriş yaptığın hesabı ve indirdiğin dosyaları.`},{on:`KVKK'ya göre verin için ilk başvuru kimedir?`,arka:`Veri sorumlusuna, yani veriyi işleyen kuruma. En geç otuz günde yanıt vermelidir.`},{on:`Bir izni verirken sorulacak soru?`,arka:`Bu iş, bu izin olmadan yapılabilir mi?`}],g=[{terim:`Dijital ayak izi`,en:`digital footprint`,tanim:`İnternette bilerek veya farkında olmadan bıraktığın kayıtların tümü.`},{terim:`Çerez`,en:`cookie`,tanim:`Sitenin tarayıcıda sakladığı ve sonraki isteklerde geri gönderilen küçük kayıt.`},{terim:`Üst veri`,en:`metadata`,tanim:`Bir verinin ne zaman, nerede, neyle oluşturulduğu gibi bilgiler.`},{terim:`Tarayıcı parmak izi`,en:`browser fingerprint`,tanim:`Tarayıcı ve cihaz özelliklerinin birleşimiyle ayırt etme yöntemi.`},{terim:`Veri sorumlusu`,en:`data controller`,tanim:`Kişisel verinin neden ve nasıl işleneceğine karar veren kişi veya kurum.`}],_=[{ad:`MDN: Çerezler`,url:`https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies`},{ad:`W3C: Tarayıcı parmak izini azaltma`,url:`https://www.w3.org/TR/fingerprinting-guidance/`},{ad:`Google Chrome Yardım: Gizli modda gezinme`,url:`https://support.google.com/chrome/answer/95464`},{ad:`6698 sayılı Kişisel Verilerin Korunması Kanunu`,url:`https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=6698&MevzuatTur=1&MevzuatTertip=5`},{ad:`KVKK: 6698 sayılı Kanun (İngilizce metin)`,url:`https://www.kvkk.gov.tr/Icerik/6649/Personal-Data-Protection-Law`},{ad:`KVKK: Şikâyet hakkı ve süreleri`,url:`https://www.kvkk.gov.tr/Icerik/2063/Sikayet-Hakki`}],v={Sezgi:`Yeni yağmış karda yürüdüğünü düşün. Arkanda izler kalır. Bir yere kardan adam yapıp adını yazarsan bunu bilerek bırakmışsındır. Ayak izlerini ise düşünmeden bırakırsın: ayakkabı numaran, hangi yöne gittiğin, nerede durduğun.

İnternette de iki tür iz vardır. Yazdığın yorum kardan adamdır. Hangi saatte, hangi cihazla, hangi sayfaya baktığın ise ayak izidir. Tek bir ayak izi önemsiz görünür. Bir haftalık izi yan yana koyan kişi evini, okulunu ve alışkanlıklarını çıkarabilir.

Benzetmenin sınırı: Kar erir. Dijital iz ise kopyalanabilir ve silsen bile başkasında kalabilir. Hiç iz bırakmamak da gerçekçi bir amaç değildir. Hedef, **neyi, kime, ne kadar süre** verdiğini senin seçmendir.`,"Teknik anlatım":`### İki tür iz

**Etkin iz** bilerek paylaştıklarındır: gönderiler, fotoğraflar, profil bilgisi, doldurduğun formlar.

**Edilgen iz** kullanırken oluşur: IP adresi, ziyaret saati, tarayıcı türü, uygulamanın gönderdiği konum. Fotoğraf dosyasının içindeki **üst veri** de buraya girer. Çekim tarihi, cihaz modeli ve bazen konum orada yazılıdır. Birçok sosyal ağ yükleme sırasında bunu görünür kopyadan kaldırır ama hizmetin kendisi görmüş olabilir. Dosyayı e-postayla gönderirsen bilgi çoğunlukla aynen gider.

Tek tek zararsız bilgiler birleşince anlam kazanır. Okul forması görünen bir fotoğraf, her salı aynı spor salonunda atılan bir gönderi ve açık bir doğum günü bir araya gelince seni bulmaya, güvenlik sorularını yanıtlamaya veya inandırıcı bir oltalama yazmaya yeter.

### Çerez

HTTP her isteği ayrı görür; seni bir önceki istekle bağlamaz. **Çerez** (cookie) bu boşluğu doldurur. Site tarayıcına küçük bir kayıt verir, tarayıcı sonraki isteklerde geri gönderir. Sepetin ve açık oturumun böyle hatırlanır.

- **Birinci taraf çerez:** Adres çubuğunda gördüğün sitenin bıraktığı.
- **Üçüncü taraf çerez:** Sayfadaki reklam veya eklenti gibi başka bir sitenin bıraktığı.

Aynı reklam sunucusu yüz farklı sitede bulunuyorsa, aynı çerezi her birinde görür ve ziyaretlerini tek listede toplayabilir. Birçok tarayıcı üçüncü taraf çerezleri kısıtlar veya kısıtlama seçeneği sunar; ayarlarından bak.

Çerez tek yol değildir. Dil, saat dilimi, ekran boyutu ve yazı tipleri gibi özelliklerin birleşimi de ayırt edici olabilir. Buna **tarayıcı parmak izi** denir. Bütünüyle önlemek zordur. Çok sayıda eklenti kurmak seni daha da ayırt edilir yapabilir.

### Gizli pencere ne işe yarar

Gizli oturum, açık **bütün** gizli pencereleri kapattığında biter; o oturumun geçmişi ve çerezleri o zaman silinir. Biri açık kalırsa oturum da açık kalır. Ortak bilgisayarda yararlıdır. Seni ağdan, siteden, okul veya iş yeri yöneticisinden saklamaz. İndirdiğin dosya da silinmez.

### Uygulama izinleri

Telefon uygulaması konum, kamera, mikrofon, rehber gibi kaynaklar için izin ister. Karar sorusu basittir: **bu iş bu izin olmadan yapılabilir mi?**

| İzin | En dar seçenek |
|---|---|
| Konum | "Yalnız kullanırken", kesin yerine yaklaşık konum |
| Fotoğraflar | Bütün galeri yerine seçtiğin fotoğraflar |
| Rehber | Çoğu uygulama için hayır; başkalarının verisidir |
| Mikrofon ve kamera | Yalnız kullanırken |

Kullanmadığın uygulamayı silmek, izinlerini tek tek kapatmaktan daha etkilidir. Uygulamayı silmek hesabını silmez; hesabı ayrıca kapatman gerekir.

### Sosyal medya ayarları

Yılda iki kez şu beş noktayı denetle:

1. Gönderilerimi kim görüyor, eski gönderiler dahil?
2. Telefon numaram veya e-postamla kim beni bulabiliyor?
3. Beni kim etiketleyebiliyor ve etiket onayım gerekiyor mu?
4. Konum gönderiye ekleniyor mu?
5. Hesabıma hangi başka uygulamalar bağlı?

Başkasının fotoğrafını paylaşırken ondan izin iste. Ayak izi yalnız seninki değildir.

### Verin hakkında haklarının özeti

6698 sayılı Kişisel Verilerin Korunması Kanunu'nun 11. maddesi, verini işleyen kuruma sorma hakkı verir: verim işleniyor mu, hangi amaçla, kime aktarıldı? Yanlışsa düzeltilmesini, kanundaki koşullar oluştuysa silinmesini isteyebilirsin.

Başvuru önce **veri sorumlusuna** yapılır. 13. maddeye göre kurum en geç otuz gün içinde ve kural olarak ücretsiz sonuçlandırır. Başvurun reddedilir, yanıt yetersiz kalır veya hiç yanıt gelmezse 14. maddeye göre Kişisel Verileri Koruma Kurulu'na şikâyet edebilirsin. Bunun süresi vardır: kurumun yanıtını öğrendiğin tarihten itibaren **otuz gün** ve her durumda başvuru tarihinden itibaren **altmış gün**. Önce kuruma başvurmadan şikâyet yoluna gidilemez. Bu yüzden başvurunun tarihini ve bir kopyasını sakla. İstisnalar için güncel kanun metnine bak. Bu bölüm bilgilendirme içindir, hukuki danışmanlık değildir.`,Örnekler:`İlk örnek, ayrı ayrı masum görünen kayıtların ortak çerezle nasıl birleştiğini gösterir. Bütün siteler kurgusaldır.

\`\`\`python calistir
kayitlar = [
    ("k71", "haber.lab", "koşu yarışı"),
    ("p20", "haber.lab", "hava durumu"),
    ("k71", "saglik.lab", "diz ağrısı"),
    ("k71", "alisveris.lab", "koşu ayakkabısı"),
]
profil = {}
for cerez, site, konu in kayitlar:
    profil.setdefault(cerez, []).append(konu)

for cerez, konular in profil.items():
    print(cerez, "->", ", ".join(konular))
\`\`\`
\`\`\`cikti
k71 -> koşu yarışı, diz ağrısı, koşu ayakkabısı
p20 -> hava durumu
\`\`\`

**Satır satır**

- Her kayıtta çerez değeri, site ve sayfanın konusu var. Hiçbirinde ad yok.
- \`profil.setdefault(cerez, [])\` çerez ilk kez görülüyorsa boş bir liste açar.
- \`.append(konu)\` konuyu o çerezin listesine ekler.
- \`k71\` için üç farklı sitedeki ilgi tek satırda toplandı. Üçüncü taraf çerezi kapatmak bu birleştirmeyi zorlaştırır.

İkinci örnek, bir fotoğrafın üst verisinden paylaşmaya uygun bir kopya hazırlar. Üst veri burada basit bir sözlükle canlandırılmıştır.

\`\`\`python calistir
foto = {"dosya": "kedi.jpg", "tarih": "2026-05-03", "cihaz": "Kurgu Telefon 5", "konum": "41.00, 29.00"}
gizle = ["konum", "cihaz"]

paylas = {}
for alan, deger in foto.items():
    if alan not in gizle:
        paylas[alan] = deger

print("asıl    :", list(foto))
print("paylaşım:", list(paylas))
\`\`\`
\`\`\`cikti
asıl    : ['dosya', 'tarih', 'cihaz', 'konum']
paylaşım: ['dosya', 'tarih']
\`\`\`

**Satır satır**

- \`foto\` sözlüğü resmin kendisini değil, resim hakkındaki bilgileri tutar.
- \`if alan not in gizle\` gizlenecek alanları atlar.
- Asıl dosya değişmez, paylaşım için ayrı bir kopya oluşur. Telefonlarda paylaşım ekranındaki "konumu ekleme" seçeneği aynı işi yapar.`,"Sık yapılan hatalar":`- **"Saklayacak bir şeyim yok" demek.** Gizlilik suç saklamak değil, seçim hakkıdır. Düzeltme: Bilgini bir yabancıya vermek ister miydin diye sor.
- **Her çerez penceresinde "tümünü kabul et"e basmak.** Gerekli olmayan izlemeye de onay verirsin. Düzeltme: Reddet veya ayarlardan yalnız gerekli olanları seç.
- **Uygulamayı silince hesabın kapandığını sanmak.** Verin sunucuda kalır. Düzeltme: Önce hesabı kapat, sonra uygulamayı sil.
- **Gizli pencereyi görünmezlik sanmak.** Site ve ağ seni görmeyi sürdürür. Düzeltme: Onu yalnız ortak cihazda iz bırakmamak için kullan.`,Özet:`- Etkin izi sen paylaşırsın, edilgen iz kullanırken oluşur; ikisi birleşince profil çıkar.
- Çerez oturum için gereklidir, üçüncü taraf çerez siteler arasında izleme sağlayabilir.
- Gizli pencere yalnız o cihazdaki izi siler.
- İzinleri işin gereğine göre daralt, kullanmadığın uygulamayı ve hesabı kapat.
- Verin hakkında önce veri sorumlusuna başvurursun; Kanun en geç otuz gün tanır.`},y={id:e,baslik:t,sure:35,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};