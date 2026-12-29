var e=`0.5.3`,t=`Oltalama (phishing) ve sosyal mühendisliği tanıma`,n=45,r=[`0.4.2`,`0.5.1`],i=[`Bir iletide baskı, istek ve kimlik uyuşmazlığı belirtilerini gösterebilirsin`,`Bağlantının gerçekte hangi alan adına gittiğini okuyabilirsin`,`Gönderen kimlik denetiminin neyi kanıtlayıp neyi kanıtlamadığını açıklayabilirsin`,`Şüpheli iletide ve yanlışlıkla tıkladıktan sonra doğru adımları uygulayabilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-B`,l=`ajan-inceleyici-3`,u=`2026-12-22`,d={tur:`akis`,baslik:`İleti geldiğinde dört durak`,adimlar:[{baslik:`Dur`,metin:`Acele, korku veya sevinç hissettiren ileti seni hızlı karara iter. İlk savunma, birkaç dakika beklemektir.`,kod:`2 saatin kaldı!   ->   bekle`},{baslik:`İsteği bul`,metin:`Süslemeyi at, senden ne istendiğini tek cümleyle söyle. Parola, kod, para veya dosya açman mı isteniyor?`,kod:`istek = kart bilgisi`},{baslik:`Kimliği denetle`,metin:`Gönderen adresini ve bağlantının alan adını sağdan sola oku. Bildiğin adresle aynı mı?`,kod:`hayalkopru-teslimat.lab  ≠  hayalkopru.lab`},{baslik:`Başka yoldan doğrula`,metin:`İletideki bağlantı ve numarayı kullanma. Uygulamayı kendin aç veya kartının arkasındaki numarayı ara. Sahteyse bildir ve sil.`,kod:`uygulamayı aç -> bekleyen ücret yok -> bildir`}]},f=[{yonerge:"Bağlantı: `http://kurgubadem.lab.hesap-onay.lab/giris`. Bu adresi hangi alan adının sahibi yönetir?",ipucu:"`http://` bölümünü at, ilk `/` işaretine kadar olan yeri al, sağdan sola oku.",cevaplar:[`hesap-onay.lab`],aciklama:"Soldaki `kurgubadem.lab` yalnız bir alt addır ve istenen her şey yazılabilir. Sahip `hesap-onay.lab` adını alan kişidir."},{yonerge:`"Müdürünüm, toplantıdayım, arama. Hemen hediye kartı al, kimseye söyleme." İletide bağlantı ve ek yok. Bu oltalama olabilir mi? (evet/hayır)`,ipucu:`Acele, gizlilik, para ve seni doğrulamaktan alıkoyma var mı?`,cevaplar:[`evet`,`olabilir`,`evet olabilir`],aciklama:`Dört belirti birden var. Sosyal mühendislik için bağlantı gerekmez; seni ikna eden bir istek yeter.`},{yonerge:"İletinin kimlik denetimi `dmarc=pass` ama adres `hayalkopru-teslimat.lab`. Kurumun gerçek adresi `hayalkopru.lab`. İletiye güvenir misin? (evet/hayır)",ipucu:`Denetim, iletinin hangi alan adından geldiğini doğrular. O alan adının kime ait olduğunu değil.`,cevaplar:[`hayır`,`güvenmem`,`hayır güvenmem`],aciklama:"`pass`, ileti gerçekten `hayalkopru-teslimat.lab` adresinden geldi demektir. O adı dolandırıcı almış olabilir."}],p={lab:`gelen-kutusu`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Bankandan geldiği söylenen iletide hesabının kapatılacağı yazıyor. En güvenli ilk adım hangisi?`,secenekler:[{metin:`İletideki bağlantıya tıklayıp hesabına bakmak`,aciklama:`Bağlantı sahteyse seni parolanı alacak sayfaya götürür.`},{metin:`İletiyi yanıtlayıp gerçek olup olmadığını sormak`,aciklama:`Yanıtın dolandırıcıya gider ve adresinin kullanıldığını gösterir. "Evet, gerçek" demesini beklersin.`},{metin:`Banka uygulamasını kendin açıp bakmak`,dogru:!0,aciklama:`Bilinen kanaldan doğrulamak, iletinin ne kadar inandırıcı olduğundan bağımsız çalışır.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Kısa mesajla (SMS) yapılan oltalamaya İngilizcede ne denir? (s ile başlar)`,cevaplar:[`smishing`],aciklama:`SMS ile phishing sözcüklerinin birleşimidir. Telefonla yapılanına vishing denir.`},{id:`s3`,zorluk:`orta`,tur:`log`,soru:`Üst bilgiye göre en güçlü belirti hangisi?`,metin:`Kimden: Kurgubadem Bankası <guvenlik@kurgubadem.lab>
Yanıt-Adresi: destek@hesap-inceleme.lab
Konu: Bilgilendirme
Kimlik-Denetimi: spf=fail dkim=none dmarc=fail`,secenekler:[{metin:`Konu satırının kısa olması`,aciklama:`Kısa konu, gerçek iletilerde de sık görülür ve hiçbir şey kanıtlamaz.`},{metin:`Denetimin kalması ve yanıt adresi`,dogru:!0,aciklama:`Gönderen alanı taklit edilmiş görünüyor. Yanıt adresi de bankanın dışına çıkıyor.`},{metin:`Kurum adının Kimden satırında yazması`,aciklama:`Görünen adı gönderen istediği gibi yazar. Tek başına ne güven ne şüphe nedenidir.`}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:`İletide hiç yazım hatası yok ve dil çok düzgün. Bundan ne çıkarırsın?`,secenekler:[{metin:`Tek başına bir şey çıkarmam`,dogru:!0,aciklama:`Yapay zekâ araçlarıyla hatasız metin yazmak kolaylaştı. İsteğe ve adrese bakmak gerekir.`},{metin:`Gerçek olduğunu, çünkü dolandırıcılar hata yapar`,aciklama:`Bu eski bir ipucudur. Hata varsa şüphelen ama yoksa güvenme.`},{metin:`Sahte olduğunu, çünkü kurumlar bu kadar özenmez`,aciklama:`Kurum iletileri genellikle düzgündür; düzgünlük sahtelik göstergesi olamaz.`}]},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:`Yanlışlıkla sahte sayfaya parolanı yazdın. Sırayla ilk iki iş hangisidir?`,secenekler:[{metin:`Tarayıcı geçmişini silmek ve bilgisayarı kapatmak`,aciklama:`Parola karşı tarafta kalır; geçmişi silmek onu geri almaz.`},{metin:`Arkadaşlarına sormak ve bir süre beklemek`,aciklama:`Her dakika saldırganın lehinedir. Danışmak iyi ama önce parola.`},{metin:`İletiyi silmek ve bir daha açmamak`,aciklama:`Kanıt gider, parola hâlâ açıktadır.`},{metin:`Parolayı değiştirmek, oturumları kapatmak`,dogru:!0,aciklama:`Çalınan parola geçersiz olur, içeri girmiş biri varsa dışarı atılır. Aynı parolayı kullandığın yerleri de değiştir.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`Bir site geçiş anahtarı kullanıyor. Kandırılıp sahte siteye giren kişi neden yine de korunur?`,secenekler:[{metin:`Sahte sitelerin geçiş anahtarını desteklemesi yasaktır`,aciklama:`Koruma bir yasaktan değil, anahtarın çalışma biçiminden gelir.`},{metin:`Anahtar yalnız oluşturulduğu alan adında kullanılır`,dogru:!0,aciklama:`Adres farklı olduğu için cihaz o anahtarı sunmaz. İnsan yanılsa da karşılaştırma yanılmaz.`},{metin:`Geçiş anahtarı sahte siteyi kapatır`,aciklama:`Site çalışmayı sürdürür. Yalnız senden işe yarar bir şey alamaz.`}]}],h=[{on:`Oltalama iletisinin üç bileşeni nedir?`,arka:`Güvenilen bir kimlik, duyguya basan bir gerekçe ve bir istek (tıkla, yaz, gönder, aç).`},{on:`Şüpheli iletiyi nasıl doğrularsın?`,arka:`İletideki bağlantı veya numarayla değil, önceden bildiğin başka bir yoldan.`},{on:"`dmarc=pass` neyi kanıtlamaz?",arka:`Gönderenin dürüst olduğunu. Yalnız iletinin görünen alan adından geldiğini doğrular.`},{on:`Bağlantıda hangi bölüme bakılır?`,arka:"`//` ile sonraki ilk `/` arasındaki adın en sağdaki alınmış alan adına."},{on:`Oltalama iletisiyle ne yaparsın?`,arka:`Tıklama, yanıtlama, uygulamadan bildir, sonra sil. İş veya okul hesabıysa sorumlusuna haber ver.`}],g=[{terim:`Oltalama`,en:`phishing`,tanim:`Güvenilen biri gibi görünüp bilgi, para veya erişim elde etmeye çalışma.`},{terim:`Sosyal mühendislik`,en:`social engineering`,tanim:`Tekniği değil insanın güvenini kullanarak istenen davranışı yaptırma.`},{terim:`Hedefli oltalama`,en:`spear phishing`,tanim:`Belirli bir kişiye, onun hakkında toplanmış bilgilerle hazırlanan oltalama.`},{terim:`Görünen ad`,en:`display name`,tanim:`E-postada adresin yanında yazan ve gönderenin serbestçe seçtiği ad.`},{terim:`Alan adına dayalı ileti doğrulama`,en:`DMARC`,tanim:`İletinin görünen gönderen alan adıyla uyumunu denetleyen ve uymayana ne yapılacağını bildiren düzen.`}],_=[{ad:`CISA: Sosyal mühendislik ve oltalamadan kaçınma`,url:`https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks`},{ad:`MITRE ATT&CK T1566: Phishing`,url:`https://attack.mitre.org/techniques/T1566/`},{ad:`NIST: Oltalama rehberi`,url:`https://www.nist.gov/itl/smallbusinesscyber/guidance-topic/phishing`},{ad:`RFC 9989: DMARC`,url:`https://www.rfc-editor.org/rfc/rfc9989.html`},{ad:`USOM duyurusu: ihbar süreçleri Siber Güvenlik Başkanlığı sitesinde`,url:`https://www.usom.gov.tr/`},{ad:`Siber Güvenlik Başkanlığı: İhbar`,url:`https://siberguvenlik.gov.tr/ihbar`}],v={Sezgi:`Kapın çalıyor. Üzerinde belediye yeleği olan biri "Sayaçta kaçak var, binayı boşaltmadan önce hemen bakmalıyım" diyor. Yelek tanıdık, gerekçe korkutucu, zaman dar. Çoğu insan kapıyı açar.

Tedbirli komşun ise kapıyı açmadan "Bir dakika" der, belediyenin kendi bildiği numarasını arar. Gelen gerçekse birkaç dakika bekler. Değilse çoktan gitmiştir. Komşun yeleği inceleyip gerçek mi diye tahmin yürütmedi; **başka bir yoldan doğruladı**.

Oltalama da böyle çalışır. Yelek logodur, gerekçe "hesabın kapanacak" cümlesidir. Kapıyı açmak ise parolanı yazmaktır.

Benzetmenin sınırı: Kapıdaki kişi bir seferde bir kapı çalar. İleti ise aynı anda çok sayıda kişiye gider ve gönderenin yakalanma kaygısı daha azdır. Bu yüzden denemelerin sayısı çok daha fazladır.`,"Teknik anlatım":`**Oltalama** (phishing), güvendiğin biri gibi görünüp senden bilgi, para veya erişim almaya çalışmaktır. **Sosyal mühendislik** daha geniş bir addır: tekniği değil, insanın güvenini ve alışkanlıklarını hedef alır.

Yalnız e-postayla gelmez. Kısa mesajla geleni **smishing**, telefonla geleni **vishing** diye anılır. Karekodla, sosyal medya mesajıyla, sahte reklamla veya ilan sitesindeki alıcı kılığında da gelebilir. Kanal değişse de yapı aynı kalır.

### Değişmeyen üç parça

1. **Kimlik:** Banka, kargo, okul, yönetici, arkadaşın.
2. **Gerekçe:** Korku, acele, merak, ödül veya yardım isteği.
3. **İstek:** Tıkla, parolanı yaz, kodu söyle, para gönder, dosyayı aç, programı kur.

Üçüncü parça anahtardır. Süslemeyi at ve "Benden ne istiyor?" diye sor. İstek hassassa, ileti ne kadar düzgün olursa olsun başka yoldan doğrularsın.

### Belirtiler ve ağırlıkları

| Belirti | Ağırlığı |
|---|---|
| Alan adı kurumunkinden farklı | Güçlü |
| Parola, doğrulama kodu, hediye kartı isteme | Güçlü |
| Gizlilik isteme, seni aramaktan alıkoyma | Güçlü |
| Beklemediğin ek veya program kurma isteği | Güçlü |
| Kısa süre verme | Orta: gerçek iletilerde de son gün olabilir |
| "Sayın müşterimiz" gibi genel hitap | Zayıf |
| Yazım hatası | Zayıf: olmaması güven vermez |

Tek bir zayıf belirtiyle karar verme. Birkaçı birleşince durum netleşir. Tersine, hiçbirini görmemen iletinin gerçek olduğunu kanıtlamaz.

### Adresi okumak

E-postada iki şey yan yana durur: **görünen ad** ve **adres**. Görünen adı gönderen istediği gibi yazar. Telefon uygulamaları çoğu zaman yalnız onu gösterir; adrese dokunup açman gerekir.

Bağlantıda da yazı ile hedef farklı olabilir. Bilgisayarda fareyi üzerine getir, telefonda basılı tutup adresi oku; yanlışlıkla açmaktan çekiniyorsan hiç dokunma. Sonra üç adım uygula:

1. \`//\` ile sonraki ilk \`/\` arasını al.
2. Uzantıyı bul (\`.lab\`, \`.com\`, \`.com.tr\`).
3. Uzantının hemen solundaki ad, sahibin adıdır.

\`kurgubadem.lab.hesap-onay.lab\` bankanın değildir. \`kurgubadem-destek.lab\` da bankanın değildir; tire yeni bir ad oluşturur. Kısaltılmış bağlantı ve karekod hedefi gizler. Görmeden güvenme.

### Kimlik denetimi: SPF, DKIM, DMARC

Posta sunucuları iletinin söylediği alan adından gelip gelmediğini denetler. **SPF** gönderen sunucunun izinli olup olmadığına, **DKIM** iletideki imzaya bakar. **DMARC** bu sonuçların görünen gönderen adresiyle uyuşup uyuşmadığını değerlendirir.

\`fail\` ciddi bir belirtidir, yine de yanlış yapılandırılmış gerçek sistemlerde de görülebilir. \`pass\` ise dar bir şey söyler: ileti gerçekten o alan adından geldi. Alan adını dolandırıcı almışsa denetim yine \`pass\` olur. Ele geçirilmiş gerçek bir hesaptan gelen ileti de öyle.

### Şüpheli iletiyle ne yapmalı

1. Tıklama, ek açma, yanıtlama. "Abonelikten çık" bağlantısı da bir bağlantıdır.
2. Gerekiyorsa kurumu bildiğin yoldan sor.
3. Posta veya mesaj uygulamasındaki **bildir** seçeneğini kullan. İş veya okul hesabıysa sorumlusuna haber ver.
4. Sil.

Türkiye'de sahte banka ve kurum sitelerini Siber Güvenlik Başkanlığı'nın \`siberguvenlik.gov.tr\` adresindeki ihbar sayfasından bildirebilirsin. Eskiden USOM sitesinde olan ihbar işlemleri oraya taşındı. Para kaybın varsa önce bankanı ara.

### Yanlışlıkla tıkladıysan

Bu herkesin başına gelebilir; saklamak zararı büyütür.

- **Yalnız açtıysan:** Sayfayı kapat, bir şey yazma veya indirme. Tarayıcın ve cihazın güncel mi bak.
- **Parola yazdıysan:** Gerçek siteden hemen değiştir, oturumları kapat, aynı parolayı kullandığın yerleri de değiştir.
- **Kart bilgisi verdiysen:** Kartının arkasındaki numaradan bankanı ara, kartı kapattır.
- **Dosya çalıştırdıysan:** Cihazın ağ bağlantısını kes. Temiz bir cihazdan parolalarını değiştir ve yardım al.`,Örnekler:`İlk örnek, bir bağlantıdan makine adını çıkarıp bilinen listeyle karşılaştırır.

\`\`\`python calistir
from urllib.parse import urlsplit

bilinen = ["kurgubadem.lab", "hayalkopru.lab"]
baglantilar = [
    "https://kurgubadem.lab/duyuru",
    "https://kurgubadem.lab.hesap-onay.lab/giris",
    "https://kurgubadem-destek.lab/giris",
    "https://sube.hayalkopru.lab/takip",
]
for b in baglantilar:
    ad = urlsplit(b).hostname
    uygun = any(ad == k or ad.endswith("." + k) for k in bilinen)
    print("bilinen " if uygun else "YABANCI ", ad)
\`\`\`
\`\`\`cikti
bilinen  kurgubadem.lab
YABANCI  kurgubadem.lab.hesap-onay.lab
YABANCI  kurgubadem-destek.lab
bilinen  sube.hayalkopru.lab
\`\`\`

**Satır satır**

- \`urlsplit(b).hostname\` yalnız makine adını verir, yolu ve şemayı atar.
- \`ad == k\` tam eşitliğe bakar.
- \`ad.endswith("." + k)\` alt adları kabul eder. Baştaki nokta önemlidir; olmasaydı \`sahtekurgubadem.lab\` da geçerdi.
- İkinci satırda banka adı görünür ama **sonda** değildir, bu yüzden yabancı sayılır.
- "Bilinen" sonucu içeriğin zararsız olduğunu söylemez, yalnız adresin listendeki kuruma ait olduğunu söyler.

İkinci örnek, belirtileri tek tek değil birlikte değerlendirir.

\`\`\`python calistir
agirlik = {"yabanci_adres": 3, "kod_veya_parola_istegi": 3, "gizlilik": 3, "acele": 1, "yazim_hatasi": 1}

iletiler = {
    "kütüphane": ["acele"],
    "kargo": ["yabanci_adres", "acele"],
    "müdür": ["yabanci_adres", "gizlilik", "acele"],
}
for ad, belirtiler in iletiler.items():
    puan = sum(agirlik[b] for b in belirtiler)
    karar = "başka yoldan doğrula, bildir" if puan >= 3 else "olağan görünüyor"
    print(ad, puan, karar)
\`\`\`
\`\`\`cikti
kütüphane 1 olağan görünüyor
kargo 4 başka yoldan doğrula, bildir
müdür 7 başka yoldan doğrula, bildir
\`\`\`

**Satır satır**

- \`agirlik\` güçlü belirtilere 3, orta ve zayıf olanlara 1 puan verir. Sayılar bu ders için seçildi; bir standart değildir.
- \`sum(...)\` iletide görülen belirtilerin puanını toplar.
- Kütüphanenin iletisi acele içeriyor ama tek başına eşiği geçmiyor. Son gün bildirmek olağandır.
- Eşik altı kalmak güvence değildir. İletide hassas bir istek varsa puandan bağımsız doğrula.`,"Sık yapılan hatalar":`- **Logoya ve görünüme bakarak karar vermek.** Görüntü kopyalanır. Düzeltme: Adresi ve isteği oku.
- **İletideki telefon numarasını arayıp doğrulamak.** Numara da dolandırıcının olabilir. Düzeltme: Kartının arkasındaki veya kendin bulduğun numarayı kullan.
- **Kilit simgesini güvence saymak.** Sahte site de HTTPS kullanabilir. Düzeltme: Kilidin yanındaki alan adını oku.
- **"Ben kanmam" demek.** Yorgunken ve acele ederken herkes yanılır. Düzeltme: Dikkatine değil alışkanlığına güven: bağlantı yerine uygulamayı aç.`,"Güvenlik döngüsü":`### Neden

Oltalama işe yarar, çünkü bir yazılım açığına değil olağan davranışlara dayanır: yardım etmek, yöneticiye uymak, sorunu hemen çözmek. Saldırgan için ucuzdur ve tek bir kişinin yanılması yeter.

### Tespit

Kişi olarak isteği ve adresi oku; parola yöneticinin öneri sunmaması da bir uyarıdır. Kurumlar DMARC sonuçlarını, kurum adına benzeyen yeni alan adlarını ve kullanıcı bildirimlerini izler. Hızlı bildiren tek bir kişi, aynı iletinin öbür kutulardan toplanmasını sağlayabilir.

### Düzeltme

Parola yazıldıysa değiştir, oturumları kapat, posta kutusunda yönlendirme kuralı eklenmiş mi bak. Kart bilgisi verildiyse bankayı ara. İletiyi silmeden önce ekran görüntüsü al ve bildir. Kandırılanı suçlama; suçlanan kişi bir sonrakini saklar.

### Önleme

Geçiş anahtarı veya güvenlik anahtarı kullan; insan yanılsa da sahte adreste çalışmaz. Parola yöneticisi kullan. Para ve hesap değişikliği isteklerinde ikinci bir kanaldan onayı kural hâline getir. Ailenle "acil para" istekleri için bir parola sözcüğü belirleyebilirsin.`,Özet:`- Oltalama güvenilen bir kimlik, duyguya basan bir gerekçe ve bir istekten oluşur.
- Alan adını sağdan sola oku; görünen ada, logoya ve kilide güvenme.
- \`dmarc=pass\` yalnız iletinin o alan adından geldiğini söyler.
- İletideki yolu değil, kendi bildiğin yolu kullanarak doğrula.
- Tıkladıysan saklama: parolayı değiştir, oturumları kapat, gerekirse bankanı ara, bildir.`},y={id:e,baslik:t,sure:45,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};