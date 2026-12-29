var e=`3.2.5`,t=`E-posta, SPF, DKIM ve DMARC`,n=60,r=[`3.2.1`,`3.2.4`],i=[`Zarf göndereni ile görünen göndereni ayırabilirsin`,`Bir SPF kaydını soldan sağa değerlendirebilirsin`,`DKIM imzasının neyi kanıtladığını ve neyi kanıtlamadığını söyleyebilirsin`,`Hizalamayı denetleyip DMARC sonucunu ve uygulanacak politikayı bulabilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-J`,l=`ajan-inceleyici-11`,u=`2026-12-23`,d={tur:`akis`,baslik:`Alıcı sunucu bir iletiyi nasıl tartar`,adimlar:[{baslik:`Bağlantı ve zarf`,metin:`Gönderen sunucu bağlanır ve zarf göndereni adresini söyler. Kullanıcı bu adresi görmez.`,kod:`198.51.100.44  MAIL FROM:<iade@kurgunar.lab>`},{baslik:`SPF`,metin:`Zarftaki alan adının DNS kaydına bakılır. Bağlanan IP bu listede mi?`,kod:`v=spf1 ip4:198.51.100.44 -all  ->  pass`},{baslik:`DKIM`,metin:`İletideki imza, imzalayan alan adının DNS'teki açık anahtarıyla doğrulanır.`,kod:`d=kurgunar.lab s=k2026  ->  pass`},{baslik:`Hizalama`,metin:`Doğrulanan alan adı, kullanıcının gördüğü From adresinin alan adıyla uyuşuyor mu?`,kod:`From: siparis@kurgunar.lab  ->  hizalı`},{baslik:`DMARC kararı`,metin:`Hizalı en az bir geçiş varsa DMARC geçer. Yoksa alan sahibinin politikası alıcının kararına girdi olur.`,kod:`p=quarantine  ->  geçmeyen ileti karantinaya`}]},f=[{yonerge:`Kullanıcının e-posta programında gördüğü gönderen hangi başlıktadır?`,ipucu:`SPF bu başlığa bakmaz, DMARC bakar.`,cevaplar:[`From`,`From:`,`From başlığı`],aciklama:`From, iletinin içindedir ve gönderen istediğini yazabilir. SPF ise zarftaki adresi denetler. Aradaki boşluğu hizalama kapatır.`},{yonerge:"`v=spf1 ip4:192.0.2.0/28 ~all` kaydı var. 192.0.2.20'den gelen ileti hangi sonucu alır?",ipucu:`/28 bloğu .0-.15 arasını kapsar. Sonra sıradaki kurala geçilir.`,cevaplar:[`softfail`,`soft fail`,`~all`,`yumuşak ret`],aciklama:"Adres ip4 kuralına uymaz, `all` herkese uyar ve başındaki `~` softfail verir."},{yonerge:"DKIM imzasında `d=kurgunar.lab; s=k2026` yazıyor. Açık anahtar hangi DNS adındadır?",ipucu:"seçici + `._domainkey.` + alan adı.",cevaplar:[`k2026._domainkey.kurgunar.lab`,`k2026._domainkey.kurgunar.lab.`],aciklama:`Seçici sayesinde aynı alan adında birden çok anahtar durabilir ve anahtar kesintisiz değiştirilebilir.`},{yonerge:"SPF `haber.toplupost.lab` için geçti, DKIM yok, From adresi `bilgi@kurgunar.lab`. DMARC geçer mi? (evet/hayır)",ipucu:`Geçen denetimin alan adı From'un alan adıyla uyuşmalı.`,cevaplar:[`hayır`,`geçmez`],aciklama:"SPF başka bir kurumun adını doğruladı. Çözüm, toplu gönderim hizmetinin `d=kurgunar.lab` ile DKIM imzası atmasıdır."}],p={dil:`python`,yonerge:'`dmarc(yazar, spf, dkim, kayit)` işlevini tamamla. `yazar` From alan adı; `spf` `(sonuç, alan)`; `dkim` `(sonuç, d)` ikililerinden liste; `kayit` etiket sözlüğüdür. `aspf` ve `adkim` yoksa `"r"` sayılır: `"r"` aynı kurumsal alan adını, `"s"` tam eşitliği ister. Hizalı en az bir `"pass"` varsa `("geçti", None)` döndür. Yoksa `("kaldı", politika)` döndür. `t` değeri `"y"` ise politika bir düzey iner: `reject` → `quarantine`, `quarantine` → `none`. `p` yoksa `none` sayılır. `kurum()` yardımcısı hazır.',baslangic:`def kurum(alan):
    # Bu görevdeki adlar için yeterli; gerçek alıcı DNS'te ağaç yürüyüşü yapar.
    return ".".join(alan.lower().split(".")[-2:])

def dmarc(yazar, spf, dkim, kayit):
    if spf[0] == "pass" or any(s == "pass" for s, _ in dkim):
        return ("geçti", None)
    return ("kaldı", kayit["p"])

print(dmarc("kurgunar.lab", ("pass", "toplupost.lab"), [], {"p": "quarantine"}))`,cozum:`def kurum(alan):
    # Bu görevdeki adlar için yeterli; gerçek alıcı DNS'te ağaç yürüyüşü yapar.
    return ".".join(alan.lower().split(".")[-2:])

def hizali(yazar, alan, kip):
    if kip == "s":
        return yazar.lower() == alan.lower()
    return kurum(yazar) == kurum(alan)

def dmarc(yazar, spf, dkim, kayit):
    spf_tamam = spf[0] == "pass" and hizali(yazar, spf[1], kayit.get("aspf", "r"))
    dkim_tamam = any(s == "pass" and hizali(yazar, d, kayit.get("adkim", "r")) for s, d in dkim)
    if spf_tamam or dkim_tamam:
        return ("geçti", None)
    politika = kayit.get("p", "none")
    if kayit.get("t") == "y":
        politika = {"reject": "quarantine", "quarantine": "none"}.get(politika, politika)
    return ("kaldı", politika)

print(dmarc("kurgunar.lab", ("pass", "toplupost.lab"), [], {"p": "quarantine"}))`,sinama:`K = "kurgunar.lab"
for y, s, d, k, b in [
    (K, ("pass", K), [], {"p": "reject"}, ("geçti", None)),
    (K, ("pass", "toplupost.lab"), [], {"p": "quarantine"}, ("kaldı", "quarantine")),
    (K, ("pass", "toplupost.lab"), [("pass", K)], {"p": "reject"}, ("geçti", None)),
    (K, ("fail", K), [("fail", K), ("pass", "haber." + K)], {"p": "reject"}, ("geçti", None)),
    (K, ("fail", K), [("pass", "haber." + K)], {"p": "reject", "adkim": "s"}, ("kaldı", "reject")),
    (K, ("pass", "iade." + K), [], {"p": "reject", "aspf": "s"}, ("kaldı", "reject")),
    (K, ("softfail", K), [], {"p": "reject", "t": "y"}, ("kaldı", "quarantine")),
    (K, ("none", ""), [], {"p": "quarantine", "t": "y"}, ("kaldı", "none")),
    (K, ("none", ""), [("pass", "kotukurgunar.lab")], {}, ("kaldı", "none")),
    ("Kurgunar.LAB", ("pass", K), [], {"p": "reject", "aspf": "s"}, ("geçti", None)),
]:
    g = dmarc(y, s, d, k)
    assert g == b, f"From={y}, SPF={s}, DKIM={d}, kayıt={k}: {b} bekleniyordu, {g} geldi."`,ipuclari:['"Geçti" demek için aynı denetimde iki koşul birlikte sağlanmalı: sonuç `pass` ve alan adı hizalı. Hizalamayı ayrı bir işleve çıkar.','`hizali(yazar, alan, kip)`: kip `s` ise küçük harfle tam eşitlik, değilse `kurum(yazar) == kurum(alan)`. Kipi `kayit.get("aspf", "r")` ile al.','Politika inişi için küçük bir sözlük yeter: `{"reject": "quarantine", "quarantine": "none"}.get(p, p)`. Yalnız `t` değeri `y` ise uygula.'],aciklama:`Hizalama DMARC'ın özüdür. O olmadan saldırgan kendi alan adı için kusursuz SPF ve DKIM kurup From satırına seninkini yazabilirdi. Sonuç yine de tek başına ret kararı değildir; RFC 9989 alıcının başka bilgileri de tartmasını ister.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`SPF neyi denetler?`,secenekler:[{metin:`İletinin içeriğinin değişip değişmediğini`,aciklama:`Bunu DKIM imzası denetler.`},{metin:`Kullanıcının gördüğü From adresini`,aciklama:`SPF bu başlığa bakmaz. Bağlantıyı DMARC kurar.`},{metin:`Bağlanan sunucunun, zarf alan adı için yetkili olup olmadığını`,dogru:!0,aciklama:`Alan adının DNS'inde yayımladığı listeyle bağlanan IP karşılaştırılır.`},{metin:`Ekteki dosyanın zararlı olup olmadığını`,aciklama:`Bu, içerik taramasının işidir.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:"DMARC kaydı `kurgunar.lab` için hangi adda yayımlanır?",cevaplar:[`_dmarc.kurgunar.lab`,`_dmarc.kurgunar.lab.`],aciklama:"Kayıt türü TXT'dir ve `v=DMARC1` ile başlar."},{id:`s3`,zorluk:`orta`,tur:`log`,soru:`Müşteri "işletmenizden sahte fatura geldi" diyor. Başlığa göre doğru yorum hangisi?`,metin:`From: Kurgunar Bahçe <fatura@kurgunar.lab>
Return-Path: <x91@ucuzposta.lab>
Authentication-Results: mx.alici.lab;
  spf=pass smtp.mailfrom=ucuzposta.lab;
  dkim=pass header.d=ucuzposta.lab;
  dmarc=fail (p=none) header.from=kurgunar.lab`,secenekler:[{metin:`SPF ve DKIM geçtiği için ileti gerçektir`,aciklama:"İkisi de `ucuzposta.lab` adını doğruladı. From'daki adla ilgisi yok."},{metin:`Hizalama yok; p=none olduğu için ileti yine teslim edilmiş`,dogru:!0,aciklama:`Alan sahibi yalnız izleme istemiş. Kendi göndericilerini tamamlayıp politikayı sıkılaştırınca alıcılar bu iletileri ayırabilir.`},{metin:`Alıcının DNS sunucusu bozuk`,aciklama:`Bütün kayıtlar okunmuş ve sonuç üretilmiş.`}]},{id:`s4`,zorluk:`orta`,tur:`hata`,soru:"Bölgede aşağıdaki kayıtlar var. Meşru iletiler neden SPF'ten `permerror` alıyor?",metin:`1  @       TXT  "v=spf1 ip4:198.51.100.44 -all"
2  @       TXT  "v=spf1 include:_spf.toplupost.lab ~all"
3  @       TXT  "site-dogrulama=ornek-7781"
4  _dmarc  TXT  "v=DMARC1; p=none; rua=mailto:dmarc@kurgunar.lab"`,secenekler:[{metin:`1 ve 2: aynı adda iki SPF kaydı var`,dogru:!0,aciklama:"Bir adda yalnız bir `v=spf1` kaydı olabilir. İki göndericiyi tek kayıtta birleştir: `v=spf1 ip4:198.51.100.44 include:_spf.toplupost.lab -all`."},{metin:`3: başka amaçlı bir TXT kaydı var`,aciklama:"`v=spf1` ile başlamayan TXT kayıtları SPF denetiminde yok sayılır."},{metin:`4: DMARC politikası none`,aciklama:`DMARC ayarı SPF sonucunu değiştirmez.`}]},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:"Bir e-posta listesi iletiyi üyelere yönlendiriyor ve konuya `[liste]` ekliyor. Ne beklersin?",secenekler:[{metin:`SPF ve DKIM ikisi de sorunsuz geçer`,aciklama:`Bağlanan IP artık listenin sunucusudur ve imzalı konu değişmiştir.`},{metin:`Yalnız SPF bozulur, DKIM her zaman sağlam kalır`,aciklama:`Yalın yönlendirmede doğru olabilir. Burada konu değiştiği için imza da tutmaz.`},{metin:`Özgün alan adıyla hizalı SPF ve DKIM bozulabilir`,dogru:!0,aciklama:"Bu yüzden çalışanları listelere yazan bir alan adında `p=reject` meşru iletileri de düşürür. RFC 9989 böyle alan adlarına p=reject yayımlamamayı önerir."}]},{id:`s6`,zorluk:`zor`,tur:`kod`,soru:`SPF arama sınırını say.`,dil:`python`,yonerge:"`arama_sayisi(alan, dns)` işlevi bir SPF değerlendirmesinde en kötü durumda yapılacak DNS aramalı terim sayısını döndürmeli. `include:`, `a`, `mx`, `exists:` terimleri ve `redirect=` birer arama sayılır; `ip4`, `ip6` ve `all` sayılmaz. `include` ve `redirect` hedefinin kaydı da ayrıca sayılır. `dns` alan adından SPF metnine sözlüktür. Terimlerin başında `+ - ~ ?` olabilir. Başlangıç kodu iç içe kayıtlara inmiyor.",baslangic:`def arama_sayisi(alan, dns):
    sayi = 0
    for terim in dns.get(alan, "").split()[1:]:
        if terim.startswith("include:"):
            sayi += 1
    return sayi

DNS = {"kurgunar.lab": "v=spf1 mx include:a.lab -all", "a.lab": "v=spf1 include:b.lab a ~all", "b.lab": "v=spf1 ip4:192.0.2.0/24 -all"}
print(arama_sayisi("kurgunar.lab", DNS))`,cozum:`def arama_sayisi(alan, dns):
    sayi = 0
    for terim in dns.get(alan, "").split()[1:]:
        terim = terim.lstrip("+-~?")
        if terim.startswith(("include:", "redirect=")):
            sayi += 1 + arama_sayisi(terim[8:] if terim[0] == "i" else terim[9:], dns)
        elif terim.startswith("exists:") or terim.split(":")[0].split("/")[0] in ("a", "mx"):
            sayi += 1
    return sayi

DNS = {"kurgunar.lab": "v=spf1 mx include:a.lab -all", "a.lab": "v=spf1 include:b.lab a ~all", "b.lab": "v=spf1 ip4:192.0.2.0/24 -all"}
print(arama_sayisi("kurgunar.lab", DNS))`,sinama:`_d = {"k.lab": "v=spf1 mx include:a.lab -all", "a.lab": "v=spf1 include:b.lab a ~all", "b.lab": "v=spf1 ip4:192.0.2.0/24 -all",
      "r.lab": "v=spf1 redirect=a.lab", "m.lab": "v=spf1 a:x.lab mx/24 ?exists:%{i}.x.lab ip6:2001:db8::/32 -all", "s.lab": "v=spf1 -all"}
for alan, b in [("s.lab", 0), ("b.lab", 0), ("a.lab", 2), ("k.lab", 4), ("r.lab", 3), ("m.lab", 3)]:
    g = arama_sayisi(alan, _d)
    assert g == b, f"{alan}: {b} arama bekleniyordu, {g} geldi."`,ipuclari:["İşlev kendini çağırabilir: `include:` için sayıya 1 ve hedef kaydın kendi arama sayısı eklenir.",'`a:x.lab`, `mx/24` gibi biçimler için `terim.split(":")[0].split("/")[0]` adı verir. `all` sözcüğünü `a` ile karıştırma.'],aciklama:"Sınır 10'dur ve aşılırsa sonuç `permerror` olur. Her yeni hizmetin eklettiği `include` bu bütçeyi tüketir. Kullanılmayan hizmetleri kayıttan çıkarmak hem sınırı hem yetkiyi daraltır."}],h=[{on:`Zarf göndereni nerede kullanılır?`,arka:`SMTP konuşmasında (MAIL FROM). İade iletileri oraya gider, SPF onu denetler.`},{on:`SPF niteleyicileri nelerdir?`,arka:`+ pass, - fail, ~ softfail, ? neutral. Yazılmazsa + sayılır.`},{on:`DKIM ne kanıtlar?`,arka:"`d=` alan adının iletiyi imzaladığını ve imzalı bölümlerin değişmediğini. Alan adının From ile aynı olduğunu kanıtlamaz."},{on:`DMARC hangi durumda geçer?`,arka:`SPF veya DKIM'den en az biri geçer ve doğruladığı alan adı From ile hizalıdır.`},{on:"`pct` etiketine ne oldu?",arka:"RFC 9989 ile kaldırıldı. Deneme için `t=y` kullanılır ve politika bir düzey aşağıdan uygulanır."}],g=[{terim:`SPF`,en:`Sender Policy Framework`,tanim:`Bir alan adı adına gönderebilecek sunucuları DNS'te ilan etme yöntemi.`},{terim:`DKIM`,en:`DomainKeys Identified Mail`,tanim:`İletiyi alan adının anahtarıyla imzalama yöntemi.`},{terim:`DMARC`,en:`Domain-based Message Authentication, Reporting, and Conformance`,tanim:`SPF ve DKIM sonucunu From adresine bağlayan politika ve raporlama düzeni.`},{terim:`Hizalama`,en:`alignment`,tanim:`Doğrulanan alan adının From alan adıyla uyuşması.`},{terim:`Seçici`,en:`selector`,tanim:`DKIM açık anahtarının DNS'teki adını belirleyen etiket.`}],_=[{ad:`RFC 9989: DMARC (RFC 7489'un yerini aldı)`,url:`https://www.rfc-editor.org/rfc/rfc9989.html`},{ad:`RFC 7208: SPF`,url:`https://www.rfc-editor.org/rfc/rfc7208.html`},{ad:`RFC 6376: DKIM`,url:`https://www.rfc-editor.org/rfc/rfc6376.html`},{ad:`RFC 8301: DKIM algoritma ve anahtar boyu güncellemesi`,url:`https://www.rfc-editor.org/rfc/rfc8301.html`},{ad:`RFC 5321: SMTP`,url:`https://www.rfc-editor.org/rfc/rfc5321.html`},{ad:`RFC 8461: MTA-STS`,url:`https://www.rfc-editor.org/rfc/rfc8461.html`},{ad:`NIST SP 800-177 Rev. 1: Güvenilir e-posta`,url:`https://csrc.nist.gov/pubs/sp/800/177/r1/final`}],v={Sezgi:`Posta kutuna bir zarf düştü. Zarfın arkasında bir iade adresi, içindeki mektubun başında ise "Sevgiler, Belediye Başkanı" yazıyor. İkisini de yazan kişi aynı ve ikisine de istediğini yazabilir.

Üç denetim düşün. Belediye "mektuplarımızı yalnız şu iki şubeden yollarız" diye ilan etmiş: Bu SPF'tir. Mektubun altında belediyenin mührü var: Bu DKIM'dir. Son olarak biri şunu soruyor: "Mührün sahibi ile mektupta adı geçen kişi aynı kurum mu?" Bu da DMARC'tır.

Üçüncü soru atlanırsa kolay bir oyun kalır: Kendi mührünü basıp başkasının adını yazmak. Mühür gerçektir ama ilgisizdir.

Benzetmenin sınırı: Bu denetimler mektubun dürüst olduğunu göstermez. Dolandırıcı, belediyenin adına benzeyen yeni bir ad alıp üç denetimi de kusursuz geçebilir.`,"Teknik anlatım":`### İki gönderen

E-posta SMTP ile taşınır. Gönderen sunucu alıcının MX kaydındaki sunucunun 25. kapısına bağlanır ve önce zarfı söyler:

\`\`\`
MAIL FROM:<iade@kurgunar.lab>     zarf göndereni
RCPT TO:<musteri@alici.lab>       zarf alıcısı
DATA
From: Siparis <siparis@kurgunar.lab>   kullanıcının gördüğü
Subject: Fidanlarınız yolda
\`\`\`

Zarf ile From birbirinden bağımsızdır. Bu bir hata değildir; toplu gönderim hizmetleri iadeleri kendi adresine almak ister. Ama sahteciliğin de kapısıdır. Kullanıcının posta programından sunucusuna gönderimi ise 587 veya 465. kapıdan, kimlik doğrulamayla yapılır.

### SPF

Alan sahibi TXT kaydında kimlerin gönderebileceğini yazar. Alıcı terimleri soldan sağa dener ve ilk uyanda durur.

| Terim | Anlamı |
|---|---|
| \`ip4:198.51.100.44\` | bu adres veya blok |
| \`mx\` | alanın posta sunucuları |
| \`include:_spf.x.lab\` | oradaki kayıt pass verirse uyar |
| \`-all\`, \`~all\` | geri kalan herkes: ret, yumuşak ret |

\`+all\` bütün dünyaya izin demektir. Kayıt başına DNS araması yapan terim sayısı 10'u aşarsa sonuç \`permerror\` olur. SPF'in iki sınırı vardır: Yalnız zarfa bakar ve ileti yönlendirildiğinde bağlanan IP değiştiği için bozulur.

### DKIM

Gönderen sunucu seçili başlıkların ve gövdenin özetini özel anahtarıyla imzalar. İmza başlığında \`d=\` imzalayan alan adını, \`s=\` seçiciyi, \`bh=\` gövde özetini, \`h=\` imzalanan başlıkları taşır. Alıcı açık anahtarı \`seçici._domainkey.alan\` adından okur.

İmza IP'den bağımsızdır, bu yüzden yalın yönlendirmede sağlam kalır. Gövdeye alt bilgi eklenirse bozulur. RFC 8301 imzada SHA-256 kullanılmasını, RSA anahtarının en az 1024 ve tercihen 2048 bit olmasını ister.

DKIM "bu iletiyi \`d=\` alanı imzaladı" der. \`d=\` herhangi bir alan olabilir.

### DMARC

DMARC iki sonucu From'a bağlar. **Gevşek** hizalamada (varsayılan) kurumsal alan adlarının, **katı** hizalamada adların tamamının aynı olması gerekir. Hizalı tek bir geçiş yeterlidir.

Kayıt \`_dmarc\` altındadır:

\`\`\`
_dmarc.kurgunar.lab. TXT "v=DMARC1; p=quarantine; t=y; rua=mailto:dmarc@kurgunar.lab"
\`\`\`

- \`p\`: none (yalnız izle), quarantine (şüpheli say), reject (geçersiz say).
- \`sp\`, \`np\`: var olan ve var olmayan alt alan adları için ayrı politika.
- \`rua\`: toplu raporların gideceği adres.
- \`t=y\`: deneme. Politika bir düzey aşağıdan uygulanır.

Mayıs 2026'da yayımlanan RFC 9989, eski RFC 7489'un yerini aldı. İki değişiklik günlük işi etkiler. Yüzde bildiren \`pct\` etiketi kalktı, yerine \`t\` geldi. Kurumsal alan adı artık dışarıdan alınan bir listeyle değil, DNS'te yukarı doğru yürüyerek bulunur. İnternette \`pct\` anlatan çok sayıda eski yazı göreceksin.

Politika bir ricadır. RFC 9989 alıcının yalnız \`p=reject\` yazıyor diye iletiyi reddetmemesini, başka bilgilerle birlikte değerlendirmesini ister. Kullanıcıları posta listelerine yazan alan adlarına da \`p=reject\` yayımlamamalarını önerir.

### Taşıma güvenliği ayrı iştir

Bu üçü iletinin kimden geldiğiyle ilgilenir, gizlilikle ilgilenmez. Sunucular arası TLS çoğu zaman fırsatçıdır: Araya giren biri şifrelemeyi kaldırmayı deneyebilir. **MTA-STS**, alıcı alan adının "bana yalnız geçerli TLS ile gönder" demesini sağlar.`,Örnekler:`İlk örnek küçük bir SPF değerlendiricisidir. DNS yerine sözlük kullanır.

\`\`\`python calistir
import ipaddress

DNS = {
    "kurgunar.lab": "v=spf1 ip4:198.51.100.44 include:_spf.toplupost.lab -all",
    "_spf.toplupost.lab": "v=spf1 ip4:203.0.113.0/28 ~all",
}
SONUC = {"+": "pass", "-": "fail", "~": "softfail", "?": "neutral"}

def spf(alan, ip):
    for terim in DNS.get(alan, "").split()[1:]:
        isaret, govde = (terim[0], terim[1:]) if terim[0] in SONUC else ("+", terim)
        if govde.startswith("ip4:"):
            uyar = ipaddress.ip_address(ip) in ipaddress.ip_network(govde[4:])
        elif govde.startswith("include:"):
            uyar = spf(govde[8:], ip) == "pass"
        else:
            uyar = govde == "all"
        if uyar:
            return SONUC[isaret]
    return "neutral" if alan in DNS else "none"

for ip in ["198.51.100.44", "203.0.113.9", "203.0.113.99"]:
    print(ip, spf("kurgunar.lab", ip))
print("kaydı olmayan alan:", spf("baska.lab", "192.0.2.1"))
\`\`\`
\`\`\`cikti
198.51.100.44 pass
203.0.113.9 pass
203.0.113.99 fail
kaydı olmayan alan: none
\`\`\`

**Satır satır**

- \`split()[1:]\` baştaki \`v=spf1\` sürüm etiketini atlar.
- İşaret yazılmamışsa \`+\` sayılır.
- \`include\` bir kopyala-yapıştır değildir. İçerideki \`~all\` dışarıya softfail taşımaz; yalnız "pass verdi mi?" sorusuna yanıt olur. Bu yüzden son adres softfail değil fail aldı.
- \`none\` ile \`neutral\` farklıdır: İlkinde kayıt yok, ikincisinde kayıt var ama görüş bildirmiyor.

İkinci örnek DKIM'in gövde özetini gösterir ve tek harflik değişikliği yakalar.

\`\`\`python calistir
import hashlib, base64, re

def basit(govde):
    return re.sub(r"(\\r\\n)*$", "\\r\\n", govde, count=1)

def bh(govde):
    return base64.b64encode(hashlib.sha256(basit(govde).encode()).digest()).decode()

asil = "Hesap no: 1001\\r\\nTutar: 250\\r\\n"
print("bh =", bh(asil)[:20], "...")
print("sonda fazladan boş satır:", bh(asil + "\\r\\n\\r\\n") == bh(asil))
print("hesap no değişti       :", bh(asil.replace("1001", "1002")) == bh(asil))
print("liste alt bilgisi      :", bh(asil + "-- \\r\\nListeden çık\\r\\n") == bh(asil))
\`\`\`
\`\`\`cikti
bh = gB81nlFaCrKfIYmHG3Ud ...
sonda fazladan boş satır: True
hesap no değişti       : False
liste alt bilgisi      : False
\`\`\`

**Satır satır**

- \`basit\` DKIM'in "simple" gövde düzenlemesini uygular: sondaki boş satırlar tek satır sonuna iner. Taşıma sırasında eklenen boş satır imzayı bozmaz.
- Tek rakam değişince özet bütünüyle değişir.
- Listenin eklediği alt bilgi zararsız olsa da imzayı bozar. DKIM niyeti değil değişimi ölçer.
- Özet yalnız bir parçadır. Gerçek imza, özeti ve başlıkları özel anahtarla kapatır; yoksa değiştiren kişi özeti de yeniden yazardı.`,"Sık yapılan hatalar":"- **`p=reject` ile başlamak.** Unuttuğun bir hizmetin iletileri düşer. Düzeltme: none ile rapor topla, göndericileri tamamla, sonra sıkılaştır.\n- **İkinci SPF kaydı eklemek.** Sonuç permerror olur. Düzeltme: Tek kayıtta birleştir.\n- **Posta göndermeyen alan adını boş bırakmak.** Sahtecilik için kullanılabilir. Düzeltme: `v=spf1 -all` ve reject politikası yayımla.\n- **DMARC geçti diye iletiye güvenmek.** Benzer adla alınmış alan da geçer. Düzeltme: Adı ve isteği ayrıca denetle, ödeme değişikliğini başka kanaldan doğrula.","Güvenlik döngüsü":`### Neden

SMTP'nin temelinde göndereni doğrulama yoktur. Alan sahibi hangi sunucuların yetkili olduğunu söylemezse alıcı sahte iletiyi ayıramaz. Kayıt varsa bile \`+all\`, ikiye bölünmüş SPF veya sürekli \`p=none\` korumayı kâğıtta bırakır.

### Tespit

\`rua\` raporlarını topla ve üç gruba ayır: bilinen ve hizalı, bilinen ama hizasız, bilinmeyen. İkinci grup düzeltilecek kendi hizmetindir, üçüncüsü sahtecilik veya unutulmuş sistemdir. Gelen postada \`Authentication-Results\` başlığını oku; yalnız kendi alıcı sunucunun yazdığı satıra güven, çünkü gönderen de sahte bir satır ekleyebilir.

### Düzeltme

SPF'i tek kayıtta topla, kullanılmayan \`include\` terimlerini çıkar, sonunu \`-all\` yap. Her göndericiye kendi alan adınla DKIM imzası attır. Ardından politikayı quarantine düzeyine al ve raporları izlemeyi sürdür. Özel anahtar sızdıysa yeni seçiciyle yeni anahtar yayımla, eskisini kaldır.

### Önleme

DKIM anahtarlarını düzenli yenile. Yeni bir posta hizmeti alınırken "bizim adımızla imzalayabiliyor mu?" sorusunu satın alma listesine ekle. DNS yönetimini çok adımlı doğrulamayla koru. MTA-STS ile taşımayı şifreli tut. Ödeme ve hesap değişikliklerinde e-posta dışı doğrulama kuralı koy; hiçbir DNS kaydı ele geçirilmiş gerçek bir posta kutusunu yakalamaz.`,Özet:`- Zarf göndereni ve From ayrıdır; kullanıcı yalnız ikincisini görür.
- SPF sunucuyu, DKIM imzayı doğrular. İkisi de tek başına From'u korumaz.
- DMARC hizalama ister ve alıcıya politika bildirir.
- \`pct\` kalktı, deneme için \`t=y\` var.
- Önce izle, göndericileri tamamla, sonra sıkılaştır.`},y={id:e,baslik:t,sure:60,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};