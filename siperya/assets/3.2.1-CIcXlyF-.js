var e=`3.2.1`,t=`DNS ayrıntılı işleyiş`,n=60,r=[`0.4.2`,`3.1.6`],i=[`Kökten yetkili sunucuya uzanan çözümleme zincirini kayıt türleriyle anlatabilirsin`,`Ham bir DNS iletisinin başlığını ve sorusunu ayrıştırabilirsin`,`TTL ve olumsuz önbelleğin bir değişikliği nasıl geciktirdiğini hesaplayabilirsin`,`Önbellek zehirlenmesine karşı DNSSEC ile şifreli DNS'in neyi koruduğunu ayırabilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-J`,l=`ajan-inceleyici-11`,u=`2026-12-23`,d={tur:`akis`,baslik:`Boş önbellekle www.kurgunar.lab`,adimlar:[{baslik:`Uç cihaz çözümleyiciye sorar`,metin:`Cihaz işi kendisi yürütmez. "Sonuna kadar götür" anlamına gelen RD bitini kurup tek soru yollar.`,kod:`www.kurgunar.lab A?  RD=1`},{baslik:`Kök sunucu`,metin:`Kök, adresi bilmez. Üst düzey alandan sorumlu sunucuların adını verir.`,kod:`lab. NS a.ust.lab.  (yönlendirme)`},{baslik:`Üst düzey alan sunucusu`,metin:`O da adresi vermez, alan adının yetkili sunucularını gösterir.`,kod:`kurgunar.lab. NS ns1.kurgunar.lab. + ns1'in adresi`},{baslik:`Yetkili sunucu`,metin:`Bölgenin sahibi son yanıtı verir ve AA bitini kurar.`,kod:`www.kurgunar.lab. 300 A 192.0.2.31  AA=1`},{baslik:`Yanıt saklanır`,metin:`Çözümleyici her adımı kendi TTL süresince tutar. Sonraki soruda kök ve üst alan atlanır.`,kod:`kalan süre: 300, 299, 298 ...`}]},f=[{yonerge:`Bir alan adına gelen e-postanın hangi sunucuya teslim edileceğini hangi kayıt türü söyler?`,ipucu:`Mail exchange sözcüklerinin kısaltması.`,cevaplar:[`MX`,`MX kaydı`],aciklama:`MX bir öncelik ve bir ad taşır. Küçük sayı önce denenir. Değer IP değil ad olmalıdır.`},{yonerge:`Kaydın TTL'si 3600. Sen adresi 10:00'da değiştirdin, bir çözümleyici eski kaydı 09:50'de almıştı. Eski adresi en geç saat kaça kadar verebilir? (SS:DD)`,ipucu:`Süre değişiklikten değil, saklandığı andan başlar.`,cevaplar:[`10:50`,`10.50`],aciklama:`09:50 + 60 dakika. En kötü durumda 09:59:59'da alan bir çözümleyici 10:59:59'a kadar eski yanıtı verir.`},{yonerge:`Taşınmadan önce TTL'yi 3600'den 300'e indirdin. Adresi değiştirmeden önce en az kaç dakika beklemelisin?`,ipucu:`Eski, uzun süreli kopyaların ölmesi gerekir.`,cevaplar:[`60`,`60 dakika`,`1 saat`],aciklama:`Yeni TTL ancak yeniden sorulunca öğrenilir. Eski 3600 saniyelik kopyalar bitmeden düşük TTL etkili olmaz.`},{yonerge:"`dig` yanıtında `status: NXDOMAIN` var. Bu ne demektir: ad yok mu, sunucu mu bozuk?",ipucu:`NX, non-existent sözcüğünden gelir.`,cevaplar:[`ad yok`,`böyle bir ad yok`,`ad yoktur`,`yok`],aciklama:`Bu kesin bir yanıttır ve saklanabilir. Sunucu veya doğrulama sorununda SERVFAIL görürsün.`}],p={dil:`python`,yonerge:'`Onbellek` sınıfını tamamla. `koy(ad, deger, ttl, simdi)` yanıtı saklar; olumsuz yanıtta `deger` `None` olur ve o da saklanır. `al(ad, simdi)` üç farklı sonuç verir: kayıt yoksa veya süresi dolduysa `("sor", None, 0)`, geçerli bir değer varsa `("var", deger, kalan_saniye)`, geçerli bir olumsuz yanıt varsa `("yok", None, kalan_saniye)`. `kalan` sıfıra indiğinde kayıt ölmüştür. Adlar büyük-küçük harfe duyarsızdır ve sondaki nokta önemsizdir.',baslangic:`class Onbellek:
    def __init__(self):
        self.kayit = {}

    def koy(self, ad, deger, ttl, simdi):
        self.kayit[ad] = deger

    def al(self, ad, simdi):
        deger = self.kayit.get(ad)
        if deger:
            return ("var", deger, 300)
        return ("sor", None, 0)

o = Onbellek()
o.koy("www.kurgunar.lab", "192.0.2.31", 300, simdi=0)
print(o.al("WWW.kurgunar.lab.", simdi=100))`,cozum:`class Onbellek:
    def __init__(self):
        self.kayit = {}

    @staticmethod
    def _ad(ad):
        return ad.lower().rstrip(".")

    def koy(self, ad, deger, ttl, simdi):
        self.kayit[self._ad(ad)] = (deger, simdi + ttl)

    def al(self, ad, simdi):
        ad = self._ad(ad)
        if ad not in self.kayit:
            return ("sor", None, 0)
        deger, bitis = self.kayit[ad]
        if simdi >= bitis:
            del self.kayit[ad]
            return ("sor", None, 0)
        return ("yok" if deger is None else "var", deger, bitis - simdi)

o = Onbellek()
o.koy("www.kurgunar.lab", "192.0.2.31", 300, simdi=0)
print(o.al("WWW.kurgunar.lab.", simdi=100))`,sinama:`_o = Onbellek()
_o.koy("www.kurgunar.lab", "192.0.2.31", 300, 0)
_o.koy("Yok.kurgunar.lab.", None, 60, 10)
for ad, t, b in [("WWW.Kurgunar.LAB.", 100, ("var", "192.0.2.31", 200)), ("www.kurgunar.lab", 299, ("var", "192.0.2.31", 1)),
                 ("yok.kurgunar.lab", 20, ("yok", None, 50)), ("yok.kurgunar.lab", 70, ("sor", None, 0)),
                 ("www.kurgunar.lab", 300, ("sor", None, 0)), ("baska.lab", 5, ("sor", None, 0))]:
    g = _o.al(ad, t)
    assert g == b, f"{ad}, t={t}: {b} bekleniyordu, {g} geldi."
_o.koy("www.kurgunar.lab", "192.0.2.99", 30, 400)
assert _o.al("www.kurgunar.lab", 410) == ("var", "192.0.2.99", 20), "Yeniden saklanan kayıt yeni değer ve süreyle dönmeli."`,ipuclari:["TTL'yi olduğu gibi saklamak yetmez. `simdi + ttl` ile bitiş anını sakla; kalan süre her soruda `bitis - simdi` olur.",'Olumsuz yanıtın değeri `None`. `.get()` sonucuna bakarak "kayıt yok" ile "kayıt var ama değeri None" ayrılamaz; `ad in self.kayit` ile sına.','Adı hem `koy` hem `al` içinde `ad.lower().rstrip(".")` ile aynı biçime getir. Süre denetimi `simdi >= bitis` olmalı.'],aciklama:`Olumsuz yanıtı da saklamak yükü azaltır ama şaşırtıcı bir sonucu vardır: Kaydı eklemeden önce adı soran kişi, kayıt eklendikten sonra da bir süre "yok" yanıtı alır.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:"Kök sunucuya `www.kurgunar.lab` sorulduğunda ne döner?",secenekler:[{metin:`Sitenin IP adresi`,aciklama:`Kök, alan adlarının adresini tutmaz. Bunu yalnız yetkili sunucu bilir.`},{metin:`Üst düzey alanın sunucularına yönlendirme`,dogru:!0,aciklama:`Kök, sorumluluğun kime devredildiğini NS kayıtlarıyla söyler. Çözümleyici bir sonraki soruyu oraya sorar.`},{metin:`Sitenin sahibinin iletişim bilgisi`,aciklama:`Bu bilgi DNS'te değil, alan adı kayıt sorgusunda (RDAP) bulunabilir.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Bir adı başka bir ada bağlayan, takma ad işlevi gören kayıt türü hangisidir?`,cevaplar:[`CNAME`,`CNAME kaydı`],aciklama:`CNAME bulunan bir adda (DNSSEC kayıtları dışında) başka tür kayıt olamaz. Bu yüzden MX ve SOA taşıyan alan adının kendisine CNAME konmaz.`},{id:`s3`,zorluk:`orta`,tur:`log`,soru:`Aynı ad iki kez sorulmuş. Hangisi doğrudur?`,metin:`; 14:00:00  sunucu: 192.0.2.53 (ns1.kurgunar.lab)
;; flags: qr aa rd; QUERY: 1, ANSWER: 1
www.kurgunar.lab.  300  IN  A  192.0.2.31

; 14:00:05  sunucu: 198.51.100.53 (çözümleyici)
;; flags: qr rd ra; QUERY: 1, ANSWER: 1
www.kurgunar.lab.  212  IN  A  192.0.2.13`,secenekler:[{metin:`Çözümleyici eski yanıtı önbellekten veriyor`,dogru:!0,aciklama:"İkinci yanıtta `aa` yok ve TTL tam değer değil. Kayıt yaklaşık 88 saniye önce alınmış; 212 saniye sonra yenilenecek."},{metin:`Yetkili sunucu bozuk, iki farklı adres veriyor`,aciklama:`Yetkili sunucu yalnız ilk yanıtı verdi. İkinci yanıt başka bir makineden.`},{metin:`İkinci yanıtın sahte olduğu kesindir`,aciklama:`Eski adres olağan bir önbellek gecikmesiyle açıklanır. Kesin yargı için değişikliğin ne zaman yapıldığına ve süre dolunca ne olduğuna bakılır.`}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:`DNSSEC aşağıdakilerden hangisini sağlar?`,secenekler:[{metin:`Sorduğun adların ağda görünmemesini`,aciklama:`DNSSEC şifreleme yapmaz. Gizlilik için DoT veya DoH kullanılır.`},{metin:`Alan adı sahibinin dürüst olduğunu`,aciklama:`İmza, kaydın bölge sahibinden geldiğini gösterir. Sahibin niyetini ölçmez.`},{metin:`Hizmetin her zaman açık kalmasını`,aciklama:`Tersine, süresi geçmiş bir imza adın çözülmemesine yol açabilir.`},{metin:`Yanıtın bölge sahibince imzalandığının doğrulanmasını`,dogru:!0,aciklama:`Kökten aşağı imza zinciri kurulur. Değiştirilmiş kayıt doğrulanmaz ve çözümleyici SERVFAIL döndürür.`}]},{id:`s5`,zorluk:`orta`,tur:`hata`,soru:`Bölge dosyasındaki hangi satır hatalıdır?`,metin:`1  @      IN NS    ns1.kurgunar.lab.
2  @      IN MX    10 posta.kurgunar.lab.
3  @      IN CNAME www.kurgunar.lab.
4  www    IN A     192.0.2.31
5  posta  IN A     198.51.100.44`,secenekler:[{metin:`1. satır`,aciklama:`Bölgenin yetkili sunucusunu gösterir ve sondaki nokta yerinde.`},{metin:`2. satır`,aciklama:`Öncelik ve ad var. Hedefin A kaydı da 5. satırda.`},{metin:`3. satır`,dogru:!0,aciklama:`Aynı adda NS ve MX var; CNAME onlarla birlikte bulunamaz. Buraya A/AAAA veya uygun yerde HTTPS kaydı yazılır.`},{metin:`4. satır`,aciklama:`Olağan bir adres kaydıdır.`}]},{id:`s6`,zorluk:`zor`,tur:`kod`,soru:`Sorgu adını kodla.`,dil:`python`,yonerge:"DNS iletisinde ad, her etiketin önüne uzunluğu yazılarak ve sıfır baytıyla bitirilerek taşınır. `kodla(ad)` bu baytları döndürmeli. Sondaki nokta önemsizdir. 63 bayttan uzun veya boş etiket için `ValueError` fırlat. Başlangıç kodu uzunlukları yazmıyor.",baslangic:`def kodla(ad):
    return ad.replace(".", "").encode("ascii") + b"\\x00"

print(kodla("www.kurgunar.lab"))`,cozum:`def kodla(ad):
    sonuc = b""
    for etiket in ad.rstrip(".").split("."):
        b = etiket.encode("ascii")
        if not 1 <= len(b) <= 63:
            raise ValueError("geçersiz etiket")
        sonuc += bytes([len(b)]) + b
    return sonuc + b"\\x00"

print(kodla("www.kurgunar.lab"))`,sinama:`assert kodla("www.kurgunar.lab") == b"\\x03www\\x08kurgunar\\x03lab\\x00", f"www.kurgunar.lab yanlış kodlandı: {kodla('www.kurgunar.lab')}"
assert kodla("lab.") == b"\\x03lab\\x00", "Sondaki nokta ek bir etiket üretmemeli."
assert kodla("a" * 63 + ".lab")[0] == 63, "63 baytlık etiket geçerlidir."
for k in ("a" * 64 + ".lab", "www..lab"):
    try:
        kodla(k)
    except ValueError:
        continue
    raise AssertionError(f"{k[:12]}... için ValueError bekleniyordu.")`,ipuclari:["Adı noktalardan böl. Her parça için `bytes([uzunluk])` ve parçanın kendisi eklenir.",'Uzunluk denetimi `if not 1 <= len(b) <= 63: raise ValueError(...)`. Döngüden sonra tek bir `b"\\x00"` ekle.'],aciklama:`63 sınırının nedeni var: Uzunluk baytının üst iki biti 1 ise o bayt uzunluk değil, iletinin başka yerine işaret eden bir sıkıştırma göstergesidir.`}],h=[{on:`Özyinelemeli çözümleyici ile yetkili sunucu farkı?`,arka:`Çözümleyici başkasının verisini arar ve saklar. Yetkili sunucu kendi bölgesinin verisini tutar.`},{on:`AA biti neyi gösterir?`,arka:`Yanıtın, bölgenin yetkili sunucusundan geldiğini.`},{on:`Olumsuz önbellek süresi nereden gelir?`,arka:`SOA kaydının TTL'si ile son alanındaki değerin küçüğünden.`},{on:`NXDOMAIN ve SERVFAIL farkı?`,arka:`NXDOMAIN: ad yok, kesin yanıt. SERVFAIL: yanıt üretilemedi; sunucu veya DNSSEC doğrulama sorunu olabilir.`},{on:`DoH ve DNSSEC neyi korur?`,arka:`DoH, cihaz ile çözümleyici arasındaki yolu şifreler. DNSSEC, verinin kaynağını ve değişmediğini kanıtlar.`}],g=[{terim:`Yetkili sunucu`,en:`authoritative server`,tanim:`Bir bölgenin kayıtlarını tutan ve son sözü söyleyen DNS sunucusu.`},{terim:`Özyinelemeli çözümleyici`,en:`recursive resolver`,tanim:`Soruyu kökten başlayarak sonuna kadar izleyen sunucu.`},{terim:`Bölge`,en:`zone`,tanim:`DNS ağacının tek elden yönetilen parçası.`},{terim:`Önbellek zehirlenmesi`,en:`cache poisoning`,tanim:`Çözümleyiciye sahte kayıt saklatma.`},{terim:`DNSSEC`,en:`DNS Security Extensions`,tanim:`DNS kayıtlarını imzalayarak kaynağını doğrulatan uzantı.`}],_=[{ad:`RFC 1034: Alan adları, kavramlar`,url:`https://www.rfc-editor.org/rfc/rfc1034.html`},{ad:`RFC 1035: Alan adları, uygulama`,url:`https://www.rfc-editor.org/rfc/rfc1035.html`},{ad:`RFC 2308: Olumsuz önbellek`,url:`https://www.rfc-editor.org/rfc/rfc2308.html`},{ad:`RFC 5452: Sahte yanıtlara dayanıklılık`,url:`https://www.rfc-editor.org/rfc/rfc5452.html`},{ad:`RFC 4033: DNSSEC'e giriş`,url:`https://www.rfc-editor.org/rfc/rfc4033.html`},{ad:`NIST SP 800-81 Rev. 3: Güvenli DNS kurulumu`,url:`https://csrc.nist.gov/pubs/sp/800/81/r3/final`}],v={Sezgi:`Yabancı bir şehirde bir kişiyi arıyorsun. Danışmadaki görevli kişiyi tanımaz ama hangi mahallede olduğunu söyler. Mahalle muhtarı da evi bilmez ama apartman yöneticisini gösterir. Yönetici ise kapı numarasını verir. Sen de bunu defterine yazarsın ve bir hafta boyunca kimseye sormazsın.

DNS'te danışma kök sunucudur, muhtar üst düzey alan, yönetici yetkili sunucu. Defterin çözümleyicinin önbelleğidir. Hiç kimse her şeyi bilmez; herkes yalnız bir sonraki sorumluyu bilir.

Kişi o hafta taşınırsa defterindeki bilgi yanlıştır, ama sen bunu fark etmezsin. DNS değişikliklerinin "bazı kişilerde çalışıp bazılarında çalışmamasının" nedeni budur.

Benzetmenin sınırı: Danışma görevlisini yüzünden tanırsın. Klasik DNS'te ise yanıtın kimden geldiği kanıtlanmaz; soruyu bekleyen çözümleyiciye başkası daha hızlı yanıt vermeyi deneyebilir.`,"Teknik anlatım":`Adın sağdan sola okunduğunu ve temel zinciri önceden gördün. Şimdi iletinin içine ve zamanın etkisine bakıyoruz.

### İki soru biçimi

Cihazın çözümleyiciye sorduğu soru **özyinelemelidir**: "Yanıtı bul ve getir." Çözümleyicinin kök ve diğer sunuculara sorduğu sorular ise **yinelemelidir**: "Bildiğin en iyi bilgiyi ver." İkincisine gelen yanıt çoğu zaman bir yönlendirmedir.

Küçük bir döngü sorunu vardır. \`kurgunar.lab\` bölgesinin sunucusu \`ns1.kurgunar.lab\` ise bu adın adresini öğrenmek için yine o sunucuya sormak gerekir. Üst alan bu yüzden adresi de yanıta ekler. Buna **yapıştırma kaydı** (glue) denir.

### Kayıt türleri

| Tür | Taşıdığı bilgi |
|---|---|
| A, AAAA | IPv4, IPv6 adresi |
| CNAME | başka bir ad |
| NS | bölgenin yetkili sunucusu |
| SOA | bölgenin seri numarası ve süreleri |
| MX | posta sunucusu ve önceliği |
| TXT | serbest metin; SPF, DKIM, DMARC burada durur |
| PTR | adresten ada ters kayıt |
| CAA | hangi sertifika kuruluşunun sertifika verebileceği |
| HTTPS, SVCB | hizmetin desteklediği protokoller ve bağlantı bilgisi |

### İletinin yapısı

Başlık 12 bayttır: 2 bayt kimlik, 2 bayt bayrak ve dört sayaç (soru, yanıt, yetki, ek). Bayraklarda en çok şunlara bakarsın: **QR** yanıt mı, **AA** yetkili mi, **TC** kesildi mi, **RD** özyineleme isteniyor mu, **RA** sunuluyor mu ve 4 bitlik **RCODE**. Sık görülen kodlar 0 NOERROR, 2 SERVFAIL, 3 NXDOMAIN, 5 REFUSED'dır.

DNS çoğunlukla UDP 53 kullanır. Yanıt sığmazsa TC biti kurulur ve istemci TCP ile yeniden sorar. TCP 53'ü "gereksiz" diye kapatmak bu yüzden bazı adları bozar.

### TTL ve değişiklik planı

Her kaydın saniye cinsinden bir ömrü vardır. "DNS yayılması" denen şey aslında bir yayılma değildir; dünyadaki önbelleklerin eski kopyalarının ölmesini beklemektir. Planlı taşımada sıra şöyledir: TTL'yi düşür, eski TTL kadar bekle, adresi değiştir, doğrula, TTL'yi yeniden yükselt.

Olmayan adlar da saklanır. Süre, SOA kaydının TTL'si ile SOA'nın son alanının küçüğüdür. Kaydı oluşturmadan önce "oldu mu?" diye sormak, kendi çözümleyicine "yok" yanıtını ezberletmek olur.

### Güven sorunu

Klasik DNS'te çözümleyici, yanıtı kimlik numarası, kapı, soru ve kaynak adresle eşleştirir. Sahtecinin bunları tutturması gerekir. 16 bitlik kimlik tek başına az olduğu için RFC 5452 kaynak kapının da rastgele seçilmesini ister.

İki ayrı koruma birbirini tamamlar. **DNSSEC** kayıtları imzalar: Yanıt yolda değiştirilmişse doğrulayan çözümleyici onu kabul etmez. **DoT ve DoH** cihaz ile çözümleyici arasını TLS ile şifreler: Kafedeki biri neyi sorduğunu göremez. İlki gizlilik, ikincisi verinin doğruluğunu sağlamaz. Çözümleyicinin kendisi her iki durumda da sorularını görür.`,Örnekler:`İlk örnek ham bir yanıtı ayrıştırır.

\`\`\`python calistir
import struct

ham = (b"\\x1a\\x2b\\x81\\x80\\x00\\x01\\x00\\x01\\x00\\x00\\x00\\x00"
       b"\\x03www\\x08kurgunar\\x03lab\\x00\\x00\\x01\\x00\\x01"
       b"\\xc0\\x0c\\x00\\x01\\x00\\x01\\x00\\x00\\x01\\x2c\\x00\\x04\\xc0\\x00\\x02\\x1f")

def ad_oku(veri, i):
    parca = []
    while veri[i]:
        if veri[i] >= 0xC0:
            hedef = struct.unpack("!H", veri[i:i + 2])[0] & 0x3FFF
            return ".".join(parca + [ad_oku(veri, hedef)[0]]), i + 2
        parca.append(veri[i + 1:i + 1 + veri[i]].decode())
        i += veri[i] + 1
    return ".".join(parca), i + 1

kimlik, bayrak, soru, yanit, _, _ = struct.unpack("!6H", ham[:12])
print(f"kimlik={kimlik:#06x} QR={bayrak >> 15} AA={bayrak >> 10 & 1} RD={bayrak >> 8 & 1} RA={bayrak >> 7 & 1} RCODE={bayrak & 15}")
ad, i = ad_oku(ham, 12)
print("soru :", ad, "tür", struct.unpack("!HH", ham[i:i + 4])[0])
ad, i = ad_oku(ham, i + 4)
tur, _, ttl, boy = struct.unpack("!HHIH", ham[i:i + 10])
print("yanıt:", ad, "ttl", ttl, ".".join(map(str, ham[i + 10:i + 10 + boy])))
\`\`\`
\`\`\`cikti
kimlik=0x1a2b QR=1 AA=0 RD=1 RA=1 RCODE=0
soru : www.kurgunar.lab tür 1
yanıt: www.kurgunar.lab ttl 300 192.0.2.31
\`\`\`

**Satır satır**

- \`!6H\` altı adet 16 bitlik sayı okur. \`0x8180\` bayrağında QR, RD ve RA kurulu; AA 0 olduğu için yanıtı yetkili sunucu değil, bir çözümleyici vermiştir.
- \`ad_oku\` uzunluk baytına göre etiketleri toplar. \`0xC0\` ve üstü gösterge demektir: \`c00c\`, 12. bayttaki ada döner. Aynı ad ikinci kez yazılmamış olur.
- Bu ayrıştırıcı güvenilir girdi içindir. Kendini gösteren bir gösterge sonsuz döngü yaratır; gerçek ayrıştırıcılar geriye gidiş sayısını sınırlar.

İkinci örnek, çözümleyicinin yürüyüşünü ve önbelleğin etkisini gösterir.

\`\`\`python calistir
DUNYA = {
    "kök": {"lab": ("NS", "ust.lab")},
    "ust.lab": {"kurgunar.lab": ("NS", "ns1.kurgunar.lab")},
    "ns1.kurgunar.lab": {"www.kurgunar.lab": ("CNAME", "vitrin.kurgunar.lab"), "vitrin.kurgunar.lab": ("A", "192.0.2.31")},
}
bilinen = {"": "kök"}

def coz(ad):
    parca, soru = ad.split("."), 0
    bolge = next(b for b in [".".join(parca[i:]) for i in range(len(parca) + 1)] if b in bilinen)
    while True:
        sunucu, soru = bilinen[bolge], soru + 1
        uyan = next(k for k in DUNYA[sunucu] if ad == k or ad.endswith("." + k))
        tur, deger = DUNYA[sunucu][uyan]
        print(f"  {sunucu:18} {uyan} {tur} {deger}")
        if tur == "A":
            return deger, soru
        if tur == "CNAME":
            son, ek = coz(deger)
            return son, soru + ek
        bilinen[uyan], bolge = deger, uyan

print(coz("www.kurgunar.lab"))
print(coz("vitrin.kurgunar.lab"))
\`\`\`
\`\`\`cikti
  kök                lab NS ust.lab
  ust.lab            kurgunar.lab NS ns1.kurgunar.lab
  ns1.kurgunar.lab   www.kurgunar.lab CNAME vitrin.kurgunar.lab
  ns1.kurgunar.lab   vitrin.kurgunar.lab A 192.0.2.31
('192.0.2.31', 4)
  ns1.kurgunar.lab   vitrin.kurgunar.lab A 192.0.2.31
('192.0.2.31', 1)
\`\`\`

**Satır satır**

- \`bilinen\` yalnız bölge sunucularını tutar ve başlangıçta kökü bilir.
- İlk çağrı kök, üst alan ve yetkili sunucudan geçer. CNAME gelince arama yeni adla yeniden başlar ama bölge bilindiği için kökten başlamaz.
- İkinci çağrı tek soruyla biter. Kök sunucuların dünyayı taşıyabilmesi büyük ölçüde bu saklamaya dayanır.`,"Sık yapılan hatalar":`- **Bölge dosyasında sondaki noktayı unutmak.** \`posta.kurgunar.lab\` yazınca sonuna bölge adı bir kez daha eklenir. Düzeltme: Tam adları noktayla bitir.
- **Önce adresi değiştirip sonra TTL düşürmek.** Eski kopyalar uzun süre yaşar. Düzeltme: TTL'yi en az bir eski TTL süresi önce indir.
- **Yalnız kendi çözümleyicine bakmak.** Eski veya olumsuz yanıt görebilirsin. Düzeltme: Yetkili sunucuya doğrudan da sor ve karşılaştır.
- **Kullanılmayan CNAME'i bırakmak.** Hedef hizmet kapatılmışsa başkası o adı alabilir. Düzeltme: Önce DNS kaydını, sonra hizmeti sil.`,"Güvenlik döngüsü":`### Neden

DNS neredeyse her bağlantının ilk adımıdır, bu yüzden yanıtı değiştiren trafiği de yönlendirir. Zayıf halkalar şunlardır: imzasız yanıt, herkese açık çözümleyici, boşta kalmış CNAME ve ele geçirilmiş alan adı yönetim hesabı. DNS çoğu ağda dışarı serbest olduğu için veri kaçırmada da kullanılır (MITRE ATT&CK T1071.004).

### Tespit

Yetkili kayıtları düzenli aralıkla sorgulayıp beklenen değerle karşılaştır; NS, MX ve TXT değişimi uyarı üretsin. Çözümleyici günlüğünde çok uzun ve rastgele görünen etiketleri, tek alan adına giden yüksek sorgu sayısını ve NXDOMAIN patlamalarını ara. Zararsız içerik ağları da uzun ad kullanır, bu yüzden tek ölçüte bakma.

### Düzeltme

Yanlış kaydı yetkili sunucuda düzelt, seri numarasını artır, çözümleyicinin önbelleğini temizle. Yönetim hesabı ele geçirildiyse önce hesabı kurtar, sonra bütün kayıtları yedekle karşılaştır. Boşta kalan kayıtları sil.

### Önleme

Yönetim hesabında çok adımlı doğrulama ve alan adı kilidi kullan. Bölgeyi DNSSEC ile imzala ve imza yenilemesini izle. Çözümleyicini yalnız kendi kullanıcılarına aç. Kaynak kapısı rastgele olan güncel yazılım kullan. Bölge dosyasını sürüm kontrolünde tut ve CAA kaydıyla sertifika verebilecek kuruluşları sınırla.`,Özet:`- Kök ve üst alan yalnız yönlendirir, son yanıtı yetkili sunucu verir.
- Başlık 12 bayttır; AA, TC ve RCODE tanılamada en çok işe yarayan alanlardır.
- TTL bir geri sayımdır. Olumsuz yanıtlar da saklanır.
- DNSSEC doğruluğu, DoT ve DoH yolun gizliliğini korur.
- DNS yönetim hesabı, sunucun kadar iyi korunmalıdır.`},y={id:e,baslik:t,sure:60,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};