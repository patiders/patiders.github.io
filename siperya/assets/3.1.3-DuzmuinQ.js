var e=`3.1.3`,t=`IPv4 ve alt ağlara bölme`,n=60,r=[`3.1.1`,`0.2.1`],i=[`Bir adresin ağ, yayın ve kullanılabilir adreslerini ikilik işlemle bulabilirsin`,`İhtiyaç listesinden değişken uzunlukta alt ağ planı çıkarabilirsin`,`Çakışan alt ağları ve yanlış ağ geçidi ayarını tespit edebilirsin`,`Yönlendirmede en uzun önek kuralını uygulayabilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-J`,l=`ajan-inceleyici-11`,u=`2026-12-23`,d={tur:`karsilastirma`,baslik:`192.0.2.0/24 bloğunu iki farklı bölme`,sol:{baslik:`Eşit bölme`,metin:`Dört adet /26. Her parçada 62 makine adresi var. Yüz makineli depo hiçbirine sığmaz, iki uçlu bağlantı ise 60 adresi boşa harcar.`,kod:`.0/26 | .64/26 | .128/26 | .192/26`},sag:{baslik:`İhtiyaca göre bölme (VLSM)`,metin:`Önce en büyük ihtiyaç yerleşir. Depo 126, ofis 62, kamera 30, bağlantı 2 adres alır ve sonda boş yer kalır.`,kod:`.0/25 | .128/26 | .192/27 | .224/30 | boş`}},f=[{yonerge:"`/27` öneki kaç bitlik makine bölümü bırakır?",ipucu:`IPv4 adresi 32 bittir.`,cevaplar:[`5`,`5 bit`,`beş`],aciklama:`32 - 27 = 5. Beş bit 32 adres eder; ağ ve yayın adresi çıkınca 30 makine kalır.`},{yonerge:"`/27` maskesini noktalı onluk biçimde yaz.",ipucu:`Son sekizlide baştan 3 bit 1: 11100000.`,cevaplar:[`255.255.255.224`],aciklama:`128 + 64 + 32 = 224. Blok boyu da 256 - 224 = 32'dir.`},{yonerge:"`192.0.2.77/27` hangi ağ adresine aittir? (önek yazmadan)",ipucu:`Bloklar 0, 32, 64, 96 ... diye ilerler. 77 hangi ikisinin arasında?`,cevaplar:[`192.0.2.64`,`192.0.2.64/27`],aciklama:`77'den küçük en büyük 32 katı 64'tür. İkilikte de 77 & 224 = 64.`},{yonerge:`Aynı alt ağın yayın adresi nedir?`,ipucu:`Bir sonraki ağ adresinin bir eksiği.`,cevaplar:[`192.0.2.95`,`192.0.2.95/27`],aciklama:`Sonraki blok 96'da başlar, yayın 95'tir. Makineler .65 ile .94 arasını kullanır.`}],p={lab:`alt-ag-kurma`},m=[{id:`s1`,zorluk:`kolay`,tur:`bosluk`,soru:"`/26` önekli geleneksel bir alt ağda kaç makineye adres verilebilir?",cevaplar:[`62`,`62 makine`],aciklama:`32 - 26 = 6 bit, 64 adres. Ağ ve yayın adresi çıkınca 62.`},{id:`s2`,zorluk:`kolay`,tur:`secmeli`,soru:`Alt ağ maskesi ne işe yarar?`,secenekler:[{metin:`Adresin ağ bölümüyle makine bölümünü ayırır`,dogru:!0,aciklama:`Maskede 1 olan bitler ağı, 0 olanlar makineyi gösterir. Bilgisayar hedefin yerel olup olmadığına böyle karar verir.`},{metin:`Adresi dışarıdan gelen isteklere karşı gizler`,aciklama:`Adı "maske" olsa da gizlemez. Bu bir güvenlik özelliği değildir.`},{metin:`Özel adresi genel adrese çevirir`,aciklama:`Bu NAT'ın işidir.`}]},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:`Bu makine yerel yazıcıya ulaşıyor ama internete çıkamıyor. Yanlış satır hangisi?`,metin:`adres    = 192.0.2.77
maske    = 255.255.255.224
gecit    = 192.0.2.33
dns      = 198.51.100.53`,secenekler:[{metin:`adres`,aciklama:`.77, .65-.94 aralığında geçerli bir makine adresidir.`},{metin:`maske`,aciklama:`255.255.255.224 geçerlidir ve /27'ye karşılık gelir. Yazıcıya ulaşabilmesi de maskenin işe yaradığını düşündürür.`},{metin:`gecit`,dogru:!0,aciklama:`192.0.2.33, 192.0.2.32/27 ağındadır; makine ise 192.0.2.64/27'de. Ağ geçidi makineyle aynı alt ağda olmalıdır.`},{metin:`dns`,aciklama:`DNS sunucusu başka ağda olabilir. Yeter ki oraya giden yol çalışsın.`}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:"Yönlendirme tablosunda `192.0.2.0/24 -> A`, `192.0.2.128/25 -> B` ve `0.0.0.0/0 -> C` var. 192.0.2.200'e giden paket nereye yollanır?",secenekler:[{metin:`A'ya, çünkü tabloda ilk sırada`,aciklama:`Yönlendirmede satır sırası değil önek uzunluğu belirler. Güvenlik duvarı kurallarıyla karıştırma.`},{metin:`B'ye, çünkü uyan en uzun önek o`,dogru:!0,aciklama:`Üç satır da uyar. /25 en dar tanımdır ve kazanır.`},{metin:`C'ye, çünkü varsayılan yol her şeyi kapsar`,aciklama:`/0 en kısa önektir ve yalnız başka satır uymadığında kullanılır.`},{metin:`A ve B'ye sırayla, yük paylaşılır`,aciklama:`Yük paylaşımı eşit uzunluktaki yollar arasında yapılabilir. Burada uzunluklar farklı.`}]},{id:`s5`,zorluk:`orta`,tur:`kod`,soru:`Ağ ve yayın adresini hesapla.`,dil:`python`,yonerge:"`sinirlar(adres, onek)` işlevi `(ağ, yayın)` demetini noktalı yazıyla döndürmeli. `ipaddress` kullanma; hazır `sayi` ve `yazi` işlevleri var. Yayın adresinin hesabı yanlış.",baslangic:`def sayi(a):
    n = 0
    for b in a.split("."):
        n = n << 8 | int(b)
    return n

def yazi(n):
    return ".".join(str(n >> k & 255) for k in (24, 16, 8, 0))

def sinirlar(adres, onek):
    maske = (0xFFFFFFFF << (32 - onek)) & 0xFFFFFFFF
    ag = sayi(adres) & maske
    yayin = ag + 255
    return yazi(ag), yazi(yayin)

print(sinirlar("192.0.2.77", 27))`,cozum:`def sayi(a):
    n = 0
    for b in a.split("."):
        n = n << 8 | int(b)
    return n

def yazi(n):
    return ".".join(str(n >> k & 255) for k in (24, 16, 8, 0))

def sinirlar(adres, onek):
    maske = (0xFFFFFFFF << (32 - onek)) & 0xFFFFFFFF
    ag = sayi(adres) & maske
    yayin = ag | (~maske & 0xFFFFFFFF)
    return yazi(ag), yazi(yayin)

print(sinirlar("192.0.2.77", 27))`,sinama:`for a, o, b in [("192.0.2.77", 27, ("192.0.2.64", "192.0.2.95")), ("10.20.33.7", 20, ("10.20.32.0", "10.20.47.255")), ("198.51.100.9", 30, ("198.51.100.8", "198.51.100.11")), ("172.16.5.4", 12, ("172.16.0.0", "172.31.255.255"))]:
    g = sinirlar(a, o)
    assert g == b, f"{a}/{o}: {b} bekleniyordu, {g} geldi."`,ipuclari:[`Yayın adresinde makine bitlerinin hepsi 1'dir. Maskenin tersi tam bu bitleri verir.`,"Python'da `~maske` eksi bir sayı verir. 32 bite indirmek için `& 0xFFFFFFFF` ekle, sonra `|` ile ağa birleştir."],aciklama:`255 eklemek yalnız /24'te doğrudur. Ters maske her önekte çalışır.`},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`192.0.2.0/24 içinde 50, 100 ve 20 makinelik üç alt ağ gerekiyor. Bir çalışan sırayla 50 için .0/26, 100 için .64/25 yazdı. Sorun nedir?`,secenekler:[{metin:`/26, 50 makineye yetmez`,aciklama:`62 adres verir ve yeter.`},{metin:`/25 yerine /24 kullanılmalıydı`,aciklama:`126 adres 100 makineye yeter. /24 bütün bloğu tüketirdi.`},{metin:`/25, .64'te başlayamaz`,dogru:!0,aciklama:`/25 blokları yalnız .0 ve .128'de başlar. .64/25 yazıldığında gerçek ağ .0/25 olur ve ilk alt ağla çakışır. En büyüğü önce yerleştirmek bunu önler.`},{metin:`Alt ağların toplamı 256 adresi aşıyor`,aciklama:`64 + 128 + 32 = 224 adres eder; blok yeter.`}]}],h=[{on:`/n önekinde toplam adres sayısı nasıl bulunur?`,arka:`2 üssü (32 - n).`},{on:`Ağ adresi ikilikte nasıl hesaplanır?`,arka:`Adres VE maske (AND).`},{on:`VLSM'de yerleştirme sırası nedir?`,arka:`En büyük ihtiyaçtan en küçüğe. Böylece bloklar kendi sınırlarına oturur.`},{on:`En uzun önek kuralı nedir?`,arka:`Hedefe uyan yollardan öneki en uzun, yani en dar olan seçilir.`},{on:`/31 nerede kullanılır?`,arka:`İki uçlu bağlantılarda. RFC 3021'e göre iki adres de makineye verilir.`}],g=[{terim:`CIDR`,en:`Classless Inter-Domain Routing`,tanim:`Ağın sınırını önek uzunluğuyla yazan adresleme yöntemi.`},{terim:`Alt ağ`,en:`subnet`,tanim:`Büyük bir adres bloğunun, aynı öneki paylaşan parçası.`},{terim:`Yayın adresi`,en:`broadcast address`,tanim:`Alt ağdaki herkese giden, makine bitleri 1 olan adres.`},{terim:`VLSM`,en:`Variable Length Subnet Masking`,tanim:`Aynı bloğu farklı uzunlukta öneklerle bölme.`}],_=[{ad:`RFC 4632: CIDR adres atama ve toplama`,url:`https://www.rfc-editor.org/rfc/rfc4632.html`},{ad:`RFC 1918: Özel ağ adresleri`,url:`https://www.rfc-editor.org/rfc/rfc1918.html`},{ad:`RFC 3021: Noktadan noktaya bağlantıda /31`,url:`https://www.rfc-editor.org/rfc/rfc3021.html`},{ad:`IANA: IPv4 özel amaçlı adresler`,url:`https://www.iana.org/assignments/iana-ipv4-special-registry/iana-ipv4-special-registry.xhtml`},{ad:`Python belgeleri: ipaddress`,url:`https://docs.python.org/3/library/ipaddress.html`}],v={Sezgi:`Elinde 256 parsellik düz bir arsa var. Bir okul, bir market ve bir kulübe için yer ayıracaksın. Hepsine eşit parça verirsen okul sığmaz, kulübenin arsası boş kalır. Akıllıca yol, önce okulu yerleştirmek, kalan yeri küçüklere bölmektir.

Alt ağa bölme de budur. Adres bloğu arsadır, önek uzunluğu parçanın büyüklüğünü söyler. Parçalar yalnız ikinin kuvveti boyunda olabilir: 4, 8, 16, 32, 64, 128.

Benzetmenin sınırı: Arsada parselin sınırını istediğin yere çekebilirsin. Burada çekemezsin. 64'lük bir parça yalnız 0, 64, 128 veya 192'de başlar. Ayrıca iki alt ağı ayırmak onları kendiliğinden güvenli yapmaz; aradaki yönlendirici her şeyi geçiriyorsa duvar değil, yalnız bir çizgi çekmiş olursun.`,"Teknik anlatım":`Adresin 32 bitlik bir sayı olduğunu ve özel blokları önceden gördün. Şimdi o sayıyı bölüyoruz.

### Önek ve maske aynı şeydir

\`/27\`, baştan 27 bitin ağa ait olduğunu söyler. Maske aynı bilgiyi 32 bitlik sayı olarak yazar: 27 tane 1, 5 tane 0.

| Önek | Son sekizli | Blok boyu | Makine |
|---|---|---|---|
| /24 | 0 | 256 | 254 |
| /25 | 128 | 128 | 126 |
| /26 | 192 | 64 | 62 |
| /27 | 224 | 32 | 30 |
| /28 | 240 | 16 | 14 |
| /29 | 248 | 8 | 6 |
| /30 | 252 | 4 | 2 |

Makine sayısı iki eksiktir, çünkü ilk adres ağı, son adres yayını gösterir. İki istisna var: \`/31\` iki uçlu bağlantılarda iki adresi de kullanır (RFC 3021), \`/32\` tek bir makineyi anlatır.

### Üç işlem

\`\`\`
adres   192.0.2.77     ... 010 01101
maske   /27            ... 111 00000
ağ      adres VE maske ... 010 00000  = .64
yayın   ağ VEYA ~maske ... 010 11111  = .95
\`\`\`

Elle yaparken blok boyu yöntemi hızlıdır. Boy = 256 - maskenin son sekizlisi. Adresten büyük olmayan en büyük kat ağdır, bir sonraki kattan bir eksiği yayındır.

Önek /24'ten kısaysa aynı hesap üçüncü sekizlide yapılır. \`/20\` maskesi 255.255.240.0'dır, blok boyu üçüncü sekizlide 16'dır. \`10.20.33.7/20\` bu yüzden 10.20.32.0 ağındadır.

### Yerel mi, uzak mı?

Bilgisayar her pakette şunu sorar: Hedefi benim maskemle maskelersem benim ağım çıkıyor mu? Çıkıyorsa ARP ile doğrudan, çıkmıyorsa ağ geçidine gönderir.

Maske yanlışsa karar da yanlış olur. Maskesi fazla geniş bir makine, uzak bir hedefi yerel sanar, ARP'ye yanıt alamaz ve "bazı yerlere ulaşıyor, bazılarına ulaşamıyor" türünden kafa karıştırıcı bir arıza çıkar. Ağ geçidi alt ağın dışındaysa makine hiçbir uzak ağa çıkamaz.

### Değişken uzunlukta bölme

**VLSM** ile her alt ağa ihtiyacı kadar yer verirsin:

1. İhtiyaçları büyükten küçüğe sırala. Büyüme payını ve ağ geçidinin adresini de say.
2. Her biri için \`2^h - 2 >= ihtiyaç\` koşulunu sağlayan en küçük \`h\` değerini bul. Önek 32 - h'dir.
3. Sıradaki boş adresten başlayarak yerleştir.

Büyükten başlayınca her blok kendiliğinden doğru sınıra oturur. Karışık sırada yerleştirirsen boşluk bırakıp sınıra atlaman gerekir.

### Toplama ve en uzun önek

Bölmenin tersi toplamadır: 192.0.2.0/25 ve 192.0.2.128/25, dışarıya tek bir \`192.0.2.0/24\` olarak duyurulabilir. Böylece yönlendirme tabloları küçük kalır.

Tabloda aynı hedefe uyan birden çok satır olabilir. Kural basittir: **en uzun önek kazanır.** \`0.0.0.0/0\` her adrese uyar ama önek uzunluğu sıfırdır. Bu yüzden yalnız başka seçenek yoksa kullanılır ve adı varsayılan yoldur.

### Bölmek neden iyidir?

Yayın trafiği alt ağla sınırlı kalır. Arıza aramak kolaylaşır. En önemlisi, alt ağlar arasındaki geçiş tek bir noktada toplanır ve orada kural yazabilirsin. Kameralar ile muhasebe bilgisayarlarının aynı alt ağda durması için bir neden yoktur.`,Örnekler:`İlk örnek, aynı hesabı Python'un hazır modülüyle yapar.

\`\`\`python calistir
import ipaddress

ag = ipaddress.ip_interface("192.0.2.77/27").network
print(ag, "maske", ag.netmask)
print("yayın", ag.broadcast_address)
makineler = list(ag.hosts())
print("makineler", makineler[0], "-", makineler[-1], "adet", len(makineler))

for gecit in ("192.0.2.65", "192.0.2.33"):
    print(gecit, "ağ geçidi olabilir mi:", ipaddress.ip_address(gecit) in ag)
\`\`\`
\`\`\`cikti
192.0.2.64/27 maske 255.255.255.224
yayın 192.0.2.95
makineler 192.0.2.65 - 192.0.2.94 adet 30
192.0.2.65 ağ geçidi olabilir mi: True
192.0.2.33 ağ geçidi olabilir mi: False
\`\`\`

**Satır satır**

- \`ip_interface\` makine adresi ile öneki birlikte tutar. \`ip_network("192.0.2.77/27")\` yazsaydın hata alırdın, çünkü .77 bir ağ adresi değildir.
- \`hosts()\` ağ ve yayın adresini atlar.
- \`in\` işleci adresin alt ağda olup olmadığını sınar. İkinci aday reddedilir; öğrendiğin klasik arıza budur.

İkinci örnek, bir ihtiyaç listesinden plan çıkarır ve elle yazılmış başka bir planda çakışma arar.

\`\`\`python calistir
import ipaddress
from itertools import combinations

def planla(blok, ihtiyac):
    konum = int(ipaddress.ip_network(blok).network_address)
    plan = []
    for ad, adet in sorted(ihtiyac.items(), key=lambda x: -x[1]):
        h = 2
        while 2 ** h - 2 < adet:
            h += 1
        plan.append((ad, ipaddress.ip_network((konum, 32 - h))))
        konum += 2 ** h
    return plan

for ad, ag in planla("192.0.2.0/24", {"kamera": 20, "depo": 100, "bağlantı": 2, "ofis": 50}):
    print(f"{ad:9} {ag}  yayın {ag.broadcast_address}")

elle = [("ofis", "192.0.2.0/26"), ("depo", "192.0.2.0/25"), ("kamera", "192.0.2.128/27")]
for (a, x), (b, y) in combinations(elle, 2):
    if ipaddress.ip_network(x).overlaps(ipaddress.ip_network(y)):
        print("ÇAKIŞMA:", a, x, "-", b, y)
\`\`\`
\`\`\`cikti
depo      192.0.2.0/25  yayın 192.0.2.127
ofis      192.0.2.128/26  yayın 192.0.2.191
kamera    192.0.2.192/27  yayın 192.0.2.223
bağlantı  192.0.2.224/30  yayın 192.0.2.227
ÇAKIŞMA: ofis 192.0.2.0/26 - depo 192.0.2.0/25
\`\`\`

**Satır satır**

- \`sorted(..., key=lambda x: -x[1])\` büyükten küçüğe sıralar.
- \`while\` döngüsü ihtiyacı karşılayan en küçük \`h\` değerini bulur. 20 makine için 2^5 - 2 = 30 yeter.
- \`ip_network((konum, 32 - h))\` sayıyı ve öneki birlikte alır. Konum sınıra oturmasaydı hata verirdi; sıralama bunu önledi.
- Kısa döngüdeki \`overlaps\` iki bloğun ortak adresi olup olmadığını söyler. Elle yazılan planda depo ofisi içine almış.`,"Sık yapılan hatalar":`- **Ağ veya yayın adresini makineye vermek.** \`.64/27\` ve \`.95/27\` makine adresi değildir. Düzeltme: Atamadan önce sınırları hesapla.
- **Bloğu her yerden başlatmak.** /25, .64'te başlamaz. Düzeltme: Başlangıç, blok boyunun katı olmalı.
- **İhtiyaca ağ geçidini katmamak.** 30 bilgisayarlık yer için /27 yetmez, çünkü yönlendirici de bir adres ister. Düzeltme: En az bir adres ve büyüme payı ekle.
- **Maskeyi "255.255.255.0 olsun" diye ezberlemek.** Alt ağa bölünmüş yerde yarım çalışan bağlantı üretir. Düzeltme: Öneki plandan kopyala.
- **Bölmeyi güvenlik sanmak.** Kural yoksa yönlendirici hepsini geçirir. Düzeltme: Alt ağlar arasına izin listesi yaz.`,Özet:`- Önek ağ bitlerini sayar; kalan h bit 2^h adres eder.
- Ağ = adres VE maske, yayın = ağ VEYA ters maske.
- Hedef kendi ağındaysa doğrudan, değilse ağ geçidine gidilir. Ağ geçidi aynı alt ağda olmalıdır.
- VLSM'de büyükten küçüğe yerleştir, sonra çakışma denetle.
- Yönlendirmede en uzun önek kazanır.`},y={id:e,baslik:t,sure:60,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};