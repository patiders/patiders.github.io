var e=`3.1.5`,t=`ICMP ve tanılama`,n=45,r=[`3.1.3`,`3.1.4`],i=[`ICMP tür ve kod çiftini okuyup sorunun nerede olduğunu daraltabilirsin`,`Traceroute'un TTL ile yolu nasıl ortaya çıkardığını açıklayabilirsin`,`Yol MTU'su kara deliğini belirtilerinden tanıyabilirsin`,`ICMP'yi bütünüyle kapatmak yerine türe göre süzen bir kural yazabilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-J`,l=`ajan-inceleyici-11`,u=`2026-12-23`,d={tur:`akis`,baslik:`Traceroute yolu nasıl çıkarır`,adimlar:[{baslik:`TTL 1`,metin:`İlk yönlendirici TTL'yi sıfıra düşürür, paketi atar ve gönderene haber verir. Haberin kaynağı ilk durağın adresidir.`,kod:`ttl=1  ->  192.0.2.1: süre aşıldı (11/0)`},{baslik:`TTL 2`,metin:`Paket birinci durağı geçer, ikincide ölür. İkinci adres öğrenilir.`,kod:`ttl=2  ->  198.51.100.1: süre aşıldı (11/0)`},{baslik:`TTL 3`,metin:`Bu durak yanıt göndermiyor. Satırda yıldız görünür ama yol burada bitmemiştir.`,kod:`ttl=3  ->  * * *`},{baslik:`TTL 4`,metin:`Paket hedefe ulaşır. Hedef, süre aşımı yerine kendi yanıtını yollar ve araç durur.`,kod:`ttl=4  ->  203.0.113.80: yankı yanıtı (0/0)`}]},f=[{yonerge:`Yönlendirici sana "tür 3, kod 1" iletisi gönderdi. Tür 3 ne demektir?`,ipucu:`8 yankı isteği, 0 yankı yanıtı, 11 süre aşımı. 3 ise hedefle ilgilidir.`,cevaplar:[`hedefe ulaşılamıyor`,`hedefe ulaşılamadı`,`ulaşılamıyor`,`hedef ulaşılamaz`,`destination unreachable`],aciklama:`Tür genel nedeni, kod ayrıntıyı verir. 3/1 makineye, 3/3 kapıya ulaşılamadığını söyler.`},{yonerge:`Bir UDP paketine karşılık 3/3 (kapıya ulaşılamıyor) aldın. Hedef makine açık mı? (evet/hayır)`,ipucu:`Bu iletiyi genellikle hedefin kendisi üretir.`,cevaplar:[`evet`,`açık`,`evet açık`],aciklama:`Makine paketi aldı, o kapıda dinleyen program bulamadı ve bunu bildirdi. Bazı güvenlik duvarları da bu iletiyi taklit eder, bu yüzden kaynağına bak.`},{yonerge:"Ping çıktısında `ttl=57` yazıyor. Gönderenin 64 ile başladığını varsayarsan paket kaç yönlendiriciden geçti?",ipucu:`Her yönlendirici bir azaltır.`,cevaplar:[`7`,`yedi`],aciklama:`64 - 57 = 7. Bu bir tahmindir: Başlangıç değeri sistemden sisteme değişir (64, 128 ve 255 yaygındır) ve sayı dönüş yoluna aittir.`},{yonerge:`Küçük paketler gidiyor, 1500 baytlıklar kayboluyor ve hiç ICMP iletisi gelmiyor. Bu duruma ne ad verilir?`,ipucu:`Paketler iz bırakmadan yok oluyor: ... kara deliği.`,cevaplar:[`PMTU kara deliği`,`MTU kara deliği`,`yol MTU'su kara deliği`,`PMTUD kara deliği`,`path MTU black hole`,`PMTUD black hole`,`kara delik`],aciklama:`Yolun bir yerinde MTU daha küçük. Bunu bildiren ICMP iletisi süzüldüğü için gönderen boyutu küçültmesi gerektiğini öğrenemiyor.`}],p={dil:`python`,yonerge:'`teshis(olaylar)` işlevi bir hedefe yapılan denemelerin sonuçlarını alır ve tek bir teşhis döndürür. Her olay `(boyut, tur, kod)` üçlüsüdür; yanıt gelmediyse `tur` ve `kod` `None` olur. Kurallar sırayla: (1) 3/4 varsa `"MTU küçük"`; (2) 3/3 varsa `"kapı kapalı"`; (3) 3/13 varsa `"kural engelliyor"`; (4) boyutu 1000\'in altındaki en az bir deneme 0/0 aldı ve 1000 veya üstündekilerin hepsi yanıtsızsa `"kara delik"`; (5) bütün denemeler yanıtsızsa `"yanıt yok"`; (6) hepsi 0/0 ise `"sağlıklı"`; aksi hâlde `"belirsiz"`. Büyük deneme hiç yapılmadıysa kara delik denmez.',baslangic:`def teshis(olaylar):
    turler = {(t, k) for _, t, k in olaylar}
    if (3, 3) in turler:
        return "kapı kapalı"
    if turler == {(0, 0)}:
        return "sağlıklı"
    return "yanıt yok"

print(teshis([(64, 0, 0), (1500, None, None)]))`,cozum:`def teshis(olaylar):
    turler = {(t, k) for _, t, k in olaylar}
    for cift, ad in [((3, 4), "MTU küçük"), ((3, 3), "kapı kapalı"), ((3, 13), "kural engelliyor")]:
        if cift in turler:
            return ad
    kucuk = [(t, k) for b, t, k in olaylar if b < 1000]
    buyuk = [(t, k) for b, t, k in olaylar if b >= 1000]
    if (0, 0) in kucuk and buyuk and all(x == (None, None) for x in buyuk):
        return "kara delik"
    if turler == {(None, None)}:
        return "yanıt yok"
    if turler == {(0, 0)}:
        return "sağlıklı"
    return "belirsiz"

print(teshis([(64, 0, 0), (1500, None, None)]))`,sinama:`N = None
for o, b in [
    ([(64, 0, 0), (1500, N, N), (1400, N, N)], "kara delik"),
    ([(64, 0, 0), (1500, 3, 4)], "MTU küçük"),
    ([(64, 3, 3), (1500, 3, 4)], "MTU küçük"),
    ([(64, 3, 3)], "kapı kapalı"),
    ([(64, 3, 13), (64, N, N)], "kural engelliyor"),
    ([(64, N, N), (1500, N, N)], "yanıt yok"),
    ([(64, 0, 0), (1500, 0, 0)], "sağlıklı"),
    ([(64, 0, 0), (64, N, N)], "belirsiz"),
    ([(64, 0, 0), (1500, N, N), (1400, 0, 0)], "belirsiz"),
]:
    g = teshis(o)
    assert g == b, f"{o} için '{b}' bekleniyordu, '{g}' geldi."`,ipuclari:["Kesin kanıt veren ICMP iletilerini önce ele al. Bir listede `(çift, ad)` sırasıyla dolaşabilirsin.","Denemeleri `kucuk` ve `buyuk` diye iki listeye ayır. `all()` boş listede `True` döndürür, bu yüzden `buyuk` boş mu diye ayrıca sor.","Kara delik koşulu: `(0, 0) in kucuk and buyuk and all(x == (None, None) for x in buyuk)`. Son iki durum küme karşılaştırmasıyla bulunur."],aciklama:`Açık bir hata iletisi, sessizlikten daha çok bilgi taşır; bu yüzden önce o okunur. Sessizliği yorumlamak için ikinci bir ölçüm gerekir: Küçük paket geçip büyük geçmiyorsa sorun ulaşılabilirlik değil boyuttur.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:"`ping` hangi iletiyi gönderir?",secenekler:[{metin:`TCP bağlantı isteği`,aciklama:`Bazı araçlar TCP ile de yoklayabilir ama olağan ping TCP kullanmaz ve kapı numarası istemez.`},{metin:`ICMP yankı isteği`,dogru:!0,aciklama:`IPv4'te tür 8 gider, tür 0 döner. IPv6'da karşılıkları 128 ve 129'dur.`},{metin:`ARP sorusu`,aciklama:`Yerel hedef için önce ARP yapılabilir ama ping'in ölçtüğü şey bu değildir.`},{metin:`Kapı 7'ye UDP paketi`,aciklama:"Eski bir yankı hizmetinin kapısıdır. `ping` onu kullanmaz."}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`IPv4'te "süre aşıldı" (time exceeded) iletisinin tür numarası kaçtır?`,cevaplar:[`11`,`tür 11`],aciklama:`TTL sıfıra düştüğünde yönlendirici 11/0 gönderir. IPv6'da aynı iş için tür 3 kullanılır.`},{id:`s3`,zorluk:`orta`,tur:`log`,soru:`Yol çıktısına göre en doğru yorum hangisi?`,metin:`1  192.0.2.1       0.6 ms
2  198.51.100.1    8.9 ms
3  * * *
4  198.51.100.77   9.8 ms
5  203.0.113.80   10.4 ms`,secenekler:[{metin:`Üçüncü durak bozuk, trafik orada kesiliyor`,aciklama:`Kesilseydi 4 ve 5 hiç görünmezdi.`},{metin:`Üçüncü durak iletiyor ama süre aşımı bildirmiyor`,dogru:!0,aciklama:`Yönlendiriciler kendi ICMP üretimini sınırlayabilir veya kapatabilir. Sonraki durakların görünmesi iletimin sürdüğünü kanıtlar.`},{metin:`Hedefe ulaşılamamış`,aciklama:`Son satır hedefin adresi ve süresi var. Ulaşılmış.`}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:`Bir VPN kurulduktan sonra SSH ile bağlanabiliyorsun ama büyük bir dosya listesi istediğinde ekran donuyor. İlk neyi denetlersin?`,secenekler:[{metin:`Kullanıcı parolasını`,aciklama:`Bağlantı ve kimlik doğrulama zaten çalışıyor.`},{metin:`DNS sunucusunu`,aciklama:`Ad çözülmeseydi bağlantı en baştan kurulamazdı.`},{metin:`Ekran kartı sürücüsünü`,aciklama:`Belirti yalnız büyük aktarımda ve VPN ile başladı; ağ yolunu işaret ediyor.`},{metin:`Yol MTU'sunu ve onu bildiren ICMP iletilerini`,dogru:!0,aciklama:`Tünel ek başlık koyar ve alan daralır. Küçük paketler sığar, dolu paketler sığmaz. "Parçalama gerekli" iletisi süzülmüşse gönderen bunu öğrenemez.`}]},{id:`s5`,zorluk:`orta`,tur:`hata`,soru:`Bu IPv6 güvenlik duvarı taslağında bağlantıyı bozacak satır hangisi?`,metin:`1  izin   icmpv6 tür 2            (paket çok büyük)
2  izin   icmpv6 tür 1, 3, 4      (hata iletileri)
3  sınır  icmpv6 tür 128          (saniyede 10)
4  engel  icmpv6 tür 133-136      (yerel ağ arayüzü)`,secenekler:[{metin:`1. satır`,aciklama:`Doğru ve gereklidir. IPv6 yönlendiricileri parçalama yapmaz, boyut bildirimi buna bağlıdır.`},{metin:`2. satır`,aciklama:`Hata iletileri tanılama ve bağlantı için yararlıdır.`},{metin:`3. satır`,aciklama:`Yankı isteğine hız sınırı koymak makul bir ayardır.`},{metin:`4. satır`,dogru:!0,aciklama:`133-136 yönlendirici ve komşu keşfidir. Yerel ağda engellenirse cihazlar birbirinin MAC adresini bulamaz.`}]},{id:`s6`,zorluk:`zor`,tur:`kod`,soru:`ICMP sağlama toplamını denetle.`,dil:`python`,yonerge:"`saglam(ileti)` işlevi, bir ICMP iletisinin sağlama toplamı doğruysa `True` döndürmeli. İletiyi 16 bitlik sayılara böl, topla, taşan bitleri başa ekle. Toplam alanı da dâhil edildiğinde sonuç `0xFFFF` olmalıdır. Tek sayıda bayt varsa sona bir sıfır baytı eklenir. Başlangıç kodu taşmayı katmıyor ve tek uzunlukta hata veriyor.",baslangic:`import struct

def saglam(ileti):
    t = sum(struct.unpack(f"!{len(ileti) // 2}H", ileti))
    return t == 0xFFFF

print(saglam(bytes.fromhex("0800f7fd00010001")))`,cozum:`import struct

def saglam(ileti):
    if len(ileti) % 2:
        ileti += b"\\x00"
    t = sum(struct.unpack(f"!{len(ileti) // 2}H", ileti))
    while t >> 16:
        t = (t & 0xFFFF) + (t >> 16)
    return t == 0xFFFF

print(saglam(bytes.fromhex("0800f7fd00010001")))`,sinama:`import struct as _s
def _yap(veri):
    h = _s.pack("!BBHHH", 8, 0, 0, 4660, 7) + veri
    d = h + (b"\\x00" if len(h) % 2 else b"")
    t = sum(_s.unpack(f"!{len(d)//2}H", d))
    while t >> 16:
        t = (t & 0xFFFF) + (t >> 16)
    return h[:2] + _s.pack("!H", ~t & 0xFFFF) + h[4:]
for v in [b"", b"ab", b"siperya", b"\\xff" * 40, b"\\xfe" * 33]:
    i = _yap(v)
    assert saglam(i) is True, f"{len(i)} baytlık doğru ileti reddedildi."
    b = i[:-1] + bytes([i[-1] ^ 1])
    assert saglam(b) is False, f"{len(i)} baytlık bozuk ileti kabul edildi."`,ipuclari:["Taşma, toplamın 16 bitten yukarıda kalan bölümüdür: `t >> 16`. Bunu alt 16 bite ekle ve taşma bitene kadar yinele.",'Baştaki satırlar: `if len(ileti) % 2: ileti += b"\\x00"`. Sonra `while t >> 16: t = (t & 0xFFFF) + (t >> 16)`.'],aciklama:`Bu toplam yalnız rastgele bozulmayı yakalar. Gizli anahtar içermediği için iletiyi değiştiren biri toplamı da yeniden hesaplayabilir.`}],h=[{on:`ICMP 3/4 ne söyler?`,arka:`Paket büyük ve parçalama yasak. Gönderen boyutu küçültmelidir.`},{on:`Traceroute hangi ICMP iletisine dayanır?`,arka:`TTL sıfıra düşünce yönlendiricinin gönderdiği süre aşıldı iletisine (11/0).`},{on:`Yanıtsız ping neyi kanıtlamaz?`,arka:`Makinenin kapalı olduğunu. ICMP süzülmüş veya sınırlanmış olabilir.`},{on:`IPv6'da hangi ICMP türü asla süzülmemeli?`,arka:`Tür 2, paket çok büyük. Yerel ağda komşu keşfi iletileri de (133-136) gerekir.`},{on:`Bir ICMP hata iletisi neden özgün paketten bir parça taşır?`,arka:`Gönderen, hatanın hangi bağlantıya ait olduğunu eşleştirebilsin diye.`}],g=[{terim:`ICMP`,en:`Internet Control Message Protocol`,tanim:`IP'nin hata ve denetim iletilerini taşıyan protokol.`},{terim:`Yankı isteği`,en:`echo request`,tanim:`Karşı tarafın aynı veriyi geri göndermesini isteyen ICMP iletisi.`},{terim:`TTL`,en:`Time To Live`,tanim:`Paketin geçebileceği yönlendirici sayısını sınırlayan alan.`},{terim:`Yol MTU keşfi`,en:`Path MTU Discovery`,tanim:`İki uç arasındaki en küçük MTU'yu hata iletilerinden öğrenme.`}],_=[{ad:`RFC 792: ICMP`,url:`https://www.rfc-editor.org/rfc/rfc792.html`},{ad:`RFC 4443: ICMPv6`,url:`https://www.rfc-editor.org/rfc/rfc4443.html`},{ad:`RFC 1191: Yol MTU keşfi`,url:`https://www.rfc-editor.org/rfc/rfc1191.html`},{ad:`RFC 4890: ICMPv6 süzme önerileri`,url:`https://www.rfc-editor.org/rfc/rfc4890.html`},{ad:`IANA: ICMP tür ve kodları`,url:`https://www.iana.org/assignments/icmp-parameters/icmp-parameters.xhtml`},{ad:`man7: ping(8)`,url:`https://man7.org/linux/man-pages/man8/ping.8.html`}],v={Sezgi:`Kargoya bir koli verdin. Koli yerine ulaşırsa haber beklemezsin. Ulaşmazsa bir kart gelir: "Adres bulunamadı", "Alıcı bu dairede oturmuyor", "Koli kapıdan sığmadı". Kartın üstünde hangi şubeden geldiği de yazar.

ICMP bu kartlardır. IP paketi taşır ama başarısızlığı kendisi anlatamaz. Yolda bir sorun çıkınca ilgili yönlendirici veya hedef küçük bir ileti yollar.

Kartları postadan çıkarıp çöpe atan bir apartman görevlisi düşün. Artık kolilerin neden ulaşmadığını hiç öğrenemezsin. "Güvenlik için ICMP'yi kapattık" diyen ağ, kendine bunu yapar.

Benzetmenin sınırı: Kargo şirketinin kartına güvenirsin. ICMP iletisi ise imzasızdır ve uydurulabilir. Alıcı bu yüzden içindeki paket parçasını kendi bağlantılarıyla karşılaştırır.`,"Teknik anlatım":`### İletinin yapısı

ICMP, IPv4'te protokol numarası 1, IPv6'da 58 ile taşınır. Kapı numarası yoktur. İlk dört bayt ortaktır: **tür** (1), **kod** (1), **sağlama toplamı** (2). Hata iletileri ayrıca soruna yol açan paketin başını taşır; gönderen bu parçadan hangi bağlantının etkilendiğini anlar.

| Anlam | IPv4 tür/kod | IPv6 tür |
|---|---|---|
| Yankı isteği, yanıtı | 8, 0 | 128, 129 |
| Ağa ulaşılamıyor | 3/0 | 1/0 |
| Makineye ulaşılamıyor | 3/1 | 1/3 |
| Kapıya ulaşılamıyor | 3/3 | 1/4 |
| Paket çok büyük | 3/4 | 2 |
| Yönetici engeli | 3/13 | 1/1 |
| Süre aşıldı | 11 | 3 |

### Ping'i doğru okumak

\`\`\`
64 bytes from 198.51.100.25: icmp_seq=1 ttl=57 time=12.4 ms
64 bytes from 198.51.100.25: icmp_seq=3 ttl=57 time=98.0 ms
\`\`\`

Üç bilgi var. \`icmp_seq\` atlamışsa paket kaybolmuştur; burada 2 yok. \`time\` gidiş dönüş süresidir; ortalama kadar dalgalanması da önemlidir. \`ttl\` yanıtın kalan ömrüdür ve durak sayısı hakkında kaba bir fikir verir.

Yanıt yoksa dört olasılık vardır: makine kapalı, yol yok, dönüş yolu yok veya ICMP süzülüyor. Ping bunları birbirinden ayıramaz. Bu yüzden ikinci bir ölçüm yaparsın: ağ geçidine ping, hizmetin kapısına bağlantı, yolun izlenmesi.

### Traceroute

Araç, TTL değerini 1'den başlatıp birer artırır. TTL'si biten paketi atan yönlendirici "süre aşıldı" iletisi gönderir ve adresi ortaya çıkar. Linux'taki \`traceroute\` varsayılan olarak UDP, Windows'taki \`tracert\` ICMP yankı isteği kullanır. Güvenlik duvarı bunlara farklı davranabildiği için iki araç farklı sonuç verebilir.

Çıktıyı okurken üç şeyi unutma. Yıldızlı satır kesinti demek değildir. Gördüğün yalnız gidiş yoludur, dönüş başka yerden olabilir. Bir durağın yüksek süresi, o durağın ICMP üretmeye düşük öncelik vermesinden doğabilir; gecikme sonraki duraklarda da sürüyorsa gerçektir.

### Yol MTU keşfi

Gönderen, IPv4 paketine "parçalama" (DF) işaretini koyar. Yoldaki bir bağlantı paketi taşıyamıyorsa yönlendirici 3/4 iletisi yollar ve sığan boyutu bildirir. Gönderen boyutu küçültür. IPv6'da yönlendirici hiçbir zaman parçalamaz, dolayısıyla aynı iş için tür 2 zorunludur.

Bu ileti süzülürse **kara delik** oluşur: El sıkışma gibi küçük paketler geçer, dolu paketler sessizce kaybolur. Belirti tanıdıktır: Bağlantı kurulur, sonra donar.

### Kendi ağında denemek

Aşağıdaki komut yalnız kendi ağ geçidine üç yankı isteği gönderir. Adresi kendi ağ geçidinle değiştir. \`-c 3\` sayıyı sınırlar; yazmazsan komut Ctrl+C'ye kadar sürer.

\`\`\`termux
ping -c 3 192.0.2.1
\`\`\`

Beklenen çıktı üç yanıt satırı ve bir özettir. Belge adresini değiştirmeden çalıştırırsan yanıt gelmez, bu olağandır.`,Örnekler:`İlk örnek, bir hata iletisinin içindeki özgün paketi okur.

\`\`\`python calistir
import struct, ipaddress

ham = bytes.fromhex(
    "0304" "0000" "0000" "0578"
    "450005dc1c4640003f060000" "c000020a" "c6336419"
    "c35c01bb000003e8")

tur, kod, _, _, mtu = struct.unpack("!BBHHH", ham[:8])
ic = ham[8:]
k, h = ipaddress.IPv4Address(ic[12:16]), ipaddress.IPv4Address(ic[16:20])
boy = struct.unpack("!H", ic[2:4])[0]
kapilar = struct.unpack("!HH", ic[20:24])

print(f"tür {tur} kod {kod}: bir sonraki bağlantının MTU değeri {mtu}")
print(f"sorunlu paket: {k}:{kapilar[0]} -> {h}:{kapilar[1]}, {boy} bayt")
print("DF işareti:", bool(ic[6] & 0x40))
\`\`\`
\`\`\`cikti
tür 3 kod 4: bir sonraki bağlantının MTU değeri 1400
sorunlu paket: 192.0.2.10:50012 -> 198.51.100.25:443, 1500 bayt
DF işareti: True
\`\`\`

**Satır satır**

- 3/4 iletisinde son iki bayt bir sonraki bağlantının MTU değeridir. \`0x0578\` 1400 eder.
- \`ham[8:]\` özgün IP başlığını ve ardından gelen 8 baytı içerir. İlk 8 bayt kapı numaralarını okumaya yeter.
- \`ic[6] & 0x40\` DF bitini sınar. DF açık olmasaydı yönlendirici paketi parçalayıp yollayabilirdi.
- Gönderen bu bilgiyle 192.0.2.10:50012 bağlantısının paketlerini 1400 bayta indirir.

İkinci örnek, traceroute mantığını veri üzerinde canlandırır.

\`\`\`python calistir
yol = [("192.0.2.1", True), ("198.51.100.1", True), ("198.51.100.9", False), ("203.0.113.80", True)]

def gonder(ttl):
    for sira, (adres, bildirir) in enumerate(yol, 1):
        if sira == len(yol):
            return adres, "0/0"
        if sira == ttl:
            return (adres, "11/0") if bildirir else (None, None)

for ttl in range(1, 10):
    adres, ileti = gonder(ttl)
    print(ttl, adres or "* * *", ileti or "")
    if ileti == "0/0":
        break
\`\`\`
\`\`\`cikti
1 192.0.2.1 11/0
2 198.51.100.1 11/0
3 * * * 
4 203.0.113.80 0/0
\`\`\`

**Satır satır**

- \`gonder\` paketi duraklardan sırayla geçirir. Durak sayısı TTL'ye eşitlenince paket ölür.
- Üçüncü durak bildirim yollamaz, bu yüzden adresi görünmez. TTL 4 ile paket onu da geçer.
- Hedef süre aşımı değil yankı yanıtı verir; döngü burada biter.`,"Sık yapılan hatalar":`- **Yıldızı kesinti saymak.** Sonraki duraklar görünüyorsa iletim sürüyordur. Düzeltme: Son satıra bak.
- **Tek ping ile karar vermek.** Kayıp ve dalgalanma tek pakette görünmez. Düzeltme: Sınırlı sayıda ama birkaç paket gönder.
- **TTL'den işletim sistemi veya uzaklık kesinliği çıkarmak.** Değer değiştirilebilir. Düzeltme: Yalnız ipucu olarak kullan.
- **ICMP'yi topluca engellemek.** Kara delik üretir. Düzeltme: Hata türlerine izin ver, yankı isteğini sınırla.`,"Güvenlik döngüsü":`### Neden

ICMP iki yönden kötüye kullanılabilir. Yankı istekleri ağdaki canlı makineleri saymaya yarar, yüksek hızda ise bant genişliğini tüketir. Yankı verisinin içine başka bilgi gizlenerek denetimden kaçırılabilir. Öte yandan bütünüyle kapatmak tanılamayı ve yol MTU keşfini bozar.

### Tespit

Tek kaynağın kısa sürede çok sayıda ardışık adrese yankı isteği göndermesi keşif işaretidir. Olağandan büyük veya düzenli aralıklı, iki yönde farklı içerik taşıyan yankı paketleri gizli kanal şüphesi doğurur. Yönlendirme değiştirme (tür 5) iletileri sıradan bir uç ağda nadirdir ve incelenir.

### Düzeltme

Kaynağa hız sınırı koy, sonra cihazın sahibini ve sürecini bul. Kara delik yakınmasında önce ICMP kuralını düzelt: 3/4 ve IPv6 tür 2'ye izin ver. Tünel MTU'sunu veya TCP MSS değerini tünele göre ayarla.

### Önleme

Türe göre açık bir politika yaz: hata iletilerine izin, dışarıdan gelen yankı isteğine hız sınırı, gereksiz türlere engel. IPv6 için ayrı liste tut ve yerel ağda komşu keşfini açık bırak. Uç cihazlarda yönlendirme değiştirme iletilerini kabul etme. Her değişiklikten sonra hem küçük hem büyük paketle sına.`,Özet:`- ICMP, IP'nin hata ve denetim kanalıdır. Tür nedeni, kod ayrıntıyı verir.
- Yanıtsızlık tek başına "kapalı" demek değildir.
- Traceroute, artan TTL ve süre aşımı iletileriyle yolu çıkarır.
- "Bağlanıyor ama donuyor" belirtisinde yol MTU'sunu denetle.
- ICMP'yi kapatma, türe göre süz.`},y={id:e,baslik:t,sure:45,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};