var e=`3.1.1`,t=`OSI ve TCP/IP modelleri`,n=45,r=[`0.4.3`,`0.2.1`],i=[`OSI modelinin yedi katmanını TCP/IP'nin dört katmanıyla eşleyebilirsin`,`Bir iletinin hangi katmanda hangi başlığı aldığını sırayla açıklayabilirsin`,`Ham çerçeve baytlarından katmanları tek tek ayırabilirsin`,`Bir arızayı aşağıdan yukarıya doğru katman katman daraltabilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-J`,l=`ajan-inceleyici-11`,u=`2026-12-23`,d={tur:`akis`,baslik:`Bir web isteği aşağı inerken nasıl paketlenir`,adimlar:[{baslik:`Uygulama katmanı`,metin:`Tarayıcı isteği yazar. Bu aşamada adres veya kapı bilgisi taşıyan bir ağ başlığı yoktur.`,kod:`[GET /saatler ...]`},{baslik:`Taşıma katmanı`,metin:`TCP, kaynak ve hedef kapıyı, sıra numarasını ekler. Birime artık segment denir.`,kod:`[TCP 50012 > 80][GET /saatler ...]`},{baslik:`İnternet katmanı`,metin:`IP, kaynak ve hedef adresi ekler. Birime paket denir ve bu adresler uçtan uca aynı kalır.`,kod:`[IP 192.0.2.10 > 198.51.100.25][TCP][GET ...]`},{baslik:`Bağlantı katmanı`,metin:`Ethernet, yalnız bir sonraki durağın MAC adresini ekler. Birime çerçeve denir.`,kod:`[ETH > yönlendirici][IP][TCP][GET ...][FCS]`},{baslik:`İlk yönlendirici`,metin:`Çerçeveyi söker, IP hedefine bakar, TTL değerini düşürür ve paketi yeni bir çerçeveye koyar.`,kod:`[ETH > sonraki durak][IP ttl-1][TCP][GET ...][FCS]`}]},f=[{yonerge:"Bir çerçevenin Ethernet başlığındaki tür alanı `0x0800`. Çerçevenin içinde hangi protokol var?",ipucu:"`0x86DD` IPv6'dır, `0x0806` ARP'tır. Üçüncüsü en eski ve en yaygın olanı.",cevaplar:[`IPv4`,`IP`,`IP sürüm 4`,`ipv4 paketi`],aciklama:`Tür alanı (EtherType) bir üst katmanın kim olduğunu söyler. Alıcı bu sayıya bakıp kalan baytları IPv4 koduna verir.`},{yonerge:"O IPv4 başlığında protokol alanı `17`. Üst katman hangi protokol?",ipucu:`TCP'nin numarası 6, ICMP'ninki 1'dir.`,cevaplar:[`UDP`],aciklama:`IANA'nın protokol numaraları listesinde 17, UDP'dir. Her katman bir üsttekini böyle bir sayıyla gösterir.`},{yonerge:"UDP başlığında hedef kapı `53`. Uygulama katmanında büyük olasılıkla hangi hizmet var?",ipucu:`Adları adrese çeviren hizmet.`,cevaplar:[`DNS`,`dns hizmeti`,`alan adı sistemi`],aciklama:`53, DNS için kayıtlı kapıdır. "Büyük olasılıkla" diyoruz, çünkü kapı numarası bir uzlaşmadır; başka bir program da 53'ü kullanabilir.`},{yonerge:`Bağlantının MTU değeri 1500 bayt. IPv4 ve TCP başlıkları 20'şer bayt. Tek pakette en çok kaç bayt uygulama verisi taşınır?`,ipucu:`MTU, IP paketinin tamamını sınırlar. Ethernet başlığı bu sayıya girmez.`,cevaplar:[`1460`,`1460 bayt`],aciklama:`1500 - 20 - 20 = 1460. TCP bu değere MSS der.`}],p={dil:`python`,yonerge:'`katmanlar(cerceve)` işlevi ham bir Ethernet çerçevesi alır ve üç ögeli bir demet döndürür: `(ağ, taşıma, hedef_kapı)`. IPv4 içindeki TCP için `("IPv4", "TCP", 443)` gibi. IPv4 başlığının uzunluğu her zaman 20 bayt değildir; ilk baytın alt 4 biti uzunluğu 32 bitlik sözcük olarak verir. IPv4 olmayan çerçevede `("diğer", None, None)`, TCP/UDP olmayan pakette `("IPv4", "diğer", None)` döndür. Başlangıç kodu başlığı hep 20 bayt sayıyor ve UDP\'yi tanımıyor.',baslangic:`import struct

def katmanlar(cerceve):
    tur = struct.unpack("!H", cerceve[12:14])[0]
    if tur != 0x0800:
        return ("diğer", None, None)
    ip = cerceve[14:]
    tcp = ip[20:]
    hedef = struct.unpack("!H", tcp[2:4])[0]
    return ("IPv4", "TCP", hedef)

eth = bytes.fromhex("00005e005301" "00005e005302" "0800")
ip = bytes([0x45]) + bytes(8) + bytes([6]) + bytes(10)
print(katmanlar(eth + ip + struct.pack("!HH", 50012, 443)))`,cozum:`import struct

def katmanlar(cerceve):
    tur = struct.unpack("!H", cerceve[12:14])[0]
    if tur != 0x0800:
        return ("diğer", None, None)
    ip = cerceve[14:]
    uzunluk = (ip[0] & 0x0F) * 4
    ad = {6: "TCP", 17: "UDP"}.get(ip[9])
    if ad is None:
        return ("IPv4", "diğer", None)
    tasima = ip[uzunluk:]
    hedef = struct.unpack("!H", tasima[2:4])[0]
    return ("IPv4", ad, hedef)

eth = bytes.fromhex("00005e005301" "00005e005302" "0800")
ip = bytes([0x45]) + bytes(8) + bytes([6]) + bytes(10)
print(katmanlar(eth + ip + struct.pack("!HH", 50012, 443)))`,sinama:`import struct as _s
def _c(proto, kapi, ek=0, tur=0x0800):
    ip = bytes([0x45 + ek]) + bytes(8) + bytes([proto]) + bytes(10) + b"\\x01\\x01\\x01\\x01" * ek
    return bytes(12) + _s.pack("!H", tur) + ip + _s.pack("!HH", 40000, kapi) + bytes(16)
for ad, c, b in [
    ("TCP 443", _c(6, 443), ("IPv4", "TCP", 443)),
    ("UDP 53", _c(17, 53), ("IPv4", "UDP", 53)),
    ("seçenekli başlık (24 bayt)", _c(6, 22, 1), ("IPv4", "TCP", 22)),
    ("seçenekli UDP (32 bayt)", _c(17, 123, 3), ("IPv4", "UDP", 123)),
    ("ICMP", _c(1, 0), ("IPv4", "diğer", None)),
    ("ARP", _c(6, 80, 0, 0x0806), ("diğer", None, None)),
]:
    g = katmanlar(c)
    assert g == b, f"{ad}: {b} bekleniyordu, {g} geldi."`,ipuclari:["`ip[0] & 0x0F` alt dört biti verir. Sonuç 4 baytlık sözcük sayısıdır, bayt sayısı değil.",`Protokol numarası IPv4 başlığının 9. baytındadır. Bir sözlükle 6'yı TCP'ye, 17'yi UDP'ye çevir; sözlükte yoksa erken dön.`,"Hedef kapı hem TCP'de hem UDP'de 2. ve 3. bayttadır. `tasima = ip[(ip[0] & 0x0F) * 4:]` satırından sonra ortak kod yeter."],aciklama:`Her katman bir üsttekinin türünü ve nerede başladığını söyler. Uzunluğu sabit saymak, seçenek taşıyan paketlerde seçenek baytlarını kapı numarası sanmana yol açar. Ağ süzgeçlerinde bu tür bir hata, paketin yanlış değerlendirilmesi demektir.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Bir yönlendirici (router), paketi nereye göndereceğine hangi bilgiye bakarak karar verir?`,secenekler:[{metin:`HTTP isteğindeki yola`,aciklama:`Yol uygulama katmanındadır. Yönlendiricinin olağan işi oraya kadar bakmayı gerektirmez.`},{metin:`Hedef kapı numarasına`,aciklama:`Kapı, varılan makinedeki programı seçer. Güvenlik duvarı bakabilir ama yol seçimi buna dayanmaz.`},{metin:`Hedef IP adresine`,dogru:!0,aciklama:`Yönlendirme internet katmanının işidir. Yönlendirme tablosunda hedef adrese uyan satır aranır.`},{metin:`Kaynak MAC adresine`,aciklama:`MAC adresi yalnız o yerel bağlantıda geçerlidir ve her durakta yenilenir.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Bağlantı katmanında taşınan veri birimine ne denir? (tek sözcük)`,cevaplar:[`çerçeve`,`frame`,`çerçeve (frame)`],aciklama:`Bağlantı katmanında çerçeve, internet katmanında paket, TCP'de segment, UDP'de datagram denir.`},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:`192.0.2.10'dan 198.51.100.25'e giden bir paket üç yönlendiriciden geçiyor ve yolda NAT yok. Yol boyunca hangisi değişmez?`,secenekler:[{metin:`IP kaynak ve hedef adresleri`,dogru:!0,aciklama:`Bu adresler uçtan uca geçerlidir. NAT olsaydı kaynak veya hedef değişebilirdi.`},{metin:`Ethernet kaynak ve hedef adresleri`,aciklama:`Her durakta çerçeve sökülür ve yeni bir çerçeve yazılır.`},{metin:`IP başlığındaki TTL`,aciklama:`Her yönlendirici TTL'yi en az bir azaltır.`},{metin:`IPv4 başlık sağlama toplamı`,aciklama:`TTL değiştiği için toplam da her durakta güncellenir.`}]},{id:`s4`,zorluk:`orta`,tur:`log`,soru:`Bir kullanıcı siteye ulaşamıyor. Çıktılara göre sorunu ilk olarak hangi katmanda aramalısın?`,metin:`$ ip link show eth0         -> state UP
$ ping -c 2 192.0.2.1       -> 2 received        (ağ geçidi)
$ ping -c 2 198.51.100.25   -> 2 received        (web sunucusu)
$ nc -vz 198.51.100.25 443  -> Connection refused`,secenekler:[{metin:`Bağlantı katmanı: kablo veya Wi-Fi`,aciklama:`Arayüz açık ve ağ geçidi yanıt veriyor. Bu katman çalışıyor.`},{metin:`İnternet katmanı: yönlendirme`,aciklama:`Sunucunun IP adresine gidiş ve dönüş tamam.`},{metin:`Taşıma katmanı ve üstü: 443'te dinleyen yok`,dogru:!0,aciklama:`"Refused" yanıtı makineye ulaşıldığını, ama o kapıda bağlantı kabul eden bir program bulunmadığını düşündürür. Hizmetin çalışıp çalışmadığına bakılır.`}]},{id:`s5`,zorluk:`zor`,tur:`hata`,soru:`Bu açıklamadaki hatalı cümle hangisi?`,metin:`1. TLS, OSI'de tek bir katmana tam oturmaz; TCP'nin üstünde, HTTP'nin altında çalışır.
2. Ağ anahtarı (switch), olağan durumda çerçeveyi MAC adresine göre iletir.
3. TCP/IP modelinde sunum ve oturum katmanları ayrı ayrı tanımlanmıştır.
4. ARP, IP adresini yerel ağdaki MAC adresine bağlar.`,secenekler:[{metin:`1. cümle`,aciklama:`Doğrudur. Modeller gerçeği sadeleştirir; TLS bunun en bilinen örneğidir.`},{metin:`2. cümle`,aciklama:`Doğrudur. Bağlantı katmanı anahtarı IP'ye bakmak zorunda değildir.`},{metin:`3. cümle`,dogru:!0,aciklama:`RFC 1122 dört katman tanımlar: uygulama, taşıma, internet, bağlantı. Sunum ve oturum işleri uygulama katmanının içinde kalır.`},{metin:`4. cümle`,aciklama:`Doğrudur. Ayrıntısını sonraki derste göreceksin.`}]},{id:`s6`,zorluk:`zor`,tur:`kod`,soru:`Başlık yükünü hesapla.`,dil:`python`,yonerge:"`verim(veri)` işlevi, `veri` baytlık uygulama verisini tek bir TCP/IPv4/Ethernet çerçevesinde gönderirken gerçek verinin çerçeve içindeki yüzdesini virgülden sonra bir basamağa yuvarlayıp döndürmeli. Başlıklar: Ethernet 14, FCS 4, IPv4 20, TCP 20 bayt. Ethernet yükü (IP paketi) en az 46 bayt olmalıdır; kısaysa dolgu eklenir. Dolgu hesabı eksik.",baslangic:`def verim(veri):
    ip = 20 + 20 + veri
    return round(100 * veri / (14 + ip + 4), 1)

print(verim(1), verim(1460))`,cozum:`def verim(veri):
    ip = max(46, 20 + 20 + veri)
    return round(100 * veri / (14 + ip + 4), 1)

print(verim(1), verim(1460))`,sinama:`for v, b in [(1, 1.6), (3, 4.7), (6, 9.4), (100, 63.3), (1460, 96.2)]:
    g = verim(v)
    assert g == b, f"{v} bayt için %{b} bekleniyordu, %{g} geldi."`,ipuclari:[`Dolgu yalnız IP paketi 46 bayttan kısaysa eklenir. İki sayıdan büyük olanı seçen bir işlev var.`,"`ip = max(46, 40 + veri)`"],aciklama:`Tek tuş vuruşu gönderen bir uzak terminal bağlantısında çerçevenin neredeyse tamamı başlıktır. Büyük aktarımlarda yük yüzde 96'ya çıkar.`}],h=[{on:`TCP/IP modelinin dört katmanı nedir?`,arka:`Uygulama, taşıma, internet, bağlantı (RFC 1122).`},{on:`OSI'nin 5, 6 ve 7. katmanları TCP/IP'de nereye düşer?`,arka:`Hepsi uygulama katmanına.`},{on:`Kapsülleme nedir?`,arka:`Her katmanın, üstten gelen veriye kendi başlığını ekleyip bir alta vermesi.`},{on:`Yönlendiricide sökülen ve yenilenen başlık hangisidir?`,arka:`Bağlantı katmanı başlığı. IP başlığı kalır, yalnız TTL gibi alanları değişir.`},{on:`MTU 1500 iken IPv4 üstünde TCP MSS kaçtır?`,arka:`1460 bayt: 1500 - 20 (IPv4) - 20 (TCP).`}],g=[{terim:`Kapsülleme`,en:`encapsulation`,tanim:`Üst katman verisinin alt katmanın başlığıyla sarılması.`},{terim:`Çerçeve`,en:`frame`,tanim:`Bağlantı katmanının veri birimi.`},{terim:`Segment`,en:`segment`,tanim:`TCP'nin veri birimi.`},{terim:`MTU`,en:`Maximum Transmission Unit`,tanim:`Bir bağlantının tek seferde taşıyabildiği en büyük IP paketi.`},{terim:`EtherType`,en:`EtherType`,tanim:`Ethernet çerçevesinin içindeki protokolü belirten 16 bitlik sayı.`}],_=[{ad:`RFC 1122: İnternet makineleri için gereksinimler (katmanlar)`,url:`https://www.rfc-editor.org/rfc/rfc1122.html`},{ad:`RFC 791: Internet Protocol`,url:`https://www.rfc-editor.org/rfc/rfc791.html`},{ad:`RFC 9293: TCP`,url:`https://www.rfc-editor.org/rfc/rfc9293.html`},{ad:`IANA: Protokol numaraları`,url:`https://www.iana.org/assignments/protocol-numbers/protocol-numbers.xhtml`},{ad:`RFC 9542: IEEE 802 parametreleri ve belge değerleri`,url:`https://www.rfc-editor.org/rfc/rfc9542.html`}],v={Sezgi:`Yurt dışındaki bir arkadaşına mektup yazıyorsun. Mektubu zarfa koyup üstüne onun adresini yazıyorsun. Postane zarfı bir çuvala atıyor; çuvalın etiketinde yalnız sıradaki aktarma merkezi yazılı. Merkezde çuval açılıyor, zarf başka bir çuvala giriyor. Zarfın üstündeki adres yol boyunca aynı kalıyor, çuval ise her durakta değişiyor.

Ağda da veri böyle sarılır. İçteki mektup uygulamanın yazdığı istektir. Zarf IP paketidir ve son hedefi taşır. Çuval Ethernet çerçevesidir ve yalnız sıradaki durağı bilir. Her görevli kendi etiketine bakar, içeriğe karışmaz. Bu iş bölümü sayesinde Wi-Fi yerine kablo kullanınca tarayıcıyı değiştirmen gerekmez.

Benzetmenin sınırı: Postacı mektubu açmaz. Ağdaki bir ara cihaz ise şifrelenmemiş içeriği okuyabilir. Ayrıca tek bir web sayfası tek zarf değildir; yüzlerce küçük pakete bölünür ve bunlar farklı yollardan gidebilir.`,"Teknik anlatım":`Bir web sayfasının hangi adımlarla açıldığını daha önce gördün. Şimdi aynı olaya dikey bakıyoruz: aynı anda hangi katman ne yapıyor?

### İki model, bir gerçek

**OSI modeli** yedi katmanlı bir başvuru modelidir. **TCP/IP modeli** internetin gerçekten kullandığı protokolleri dört katmanda toplar ve RFC 1122'de tanımlanır.

| OSI | TCP/IP | Birim | Adres | Örnek |
|---|---|---|---|---|
| 7 Uygulama, 6 Sunum, 5 Oturum | Uygulama | ileti | ad, URL | HTTP, DNS, SSH |
| 4 Taşıma | Taşıma | segment, datagram | kapı | TCP, UDP |
| 3 Ağ | İnternet | paket | IP adresi | IPv4, IPv6, ICMP |
| 2 Veri bağlantısı, 1 Fiziksel | Bağlantı | çerçeve, bit | MAC adresi | Ethernet, Wi-Fi |

Günlük konuşmada OSI numaraları yaşar. "Katman 2 anahtar", "katman 4 yük dengeleyici" veya "katman 7 güvenlik duvarı" dendiğinde, cihazın hangi başlığa kadar baktığı anlatılır.

Modeller doğa yasası değildir. TLS taşıma katmanının üstünde, uygulamanın altında çalışır. ARP, bağlantı ile internet katmanı arasındadır. "Bu kaçıncı katman?" tartışmasından çok, "bu protokol hangi bilgiyi görür?" sorusu işine yarar.

### Kapsülleme

Gönderen tarafta veri aşağı iner ve her katman öne kendi başlığını koyar. Buna **kapsülleme** (encapsulation) denir. Alan tarafta sıra terstir: her katman kendi başlığını okur, söker ve kalanı yukarı verir.

\`\`\`
Ethernet 14 | IPv4 20 | TCP 20 | uygulama verisi | FCS 4
            |<------- en çok MTU = 1500 -------->|
\`\`\`

Peki alıcı, kalan baytların ne olduğunu nereden bilir? Her başlıkta bir üst katmanı gösteren bir sayı vardır:

- Ethernet'te **EtherType**: \`0x0800\` IPv4, \`0x86DD\` IPv6, \`0x0806\` ARP.
- IPv4'te **protokol**: 1 ICMP, 6 TCP, 17 UDP.
- TCP ve UDP'de **hedef kapı**: 53 DNS, 80 HTTP, 443 HTTPS.

İlk ikisi kesindir. Kapı numarası ise yalnız uzlaşmadır. 443'e bağlanan bir programın HTTPS konuştuğunun garantisi yoktur; bu, günlük incelerken önemli bir ayrımdır.

### Uçtan uca ve duraktan durağa

IP ve taşıma başlıkları iki uç arasında anlam taşır. Bağlantı başlığı ise yalnız komşu iki cihaz arasındadır. Yönlendirici gelen çerçeveyi söker, IP hedefine bakar, TTL'yi azaltır ve paketi yeni bir çerçeveyle yollar.

Bunun pratik bir sonucu var: Uzaktaki bir sunucunun günlüğünde senin MAC adresin görünmez. Orada görünen IP de NAT varsa evindeki yönlendiricinin adresidir.

### Boyut sınırları

Bir bağlantının taşıyabildiği en büyük IP paketine **MTU** denir. Ethernet'te yaygın değer 1500 bayttır. 20 bayt IPv4 ve 20 bayt TCP başlığı çıkınca veriye 1460 bayt kalır; TCP buna **MSS** der. VPN gibi tüneller araya bir başlık daha ekler ve bu alan daralır. "Küçük sayfalar açılıyor, büyük dosyalar donuyor" yakınmasının altında bazen bu yatar.

### Katmanla arıza aramak

Aşağıdan yukarı çıkarken her adım tek bir soruya yanıt verir:

1. Bağlantı: Arayüz açık mı, ağ geçidinin MAC adresi biliniyor mu?
2. İnternet: IP adresim, maskem, ağ geçidim doğru mu? Hedefe paket gidip dönüyor mu?
3. Taşıma: Hedef kapıda bağlantı kabul ediliyor mu?
4. Uygulama: Ad çözülüyor mu, sertifika geçerli mi, sunucu ne yanıt veriyor?

Bir katman çalışıyorsa altındakiler de çalışıyordur. Bu yüzden ortadan başlamak çoğu zaman hızlıdır: \`ping\` yanıt verirse alttaki iki katmanı elemiş olursun. Tersi kesin değildir; yanıtsız \`ping\`, yalnız ICMP'nin süzüldüğünü de gösterebilir.`,Örnekler:`İlk örnek, bir isteği katman katman sarar ve boyutun nasıl büyüdüğünü gösterir. Hiçbir şey ağa gönderilmez.

\`\`\`python calistir
import struct

istek = b"GET /saatler HTTP/1.1\\r\\nHost: www.dusmarti.lab\\r\\n\\r\\n"
tcp = struct.pack("!HHIIBBHHH", 50012, 80, 1000, 2000, 5 << 4, 0x18, 64240, 0, 0)
ip = struct.pack("!BBHHHBBH4s4s", 0x45, 0, 20 + len(tcp) + len(istek), 1, 0x4000,
                 64, 6, 0, bytes([192, 0, 2, 10]), bytes([198, 51, 100, 25]))
eth = bytes.fromhex("00005e005301") + bytes.fromhex("00005e00530a") + struct.pack("!H", 0x0800)

birim = istek
print("uygulama", len(birim))
for ad, baslik in [("taşıma", tcp), ("internet", ip), ("bağlantı", eth)]:
    birim = baslik + birim
    print(ad, len(birim))
\`\`\`
\`\`\`cikti
uygulama 49
taşıma 69
internet 89
bağlantı 103
\`\`\`

**Satır satır**

- \`struct.pack\` sayıları ağda kullanılan bayt sırasına (\`!\`, büyük uçlu) dizer. \`H\` 2, \`I\` 4, \`B\` 1 bayttır.
- \`5 << 4\` TCP başlığının 5 sözcük, yani 20 bayt olduğunu söyler. \`0x18\` ACK ve PSH bayraklarıdır.
- \`0x45\` iki bilgi taşır: sürüm 4 ve 5 sözcüklük başlık. Sondaki \`6\` "içimde TCP var" demektir.
- Sağlama toplamları burada 0 bırakıldı. Gerçek ağ yığını veya ağ kartı bunları hesaplar.
- Döngüde her başlık öne eklenir. Dört baytlık FCS'yi ağ kartı en sona koyar, bu yüzden listede yoktur.

İkinci örnek yolu tersinden yürür: Elimizde yalnız baytlar var.

\`\`\`python calistir
import struct

ham = bytes.fromhex(
    "00005e00530100005e00530a0800"
    "4500001d00010000401100000a000005c0000235"
    "d431003500090000" "41")

hedef_mac, kaynak_mac, tur = struct.unpack("!6s6sH", ham[:14])
ip = ham[14:]
ip_uzunluk = (ip[0] & 0x0F) * 4
udp = ip[ip_uzunluk:]
kaynak, hedef, boy, _ = struct.unpack("!HHHH", udp[:8])

print("çerçeve :", hedef_mac.hex(":"), hex(tur))
print("paket   :", ".".join(map(str, ip[12:16])), "->", ".".join(map(str, ip[16:20])), "protokol", ip[9])
print("datagram:", kaynak, "->", hedef, "boy", boy)
print("veri    :", udp[8:boy])
\`\`\`
\`\`\`cikti
çerçeve : 00:00:5e:00:53:01 0x800
paket   : 10.0.0.5 -> 192.0.2.53 protokol 17
datagram: 54321 -> 53 boy 9
veri    : b'A'
\`\`\`

**Satır satır**

- İlk 14 bayt her zaman Ethernet başlığıdır. Tür \`0x800\` çıktığı için kalanı IPv4 olarak okuruz.
- \`ip[0] & 0x0F\` başlık uzunluğunu verir. Değeri 20 kabul etmek yerine paketten okuruz.
- 9. bayt 17, yani UDP'dir. UDP başlığı 8 bayttır ve boy alanı başlığı da sayar: 8 + 1 = 9.
- Her satır bir katmanın görebildiği bilgidir. Anahtar ilk satırla, yönlendirici ikinciyle yetinir.`,"Sık yapılan hatalar":`- **Katmanları ayrı cihazlar sanmak.** Aynı bilgisayarda hepsi birden çalışır. Düzeltme: Katmanı cihaz değil, bakılan başlık olarak düşün.
- **"Ping yok, demek ki sunucu kapalı" demek.** ICMP süzülmüş olabilir. Düzeltme: Hizmetin kendi kapısını da dene.
- **Kapı numarasını protokol kanıtı saymak.** 443'te her şey dinleyebilir. Düzeltme: Trafiğin içeriğine veya dinleyen sürece bak.
- **IP başlığını hep 20 bayt almak.** Seçenek alanı varsa üst katman yanlış yerden okunur. Düzeltme: Uzunluğu başlıktan hesapla.
- **MTU'ya Ethernet başlığını katmak.** MTU yalnız IP paketini sınırlar. Düzeltme: 1500'den IP ve taşıma başlıklarını çıkar, 14 baytı karıştırma.`,Özet:`- OSI yedi, TCP/IP dört katmandır; numaralar OSI'den, protokoller TCP/IP'den gelir.
- Veri inerken sarılır, çıkarken soyulur. Her başlık bir üsttekinin türünü söyler.
- IP adresi uçtan uca, MAC adresi duraktan durağa geçerlidir.
- MTU 1500 ise IPv4 üstünde TCP verisi en çok 1460 bayttır.
- Arızayı katmanlara böl ve her adımda tek bir soruyu yanıtla.`},y={id:e,baslik:t,sure:45,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};