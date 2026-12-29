var e=`3.1.2`,t=`Ethernet, MAC ve ARP`,n=50,r=[`3.1.1`],i=[`Bir MAC adresindeki tekil/çoklu yayın ve yerel yönetim bitlerini okuyabilirsin`,`Ağ anahtarının MAC tablosunu nasıl öğrendiğini açıklayabilirsin`,`ARP isteği ve yanıtını adım adım izleyebilirsin`,`ARP tablosunda sahteciliğe işaret eden değişimi bulup savunma önerebilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-J`,l=`ajan-inceleyici-11`,u=`2026-12-23`,d={tur:`akis`,baslik:`Aynı ağdaki yazıcıya ilk paket`,adimlar:[{baslik:`Hedef yerel mi?`,metin:`Bilgisayar maskeyle bakar. 192.0.2.40 kendi alt ağındadır, yönlendiriciye gerek yoktur.`,kod:`192.0.2.10/24  ->  192.0.2.40  yerel`},{baslik:`ARP isteği`,metin:`MAC adresi bilinmediği için soru herkese yayınlanır.`,kod:`ff:ff:ff:ff:ff:ff  "192.0.2.40 kimde?"`},{baslik:`ARP yanıtı`,metin:`Yalnız adresin sahibi yanıt verir ve yanıtı doğrudan sorana gönderir.`,kod:`192.0.2.40 bende: 00:00:5e:00:53:40`},{baslik:`Önbelleğe yazılır`,metin:`Eşleme bir süre saklanır. Yanıtın gerçekten yazıcıdan geldiğini denetleyen bir adım yoktur.`,kod:`192.0.2.40 dev eth0 lladdr 00:00:5e:00:53:40 REACHABLE`},{baslik:`Veri gider`,metin:`Çerçeve bu MAC adresiyle yazılır. Anahtar onu yalnız yazıcının bağlı olduğu girişe iletir.`,kod:`[00:00:5e:00:53:40][IP][TCP][...]`}]},f=[{yonerge:"`02:1a:7c:00:00:05` adresinin ilk baytı `02`, ikilik `00000010`. Sağdan ikinci bit 1. Bu adres üretici tarafından mı, yerel olarak mı atanmış?",ipucu:`Sağdan ikinci bit U/L bitidir: 0 küresel (üretici), 1 yerel.`,cevaplar:[`yerel`,`yerel olarak`,`yerel atanmış`,`yerel olarak atanmış`,`local`],aciklama:`Yerel yönetim biti 1. Sanal makineler ve gizlilik için rastgele MAC kullanan telefonlar bu biti kurar.`},{yonerge:`Bilgisayarın 192.0.2.10/24, hedef 198.51.100.25. Bilgisayar ARP ile hangi cihazın MAC adresini sorar?`,ipucu:`Hedef yerel ağda değil. Paket önce kime verilir?`,cevaplar:[`ağ geçidi`,`ağ geçidinin`,`yönlendirici`,`varsayılan ağ geçidi`,`gateway`,`router`],aciklama:`Uzak bir IP için ARP yapılmaz. Çerçeve ağ geçidinin MAC'ine, içindeki paket uzak IP'ye gider.`},{yonerge:`ARP isteğinin hedef MAC adresi nedir? (iki nokta ile yaz)`,ipucu:`Herkese yayın adresi: 48 bitin hepsi 1.`,cevaplar:[`ff:ff:ff:ff:ff:ff`,`ff-ff-ff-ff-ff-ff`],aciklama:`Yayın adresine giden çerçeveyi yerel ağdaki bütün cihazlar alır. Yanıt ise genellikle tek kişiye gider.`},{yonerge:"Dün `192.0.2.1` için `...:53:01`, bugün `...:53:66` görüyorsun. `...:53:66` aynı anda `192.0.2.66` için de yazılı. Hangi saldırı akla gelir?",ipucu:`Bir cihaz kendini ağ geçidi gibi tanıtıyor.`,cevaplar:[`ARP sahteciliği`,`ARP zehirlenmesi`,`ARP spoofing`,`ARP poisoning`,`ARP önbellek zehirlenmesi`,`ARP cache poisoning`],aciklama:`Kanıt güçlü ama kesin değil: Yönlendirici değiştirilmiş de olabilir. Fiziksel kayıtla veya anahtarın MAC tablosuyla doğrulanır.`}],p={dil:`python`,yonerge:'`arp_denetle(kayitlar, bilinen)` işlevi zaman sıralı `(saniye, ip, mac)` kayıtlarını inceler ve uyarı listesi döndürür. `bilinen` sözlüğü doğru IP-MAC eşlerini tutar. Kurallar: (1) IP `bilinen` içindeyse ve MAC farklıysa `(saniye, ip, "bilinenle uyuşmuyor")`; (2) IP `bilinen` içinde değilse ve daha önce başka bir MAC ile görüldüyse `(saniye, ip, "MAC değişti")`. Aynı IP ve MAC çifti için yalnız ilk uyarı yazılsın. MAC karşılaştırması büyük-küçük harfe duyarsız olmalı.',baslangic:`def arp_denetle(kayitlar, bilinen):
    uyari = []
    for saniye, ip, mac in kayitlar:
        if ip in bilinen and bilinen[ip] != mac:
            uyari.append((saniye, ip, "bilinenle uyuşmuyor"))
    return uyari

bilinen = {"192.0.2.1": "00:00:5e:00:53:01"}
kayitlar = [
    (0, "192.0.2.1", "00:00:5E:00:53:01"),
    (5, "192.0.2.40", "00:00:5e:00:53:40"),
    (60, "192.0.2.1", "00:00:5e:00:53:66"),
    (61, "192.0.2.1", "00:00:5e:00:53:66"),
    (62, "192.0.2.40", "00:00:5e:00:53:66"),
]
for u in arp_denetle(kayitlar, bilinen):
    print(u)`,cozum:`def arp_denetle(kayitlar, bilinen):
    dogru = {ip: mac.lower() for ip, mac in bilinen.items()}
    son, yazilan, uyari = {}, set(), []
    for saniye, ip, mac in kayitlar:
        mac = mac.lower()
        neden = None
        if ip in dogru:
            if mac != dogru[ip]:
                neden = "bilinenle uyuşmuyor"
        elif ip in son and son[ip] != mac:
            neden = "MAC değişti"
        if neden and (ip, mac) not in yazilan:
            yazilan.add((ip, mac))
            uyari.append((saniye, ip, neden))
        son[ip] = mac
    return uyari

bilinen = {"192.0.2.1": "00:00:5e:00:53:01"}
kayitlar = [
    (0, "192.0.2.1", "00:00:5E:00:53:01"),
    (5, "192.0.2.40", "00:00:5e:00:53:40"),
    (60, "192.0.2.1", "00:00:5e:00:53:66"),
    (61, "192.0.2.1", "00:00:5e:00:53:66"),
    (62, "192.0.2.40", "00:00:5e:00:53:66"),
]
for u in arp_denetle(kayitlar, bilinen):
    print(u)`,sinama:`_b = {"192.0.2.1": "00:00:5E:00:53:01"}
_k = [(0, "192.0.2.1", "00:00:5e:00:53:01"), (5, "192.0.2.40", "00:00:5e:00:53:40"),
      (60, "192.0.2.1", "00:00:5e:00:53:66"), (61, "192.0.2.1", "00:00:5E:00:53:66"),
      (62, "192.0.2.40", "00:00:5e:00:53:66")]
_g = arp_denetle(_k, _b)
assert (0, "192.0.2.1", "bilinenle uyuşmuyor") not in _g, "Yalnız harf büyüklüğü farklı olan doğru MAC uyarı üretti."
assert _g == [(60, "192.0.2.1", "bilinenle uyuşmuyor"), (62, "192.0.2.40", "MAC değişti")], f"Beklenen iki uyarı gelmedi: {_g}"
assert arp_denetle([(1, "192.0.2.9", "02:00:00:00:00:01")] * 3, {}) == [], "Değişmeyen kayıt uyarı üretmemeli."
assert arp_denetle([(1, "192.0.2.1", "02:00:00:00:00:01")], _b) == [(1, "192.0.2.1", "bilinenle uyuşmuyor")], "Bilinen IP ilk kayıtta da denetlenmeli."`,ipuclari:["Önce bütün MAC'leri `.lower()` ile aynı biçime getir; `bilinen` sözlüğünü de.","İki bellek gerekir: IP için son görülen MAC (`son`) ve daha önce bildirilen çiftler (`yazilan` kümesi).","`if ip in dogru: ... elif ip in son and son[ip] != mac: ...` yapısını kur, döngünün sonunda `son[ip] = mac` yaz."],aciklama:`Bilinen liste ağ geçidi gibi az sayıda önemli cihaz için kesin kural verir. Değişim kuralı geri kalanlar içindir ve yanlış alarm üretebilir: DHCP bir IP'yi başka cihaza verdiğinde MAC de değişir. Bu yüzden ikinci uyarıyı DHCP kaydıyla karşılaştırmak gerekir.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`ARP hangi soruyu yanıtlar?`,secenekler:[{metin:`Bu IP adresi yerel ağda hangi MAC adresinde?`,dogru:!0,aciklama:`ARP, IPv4 adresini bağlantı katmanı adresine bağlar. IPv6'da aynı işi komşu keşfi yapar.`},{metin:`Bu alan adının IP adresi nedir?`,aciklama:`Bu DNS'in işidir ve uygulama katmanındadır.`},{metin:`Bana hangi IP adresi verilecek?`,aciklama:`Bunu DHCP yanıtlar.`},{metin:`Uzak ağa hangi yoldan gidilir?`,aciklama:`Bunu yönlendirme tablosu söyler. ARP yerel ağın dışına çıkmaz.`}]},{id:`s2`,zorluk:`orta`,tur:`bosluk`,soru:`Bir MAC adresi kaç bittir?`,cevaplar:[`48`,`48 bit`,`kırk sekiz`],aciklama:`Altı bayt, yani 48 bit. Üretici atamalı adreslerde ilk bölüm IEEE'nin kuruluşa verdiği önektir.`},{id:`s3`,zorluk:`orta`,tur:`log`,soru:`Bir istemcinin komşu tablosu aşağıda. En kaygı verici bulgu hangisi?`,metin:`192.0.2.1  dev eth0 lladdr 00:00:5e:00:53:66 REACHABLE
192.0.2.40 dev eth0 lladdr 00:00:5e:00:53:40 STALE
192.0.2.66 dev eth0 lladdr 00:00:5e:00:53:66 REACHABLE
192.0.2.90 dev eth0 FAILED`,secenekler:[{metin:`192.0.2.40 kaydının STALE olması`,aciklama:`STALE, kaydın geçerli ama bir süredir doğrulanmamış olduğunu söyler. Olağandır.`},{metin:`192.0.2.90 için FAILED yazması`,aciklama:`O adres yanıt vermemiş. Büyük olasılıkla kapalı veya kullanılmayan bir IP'dir.`},{metin:`Ağ geçidiyle 192.0.2.66'nın aynı MAC'i paylaşması`,dogru:!0,aciklama:`Sıradan bir istemci ağ geçidi adına yanıt veriyor olabilir. Tek cihazın iki IP taşıması da mümkündür; bilinen MAC ile karşılaştırılır.`}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:`Ağ anahtarı, MAC tablosunda bulunmayan bir hedefe giden çerçeveyi ne yapar?`,secenekler:[{metin:`Çerçeveyi atar ve gönderene hata bildirir`,aciklama:`Ethernet anahtarı böyle bir hata iletisi üretmez.`},{metin:`Geldiği giriş dışındaki girişlere yollar`,dogru:!0,aciklama:`Buna taşırma (flooding) denir ve aynı VLAN içindeki girişlerle sınırlıdır. Hedef yanıt verince anahtar onun girişini öğrenir.`},{metin:`Çerçeveyi ağ geçidine teslim eder`,aciklama:`Anahtar ağ geçidini özel bir cihaz olarak tanımak zorunda değildir.`},{metin:`ARP isteği gönderip yanıtı bekler`,aciklama:`ARP'yi IP konuşan uç cihazlar yapar. Anahtar yalnız çerçevelerin kaynak MAC'inden öğrenir.`}]},{id:`s5`,zorluk:`zor`,tur:`secmeli`,soru:`Kurguladığın ofis ağında ARP sahteciliğini kaynağında durdurmak istiyorsun. Yönetilebilir anahtarların var. Hangisi en doğrudan önlemdir?`,secenekler:[{metin:`Wi-Fi ağının adını gizlemek`,aciklama:`Ağ adını gizlemek, ağa bağlanmış bir cihazın sahte ARP yollamasını engellemez.`},{metin:`Bütün istemcilerde ping yanıtını kapatmak`,aciklama:`ARP, ICMP'den bağımsızdır. Bu ayar yalnız tanılamayı zorlaştırır.`},{metin:`Her gece bütün cihazların ARP tablosunu silmek`,aciklama:`Tablo saniyeler içinde yeniden dolar ve sahte yanıt yine yazılabilir.`},{metin:`DHCP kayıtlarına dayanan dinamik ARP denetimini açmak`,dogru:!0,aciklama:`Anahtar, ARP yanıtındaki IP-MAC eşini DHCP izleme tablosuyla karşılaştırır ve uymayanı geçirmez. Sabit IP'li cihazlar için ayrıca kayıt gerekir.`}]},{id:`s6`,zorluk:`zor`,tur:`kod`,soru:`MAC adresinin türünü oku.`,dil:`js`,yonerge:"`macTuru(mac)` işlevi `{ coklu, yerel }` nesnesi döndürmeli. `coklu`: ilk baytın en sağdaki biti (I/G). `yerel`: sağdan ikinci biti (U/L). Başlangıç kodu ilk baytı onluk okuyor ve yanlış biti denetliyor.",baslangic:`function macTuru(mac) {
  const ilk = Number(mac.split(':')[0]);
  return { coklu: (ilk & 1) === 1, yerel: (ilk & 4) === 4 };
}
console.log(macTuru('02:1a:7c:00:00:05'));`,cozum:`function macTuru(mac) {
  const ilk = parseInt(mac.split(':')[0], 16);
  return { coklu: (ilk & 1) === 1, yerel: (ilk & 2) === 2 };
}
console.log(macTuru('02:1a:7c:00:00:05'));`,sinama:"for (const [m, c, y] of [['02:1a:7c:00:00:05', false, true], ['00:00:5e:00:53:01', false, false], ['01:00:5e:00:00:fb', true, false], ['ff:ff:ff:ff:ff:ff', true, true], ['da:00:00:00:00:01', false, true]]) {\n  const g = macTuru(m);\n  bekle(g.coklu === c && g.yerel === y, `${m} için coklu=${c}, yerel=${y} bekleniyordu; coklu=${g.coklu}, yerel=${g.yerel} geldi.`);\n}",ipuclari:["`Number('da')` sayı değildir. Onaltılık okumak için `parseInt(metin, 16)` kullan.",`Sağdan birinci bitin değeri 1, ikincinin 2, üçüncünün 4'tür.`],aciklama:`Yerel bit 1 ise adresin başından üretici çıkarılamaz. Envanter tutarken rastgele MAC kullanan telefonları böyle ayırırsın.`}],h=[{on:`I/G ve U/L bitleri nerede durur?`,arka:`MAC adresinin ilk baytında. En sağdaki bit çoklu yayını, onun solundaki yerel atamayı gösterir.`},{on:`Anahtar MAC tablosunu nasıl doldurur?`,arka:`Gelen çerçevenin kaynak MAC'ini, geldiği girişle birlikte yazar.`},{on:`Uzak bir IP'ye giderken kimin MAC'i sorulur?`,arka:`Ağ geçidinin. Hedef IP yerel ağda değilse onun için ARP yapılmaz.`},{on:`ARP neden sahteciliğe açıktır?`,arka:`Yanıtın kimden geldiğini doğrulayan bir mekanizması yoktur.`},{on:`ARP sahteciliğine karşı üç önlem?`,arka:`Anahtarda DHCP izleme ve dinamik ARP denetimi, ağ bölümleme, uçtan uca şifreleme.`}],g=[{terim:`MAC adresi`,en:`MAC address`,tanim:`Ağ arayüzünün bağlantı katmanında kullandığı 48 bitlik adres.`},{terim:`ARP`,en:`Address Resolution Protocol`,tanim:`IPv4 adresini yerel ağdaki MAC adresine bağlayan protokol.`},{terim:`Ağ anahtarı`,en:`switch`,tanim:`Çerçeveyi hedef MAC adresine göre doğru girişe ileten cihaz.`},{terim:`VLAN`,en:`Virtual LAN`,tanim:`Aynı anahtar üstünde birbirinden ayrılmış sanal yerel ağ.`},{terim:`ARP sahteciliği`,en:`ARP spoofing`,tanim:`Sahte ARP iletisiyle trafiği yanlış cihaza yönlendirme.`}],_=[{ad:`RFC 826: Address Resolution Protocol`,url:`https://www.rfc-editor.org/rfc/rfc826.html`},{ad:`RFC 5227: IPv4 adres çakışması denetimi`,url:`https://www.rfc-editor.org/rfc/rfc5227.html`},{ad:`RFC 9542: IEEE 802 parametreleri ve belge MAC adresleri`,url:`https://www.rfc-editor.org/rfc/rfc9542.html`},{ad:`man7: ip-neighbour(8)`,url:`https://man7.org/linux/man-pages/man8/ip-neighbour.8.html`},{ad:`MITRE ATT&CK T1557.002: ARP Cache Poisoning`,url:`https://attack.mitre.org/techniques/T1557/002/`}],v={Sezgi:`Yeni taşındığın apartmanda 12 numaranın zilini bulamıyorsun. Merdiven boşluğuna çıkıp sesleniyorsun: "12 numara kim?" Herkes duyuyor, biri "Benim, üçüncü kat sol" diye yanıtlıyor. Bunu bir kâğıda yazıyorsun ve bir dahaki sefere sormadan çıkıyorsun.

ARP de böyledir. IP adresi kapı numarasıdır, MAC adresi ise o kapının apartmandaki gerçek yeri. Soru herkese, yanıt sana gelir, sonuç önbelleğe yazılır.

Şimdi kötü olasılığı düşün: Başka biri "12 numara benim" diye bağırırsa kâğıda onu yazarsın. Kimlik soran yoktur. ARP'nin güvenlik sorunu tam olarak budur.

Benzetmenin sınırı: Apartmanda yanlış kişiyi yüzünden tanırsın. Ağda ise trafik sahte cihaza gidip oradan asıl hedefe aktarılabilir ve iki taraf da bir fark görmeyebilir.`,"Teknik anlatım":`### Çerçevenin yapısı

\`\`\`
hedef MAC 6 | kaynak MAC 6 | tür 2 | yük 46-1500 | FCS 4
\`\`\`

**FCS**, iletim sırasında bozulan çerçeveyi yakalayan bir denetim değeridir. Kasıtlı değişikliğe karşı korumaz; değiştiren kişi yeni FCS'yi de hesaplar. Bağlantı VLAN etiketliyse kaynak MAC'ten sonra 4 bayt daha gelir ve bu etiketin türü \`0x8100\`'dür.

### MAC adresini okumak

MAC adresi 48 bittir ve altı onaltılık çiftle yazılır. İlk baytın son iki biti özel anlam taşır:

| Bit | 0 ise | 1 ise |
|---|---|---|
| En sağdaki (I/G) | tek bir cihaza | gruba veya herkese |
| Sağdan ikinci (U/L) | IEEE önekiyle, küresel | yerel olarak atanmış |

Küresel adreslerin başı, IEEE'nin üreticiye sattığı önektir. Bu önekten üretici tahmin edilebilir. Yerel bit 1 ise tahmin anlamsızdır: Sanal makineler ve ağ başına rastgele MAC kullanan telefonlar bu biti kurar.

MAC adresi değiştirilebilir. Bu yüzden MAC'e göre izin veren bir liste, yanlışlıkları önler ama kararlı birini durdurmaz. MAC bir kimlik kanıtı değildir.

Bu derste gördüğün \`00:00:5e:00:53:xx\` adresleri RFC 9542'de belgeler için ayrılmıştır.

### Anahtar nasıl öğrenir

**Ağ anahtarı** (switch) başlangıçta kimin nerede olduğunu bilmez. Bir çerçeve geldiğinde kaynak MAC'i ve girişi tablosuna yazar. Hedef tabloda varsa çerçeveyi yalnız o girişe, yoksa geldiği giriş dışındakilerin hepsine yollar. Kullanılmayan kayıtlar bir süre sonra silinir.

Yayın çerçevesi (\`ff:ff:ff:ff:ff:ff\`) her girişe gider. Yayının ulaştığı alana **yayın alanı** denir. **VLAN** aynı anahtarı birden çok yayın alanına böler; iki VLAN arasındaki trafik bir yönlendiriciden geçmek zorundadır ve orada denetlenebilir.

### ARP iletisi

ARP, EtherType \`0x0806\` ile doğrudan Ethernet üstünde taşınır. IP başlığı yoktur, bu yüzden yönlendiriciyi aşmaz. İleti beş temel bilgi içerir: işlem (1 istek, 2 yanıt), gönderenin MAC ve IP'si, hedefin MAC ve IP'si.

Bilgisayar, istekteki gönderen bilgisinden de öğrenebilir. Kimse sormadan yayınlanan ARP duyurusu da meşrudur: Bir makine yeni adresini duyurur veya yedek yönlendirici ağ geçidi görevini devralır. RFC 5227 ayrıca bir adresi kullanmadan önce "bu adresi kullanan var mı?" diye yoklamayı tanımlar.

### Komşu tablosunu okumak

Linux'ta tablo \`ip neigh\` ile görülür. Yaygın durumlar şunlardır:

- \`REACHABLE\`: yakın zamanda doğrulandı.
- \`STALE\`: geçerli sayılıyor, yeniden kullanılınca doğrulanacak.
- \`FAILED\`: yanıt alınamadı.
- \`PERMANENT\`: elle yazıldı, süresi dolmaz.

Kendi Linux bilgisayarında tabloyu şöyle okursun. Komut yalnız okur, bir ayarı değiştirmez. Yeni Android sürümleri uygulamaların bu tabloyu okumasını kısıtladığı için telefonda boş sonuç veya izin hatası alabilirsin.

\`\`\`
ip neigh show
192.0.2.1 dev eth0 lladdr 00:00:5e:00:53:01 REACHABLE
\`\`\``,Örnekler:`İlk örnek, 28 baytlık ham bir ARP iletisini çözer.

\`\`\`python calistir
import struct, ipaddress

ham = bytes.fromhex(
    "0001" "0800" "06" "04" "0002"
    "00005e005366" "c0000201"
    "00005e00530a" "c000020a")

donanim, protokol, mb, ib, islem = struct.unpack("!HHBBH", ham[:8])
g_mac, g_ip, h_mac, h_ip = struct.unpack("!6s4s6s4s", ham[8:28])

print("işlem :", {1: "istek", 2: "yanıt"}[islem])
print("iddia :", ipaddress.IPv4Address(g_ip), "bende,", g_mac.hex(":"))
print("alıcı :", ipaddress.IPv4Address(h_ip), h_mac.hex(":"))
\`\`\`
\`\`\`cikti
işlem : yanıt
iddia : 192.0.2.1 bende, 00:00:5e:00:53:66
alıcı : 192.0.2.10 00:00:5e:00:53:0a
\`\`\`

**Satır satır**

- İlk 8 bayt sabittir: donanım türü 1 (Ethernet), protokol \`0x0800\` (IPv4), adres boyları 6 ve 4, işlem 2.
- \`6s4s6s4s\` iki MAC-IP çiftini ayırır.
- "iddia" sözcüğünü bilerek seçtik. İletide imza, parola veya kanıt yoktur. 192.0.2.1 ağ geçidiyse ve gerçek MAC'i farklıysa bu ileti sahtedir.

İkinci örnek, bir anahtarın öğrenmesini canlandırır.

\`\`\`python calistir
tablo = {}

def ilet(giris, kaynak, hedef, girisler=(1, 2, 3, 4)):
    tablo[kaynak] = giris
    if hedef in tablo:
        return [tablo[hedef]]
    return [g for g in girisler if g != giris]

print("A->B", ilet(1, "A", "B"))
print("B->A", ilet(2, "B", "A"))
print("A->B", ilet(1, "A", "B"))
print("C, A'nın adresiyle:", ilet(4, "A", "B"))
print("B->A", ilet(2, "B", "A"), tablo)
\`\`\`
\`\`\`cikti
A->B [2, 3, 4]
B->A [1]
A->B [2]
C, A'nın adresiyle: [2]
B->A [4] {'A': 4, 'B': 2}
\`\`\`

**Satır satır**

- İlk çerçevede B bilinmez, bu yüzden 2, 3 ve 4 numaralı girişlere taşırılır.
- B yanıt verince yeri öğrenilir. Üçüncü çerçeve yalnız 2'ye gider.
- 4 numaralı girişteki cihaz A'nın MAC'ini kaynak olarak yazınca tablo sorgulamadan güncellenir. A'ya giden çerçeve artık 4'e gider.
- Bu yüzden iyi yönetilen ağlarda giriş başına kabul edilen MAC sayısı sınırlanır.`,"Sık yapılan hatalar":`- **Uzak IP'yi ARP tablosunda aramak.** Orada yalnız yerel komşular bulunur. Düzeltme: Uzak hedef için ağ geçidinin kaydına bak.
- **MAC adresini kimlik saymak.** Değiştirilebilir. Düzeltme: Ağa giriş için 802.1X gibi kimlik doğrulama kullan.
- **Her MAC değişimini saldırı saymak.** DHCP, cihaz değişimi ve yedek yönlendirici de aynı izi bırakır. Düzeltme: DHCP kaydı ve değişiklik takvimiyle karşılaştır.
- **Anahtarlı ağda kimse dinleyemez sanmak.** Sahte ARP trafiği başka girişe çekebilir. Düzeltme: Yerel ağda da şifreli protokol kullan.`,"Güvenlik döngüsü":`### Neden

ARP 1982'de, birbirine güvenen küçük ağlar için yazıldı. Gelen yanıtı doğrulamaz. Yerel ağa erişmiş bir cihaz kendini ağ geçidi gibi tanıtırsa komşularının trafiği ondan geçer. MITRE ATT&CK bu yöntemi T1557.002 olarak tanımlar. Şifrelenmemiş trafik okunabilir ve değiştirilebilir; yönlendirilmezse bağlantı kesilir.

### Tespit

Üç iz ara: ağ geçidinin MAC'i değişmiş, tek MAC birden çok IP için yanıt veriyor, kısa sürede çok sayıda istenmemiş ARP yanıtı geliyor. Ağ geçidinin doğru MAC'ini önceden kaydetmiş olman gerekir. Şüpheli MAC'in hangi girişte olduğunu anahtarın MAC tablosu gösterir. Uçta görülen ani sertifika uyarıları da destekleyici işarettir.

### Düzeltme

Şüpheli girişi yetkiliye haber vererek kapat veya ayrı bir VLAN'a al. Cihazı kapatmadan önce kanıt topla: anahtar tablosu, ARP kayıtları, saat. Etkilenen istemcilerin komşu kaydını yenile. Şifresiz protokollerle girilmiş parolaları değiştir.

### Önleme

Yönetilebilir anahtarda DHCP izlemeyi ve dinamik ARP denetimini aç, giriş başına MAC sayısını sınırla. Misafirleri, sunucuları ve kişisel cihazları ayrı VLAN'lara koy. Yerel ağ içinde bile TLS ve SSH kullan; böylece araya giren biri içeriği okuyamaz ve kendini sunucu gibi gösteremez.`,Özet:`- Çerçeve, hedef ve kaynak MAC'i, türü, yükü ve FCS'yi taşır.
- MAC'in ilk baytındaki iki bit, çoklu yayını ve yerel atamayı gösterir. MAC kimlik kanıtı değildir.
- Anahtar kaynak adresten öğrenir, bilmediğini taşırır.
- ARP yerel ağda "bu IP kimde?" diye sorar ve yanıtı doğrulamadan kabul eder.
- Ağ geçidinin MAC'ini kaydet, değişimi izle, anahtarda denetimi aç ve trafiği şifrele.`},y={id:e,baslik:t,sure:50,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};