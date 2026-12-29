var e=`3.2.2`,t=`DHCP ve NAT`,n=50,r=[`3.1.2`,`3.1.3`,`3.1.6`],i=[`DHCP'nin dört adımını ve kira yenileme zamanlarını açıklayabilirsin`,`Bir NAT tablosunda giden ve gelen paketin izini sürebilirsin`,`169.254 ile başlayan bir adresin ne anlattığını yorumlayabilirsin`,`Yetkisiz DHCP sunucusunu günlükten bulup engelleyebilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-J`,l=`ajan-inceleyici-11`,u=`2026-12-23`,d={tur:`akis`,baslik:`Ağa yeni takılan bir cihaz`,adimlar:[{baslik:`Keşif (DISCOVER)`,metin:`Cihazın adresi yoktur. Herkese "burada adres dağıtan var mı?" diye yayın yapar.`,kod:`0.0.0.0:68 -> 255.255.255.255:67`},{baslik:`Teklif (OFFER)`,metin:`Sunucu bir adres önerir. Birden çok sunucu varsa birden çok teklif gelebilir.`,kod:`192.0.2.77/24  geçit .1  dns .53  kira 3600 s`},{baslik:`İstek (REQUEST)`,metin:`Cihaz tek bir teklifi seçer ve bunu yine yayınla duyurur. Seçilmeyen sunucular önerdikleri adresi geri alır.`,kod:`sunucu 192.0.2.1, istenen 192.0.2.77`},{baslik:`Onay (ACK)`,metin:`Sunucu kirayı başlatır. Cihaz adresi kullanmadan önce çakışma olup olmadığını denetler.`,kod:`192.0.2.77 kiralandı`},{baslik:`NAT ile dışarı`,metin:`Yönlendirici, cihazın adres ve kapısını kendi genel adresindeki bir kapıya çevirir ve satırı tablosuna yazar.`,kod:`192.0.2.77:50012 <-> 203.0.113.8:61001`}]},f=[{yonerge:"Bilgisayarın adresi `169.254.31.7`. DHCP'den adres almış mı? (evet/hayır)",ipucu:`169.254.0.0/16 bağlantı yerel bloktur.`,cevaplar:[`hayır`,`almamış`,`alamamış`],aciklama:`Cihaz yanıt alamayınca kendine bağlantı yerel bir adres vermiş. Kabloyu, VLAN'ı ve DHCP hizmetini denetle.`},{yonerge:`Kira süresi 8 saat. İstemci varsayılan ayarda kaçıncı saatte yenilemeyi dener?`,ipucu:`İlk deneme kiranın yarısında yapılır (T1).`,cevaplar:[`4`,`4. saat`,`dördüncü`,`4 saat`],aciklama:`T1 kiranın 0,5'i, T2 0,875'idir. 4. saatte kendi sunucusuna, yanıt alamazsa 7. saatte herkese sorar.`},{yonerge:`İki bilgisayar da kaynak kapı 50000 ile aynı siteye bağlanıyor. NAT cihazı yanıtları neyle ayırır?`,ipucu:`Genel adres aynı. Geriye dış tarafta değiştirilebilen tek alan kalıyor.`,cevaplar:[`kapı`,`kapı numarası`,`dış kapı`,`dış kapı numarası`,`port`,`port numarası`],aciklama:`Her bağlantıya ayrı bir dış kapı verilir. Bu yöntemin adı kapı çevirili NAT'tır (NAPT).`},{yonerge:"Yönlendiricinin dış arayüzünde `100.72.4.9` görüyorsun. Bu adres internetten ulaşılabilir bir genel adres mi? (evet/hayır)",ipucu:`100.64.0.0/10 bloğu RFC 6598 ile ayrılmıştır.`,cevaplar:[`hayır`,`değil`],aciklama:`Sağlayıcı da NAT yapıyor. Kendi yönlendiricinde kapı yönlendirmek yetmez, çünkü dıştaki NAT'ı sen yönetmiyorsun.`}],p={dil:`python`,yonerge:"`Nat` sınıfını tamamla. `disari(ic, hedef, simdi)` iç uç `(ip, kapi)` için dış kapı döndürür. Aynı iç uç yeniden gelirse aynı kapıyı verir; yeni uca 61000'den başlayarak sıradaki kapıyı verir. `iceri(dis_kapi, kaynak, simdi)` paketi iç uca çevirir; eşleme yoksa, son çıkıştan bu yana 120 saniye veya daha çok geçtiyse ya da iç uç o `kaynak` ile hiç konuşmadıysa `None` döndürür. Süresi dolan uç yeniden çıkarsa yeni kapı alır.",baslangic:`class Nat:
    SURE = 120

    def __init__(self):
        self.sonraki = 61000
        self.tablo = {}

    def disari(self, ic, hedef, simdi):
        kapi = self.sonraki
        self.sonraki += 1
        self.tablo[kapi] = ic
        return kapi

    def iceri(self, dis_kapi, kaynak, simdi):
        return self.tablo.get(dis_kapi)

n = Nat()
web = ("198.51.100.25", 443)
k = n.disari(("192.0.2.77", 50000), web, 0)
print(k, n.iceri(k, web, 5), n.iceri(k, ("203.0.113.66", 443), 6))`,cozum:`class Nat:
    SURE = 120

    def __init__(self):
        self.sonraki = 61000
        self.tablo = {}

    def disari(self, ic, hedef, simdi):
        for kapi, e in self.tablo.items():
            if e["ic"] == ic and simdi - e["son"] < self.SURE:
                e["son"] = simdi
                e["hedefler"].add(hedef)
                return kapi
        kapi = self.sonraki
        self.sonraki += 1
        self.tablo[kapi] = {"ic": ic, "son": simdi, "hedefler": {hedef}}
        return kapi

    def iceri(self, dis_kapi, kaynak, simdi):
        e = self.tablo.get(dis_kapi)
        if not e or simdi - e["son"] >= self.SURE or kaynak not in e["hedefler"]:
            return None
        return e["ic"]

n = Nat()
web = ("198.51.100.25", 443)
k = n.disari(("192.0.2.77", 50000), web, 0)
print(k, n.iceri(k, web, 5), n.iceri(k, ("203.0.113.66", 443), 6))`,sinama:`_n = Nat()
_w, _d, _x = ("198.51.100.25", 443), ("198.51.100.53", 53), ("203.0.113.66", 443)
_a, _b = ("192.0.2.77", 50000), ("192.0.2.78", 50000)
assert _n.disari(_a, _w, 0) == 61000, "İlk bağlantı 61000 kapısını almalı."
assert _n.disari(_b, _w, 1) == 61001, "Aynı iç kapıyı kullanan ikinci makine ayrı dış kapı almalı."
assert _n.disari(_a, _d, 10) == 61000, "Aynı iç uç, başka hedefe giderken aynı dış kapıyı korumalı."
assert _n.iceri(61000, _w, 20) == _a, "Konuşulan hedefin yanıtı iç uca ulaşmalı."
assert _n.iceri(61001, _w, 20) == _b, "Yanıt doğru makineye gitmeli."
assert _n.iceri(61000, _x, 20) is None, "Hiç konuşulmamış kaynaktan gelen paket geçmemeli."
assert _n.iceri(61005, _w, 20) is None, "Eşlemesi olmayan kapı None döndürmeli."
assert _n.iceri(61001, _w, 121) is None, "120 saniye sessizlikten sonra eşleme ölmeli."
assert _n.disari(_b, _w, 200) == 61002, "Süresi dolan uç yeni dış kapı almalı."`,ipuclari:[`Tablodaki her kapı için üç bilgi gerekir: iç uç, son çıkış zamanı ve konuşulan hedefler kümesi. Bir sözlük içinde sözlük kullanabilirsin.`,"`disari` önce tabloda aynı iç ucu ara. Bulursan ve süresi dolmadıysa `son` değerini güncelle, hedefi kümeye ekle, aynı kapıyı döndür.",'`iceri` içinde üç ret koşulunu tek satırda sına: `if not e or simdi - e["son"] >= self.SURE or kaynak not in e["hedefler"]: return None`'],aciklama:`İçeri süzmeyi yapan, çeviri değil "bu kaynakla konuştun mu?" sorusudur. NAT cihazlarının bu denetimi ne kadar sıkı yaptığı değişir; bazıları eşleme varsa herkesten gelen paketi içeri alır. Bu yüzden güvenliği NAT'a değil, durum tutan güvenlik duvarı kuralına dayandır.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`DHCP adımlarının doğru sırası hangisidir?`,secenekler:[{metin:`İstek, onay, keşif, teklif`,aciklama:`Cihaz sunucuyu tanımadan belirli bir teklifi isteyemez.`},{metin:`Teklif, keşif, onay, istek`,aciklama:`Sunucu sorulmadan teklif göndermez.`},{metin:`Keşif, teklif, istek, onay`,dogru:!0,aciklama:`DISCOVER, OFFER, REQUEST, ACK. İlk harflerinden DORA diye anılır.`},{metin:`Keşif, onay, teklif, istek`,aciklama:`Onay, seçilen adres istendikten sonra verilir.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`DHCP sunucusu IPv4'te hangi UDP kapısını dinler?`,cevaplar:[`67`,`UDP 67`,`67/udp`],aciklama:`Sunucu 67, istemci 68 kullanır. DHCPv6'da kapılar 547 ve 546'dır.`},{id:`s3`,zorluk:`orta`,tur:`log`,soru:`Bir istemcinin aldığı teklifler aşağıda. Onaylı sunucu 192.0.2.1'dir. En acil bulgu hangisi?`,metin:`09:14:02.110  OFFER  sunucu=192.0.2.250  ip=192.0.2.180  gecit=192.0.2.250  dns=192.0.2.250
09:14:02.340  OFFER  sunucu=192.0.2.1    ip=192.0.2.77   gecit=192.0.2.1    dns=192.0.2.53
09:14:02.341  REQUEST sunucu=192.0.2.250 ip=192.0.2.180`,secenekler:[{metin:`İki sunucunun farklı adres önermesi`,aciklama:`Birden çok onaylı sunucu varken farklı adres önerilmesi olağandır.`},{metin:`Onaysız sunucu kendini hem geçit hem DNS olarak dağıtıyor`,dogru:!0,aciklama:`İstemci onu seçmiş; bütün trafiği ve ad soruları artık ondan geçer. Yanlış takılmış bir ev yönlendiricisi de aynı izi bırakır, ama ikisinde de hemen ayrılmalıdır.`},{metin:`Onaylı sunucunun 230 milisaniye geç yanıt vermesi`,aciklama:`Gecikme tek başına sorun değildir. İstemcinin ilk gelen teklifi seçmesine yol açması ise önemlidir.`}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:`NAT'ın bir güvenlik duvarının yerini tutmamasının nedeni nedir?`,secenekler:[{metin:`NAT bağlantıları şifrelemediği için`,aciklama:`Güvenlik duvarı da şifrelemez. Aradaki fark bu değildir.`},{metin:`NAT yalnız UDP trafiğinde çalıştığı için`,aciklama:`TCP, UDP ve ICMP yankısı da çevrilir.`},{metin:`Amacı adres çevirmek, izin politikası uygulamak değil`,dogru:!0,aciklama:`İstenmeyen gelen bağlantının düşmesi bir yan etkidir. Dışarı çıkanı süzmez, yönlendirilen kapıyı korumaz ve IPv6'da hiç bulunmayabilir.`}]},{id:`s5`,zorluk:`orta`,tur:`kod`,soru:`Yetkisiz DHCP sunucusunu sorguyla bul.`,dil:`sql`,yonerge:"`dhcp` tablosunda sunucu yanıtları, `onayli` tablosunda izinli sunucular var. Onaylı olmayan her sunucu için `sunucu` ve etkilediği **farklı** istemci sayısını (`istemci`) getir. Yalnız `ACK` iletilerini say.",kurulum:`CREATE TABLE onayli (sunucu TEXT);
INSERT INTO onayli VALUES ('192.0.2.1'), ('192.0.2.2');
CREATE TABLE dhcp (zaman INTEGER, sunucu TEXT, ileti TEXT, mac TEXT);
INSERT INTO dhcp VALUES
 (10,'192.0.2.1','ACK','00:00:5e:00:53:10'), (12,'192.0.2.250','OFFER','00:00:5e:00:53:11'),
 (13,'192.0.2.250','ACK','00:00:5e:00:53:11'), (40,'192.0.2.250','ACK','00:00:5e:00:53:11'),
 (44,'192.0.2.250','ACK','00:00:5e:00:53:12'), (50,'192.0.2.2','ACK','00:00:5e:00:53:13'),
 (61,'192.0.2.99','OFFER','00:00:5e:00:53:14');`,baslangic:`SELECT sunucu, COUNT(*) AS istemci
FROM dhcp
GROUP BY sunucu;`,cozum:`SELECT sunucu, COUNT(DISTINCT mac) AS istemci
FROM dhcp
WHERE ileti = 'ACK' AND sunucu NOT IN (SELECT sunucu FROM onayli)
GROUP BY sunucu;`,ipuclari:["İki süzgeç gerekiyor: ileti türü ve onaylı listede bulunmama. İkincisi için `NOT IN (SELECT ...)` kullan.","Aynı istemci iki kez onay almış. `COUNT(DISTINCT mac)` onu bir kez sayar."],aciklama:`OFFER göndermiş ama seçilmemiş sunucu (192.0.2.99) bu sonuçta yok. O da araştırılmalıdır; bu sorgu yalnız gerçekten etkilenen istemcileri sayar.`},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`Bir ziyaretçi ağında 200 cihaz için /24 blok ve 24 saatlik kira var. Gün boyunca 600 farklı telefon gelip gidiyor. Öğleden sonra yeni gelenler adres alamıyor. En uygun ilk çözüm hangisi?`,secenekler:[{metin:`Ağ geçidinin adresini değiştirmek`,aciklama:`Havuzun dolmasıyla ilgisi yoktur ve çalışan istemcileri de koparır.`},{metin:`Kira süresini bir saate indirmek`,dogru:!0,aciklama:`Ayrılan telefonların adresi 24 saat bloke kalıyor. Kısa kira havuzu hızla geri kazandırır. Aynı anda bağlı cihaz sayısı da 254'ü aşıyorsa blok ayrıca büyütülmelidir.`},{metin:`Kira süresini bir haftaya çıkarmak`,aciklama:`Adresler daha uzun bloke kalır ve sorun büyür.`},{metin:`NAT tablosunu her saat sıfırlamak`,aciklama:`Açık bağlantıları keser, DHCP havuzuna adres kazandırmaz.`}]}],h=[{on:`DHCP hangi bilgileri dağıtır?`,arka:`Adres, maske, ağ geçidi, DNS sunucusu, kira süresi ve isteğe bağlı başka seçenekler.`},{on:`T1 ve T2 varsayılan olarak ne zamandır?`,arka:`Kiranın 0,5'i ve 0,875'i. T1'de kendi sunucusuna, T2'de herkese sorar.`},{on:`DHCP başka alt ağdaki istemciye nasıl hizmet eder?`,arka:`Yönlendiricideki DHCP aktarıcısı yayını alır ve sunucuya tekil paket olarak iletir.`},{on:`NAPT tablosu neyi eşler?`,arka:`İç IP ve kapıyı, genel adresteki bir dış kapıya.`},{on:`CGNAT nedir?`,arka:`Sağlayıcının birçok aboneyi tek genel adresin arkasına koyması. 100.64.0.0/10 bu iş için ayrılmıştır.`}],g=[{terim:`Kira`,en:`lease`,tanim:`DHCP adresinin süreli kullanım hakkı.`},{terim:`DHCP aktarıcısı`,en:`relay agent`,tanim:`DHCP yayınını başka ağdaki sunucuya ileten yönlendirici işlevi.`},{terim:`NAPT`,en:`Network Address Port Translation`,tanim:`Birçok iç adresi, kapı numarasıyla ayırarak tek dış adrese çevirme.`},{terim:`Kapı yönlendirme`,en:`port forwarding`,tanim:`Dış adresteki bir kapıyı elle belirli bir iç makineye bağlama.`},{terim:`DHCP izleme`,en:`DHCP snooping`,tanim:`Anahtarın sunucu iletilerini yalnız güvenilen girişten kabul etmesi.`}],_=[{ad:`RFC 2131: DHCP`,url:`https://www.rfc-editor.org/rfc/rfc2131.html`},{ad:`RFC 9915: DHCPv6 (RFC 8415'in yerini aldı)`,url:`https://www.rfc-editor.org/rfc/rfc9915.html`},{ad:`RFC 3022: Geleneksel NAT`,url:`https://www.rfc-editor.org/rfc/rfc3022.html`},{ad:`RFC 4787: UDP için NAT davranışı`,url:`https://www.rfc-editor.org/rfc/rfc4787.html`},{ad:`RFC 6598: Paylaşılan adres alanı`,url:`https://www.rfc-editor.org/rfc/rfc6598.html`},{ad:`MITRE ATT&CK T1557.003: DHCP Spoofing`,url:`https://attack.mitre.org/techniques/T1557/003/`}],v={Sezgi:`Büyük bir kütüphaneye giriyorsun. Danışma sana bir masa numarası veriyor: "17 numara, üç saatliğine senin. Uzatmak istersen süre bitmeden gel. Kapı şurada, soruların için de şu görevliye git." DHCP budur. Sana adres verir, süre koyar, çıkışı ve danışmayı gösterir.

Dışarıya mektup yollamak istediğinde ise masa numaran işe yaramaz; sokaktaki kimse 17 numaralı masayı bilmez. Giden evrak memuru zarfa kütüphanenin adresini ve bir takip numarası yazar, defterine "takip 61001 = masa 17" notunu düşer. Yanıt gelince deftere bakıp sana getirir. NAT da budur.

Benzetmenin sınırı: Danışma görevlisini binanın içinde görürsün. Ağda ise "danışma benim" diyen herkes yanıt verebilir. İlk yanıtı veren kötü niyetliyse sana yanlış çıkışı gösterebilir.`,"Teknik anlatım":`### Kiranın yaşamı

İlk alışta dört ileti gider gelir: **DISCOVER, OFFER, REQUEST, ACK**. İlk ve üçüncüsü yayındır; cihazın henüz kullanabileceği bir adresi yoktur ve seçimini bütün sunuculara duyurması gerekir.

Adres süreli verilir. Kiranın yarısında (**T1**) istemci kendi sunucusundan uzatma ister. Yanıt gelmezse sürenin yüzde 87,5'inde (**T2**) herkese sorar. Kira biterse adresi bırakmak zorundadır. Sunucu isteği reddederse **NAK** gönderir; başka bir ağa taşınan dizüstünde bunu görmen olağandır.

DHCP iletisi seçenekler taşır. En sık kullanılanlar: 1 maske, 3 ağ geçidi, 6 DNS sunucusu, 51 kira süresi, 53 ileti türü, 54 sunucu kimliği. Yani DHCP yalnız adres vermez, trafiğin nereden çıkacağını ve adların kime sorulacağını da belirler. Güvenlik önemi buradan gelir.

### Başka alt ağa hizmet

Yayın yönlendiriciyi geçmez. Her alt ağa ayrı sunucu koymak yerine yönlendiricide **DHCP aktarıcısı** açılır. Aktarıcı isteği tekil pakete çevirip merkezi sunucuya yollar ve hangi alt ağdan geldiğini de yazar. Sunucu uygun havuzu buna göre seçer.

### Yanıt gelmezse

Pek çok sistem yanıt alamayınca kendine **169.254.0.0/16** bloğundan bir adres verir. Bu adresi görmek "DHCP'ye ulaşamadım" demektir. Sunucunun kapalı olması bir olasılıktır; yanlış VLAN, dolu havuz veya bozuk kablo da aynı sonucu verir.

### NAT tablosu

Ev ve ofislerde kullanılan tür **NAPT**'tir. Yönlendirici giden paketin kaynak adresini ve gerekirse kapısını değiştirir:

\`\`\`
iç uç                  dış uç                 hedef
192.0.2.77:50000   ->  203.0.113.8:61000  ->  198.51.100.25:443
192.0.2.78:50000   ->  203.0.113.8:61001  ->  198.51.100.25:443
\`\`\`

Buradaki iç adresler belge adresidir; gerçek ağda RFC 1918 bloklarını görürsün.

Eşleme etkinlik oldukça yaşar. RFC 4787, UDP eşlemesinin iki dakikadan önce silinmemesini, varsayılanın beş dakika veya daha uzun olmasını önerir. Uzun süre sessiz kalan bağlantıların kopması çoğu zaman bundandır; uygulamalar bu yüzden küçük canlı tutma paketleri yollar.

Dışarıdan başlatılan bağlantının tabloda karşılığı yoktur ve düşer. İçerideki bir hizmeti açmak için **kapı yönlendirme** yazılır. Bu, o kapıyı bütün internete açmaktır.

### NAT'ın bedeli

Uzaktaki günlükte bütün ofis tek adres görünür. Bir olayı incelerken "hangi adres" yetmez; "hangi adres, hangi kaynak kapı, tam olarak saat kaçta" gerekir. NAT günlüğü tutmuyorsan içerideki makineyi bulamazsın.

Sağlayıcılar da genel adres sıkıntısı nedeniyle NAT yapar (**CGNAT**). O zaman tek adresin arkasında birbirini tanımayan yüzlerce abone vardır. Bir IP adresini engellemek hepsini engeller.`,Örnekler:`İlk örnek, DHCP seçeneklerini ham baytlardan okur. Her seçenek kod, boy ve değerden oluşur.

\`\`\`python calistir
import struct, ipaddress

secenek = bytes.fromhex("350105" "3604c0000201" "330400000e10" "0104ffffff00" "0304c0000201" "0604c0000235" "ff")
ip = lambda v: str(ipaddress.IPv4Address(v))
ADLAR = {53: ("ileti", lambda v: {2: "OFFER", 5: "ACK"}[v[0]]), 54: ("sunucu", ip), 1: ("maske", ip),
         3: ("geçit", ip), 6: ("dns", ip), 51: ("kira", lambda v: struct.unpack("!I", v)[0])}

i, sonuc = 0, {}
while secenek[i] != 255:
    kod, boy = secenek[i], secenek[i + 1]
    ad, cevir = ADLAR[kod]
    sonuc[ad] = cevir(secenek[i + 2:i + 2 + boy])
    i += 2 + boy
print(sonuc)
print("T1:", sonuc["kira"] * 0.5, "T2:", sonuc["kira"] * 0.875)
\`\`\`
\`\`\`cikti
{'ileti': 'ACK', 'sunucu': '192.0.2.1', 'kira': 3600, 'maske': '255.255.255.0', 'geçit': '192.0.2.1', 'dns': '192.0.2.53'}
T1: 1800.0 T2: 3150.0
\`\`\`

**Satır satır**

- \`ff\` (255) listenin sonudur. Döngü her adımda 2 + boy kadar ilerler.
- Aynı ip çevirici dört farklı seçenekte kullanılır, çünkü hepsi 4 baytlık adrestir.
- Kira \`0x0e10\` = 3600 saniyedir. İstemci 1800. ve 3150. saniyelerde yenileme dener.

İkinci örnek, bir şikâyetteki dış adres ve saatten iç makineyi bulur.

\`\`\`python calistir
nat = [
    # başlangıç, bitiş, iç uç, dış kapı
    (36000, 36120, "192.0.2.77:50000", 61000),
    (36300, 36900, "192.0.2.91:41514", 61000),
    (36310, 36800, "192.0.2.78:50000", 61001),
]
kira = [(28800, 36200, "192.0.2.77", "00:00:5e:00:53:77"), (36250, 43200, "192.0.2.91", "00:00:5e:00:53:91")]

def kim(dis_kapi, an):
    for bas, son, ic, kapi in nat:
        if kapi == dis_kapi and bas <= an <= son:
            ip = ic.split(":")[0]
            mac = next((m for b, s, a, m in kira if a == ip and b <= an <= s), "kira kaydı yok")
            return ip, mac
    return "eşleme yok", None

for kapi, an in [(61000, 36050), (61000, 36500), (61001, 36500), (61000, 36200)]:
    print(kapi, an, "->", *kim(kapi, an))
\`\`\`
\`\`\`cikti
61000 36050 -> 192.0.2.77 00:00:5e:00:53:77
61000 36500 -> 192.0.2.91 00:00:5e:00:53:91
61001 36500 -> 192.0.2.78 kira kaydı yok
61000 36200 -> eşleme yok None
\`\`\`

**Satır satır**

- Aynı dış kapı iki farklı zamanda iki farklı makineye aittir. Saat bilgisi olmadan yanlış kişi suçlanırdı.
- İkinci adım IP'den MAC'e gider, çünkü IP de kiralıktır.
- 192.0.2.78 için kira kaydı yok. Elle adres verilmiş bir cihaz olabilir; envanterden bakılır.
- Saatler eşit değilse bu birleştirme sessizce yanlış sonuç verir.`,"Sık yapılan hatalar":`- **Sabit adresi havuzun içinden vermek.** Sunucu aynı adresi başkasına da verebilir. Düzeltme: Havuz dışında tut veya sunucuda rezervasyon yap.
- **Yanlışlıkla ikinci DHCP sunucusu açmak.** Ev yönlendiricisini LAN girişinden takmak bunu yapar. Düzeltme: Ek cihazda DHCP'yi kapat.
- **NAT varken güvenlik duvarını kapatmak.** IPv6 ve kapı yönlendirmeleri açık kalır. Düzeltme: Açık bir engelleme politikası yaz.
- **Günlüğe kaynak kapıyı yazmamak.** CGNAT arkasındaki kaynak bulunamaz. Düzeltme: Adres, kapı ve UTC saati birlikte kaydet.`,"Güvenlik döngüsü":`### Neden

DHCP istemcisi yanıt veren sunucunun kimliğini doğrulamaz. Yerel ağdaki bir cihaz daha hızlı yanıt verip kendini ağ geçidi ve DNS sunucusu yapabilir (MITRE ATT&CK T1557.003). Çok sayıda sahte MAC ile havuzu tüketmek de yeni cihazların ağa girmesini engeller. NAT tarafında risk, unutulmuş kapı yönlendirmeleridir.

### Tespit

Ağda yanıt veren DHCP sunucularını onaylı listeyle karşılaştır. İstemcilerde beklenmeyen geçit veya DNS adresi ara. Kısa sürede çok sayıda yeni MAC'in adres istemesi tükenme işaretidir. Yönlendiricideki kapı yönlendirme listesini düzenli oku ve her satır için bir sahip iste.

### Düzeltme

Yetkisiz sunucunun bağlı olduğu anahtar girişini kapat. Etkilenen istemcilerde kirayı yenile ve DNS önbelleğini temizle. O sırada şifresiz girilmiş parolalar varsa değiştir. Gerekçesi olmayan kapı yönlendirmesini sil.

### Önleme

Anahtarda DHCP izlemeyi aç; OFFER ve ACK yalnız güvenilen girişten geçsin. Giriş başına MAC sayısını sınırla. Yönlendiricinin kendiliğinden kapı açan UPnP özelliğini gerekmiyorsa kapat. Dışarıdan erişim gerekiyorsa kapı açmak yerine VPN düşün. NAT ve DHCP günlüklerini eşitlenmiş saatle, gereken süre kadar ve kişisel veri kurallarına uyarak sakla.`,Özet:`- DORA ile kira başlar, T1 ve T2 ile yenilenir.
- DHCP geçidi ve DNS'i de belirler; bu yüzden sunucuyu kim çalıştırıyor sorusu önemlidir.
- 169.254 adresi, DHCP yanıtı alınamadığını gösterir.
- NAPT iç ucu dış kapıya eşler. Kapı ve saat olmadan kaynak bulunamaz.
- NAT bir çeviri aracıdır, güvenlik politikası değildir.`},y={id:e,baslik:t,sure:50,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};