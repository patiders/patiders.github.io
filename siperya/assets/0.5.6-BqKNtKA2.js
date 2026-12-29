var e=`0.5.6`,t=`Hesap ele geçirilirse ne yapılır`,n=40,r=[`0.5.1`,`0.5.2`,`0.5.3`],i=[`Bir hesabın ele geçirildiğini gösteren belirtileri sayabilirsin`,`Kurtarma adımlarını doğru sırayla uygulayabilirsin`,`Saldırganın geri dönmek için bıraktığı kapıları bulup kapatabilirsin`,`Kanıtı koruyup Türkiye'de nereye başvuracağını söyleyebilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-B`,l=`ajan-inceleyici-3`,u=`2026-12-22`,d={tur:`akis`,baslik:`Kurtarma sırası`,adimlar:[{baslik:`Temiz cihaza geç`,metin:`Gördüklerinin ekran görüntüsünü al. Sonra güvendiğin, güncel bir cihaza geç; bilgisayarında zararlı yazılım varsa yeni parolan da çalınır.`,kod:`şüpheli cihaz -> kullanma`},{baslik:`Hesabı geri al`,metin:`Sitenin adresini kendin yaz ve resmî kurtarma sayfasını kullan. Önce e-posta hesabını kurtar.`,kod:`kurtarma sayfası -> yeni parola`},{baslik:`İçeridekini çıkar`,metin:`Bütün oturumları kapat, tanımadığın cihaz, uygulama ve kurtarma bilgisini sil.`,kod:`oturumlar, bağlı uygulamalar, yönlendirme`},{baslik:`Kapıyı sağlamlaştır`,metin:`İkinci adımı aç, aynı parolayı kullandığın öbür hesapları da değiştir.`,kod:`MFA açık, tekrar eden parola yok`},{baslik:`Haber ver ve başvur`,metin:`Tanıdıklarını uyar, para varsa bankanı ara, kanıtlarla birlikte yetkili yere başvur.`,kod:`çevre + banka + başvuru`}]},f=[{yonerge:`Hem sosyal medya hem e-posta hesabın ele geçirildi. Önce hangisini kurtarırsın?`,ipucu:`Sosyal medyanın parola sıfırlama bağlantısı nereye gelir?`,cevaplar:[`e-posta`,`eposta`,`e-posta hesabını`,`e-postayı`,`mail`,`e-posta hesabı`],aciklama:`E-posta başkasındayken kurtardığın her hesabın parolası yeniden sıfırlanabilir.`},{yonerge:`Parolanı değiştirdin ama saldırganın telefonunda oturum hâlâ açık. Hangi ayarı kullanırsın?`,ipucu:`Güvenlik sayfasında bütün cihazlarla ilgili bir seçenek vardır.`,cevaplar:[`tüm oturumları kapat`,`bütün oturumları kapat`,`oturumları kapat`,`tüm cihazlardan çıkış yap`,`bütün cihazlardan çıkış yap`,`tüm cihazlardan çık`],aciklama:`Bazı hizmetler parola değişince öbür oturumları kendiliğinden kapatır, bazıları kapatmaz. Varsayma, denetle.`},{yonerge:`E-postan geri geldi, parolan yeni, oturumlar kapalı. Yine de gelen iletilerin bir kopyası başkasına gidiyor. Hangi ayar değiştirilmiş olabilir?`,ipucu:`Posta ayarlarında, gelen iletiyi başka adrese gönderen kural.`,cevaplar:[`yönlendirme`,`yönlendirme kuralı`,`iletme`,`iletme kuralı`,`otomatik yönlendirme`,`posta yönlendirme`,`e-posta yönlendirme`],aciklama:`Yönlendirme kuralı parola değişince silinmez. Kopyalar parola sıfırlama bağlantılarını da taşır.`}],p={dil:`python`,yonerge:"Giriş kayıtlarında kendi cihazların belli. `supheli(kayitlar, benim)` işlevi, `benim` listesinde olmayan cihazlardan yapılmış **başarılı** girişlerin saatini döndürsün. Şu an bütün yabancı girişleri döndürüyor; koşula eksik bölümü ekle.",baslangic:`kayitlar = [
    {"saat": "08:10", "cihaz": "telefonum", "sonuc": "basarili"},
    {"saat": "03:02", "cihaz": "bilinmeyen", "sonuc": "basarisiz"},
    {"saat": "03:05", "cihaz": "bilinmeyen", "sonuc": "basarili"},
]

def supheli(kayitlar, benim):
    saatler = []
    for k in kayitlar:
        if k["cihaz"] not in benim:      # başarılı olma koşulunu da ekle
            saatler.append(k["saat"])
    return saatler

print(supheli(kayitlar, ["telefonum", "dizustum"]))`,cozum:`kayitlar = [
    {"saat": "08:10", "cihaz": "telefonum", "sonuc": "basarili"},
    {"saat": "03:02", "cihaz": "bilinmeyen", "sonuc": "basarisiz"},
    {"saat": "03:05", "cihaz": "bilinmeyen", "sonuc": "basarili"},
]

def supheli(kayitlar, benim):
    saatler = []
    for k in kayitlar:
        if k["cihaz"] not in benim and k["sonuc"] == "basarili":
            saatler.append(k["saat"])
    return saatler

print(supheli(kayitlar, ["telefonum", "dizustum"]))`,sinama:`assert supheli(kayitlar, ["telefonum", "dizustum"]) == ["03:05"], f"Yalnız 03:05 bekleniyordu, {supheli(kayitlar, ['telefonum', 'dizustum'])} geldi."
assert supheli(kayitlar, ["telefonum", "bilinmeyen"]) == [], "Bütün cihazlar senin ise liste boş olmalı."
assert supheli([{"saat": "01:00", "cihaz": "x", "sonuc": "basarisiz"}], []) == [], "Başarısız deneme listeye girmemeli."`,ipuclari:["İki koşulun birlikte doğru olmasını `and` ile istersin.",'Sonuç bilgisine `k["sonuc"]` ile ulaşırsın ve `==` ile karşılaştırırsın.','`if k["cihaz"] not in benim and k["sonuc"] == "basarili":`'],aciklama:`Başarısız denemeler internette sıradandır ve tek başına ele geçirme sayılmaz. Tanımadığın bir cihazdan gelen başarılı giriş ise olayın başlangıç saatini verir; başvurunda bu saati yazarsın.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Hangisi hesabının ele geçirildiğine dair en güçlü belirtidir?`,secenekler:[{metin:`Tanımadığın bir şehirden başarılı giriş ve değişen kurtarma telefonu`,dogru:!0,aciklama:`Biri içeri girmiş ve kalmaya hazırlanıyor. İki kanıt birbirini destekliyor.`},{metin:`Uygulamanın son güncellemeden sonra eskisine göre daha yavaş açılması`,aciklama:`Yavaşlığın pek çok olağan nedeni vardır.`},{metin:`Takipçi sayının bir azalması`,aciklama:`Bu olağan bir değişikliktir.`},{metin:`Reklam içerikli bir e-posta almak`,aciklama:`İstenmeyen posta adresinin bilindiğini gösterir, hesabına girildiğini değil.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Kurtarmaya başlarken ilk geri alınması gereken hesap türü nedir?`,cevaplar:[`e-posta`,`eposta`,`mail`,`e-posta hesabı`],aciklama:`Öbür hesapların parola sıfırlama bağlantıları e-postaya gelir.`},{id:`s3`,zorluk:`orta`,tur:`log`,soru:`Hesap etkinliğine göre parolayı değiştirmenin yanında mutlaka yapılması gereken nedir?`,metin:`03:05  yeni cihazdan giriş        başarılı
03:07  yönlendirme kuralı eklendi hedef=kopya@posta-yedek.lab
03:09  bağlı uygulama eklendi     "Kurgu Posta Okuyucu"
08:20  parola değiştirildi        (hesap sahibi)`,secenekler:[{metin:`Bilgisayarın ekran parlaklığını değiştirmek`,aciklama:`Olayla ilgisi yok.`},{metin:`Yönlendirme kuralını ve bağlı uygulamayı kaldırmak`,dogru:!0,aciklama:`İkisi de parola değişiminden sonra yaşayabilir. Saldırgan parolasız okumayı sürdürür.`},{metin:`Kullanıcı adını değiştirmek`,aciklama:`Kural ve uygulama hesaba bağlıdır, ada değil. Yerinde kalırlar.`}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:`Hesabını kaybettiğini yazdığın bir gönderinin altına biri "Ücret karşılığı hesabını geri alırım" yazdı. Ne yaparsın?`,secenekler:[{metin:`Küçük bir ön ödeme yapıp işe yarıyor mu denerim`,aciklama:`Zor durumdaki kişiyi hedefleyen ikinci bir dolandırıcılık olabilir. Ödediğini geri alman da zordur.`},{metin:`Eski parolamı ona gönderirim`,aciklama:`Parolanı bir yabancıya vermiş olursun; başka hesaplarda da kullandıysan zarar büyür.`},{metin:`Resmî kurtarma sayfasını kullanırım`,dogru:!0,aciklama:`Hesabı geri verebilecek taraf hizmetin kendisidir. Aracıların yasal bir özel kapısı yoktur.`}]},{id:`s5`,zorluk:`orta`,tur:`hata`,soru:`Bu kurtarma planındaki sıra hatası nedir?`,metin:`1. Bilgisayarı fabrika ayarlarına döndür
2. Dolandırıcının iletilerini sil
3. Ekran görüntüsü al
4. Karakola başvur`,secenekler:[{metin:`Kanıt, toplanmadan önce siliniyor`,dogru:!0,aciklama:`Önce ekran görüntüsü, tarih, saat ve adresler kaydedilir. Emniyet'in sık sorulan sorular sayfası da ilgili olaylarda cihaza format atılmamasını ister.`},{metin:`Karakola başvurmak gereksiz`,aciklama:`Başvuru, soruşturma başlatılabilmesi için gerekli olabilir.`},{metin:`Ekran görüntüsü yerine yalnız anlatmak yeterli`,aciklama:`Bellek yanılır. Kayıt, anlatımını destekler.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`Parolanı değiştirdin, oturumları kapattın, MFA açtın. Ertesi gün hesap yine ele geçirildi. En olası gözden kaçan nokta hangisi?`,secenekler:[{metin:`Yeni parolan 20 yerine 24 karakter olmalıydı`,aciklama:`20 rastgele karakter zaten çok güçlüdür. Uzunluk bu tabloyu açıklamaz.`},{metin:`Aynı bulaşmış bilgisayarı kullandın`,dogru:!0,aciklama:`Zararlı yazılım yeni parolayı ve açık oturumu da çalabilir. Temiz cihaz bu yüzden ilk adımdır.`},{metin:`MFA açmak hesabı zayıflattı`,aciklama:`MFA bir kilit ekler, var olanı kaldırmaz.`}]}],h=[{on:`Kurtarmanın beş adımı nedir?`,arka:`Önce ekran görüntüsü al. Sonra: temiz cihaz, hesabı geri alma (önce e-posta), içeridekini çıkarma, sağlamlaştırma, haber verme ve başvuru.`},{on:`Parola değişince kendiliğinden gitmeyebilen kapılar?`,arka:`Açık oturumlar, bağlı uygulamalar, posta yönlendirme kuralları, değiştirilmiş kurtarma bilgileri, eklenmiş MFA cihazı.`},{on:`Başvurmadan önce hangi kanıtları toplarsın?`,arka:`Ekran görüntüleri, tarih ve saat, tam adresler, ileti ve işlem numaraları. Silmeden ve format atmadan önce.`},{on:`Emniyet'e göre imzalı dilekçe nereye verilir?`,arka:`Polis merkezi amirliği, Cumhuriyet başsavcılığı veya Siber Suçlarla Mücadele Şube Müdürlüğü.`},{on:`Neden önce e-posta?`,arka:`Öbür hesapların parolası oradan sıfırlanır.`}],g=[{terim:`Hesap ele geçirme`,en:`account takeover`,tanim:`Bir başkasının hesabına izinsiz girip denetimini alma.`},{terim:`Oturum`,en:`session`,tanim:`Giriş yaptıktan sonra, parola yeniden sorulmadan süren bağlantı durumu.`},{terim:`Yönlendirme kuralı`,en:`forwarding rule`,tanim:`Gelen iletinin kopyasını otomatik olarak başka adrese gönderen posta ayarı.`},{terim:`Kurtarma bilgisi`,en:`recovery information`,tanim:`Hesaba erişim kaybolunca kimliği kanıtlamada kullanılan telefon, e-posta veya kod.`},{terim:`Kalıcılık`,en:`persistence`,tanim:`Saldırganın atıldıktan sonra da geri dönebilmek için bıraktığı erişim yolu.`}],_=[{ad:`Emniyet Genel Müdürlüğü, Siber Suçlarla Mücadele: Sıkça sorulan sorular`,url:`https://www.egm.gov.tr/siber/sikca-sorulan-sorular`},{ad:`NCSC (Birleşik Krallık): Ele geçirilmiş hesabı kurtarma`,url:`https://www.ncsc.gov.uk/guidance/recovering-a-hacked-account`},{ad:`NIST SP 800-63B-4: Kimlik doğrulama ve doğrulayıcı yönetimi`,url:`https://pages.nist.gov/800-63-4/sp800-63b.html`},{ad:`MITRE ATT&CK T1114.003: E-posta yönlendirme kuralı`,url:`https://attack.mitre.org/techniques/T1114/003/`},{ad:`USOM duyurusu: ihbar süreçleri Siber Güvenlik Başkanlığı sitesinde`,url:`https://www.usom.gov.tr/`},{ad:`Siber Güvenlik Başkanlığı: İhbar`,url:`https://siberguvenlik.gov.tr/ihbar`}],v={Sezgi:`Eve geldin, kapı aralık. Hemen kilidi değiştirmek istersin. Peki içeride biri varsa? Arka pencereyi açık bıraktıysa? Yedek anahtarını askıdan aldıysa? Yeni kilidi önüne takarsın, o arkadan girer.

Doğru sıra şöyledir: güvenli bir yere geç, kapının denetimini geri al, içeride kimse kalmadığından emin ol, pencereleri ve yedek anahtarları denetle, sonra kilidi değiştir. Ardından komşulara haber ver ve polise git. Yerde ayak izi varsa silmeden fotoğrafını çek.

Ele geçirilen hesapta da böyledir. Parola yalnız ön kapıdır. Saldırgan çoğu zaman arka tarafta bir pencere bırakır.

Benzetmenin sınırı: Evindeki hırsızı görürsün. Hesapta ise iki kişi aynı anda içeride olabilir ve sen onu yalnız kayıtlardan anlarsın.`,"Teknik anlatım":`### Belirtiler

- Doğru parolayla giremiyorsun veya parolan değişmiş.
- Tanımadığın cihaz ya da şehirden **başarılı** giriş kaydı var.
- Kurtarma telefonu, e-posta veya MFA cihazı değişmiş.
- Arkadaşların senden tuhaf iletiler alıyor, para isteniyor.
- Senin yapmadığın alışveriş, gönderi veya silinmiş iletiler görüyorsun.

Tek bir "başarısız giriş denemesi" bildirimi ele geçirme değildir. Yine de parolan yineleniyorsa değiştirmek için iyi bir nedendir.

Bildirimin kendisi de sahte olabilir. "Hesabın ele geçirildi, buraya tıkla" iletisi klasik bir oltalamadır. Siteyi adresini kendin yazarak aç.

### 1. Temiz cihaza geç

Bir şeyi değiştirmeden önce gördüklerinin ekran görüntüsünü al: giriş kayıtları, tanımadığın cihazlar, yabancı kurallar. Bu bir iki dakika sürer. Sonraki adımlarda bunları sileceğin için kaydı şimdi tut. Para kaybı varsa bankanı aramayı hiçbir adım için bekletme.

Bilgisayarında zararlı yazılım varsa yeni parolanı da görür. Güncel ve güvendiğin başka bir cihaz kullan. Şüpheli cihazı daha sonra güncel bir güvenlik yazılımıyla tara. Hukuki başvuru yapacaksan cihazı hemen sıfırlama; içinde kanıt olabilir.

### 2. Hesabı geri al

Önce **e-posta hesabını** kurtar. Girebiliyorsan parolayı uzun, rastgele ve yeni bir değerle değiştir. Giremiyorsan hizmetin resmî **hesap kurtarma** sayfasını kullan. Daha önce kullandığın cihaz ve ağdan denemek işe yarayabilir, çünkü hizmet seni tanır. Kurtarma kodun varsa şimdi zamanıdır.

Para karşılığı hesap kurtardığını söyleyenlere güvenme. Bu çoğu zaman ikinci dolandırıcılıktır.

### 3. İçeridekini çıkar

Güvenlik ayarlarında şu listeyi tek tek denetle:

| Kapı | Ne yaparsın |
|---|---|
| Açık oturumlar ve cihazlar | Hepsinden çıkış yap |
| Bağlı uygulamalar ve erişim izinleri | Tanımadığını kaldır |
| Posta yönlendirme ve süzgeç kuralları | Senin eklemediğini sil |
| Kurtarma telefonu ve e-posta | Kendi bilgilerinle değiştir |
| MFA cihazları ve geçiş anahtarları | Tanımadığını kaldır |
| Uygulama parolaları | Hepsini iptal et, gerekeni yeniden oluştur |

Yönlendirme kuralı özellikle sinsidir. MITRE ATT&CK bunu T1114.003 olarak ayrıca tanımlar. Parolanı değiştirsen de kopyalar gitmeyi sürdürür. "Süzgeç" ile güvenlik uyarılarını otomatik silen kurallar da eklenmiş olabilir.

### 4. Sağlamlaştır

MFA'yı aç, mümkünse geçiş anahtarı veya güvenlik anahtarı kullan. Yeni kurtarma kodu üret, eskileri geçersiz say. Aynı parolayı kullandığın **bütün** hesapları değiştir. Bu aşama can sıkıcıdır ama atlanırsa olay başka hesapta yinelenir.

### 5. Haber ver

Tanıdıklarına başka bir kanaldan "hesabım ele geçirildi, benden gelen isteklere uymayın" de. Kart veya banka bilgisi söz konusuysa bankanı **hemen** ara; kartın arkasındaki numarayı kullan. Okul veya iş hesabıysa bilgi işlem birimine bildir. Utanma; erken bildirim zararı küçültür.

### 6. Kanıt ve başvuru

Silmeden önce kaydet: ekran görüntüleri, tarih ve saat, tam web adresleri, gönderen bilgisi, işlem ve dekont numaraları. Zaman sırasına göre kısa bir not yaz.

Emniyet Genel Müdürlüğü'nün Siber Suçlarla Mücadele sayfasındaki sık sorulan sorular, hesabı başkasının eline geçen kişi için şu yolu anlatır: önce güvenli bir cihazdan hesabı kurtarmayı dene, olmazsa siteye şikâyet et. Adli işlem için kişisel başvuru gerekir. Olayı anlatan **imzalı dilekçeyi** şuralardan birine elden verirsin:

- Polis merkezi amirliği
- Cumhuriyet başsavcılığı
- Siber Suçlarla Mücadele Şube Müdürlüğü

Aynı sayfa dilekçenin taranıp e-postayla gönderilmemesini ister. Yöntemler değişebilir; gitmeden önce sayfanın güncel hâline bak.

Sahte site veya oltalama adresini ayrıca Siber Güvenlik Başkanlığı'na (\`siberguvenlik.gov.tr\`, ihbar sayfası) bildirebilirsin. Bu bildirim adresin incelenmesi içindir ve kişisel şikâyetinin yerine geçmez.

18 yaşından küçüksen güvendiğin bir yetişkinle birlikte hareket et. Bu bölüm bilgilendirme içindir, hukuki danışmanlık değildir.`,Örnekler:`İlk örnek, hesap etkinliğinden bir zaman çizelgesi çıkarır.

\`\`\`python calistir
olaylar = [
    ("08:20", "parola değiştirildi", "ben"),
    ("03:05", "yeni cihazdan giriş", "yabancı"),
    ("03:07", "yönlendirme kuralı eklendi", "yabancı"),
    ("22:40", "telefonumdan giriş", "ben-dün"),
]
yabanci = sorted(o for o in olaylar if o[2] == "yabancı")
print("ilk yabancı işlem:", yabanci[0][0])
for saat, ne, kim in yabanci:
    print("-", saat, ne)
\`\`\`
\`\`\`cikti
ilk yabancı işlem: 03:05
- 03:05 yeni cihazdan giriş
- 03:07 yönlendirme kuralı eklendi
\`\`\`

**Satır satır**

- Her olay saat, işlem ve kimin yaptığı bilgisini taşır.
- \`if o[2] == "yabancı"\` yalnız senin yapmadıklarını seçer. Sayma 0'dan başladığı için 2, üçüncü bilgidir.
- \`sorted\` saate göre dizer, çünkü saat her kaydın başındadır.
- İlk yabancı işlemin saati başvurunun en önemli bilgisidir. Gerçek kayıtlarda tarihi ve saat dilimini de yaz.

İkinci örnek, parola değiştikten sonra hangi kapıların açık kaldığını gösterir.

\`\`\`python calistir
hesap = {
    "eski parola geçerli": True,
    "yabancı oturum": True,
    "yönlendirme kuralı": True,
    "yabancı uygulama": True,
}
hesap["eski parola geçerli"] = False   # yalnız parola değişti

acik = [ad for ad, durum in hesap.items() if durum]
print("hâlâ açık:", len(acik))
for ad in acik:
    print("-", ad)
\`\`\`
\`\`\`cikti
hâlâ açık: 3
- yabancı oturum
- yönlendirme kuralı
- yabancı uygulama
\`\`\`

**Satır satır**

- \`hesap\` sözlüğünde \`True\`, saldırganın kullanabileceği bir yol demektir.
- Tek satırda yalnız parolayı değiştirdik.
- \`[ad for ad, durum in hesap.items() if durum]\` hâlâ açık olanları toplar.
- Üç kapı açık kaldı. Bazı hizmetler parola değişince oturumları kapatır ama bunu varsayamazsın.`,"Sık yapılan hatalar":`- **Yalnız parolayı değiştirip rahatlamak.** Oturum, uygulama ve yönlendirme kalabilir. Düzeltme: Tablodaki altı kapıyı denetle.
- **Panikle her şeyi silmek veya cihazı sıfırlamak.** Kanıt yok olur. Düzeltme: Önce kaydet, sonra temizle.
- **E-postayı sona bırakmak.** Kurtardığın hesaplar yeniden alınır. Düzeltme: E-postayla başla.
- **Saldırganla pazarlık etmek veya para göndermek.** Hesabın döneceğinin güvencesi yoktur. Düzeltme: Yazışmayı kaydet, yanıt verme, resmî yolları kullan.`,"Güvenlik döngüsü":`### Neden

Hesaplar çoğunlukla yinelenen parola, oltalama, zararlı yazılım veya korumasız kurtarma bilgisi yüzünden ele geçirilir. Hangisi olduğunu bulmadan yapılan onarım yarım kalır, çünkü aynı yol açık durur.

### Tespit

Giriş bildirimlerini aç ve ayda bir oturum listesine bak. Posta kurallarını ve bağlı uygulamaları da aynı gün denetle. Arkadaşından gelen "bu iletiyi sen mi attın?" sorusunu ciddiye al; çoğu olayı ilk fark eden kişi çevredir.

### Düzeltme

Temiz cihazdan sırayla ilerle: e-posta, parola, oturumlar, bağlı uygulamalar, kurallar, kurtarma bilgisi, MFA. Bitince listeyi bir gün sonra yeniden denetle. Yabancı bir giriş yine görünüyorsa cihazından kuşkulan.

### Önleme

Benzersiz parola ve oltalamaya dayanıklı MFA kullan. Kurtarma kodlarını çevrimdışı sakla ve kurtarma telefonunu güncel tut. Hizmetlerin resmî kurtarma adreslerini şimdiden not et. Panik anında arama motorundan çıkan sahte destek numarasına yönelmezsin.`,Özet:`- Güçlü belirti, tanımadığın cihazdan başarılı giriş ve değişen güvenlik ayarlarıdır.
- Sıra: ekran görüntüsü, temiz cihaz, e-posta, parola, oturumlar ve gizli kapılar, MFA, haber verme.
- Parola değişince yönlendirme kuralı ve bağlı uygulama kendiliğinden gitmeyebilir.
- Kanıtı silmeden önce kaydet, cihazı hemen sıfırlama.
- Adli başvuru kişisel ve imzalı dilekçeyle yapılır; güncel yolu Emniyet'in sayfasından denetle.`},y={id:e,baslik:t,sure:40,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};