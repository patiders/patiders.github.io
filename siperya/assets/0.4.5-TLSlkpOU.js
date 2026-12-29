var e=`0.4.5`,t=`Bulut nedir`,n=30,r=[`0.4.3`],i=[`Bulutun ne olduğunu ve ne olmadığını kendi cümlenle anlatabilirsin`,`SaaS, PaaS ve IaaS arasındaki farkı kimin neyi yönettiğine göre ayırabilirsin`,`Eşitleme ile yedeklemenin neden aynı şey olmadığını gösterebilirsin`,`Bir dosyayı buluta koymadan önce sorulacak soruları sıralayabilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-B`,l=`ajan-inceleyici-3`,u=`2026-12-22`,d={tur:`karsilastirma`,baslik:`Eşitleme ve yedek aynı hatada ne yapar`,sol:{baslik:`Yalnız eşitleme`,metin:`Telefonda sildiğin fotoğraf öbür cihazlardan da silinir. Eşitlemenin görevi bütün kopyaları aynı tutmaktır, hatanı da kopyalar.`,kod:`sil(telefon)  ->  sil(bulut)  ->  sil(bilgisayar)`},sag:{baslik:`Ayrı yedek`,metin:`Yedek, geçmişteki bir anın kopyasıdır. Bugünkü silme dünkü kopyayı değiştirmez, oradan geri alabilirsin.`,kod:`sil(telefon)     yedek(dün) duruyor  ->  geri yükle`}},f=[{yonerge:`Tarayıcıdan kullandığın bir e-posta hizmeti SaaS, PaaS ve IaaS'tan hangisidir?`,ipucu:`Hazır bir uygulamayı kullanıyorsun; sunucuyu, işletim sistemini ve programı başkası yönetiyor.`,cevaplar:[`SaaS`,`yazılım hizmeti`,`hizmet olarak yazılım`],aciklama:`Yazılımın kendisini hizmet olarak alıyorsun. Sana düşen, hesabın ve içindeki verilerdir.`},{yonerge:`Kiraladığın sanal makinenin **işletim sistemini** kendin güncelliyorsun. Bu hangi modeldir?`,ipucu:`Sana yalnız altyapı verilmiş.`,cevaplar:[`IaaS`,`altyapı hizmeti`,`hizmet olarak altyapı`],aciklama:`Altyapı hizmetinde fiziksel makine sağlayıcıya, işletim sistemi ve üstündeki her şey sana aittir.`},{yonerge:`Ortak klasördeki bir dosyayı bilgisayarından sildin. Klasör eşitleniyor. Dosya telefonunda durur mu? (evet/hayır)`,ipucu:`Eşitlemenin görevi neydi?`,cevaplar:[`hayır`,`durmaz`,`silinir`,`hayır, silinir`],aciklama:`Silme de eşitlenir. Birçok hizmet dosyayı bir süre çöp kutusunda tutar ama buna güvenmek yedek almak değildir.`}],p={dil:`python`,yonerge:'Bulutta paylaştığın dosyaların listesi var. `herkese_acik(dosyalar)` işlevi yalnız paylaşımı `"herkes"` olan dosyaların adlarını liste olarak döndürsün. Şu an hepsini döndürüyor; eksik koşulu ekle.',baslangic:`dosyalar = [
    {"ad": "tatil.jpg", "paylasim": "aile"},
    {"ad": "kimlik-tarama.pdf", "paylasim": "herkes"},
    {"ad": "notlar.txt", "paylasim": "yalniz-ben"},
]

def herkese_acik(dosyalar):
    sonuc = []
    for dosya in dosyalar:
        sonuc.append(dosya["ad"])   # yalnız gerekli olanları ekle
    return sonuc

print(herkese_acik(dosyalar))`,cozum:`dosyalar = [
    {"ad": "tatil.jpg", "paylasim": "aile"},
    {"ad": "kimlik-tarama.pdf", "paylasim": "herkes"},
    {"ad": "notlar.txt", "paylasim": "yalniz-ben"},
]

def herkese_acik(dosyalar):
    sonuc = []
    for dosya in dosyalar:
        if dosya["paylasim"] == "herkes":
            sonuc.append(dosya["ad"])
    return sonuc

print(herkese_acik(dosyalar))`,sinama:`assert herkese_acik(dosyalar) == ["kimlik-tarama.pdf"], f"Yalnız kimlik-tarama.pdf bekleniyordu, {herkese_acik(dosyalar)} geldi."
assert herkese_acik([{"ad": "a", "paylasim": "herkes"}, {"ad": "b", "paylasim": "herkes"}]) == ["a", "b"], "Herkese açık iki dosya varsa ikisi de listede olmalı."
assert herkese_acik([{"ad": "a", "paylasim": "aile"}]) == [], "Herkese açık dosya yoksa liste boş olmalı."`,ipuclari:['Bir dosyanın paylaşım bilgisine `dosya["paylasim"]` ile ulaşırsın.',"Eşit mi diye sorarken iki eşittir kullan: `==`. Tek eşittir atama yapar.",'`append` satırının üstüne `if dosya["paylasim"] == "herkes":` ekle ve `append` satırını bir girinti sağa al.'],aciklama:`Paylaşım denetimi bulut güvenliğinin en temel işidir. Kimlik taraması gibi bir dosyanın herkese açık kalması, sağlayıcının değil hesap sahibinin ayarından kaynaklanır.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Dosyan "bulutta" ise fiziksel olarak nerededir?`,secenekler:[{metin:`Atmosferde dolaşan haberleşme uydularının içinde`,aciklama:`"Bulut" bir benzetmedir. Veri merkezleri yeryüzündeki binalardır.`},{metin:`Yalnız senin telefonunda`,aciklama:`Öyle olsaydı telefonunu kaybedince dosyaya başka cihazdan ulaşamazdın.`},{metin:`Sağlayıcının veri merkezindeki makinelerde`,dogru:!0,aciklama:`Bulut, ağ üzerinden kullandığın başkasına ait bilgisayarlardır. Çoğu hizmet veriyi birden çok makinede tutar.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Bilgisayar gücünü fiziksel makine almadan, sanal makine olarak kiraladığın hizmet modelinin dört harfli kısaltması nedir?`,cevaplar:[`IaaS`],aciklama:`Infrastructure as a Service: altyapı hizmeti.`},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:`Dosyalarının bütün cihazlarda eşitlenmesi neden yedek sayılmaz?`,secenekler:[{metin:`Eşitleme yalnız fotoğraflarda çalışır`,aciklama:`Her türden dosya eşitlenebilir; sorun dosya türünde değil.`},{metin:`Silme de bütün kopyalara yayılır`,dogru:!0,aciklama:`Yedekte aranan şey geçmişteki sağlam hâldir. Eşitleme ise en yeni hâli, yani hatayı çoğaltır.`},{metin:`Eşitlenen dosyalar bozuk olarak saklanır`,aciklama:`Dosyalar sağlam taşınır. Eksik olan, eski sürümün korunmasıdır.`}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:`Bir okul, notları hazır bir bulut uygulamasında tutuyor. Eski bir öğretmenin hesabı açık unutulmuş ve notlar değiştirilmiş. Bu konu öncelikle kimin sorumluluğundadır?`,secenekler:[{metin:`Okulun; hesapları ve yetkileri o yönetir`,dogru:!0,aciklama:`Hazır yazılımda bile kimin gireceğine müşteri karar verir. Ayrılanın hesabını kapatmak okulun işidir.`},{metin:`Bulut sağlayıcısının; bütün güvenlik onun işidir`,aciklama:`Sağlayıcı makineleri, ağı ve uygulamayı korur. Kimin çalışan olduğunu bilemez.`},{metin:`Kimsenin; bulutta sorumluluk ortadan kalkar`,aciklama:`Sorumluluk paylaşılır ama kaybolmaz.`},{metin:`İnternet sağlayıcısının; bağlantıyı o verir`,aciklama:`Bağlantıyı taşıyan şirket uygulamadaki hesapları yönetmez.`}]},{id:`s5`,zorluk:`orta`,tur:`log`,soru:`Paylaşım listesinde önce hangi satırı düzeltirsin?`,metin:`dosya                   bağlantıya sahip olan   süre
piknik-listesi.txt      görebilir               7 gün
kimlik-tarama.pdf       görebilir               süresiz
kapak-resmi.png         görebilir               süresiz
ders-notlari/           yalnız ben              -`,secenekler:[{metin:`piknik-listesi.txt, çünkü birkaç gün sonra kapanacak`,aciklama:`Süreli paylaşım iyi bir ayardır ve içerik hassas görünmüyor.`},{metin:`ders-notlari/, çünkü kimse göremiyor`,aciklama:`Yalnız sana açık olması en dar, yani en güvenli durumdur.`},{metin:`kimlik-tarama.pdf, çünkü hassas ve süresiz açık`,dogru:!0,aciklama:`Bağlantıyı elde eden herkes kimliğine ulaşır ve bağlantı kendiliğinden kapanmaz. Önce paylaşımı kapat.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`Küçük bir ekip bir web uygulaması yazdı. Yalnız kodlarıyla ilgilenmek, işletim sistemi güncellemesiyle uğraşmamak istiyor. Hangi model uygundur?`,secenekler:[{metin:`IaaS`,aciklama:`İşletim sistemini kendileri güncellemek zorunda kalır; istemedikleri iş budur.`},{metin:`PaaS`,dogru:!0,aciklama:`Sağlayıcı işletim sistemini ve çalışma ortamını yönetir, ekip kodunu ve ayarlarını getirir.`},{metin:`SaaS`,aciklama:`Hazır bir uygulama kullanırlardı. Kendi kodlarını çalıştırmaları gerekiyor.`}]}],h=[{on:`Bulut bilişimi bir cümleyle anlat.`,arka:`Paylaşılan bilgisayar kaynaklarını ağ üzerinden, istendiğinde ve kullanıldığı kadar almak.`},{on:`SaaS, PaaS, IaaS ne verir?`,arka:`SaaS hazır uygulama, PaaS kodunu çalıştıracak ortam, IaaS sanal makine, ağ ve depolama.`},{on:`Eşitleme ile yedek arasındaki fark nedir?`,arka:`Eşitleme kopyaları en yeni hâlde aynı tutar. Yedek geçmişteki bir hâli saklar.`},{on:`Bulutta her zaman senin sorumluluğunda kalan nedir?`,arka:`Hesapların, kime ne yetki verdiğin ve içeri koyduğun veri.`},{on:`Buluta dosya koymadan önce üç soru?`,arka:`İçinde ne var, kim görebiliyor, hizmet kapanırsa veya hesabım giderse başka kopyası var mı?`}],g=[{terim:`Bulut bilişim`,en:`cloud computing`,tanim:`Ağ üzerinden, istendiğinde ve ölçülerek kullanılan paylaşımlı bilgisayar kaynakları.`},{terim:`Veri merkezi`,en:`data center`,tanim:`Çok sayıda sunucunun güç, soğutma ve ağ bağlantısıyla birlikte bulunduğu tesis.`},{terim:`Sanal makine`,en:`virtual machine`,tanim:`Fiziksel bir makinenin içinde yazılımla oluşturulan, kendi işletim sistemi olan bilgisayar.`},{terim:`Eşitleme`,en:`synchronization`,tanim:`Birden çok kopyayı aynı en güncel hâlde tutma.`},{terim:`Paylaşılan sorumluluk`,en:`shared responsibility`,tanim:`Güvenlik işlerinin sağlayıcı ile müşteri arasında bölünmesi.`}],_=[{ad:`NIST SP 800-145: Bulut bilişimin tanımı`,url:`https://csrc.nist.gov/pubs/sp/800/145/final`},{ad:`NIST SP 800-145 tam metin (PDF)`,url:`https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf`},{ad:`AWS: Paylaşılan sorumluluk modeli`,url:`https://aws.amazon.com/compliance/shared-responsibility-model/`}],v={Sezgi:`Ara sıra matkaba ihtiyacın var. Satın alırsan parasını ödersin, bakımını yaparsın, yılın çoğunda dolapta durur. Mahalledeki ortak atölyeden kiralarsan yalnız kullandığın saat için ödersin. Bozulursa atölye onarır, büyük bir iş çıkarsa aynı gün beş tane alırsın.

**Bulut** bilgisayarlar için böyle bir atölyedir. Fotoğrafını saklayan disk, gönderdiğin e-postayı işleyen makine, izlediğin filmi yollayan sunucu başka bir yerde, başkasının binasındadır. Sen ağ üzerinden kullanırsın.

Benzetmenin sınırı: Matkabı geri verince elinde bir şey kalmaz. Buluta ise **verini** bırakırsın. Atölye kapanırsa, anahtarını kaybedersen veya kapıyı açık unutursan zarar gören senin verindir. Bu yüzden neyi, kime ve hangi ayarla bıraktığın önemlidir.`,"Teknik anlatım":`"Bulut başkasının bilgisayarıdır" cümlesi doğrudur ama eksiktir. NIST'in yaygın kullanılan tanımı, bir hizmete bulut diyebilmek için beş özellik arar.

1. **İstendiğinde, kendi kendine:** Birini arayıp beklemeden kaynağı kendin açarsın.
2. **Ağ üzerinden erişim:** Telefon, dizüstü, tablet gibi farklı cihazlardan ulaşırsın.
3. **Kaynak havuzu:** Aynı donanımı birçok müşteri paylaşır; verin genellikle hangi makinede olduğunu bilmezsin.
4. **Hızlı esneklik:** İhtiyaç artınca kaynak artar, azalınca bırakılır.
5. **Ölçülen kullanım:** Ne kadar kullandığın ölçülür ve çoğu zaman ona göre ödenir.

### Üç hizmet modeli

Aradaki fark tek soruyla anlaşılır: **neyi kim yönetiyor?**

| Katman | IaaS (altyapı) | PaaS (platform) | SaaS (yazılım) |
|---|---|---|---|
| Veri ve hesaplar | Sen | Sen | Sen |
| Uygulama | Sen | Sen | Sağlayıcı |
| İşletim sistemi | Sen | Sağlayıcı | Sağlayıcı |
| Fiziksel makine ve bina | Sağlayıcı | Sağlayıcı | Sağlayıcı |

- **IaaS** (Infrastructure as a Service): Boş bir sanal makine alırsın. İşletim sistemini güncellemek sana düşer.
- **PaaS** (Platform as a Service): Yazdığın kodu verirsin, sağlayıcı çalıştırır.
- **SaaS** (Software as a Service): Hazır uygulamayı kullanırsın. Tarayıcıdaki e-posta ve ortak belge düzenleyiciler böyledir.

Tablonun ilk satırına bak. Hangi modeli seçersen seç, **verin ve hesapların sende kalır**. Buna **paylaşılan sorumluluk** denir. Sağlayıcı binanın kapısını kilitler; senin parolanı zayıf seçmeni veya dosyanı herkese açmanı engelleyemez.

### Kime açık olduğuna göre

**Genel bulut** (public cloud) herkese hizmet satar. **Özel bulut** (private cloud) tek bir kuruma ayrılmıştır. İkisi birlikte kullanılırsa **karma bulut** (hybrid cloud) olur. NIST bir de ortak gereksinimleri olan kurumların paylaştığı **topluluk bulutunu** sayar. "Genel" sözcüğü verinin herkese açık olduğu anlamına gelmez; hizmeti herkesin satın alabildiği anlamına gelir.

### Yararı ve bedeli

Bulutun yararı açıktır: her cihazdan erişim, donanım bakımı olmaması, hızlı büyüme. Bedelini de tartmak gerekir.

- **Bağlantıya bağlısın.** İnternet yoksa çevrimdışı kopyası olmayan dosyaya ulaşamazsın.
- **Hesap tek anahtardır.** Hesabını kaybedersen içindeki her şeye erişimini kaybedebilirsin. Güçlü parola ve ikinci adım bu yüzden burada daha önemlidir.
- **Yanlış paylaşım sızıntıdır.** "Bağlantıya sahip olan herkes" ayarı, bağlantı başkasına iletilince korumasız kalır.
- **Kurallar vardır.** Başkasına ait kişisel veriyi buluta koymak yasal yükümlülük doğurabilir. Okulda veya işte kendi başına hizmet seçme, sorumlusuna sor.

### Eşitleme yedek değildir

**Eşitleme** (synchronization) bütün cihazlarda aynı ve en yeni hâli tutar. Yanlışlıkla sildiğin dosya da her yerden silinir. **Yedek** ise geçmişteki bir anın ayrı duran kopyasıdır. Bazı bulut hizmetleri çöp kutusu veya eski sürümler sunar. Bunlar işe yarar ama süreleri sınırlıdır; ne kadar tuttuğunu hizmetin kendi sayfasından öğren.

### Koymadan önce üç soru

1. **İçinde ne var?** Kimlik, sağlık veya para bilgisi varsa daha dikkatli ol, gerekiyorsa önce şifrele.
2. **Kim görebiliyor?** Paylaşımı kişiye özel yap, süre koy, işin bitince kapat.
3. **Başka kopyası var mı?** Tek kopya buluttaysa bu yedek değil, asıl dosyadır.`,Örnekler:`İlk örnek, eşitleme ile yedeğin aynı kazada nasıl davrandığını gösterir.

\`\`\`python calistir
telefon = ["kedi.jpg", "tatil.jpg"]
yedek = list(telefon)      # dünkü ayrı kopya
bulut = list(telefon)      # eşitlenen kopya

telefon.remove("tatil.jpg")   # yanlışlıkla silindi
bulut = list(telefon)         # eşitleme çalıştı

print("telefon:", telefon)
print("bulut  :", bulut)
print("yedek  :", yedek)
\`\`\`
\`\`\`cikti
telefon: ['kedi.jpg']
bulut  : ['kedi.jpg']
yedek  : ['kedi.jpg', 'tatil.jpg']
\`\`\`

**Satır satır**

- \`list(telefon)\` listenin ayrı bir kopyasını oluşturur. Kopya sonradan kendiliğinden değişmez.
- \`telefon.remove(...)\` bir dosyanın silinmesini canlandırır.
- \`bulut = list(telefon)\` eşitlemedir: buluttaki liste telefonun son hâline döner, silinen dosya oradan da gider.
- \`yedek\` dokunulmadan kaldığı için fotoğraf yalnız oradan geri alınabilir.

İkinci örnek, modele göre işletim sistemi güncellemesinin kimde olduğunu yazar.

\`\`\`python calistir
musteri = {
    "IaaS": ["veri", "hesaplar", "uygulama", "işletim sistemi"],
    "PaaS": ["veri", "hesaplar", "uygulama"],
    "SaaS": ["veri", "hesaplar"],
}
for model, isler in musteri.items():
    if "işletim sistemi" in isler:
        kim = "sen"
    else:
        kim = "sağlayıcı"
    print(model, "- güncelleyen:", kim, "- sende kalan iş:", len(isler))
\`\`\`
\`\`\`cikti
IaaS - güncelleyen: sen - sende kalan iş: 4
PaaS - güncelleyen: sağlayıcı - sende kalan iş: 3
SaaS - güncelleyen: sağlayıcı - sende kalan iş: 2
\`\`\`

**Satır satır**

- \`musteri\` her modelde müşteriye düşen işleri tutar.
- \`if "işletim sistemi" in isler\` bu işin sende olup olmadığına bakar.
- \`len(isler)\` sende kalan iş sayısıdır. Sayı azalır ama hiçbir modelde sıfır olmaz: veri ve hesaplar her zaman sendedir.`,"Sık yapılan hatalar":`- **"Bulutta, demek ki yedekli" demek.** Eşitlenen klasör hatayı da yayar. Düzeltme: Önemli dosyaların ayrı bir yerde kopyasını tut.
- **Bağlantıyla paylaşıp unutmak.** Bağlantı iletilebilir ve süresiz kalabilir. Düzeltme: Kişiye özel paylaş, süre koy, ayda bir paylaşım listeni gözden geçir.
- **Güvenliği bütünüyle sağlayıcıdan beklemek.** Sağlayıcı makineyi korur, hesabını sen korursun. Düzeltme: Tabloda sana düşen satırları oku.
- **Her çevrim içi hizmete bulut demek.** Tek bir şirketin elle kurduğu tek sunucu bu tanıma uymayabilir. Düzeltme: Beş özelliği denetle.`,Özet:`- Bulut, paylaşımlı bilgisayar kaynaklarını ağ üzerinden, istendiğinde ve ölçülerek kullanmaktır.
- IaaS makine, PaaS çalışma ortamı, SaaS hazır uygulama verir.
- Veri ve hesapların sorumluluğu her modelde sende kalır.
- Eşitleme en yeni hâli çoğaltır, yedek eski hâli korur.
- Koymadan önce sor: ne var, kim görüyor, başka kopyası var mı?`},y={id:e,baslik:t,sure:30,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};