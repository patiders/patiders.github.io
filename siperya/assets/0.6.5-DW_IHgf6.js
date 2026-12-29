var e=`0.6.5`,t=`Zafiyet bulursan ne yaparsın`,n=35,r=[`0.6.1`,`0.6.2`],i=[`Tesadüfen bir zafiyet gördüğünde atacağın adımları sırayla sayabilirsin`,`Bildirim için doğru iletişim kanalını bulabilirsin`,`security.txt dosyasındaki alanları okuyup ne anlama geldiğini söyleyebilirsin`,`Alıcının işine yarayan, gereksiz veri içermeyen bir bildirim yazabilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-C`,l=`ajan-inceleyici-2`,u=`2026-12-22`,d={tur:`akis`,baslik:`Gördün, şimdi ne olacak`,adimlar:[{baslik:`Dur`,metin:`Daha fazla deneme, veri açma, başka hesaba bakma.`},{baslik:`Yaz`,metin:`Tarih, saat, adres ve ne yaptığını olduğu gibi not et.`},{baslik:`Kanalı bul`,metin:`Kurumun güvenlik sayfasına ve security.txt dosyasına bak.`,kod:`/.well-known/security.txt`},{baslik:`Bildir`,metin:`Kısa, açık ve tehditsiz bir bildirim gönder.`},{baslik:`Bekle ve takip et`,metin:`Düzeltilmeden ayrıntı yayımlama. Yanıt yoksa bir koordinatöre başvur.`}]},f=[{yonerge:`Bir sitede kendi siparişine bakarken adresteki numara değişince başkasının siparişi açıldı. İlk yapacağın iş nedir? Tek sözcükle yaz.`,ipucu:`Denemeye devam etmek mi, etmemek mi?`,cevaplar:[`dur`,`durmak`,`dururum`,`durmalıyım`,`durmalısın`,`çık`,`çıkmak`,`çıkarım`,`bırak`,`bırakmak`,`bırakırım`],aciklama:`Sorunu gördün, daha fazlasını denemek başkalarının verisini açmak demektir. Sekmeyi kapat ve gördüğünü yaz.`},{yonerge:"RFC 9116'ya göre security.txt dosyası sitede hangi klasörün altına konur? `https://site.lab/____/security.txt`",ipucu:`Nokta ile başlar ve İngilizce "iyi bilinen" anlamına gelir.`,cevaplar:[`.well-known`,`/.well-known`,`.well-known/`,`/.well-known/`],aciklama:"Standart konum `/.well-known/security.txt` adresidir."},{yonerge:"Dosyada `Contact: mailto:guvenlik@kurguposta.lab` yazıyor. Bildirimi hangi adrese gönderirsin?",ipucu:'`mailto:` sözcüğü "e-posta gönder" demektir ve adresin parçası değildir.',cevaplar:[`guvenlik@kurguposta.lab`,`mailto:guvenlik@kurguposta.lab`],aciklama:`Contact alanı zorunludur ve güvenlik bildirimlerinin nereye gideceğini söyler.`},{yonerge:`Sitede security.txt dosyası var. Bu, siteyi istediğin gibi deneyebileceğin anlamına gelir mi? (evet/hayır)`,ipucu:`Dosya bildirim adresini söyler. İzni de söyler mi?`,cevaplar:[`hayır`,`hayir`],aciklama:`RFC 9116, dosyanın varlığının veya yokluğunun sınama izni olarak yorumlanmaması gerektiğini söyler. İzin varsa kurumun politikasında açıkça yazar.`}],p={dil:`python`,yonerge:'`eksikler` işlevi bir bildirimdeki boş alanları bulsun. Döngü zorunlu alanları tek tek geziyor; `if` satırındaki `False` yerine doğru koşulu yazman yeterli. Koşul şudur: rapordaki alan boş metne eşitse. `rapor[alan]` alanın içeriğini verir, `==` iki şeyin eşit olup olmadığını sorar, `""` boş metindir.',baslangic:`ZORUNLU = ["nerede", "ne_oldu", "adimlar", "etki", "iletisim"]

def eksikler(rapor):
    liste = []
    for alan in ZORUNLU:
        if False:
            liste.append(alan)
    return liste

taslak = {
    "nerede": "siparis.kurguposta.lab",
    "ne_oldu": "Başka siparişin özeti açıldı",
    "adimlar": "",
    "etki": "Ad ve adres görünebilir",
    "iletisim": "",
}
print(eksikler(taslak))`,cozum:`ZORUNLU = ["nerede", "ne_oldu", "adimlar", "etki", "iletisim"]

def eksikler(rapor):
    liste = []
    for alan in ZORUNLU:
        if rapor[alan] == "":
            liste.append(alan)
    return liste

taslak = {
    "nerede": "siparis.kurguposta.lab",
    "ne_oldu": "Başka siparişin özeti açıldı",
    "adimlar": "",
    "etki": "Ad ve adres görünebilir",
    "iletisim": "",
}
print(eksikler(taslak))`,sinama:`tam = {"nerede": "a", "ne_oldu": "b", "adimlar": "c", "etki": "d", "iletisim": "e"}
assert eksikler(tam) == [], f"Dolu raporda eksik olmamalı, {eksikler(tam)} geldi."
yarim = dict(tam, adimlar="", iletisim="")
assert eksikler(yarim) == ["adimlar", "iletisim"], f"adimlar ve iletisim boşken {eksikler(yarim)} geldi."
bos = {k: "" for k in tam}
assert eksikler(bos) == ZORUNLU, f"Boş raporda beş alan da eksik olmalı, {eksikler(bos)} geldi."`,ipuclari:["Yalnız `False` sözcüğünü değiştir; satırın sonundaki iki nokta kalsın.","Eşitlik sorusu iki eşittir işaretiyle yazılır: `==`. Tek `=` değer atar.",'`if rapor[alan] == "":`'],aciklama:`Program yalnız alanın boş olup olmadığına bakar; içeriğin açık yazılıp yazılmadığını senin okuman gerekir. Yine de göndermeden önce böyle bir kontrol, "iletişim yazmayı unutmuşum" hatasını önler.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Yetkin olmayan bir sitede tesadüfen açık gördün. İlk doğru adım hangisi?`,secenekler:[{metin:`Kaç kaydın göründüğünü saymak için birkaç numara daha denemek`,aciklama:`Her deneme başka birinin verisini açar ve seni yetkisiz erişime götürür.`},{metin:`Durup gördüğünü not etmek`,dogru:!0,aciklama:`Bildirim için gereken bilgi elindedir. Fazlasını kurumun kendisi araştırır.`},{metin:`Arkadaşlarından da denemelerini istemek`,aciklama:`Riski ve yetkisiz erişimi çoğaltmış olursun.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:"security.txt içinde her zaman bulunması gereken iki alandan biri `Expires`. Diğeri hangisi?",cevaplar:[`Contact`,`Contact:`],aciklama:`RFC 9116 yalnız Contact ve Expires alanlarını zorunlu tutar.`},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:`Aşağıdaki bildirimde en ciddi sorun nedir?`,metin:`Konu: Sitenizde açık var
Merhaba, sipariş sayfanızda başkasının siparişi açılıyor.
Kanıt için 300 müşterinin bilgisini ekledim.
Üç gün içinde ödeme yapmazsanız paylaşırım.`,secenekler:[{metin:`Konu satırı yeterince ayrıntılı değil`,aciklama:`Daha açık olabilirdi, ama asıl sorun bu değil.`},{metin:`Başkalarının verisini almış ve kurumu tehdit ediyor`,dogru:!0,aciklama:`Sorumlu bildirimin tersi: gereksiz veri toplamak ve ödeme için baskı yapmak. Veri toplamak TCK m.136'yı, ödemeye zorlamak m.107'yi (şantaj) ilgilendirebilir.`},{metin:`Sorunun hangi sayfada olduğu yazılmamış`,aciklama:`Sipariş sayfası yazıyor. Ayrıntı eksik ama daha ağır bir sorun var.`},{metin:`Bildirim e-postayla gönderilmemeliydi`,aciklama:`Kurum e-posta kabul ediyorsa kanal uygundur.`}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:`Bildirimden sonra uzun süre cevap gelmedi. Yayımlamayı düşünmeden önce atılacak en uygun adım hangisi?`,secenekler:[{metin:`Bir koordinatörden yardım istemek`,dogru:!0,aciklama:`FIRST ve CERT/CC rehberleri, taraflar anlaşamadığında veya üreticiye ulaşılamadığında koordinatörün devreye girmesini önerir.`},{metin:`Açığı kullanarak siteye uyarı yazısı bırakmak`,aciklama:`Siteyi değiştirmek TCK m.244'ün konusudur. İyi niyet bunu değiştirmez.`},{metin:`Aynı e-postayı her saat başı yeniden göndermek`,aciklama:`Ulaşmayı kolaylaştırmaz. Farklı ve resmî bir kanal denemek daha yararlıdır.`}]},{id:`s5`,zorluk:`orta`,tur:`log`,soru:`Aşağıdaki security.txt dosyasına göre en önce neyi fark etmelisin? (Bugün 22 Aralık 2026)`,metin:`Contact: mailto:guvenlik@kurguposta.lab
Expires: 2025-06-30T00:00:00Z
Preferred-Languages: tr, en`,secenekler:[{metin:`Türkçe yazamayacağını`,aciklama:"Tercih edilen diller arasında `tr`, yani Türkçe var."},{metin:`İletişim adresinin hiç yazmadığını`,aciklama:`İlk satırda bir e-posta adresi var.`},{metin:`Dosyanın sınama izni verdiğini`,aciklama:`Dosyada böyle bir izin yok. Zaten RFC, dosyanın varlığını izin saymaz.`},{metin:`Dosyanın süresinin geçtiğini`,dogru:!0,aciklama:`Expires tarihi geçmiş. Bilgi eski olabilir; adresi kurumun sitesinden de doğrula.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`Bir site zafiyet programında "Yalnız kendi açtığın deneme hesaplarını kullan" diyor. Sen iki deneme hesabı açtın ve birinden diğerinin siparişini gördün. Bu davranış için ne söylenebilir?`,secenekler:[{metin:`Kural dışıdır, çünkü başka bir hesabın verisi göründü`,aciklama:`Görünen veri de sana ait deneme hesabınındı; program tam olarak bunu istiyor.`},{metin:`Programın koşuluna uygundur; kanıt başkasının verisi olmadan toplandı`,dogru:!0,aciklama:`Yazılı izin var ve sınırı aşılmadı. Şimdi durup bildirmek gerekir.`},{metin:`Artık aynı kurumun bütün sistemleri denenebilir`,aciklama:`İzin, programda yazan sistem ve yöntemlerle sınırlıdır.`}]}],h=[{on:`Zafiyet görünce beş adım nedir?`,arka:`Dur, yaz, doğru kanalı bul, bildir, bekle ve takip et.`},{on:`security.txt nedir ve nerede durur?`,arka:`Güvenlik bildirimlerinin nereye yapılacağını söyleyen dosya. Yeri: /.well-known/security.txt (RFC 9116).`},{on:`security.txt sınama izni verir mi?`,arka:`Hayır. RFC 9116'ya göre varlığı da yokluğu da izin veya yasak olarak yorumlanmaz.`},{on:`İyi bir bildirimde neler bulunur?`,arka:`Nerede, hangi sürüm, ne oldu, hangi adımlarla görülüyor, olası etki ve sana nasıl ulaşılacağı.`},{on:`Koordinatör kimdir?`,arka:`Bulan kişi ile üretici arasında bilgi akışını düzenleyen, taraflara yardım eden kişi veya kurum.`}],g=[{terim:`Zafiyet`,en:`vulnerability`,tanim:`Bir sistemde, kötüye kullanılırsa güvenliği bozabilecek zayıflık.`},{terim:`Eşgüdümlü zafiyet bildirimi`,en:`coordinated vulnerability disclosure`,tanim:`Bulan, üretici ve gerekirse koordinatörün, düzeltme ve duyuruyu birlikte planladığı süreç.`},{terim:`Koordinatör`,en:`coordinator`,tanim:`Taraflar arasında iletişimi sağlayan aracı kişi veya kurum.`},{terim:`Ambargo süresi`,en:`embargo period`,tanim:`Düzeltme hazırlanırken ayrıntıların açıklanmadığı, tarafların anlaştığı süre.`}],_=[{ad:`RFC 9116: Zafiyet bildirimine yardımcı dosya biçimi (security.txt)`,url:`https://www.rfc-editor.org/rfc/rfc9116.html`},{ad:`CERT/CC: Eşgüdümlü zafiyet bildirimi rehberi`,url:`https://certcc.github.io/CERT-Guide-to-CVD/`},{ad:`CERT/CC: Zafiyet ararken gereksiz riskten kaçınma`,url:`https://certcc.github.io/CERT-Guide-to-CVD/howto/preparation/avoid_risk/`},{ad:`CERT/CC: Açıklama zamanlaması`,url:`https://certcc.github.io/CERT-Guide-to-CVD/howto/coordination/disclosure_timing/`},{ad:`CERT/CC: Bildirimde bulunması gereken bilgiler`,url:`https://certcc.github.io/CERT-Guide-to-CVD/howto/initiation/useful_reports/`},{ad:`FIRST: Çok taraflı zafiyet eşgüdümü ilkeleri`,url:`https://www.first.org/global/sigs/vulnerability-coordination/multiparty/guidelines-v1.1`},{ad:`USOM: Hizmetlerin Siber Güvenlik Başkanlığı sitesine taşındığı duyurusu`,url:`https://www.usom.gov.tr/`},{ad:`Siber Güvenlik Başkanlığı: İhbar formu`,url:`https://siberguvenlik.gov.tr/ihbar`},{ad:`5237 sayılı Türk Ceza Kanunu (m.107, 136, 243-246), resmî metin`,url:`https://www.mevzuat.gov.tr/mevzuatmetin/1.5.5237.pdf`},{ad:`7545 sayılı Siber Güvenlik Kanunu, resmî metin`,url:`https://www.mevzuat.gov.tr/mevzuatmetin/1.5.7545.pdf`}],v={Sezgi:`Akşam yürüyüşünde bir dükkânın kapısının aralık kaldığını gördün. İçeri girip kasayı sayman gerekmez. "Kapınız açık" diyen bir not için içeride kaç ürün olduğunu bilmene de gerek yok. Yapılacak iş bellidir: Kapının önünde dur, dükkân sahibini bul, haber ver. Kapı kapanana kadar da mahallede "Şu dükkân açık" diye bağırma.

Zafiyet görmek de böyledir. Sorunu gördüğün an işin büyük kısmı bitmiştir. Gerisi, doğru kişiye doğru biçimde haber vermektir.

Benzetmenin sınırı: Dükkânın sahibi tabelada yazar. Dijital sistemlerde sahibini bulmak zor olabilir ve iyi niyetli bir mesaj bile tehdit sanılabilir. Bu yüzden ne yazdığın ve nereye gönderdiğin önem kazanır.`,"Teknik anlatım":`> Bu ders genel bilgidir, hukuki danışmanlık değildir. Kaynaklar 22.12.2026 tarihinde kontrol edildi ve değişebilir.

### Önce sınır: bulmak ile aramak

İki durum birbirinden çok farklıdır.

- **Tesadüfen görmek.** Bir siteyi olağan biçimde kullanırken bir hata fark ettin. Burada yapılacak iş durmak ve bildirmektir.
- **Bilerek aramak.** Bunun için önceden yazılı izin gerekir. İzin bir sözleşmeyle veya kurumun yayımladığı zafiyet programıyla gelebilir. Program neye izin verdiğini, hangi sistemlerin kapsamda olduğunu yazar.

Türkiye'de iyi niyetli araştırmacıya izin olmadan sınama yapma hakkı veren genel bir hükmü, okuduğumuz TCK m.243-246 ve 7545 sayılı Kanun metinlerinde görmedik. Başka bir düzenlemede böyle bir koruma olup olmadığı **doğrulanamadı**. Bu yüzden güvenli varsayım şudur: İzin yoksa arama.

### Beş adım

**1. Dur.** Yeni numara deneme, dosya indirme, başkasının sayfasını açık bırakma. CERT/CC rehberi de araştırmanın yalnız yetkili olunan donanımda yapılmasını ve gerçek kullanıcı verisi bulunan canlı sistemlerden uzak durulmasını önerir.

**2. Yaz.** Tarih, saat, sayfa adresi, o sırada ne yaptığın ve ne gördüğün. Başkasının kişisel bilgisini kopyalama. "Başka bir siparişin özeti göründü" cümlesi yeterlidir.

**3. Kanalı bul.** Kurumun sitesinde "güvenlik" veya "zafiyet bildirimi" sayfası ara. Birçok site **security.txt** adlı bir dosya da yayımlar. RFC 9116 standardına göre dosya \`/.well-known/security.txt\` adresinde durur.

**4. Bildir.** Kısa ve açık yaz. Neyin yanlış olduğunu, nasıl görülebildiğini ve olası etkisini anlat. Para isteme, süre dayatıp korkutma.

**5. Bekle ve takip et.** Düzeltmenin ne kadar süreceği sorunun karmaşıklığına göre değişir. CERT/CC rehberi "Ne kadar beklemek yeterli?" sorusunun tek bir doğru cevabı olmadığını açıkça yazar. Tarihi kurumla birlikte konuş ve bunu yazılı tut. FIRST ilkeleri, istismar edildiğine dair açık kanıt gibi durumlar dışında üreticiye makul bir süre tanınmasını önerir.

### security.txt nasıl okunur

| Alan | Zorunlu mu | Ne söyler |
|---|---|---|
| \`Contact\` | Evet | Bildirimin gideceği adres |
| \`Expires\` | Evet | Dosyanın hangi tarihe kadar geçerli olduğu |
| \`Policy\` | Hayır | Kurumun bildirim kurallarının bağlantısı |
| \`Preferred-Languages\` | Hayır | Tercih edilen diller |

Dosyanın bulunması sana sınama izni vermez. Bulunmaması da yasak veya izin anlamına gelmez. İzin arıyorsan \`Policy\` bağlantısındaki metni okumalısın.

### Yanıt gelmezse: koordinatör

**Koordinatör**, bulan kişi ile kurum arasında köprü kurar. Türkiye'de bu alandaki resmî hizmetler yakın zamanda yer değiştirdi. USOM'un sitesindeki duyuru, siber ihbar ve CVE başvuru süreçlerinin artık Siber Güvenlik Başkanlığı'nın \`siberguvenlik.gov.tr\` adresinden yürütüleceğini söylüyor. Kontrol ettiğimiz gün bu sitede iki ayrı form tanımlıydı:

- **İhbar formu:** Siber olay ve ihbarlar için.
- **CVE başvuru formu:** Bir üründeki yeni zafiyete uluslararası numara (CVE) istemek için. Site seni önce CVE bilgilendirme sayfasına yönlendirir; formu, oradaki koşulları onayladıktan sonra açar. İhbar formundan yapılan CVE başvurularının dikkate alınmadığını da belirtiyor.

Açıklamanın bir ayrıntısı bu dersin ana fikriyle örtüşür: CVE formunda zafiyetin nasıl istismar edildiğini gösteren kodu yazmaman istenir; ayrıntı, sana gelen e-postayı yanıtlayarak iletilir. Sayfa ayrıca Başkanlık adına gönderilmiş gibi görünen sahte e-postalara karşı uyarır. Bir iletinin gerçekliğinden emin değilsen bağlantıya tıklama, adresi kendin yaz.

Formun bildirimi nasıl değerlendirdiğini ve ne kadar sürede yanıt verildiğini **doğrulayamadık**. Göndermeden önce sayfadaki güncel açıklamayı oku.

7545 sayılı Kanun m.7/1-b, Kanun kapsamında olup bilişim sistemleriyle hizmet sunan, veri toplayan, işleyen ve benzeri faaliyet yürütenlere, hizmet sundukları alanda tespit ettikleri zafiyet veya siber olayları gecikmeksizin Başkanlığa bildirme görevi verir. İleride bir kurumda çalışırsan bu görev seni dolaylı olarak ilgilendirir; kurumun iç kuralını öğren.

Bu konunun uluslararası bir standardı da vardır: ISO/IEC 29147, zafiyet bildiriminin nasıl alınacağını ve duyurulacağını anlatır. Tam metni ücretlidir. CERT/CC rehberi "bulan kişi" tanımını bu standarttan alır ve ücretsiz okunabilir.`,Örnekler:`Kurgusal bir security.txt dosyası oluşturalım ve gereken satırı bulalım.

\`\`\`bash calistir
echo "Contact: mailto:guvenlik@kurguposta.lab" > security.txt
echo "Expires: 2027-06-30T00:00:00Z" >> security.txt
echo "Policy: https://kurguposta.lab/guvenlik" >> security.txt
grep Contact security.txt
grep Expires security.txt
\`\`\`
\`\`\`cikti
Contact: mailto:guvenlik@kurguposta.lab
Expires: 2027-06-30T00:00:00Z
\`\`\`

**Satır satır**

- İlk üç satır dosyayı oluşturur. Bu yalnız bir alıştırmadır; hiçbir siteye bağlanılmaz.
- \`grep Contact\` bildirimin gideceği adresi gösterir.
- \`grep Expires\` dosyanın süresini gösterir. Tarih geçmişse adresi başka bir yerden de doğrula.

İkinci örnek, bir bildirimin iskeletini yazdırır.

\`\`\`python calistir
bildirim = {
    "Nerede": "siparis.kurguposta.lab, sipariş özeti sayfası",
    "Ne oldu": "Kendi siparişime bakarken başka bir siparişin özeti açıldı",
    "Ne zaman": "2026-12-22 14.20",
    "Olası etki": "Müşterilerin adı ve adresi başkasına görünebilir",
    "Ne yapmadım": "Başka numara denemedim, veri kaydetmedim",
}
for baslik, metin in bildirim.items():
    print(baslik + ": " + metin)
\`\`\`
\`\`\`cikti
Nerede: siparis.kurguposta.lab, sipariş özeti sayfası
Ne oldu: Kendi siparişime bakarken başka bir siparişin özeti açıldı
Ne zaman: 2026-12-22 14.20
Olası etki: Müşterilerin adı ve adresi başkasına görünebilir
Ne yapmadım: Başka numara denemedim, veri kaydetmedim
\`\`\`

**Satır satır**

- \`bildirim\` sözlüğünde solda başlık, sağda açıklama durur.
- \`for baslik, metin in ...\` her satırın iki parçasını birlikte alır.
- "Ne yapmadım" satırı karşı tarafı rahatlatır. Doğruysa yaz; yaptığın bir şeyi gizlemek için kullanma.
- Metinde gerçek bir müşterinin adı yok. Alıcı sorunu anlamak için buna ihtiyaç duymaz.`,"Sık yapılan hatalar":`- **"Emin olmak için" denemeye devam etmek.** Her yeni kayıt başka bir kişinin verisidir. Düzeltme: İlk gördüğün yeter; dur.
- **Önce sosyal medyada duyurmak.** Düzeltme gelmeden herkes yöntemi öğrenir. Düzeltme: Önce kurum, sonra koordinatör; ayrıntı en son.
- **Bildirimde para istemek.** Ödül programı varsa kurallarında yazar. Yoksa istemek şantaj gibi okunabilir. Düzeltme: Koşulsuz bildir.
- **"Sitenizde açık var" yazıp ayrıntı vermemek.** Alıcı bunu sahte mesaj sanabilir. Düzeltme: Sayfayı, zamanı ve adımları yaz.`,"Güvenlik döngüsü":`### Neden

Zafiyetler yalnız uzmanların önüne çıkmaz. Yanlış bir tuşa basan, bağlantıyı eksik kopyalayan herkes bir hata görebilir. Bildirim yolu belirsizse kişi ya susar ya da yanlış yere yazar. İki durumda da sorun açık kalır ve onu kötü niyetli biri bulabilir.

### Tespit

Bunun güvenlikle ilgili olduğunu gösteren işaretler vardır: Başkasına ait bilgi görünüyor, giriş yapmadan özel bir sayfa açılıyor, hata mesajı parola veya iç adres gösteriyor. Emin değilsen denemeyi sürdürme; gördüğünü tarif et ve değerlendirmeyi kuruma bırak.

### Düzeltme

Düzeltmeyi sistemin sahibi yapar. Senin katkın iyi bir bildirimdir: yer, zaman, adımlar, etki, iletişim. Elinde yanlışlıkla kalan bir görüntü varsa paylaşma; kuruma sor ve istenince sil. Kurum düzeltip sana haber verdiğinde, izin verildiyse yalnız ilk gördüğün adımı yineleyerek sonucu teyit edebilirsin.

### Önleme

Kendi projende bildirim yolunu baştan aç. Sitene \`Contact\` ve \`Expires\` alanları dolu bir security.txt koy, gelen mesajlara kısa da olsa yanıt ver ve bildirene teşekkür et. Yanıt alan kişi sana yazmaya devam eder; almayan kişi başka yere yazar.`,Özet:`- Tesadüfen gördüysen dur ve bildir. Bilerek aramak için yazılı izin gerekir.
- Kanal sırası: kurumun güvenlik adresi, security.txt, sonra koordinatör.
- security.txt sınama izni vermez; yalnız nereye yazacağını söyler.
- Bildirimde yer, zaman, adım, etki ve iletişim bulunur; başkasının verisi ve tehdit bulunmaz.
- USOM duyurusuna göre ihbar ve CVE süreçleri siberguvenlik.gov.tr üzerinden yürür.`},y={id:e,baslik:t,sure:35,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};