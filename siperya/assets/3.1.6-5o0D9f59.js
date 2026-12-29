var e=`3.1.6`,t=`TCP ve UDP`,n=60,r=[`3.1.1`,`3.1.5`],i=[`TCP'nin üçlü el sıkışmasını sıra numaralarıyla yazabilirsin`,`Ham bir TCP başlığından kapıları ve bayrakları okuyabilirsin`,"`ss` çıktısındaki bağlantı durumlarını yorumlayabilirsin",`Bir işin TCP mi UDP mi istediğine gerekçeyle karar verebilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-J`,l=`ajan-inceleyici-11`,u=`2026-12-23`,d={tur:`akis`,baslik:`Bir TCP bağlantısının ömrü`,adimlar:[{baslik:`SYN`,metin:`İstemci bağlantı ister ve rastgele seçtiği başlangıç numarasını bildirir. Durumu SYN-SENT olur.`,kod:`SYN  seq=1000`},{baslik:`SYN-ACK`,metin:`Sunucu kendi numarasını verir ve istemcininkini onaylar. SYN bir numara tükettiği için onay 1001'dir.`,kod:`SYN,ACK  seq=5000 ack=1001`},{baslik:`ACK`,metin:`İstemci sunucunun numarasını onaylar. İki taraf da ESTABLISHED durumuna geçer.`,kod:`ACK  seq=1001 ack=5001`},{baslik:`Veri`,metin:`Her bayt numaralıdır. 100 bayt gönderilince beklenen onay 1101 olur.`,kod:`seq=1001 len=100   ->   ack=1101`},{baslik:`Kapanış`,metin:`Her yön ayrı kapanır. İlk kapatan taraf bir süre TIME-WAIT durumunda bekler.`,kod:`FIN, ACK, FIN, ACK`}]},f=[{yonerge:"İstemci `SYN seq=7000` gönderdi. Sunucunun yanıtındaki `ack` kaç olmalı?",ipucu:`SYN bayrağı veri taşımasa da bir sıra numarası tüketir.`,cevaplar:[`7001`,`ack=7001`],aciklama:`Onay numarası "sıradaki beklediğim bayt" demektir: 7000 + 1.`},{yonerge:"İstemci `seq=7001` ile 500 bayt gönderdi. Hepsi ulaştıysa sunucu hangi `ack` değerini yollar?",ipucu:`7001'den başlayan 500 baytın sonuncusu 7500'dür.`,cevaplar:[`7501`,`ack=7501`],aciklama:`7001 + 500 = 7501. Onay, alınan son baytı değil sıradaki beklenen baytı gösterir.`},{yonerge:"Sunucuda yüzlerce bağlantı `CLOSE-WAIT` durumunda birikmiş. Sorun ağda mı, sunucudaki uygulamada mı?",ipucu:`CLOSE-WAIT: Karşı taraf kapattı, yerel uygulamanın kapatması bekleniyor.`,cevaplar:[`uygulamada`,`uygulama`,`sunucudaki uygulamada`,`sunucu uygulaması`],aciklama:"İşletim sistemi görevini yaptı. Uygulama `close` çağırmadığı için bağlantı açık kalıyor; bu bir kaynak sızıntısıdır."},{yonerge:`Sesli görüşmede kaybolan bir ses parçası yarım saniye sonra yeniden gelse işe yarar mı? (evet/hayır)`,ipucu:`O an çoktan geçti.`,cevaplar:[`hayır`,`yaramaz`],aciklama:`Geç gelen ses işe yaramaz ve sonrakileri de bekletir. Bu yüzden canlı ses ve görüntü çoğunlukla UDP üstünde taşınır.`}],p={dil:`python`,yonerge:"`sonraki(durum, olay)` işlevi TCP durum makinesinin bir bölümünü uygular. Geçişler: `LISTEN` + `SYN alındı` → `SYN-RECEIVED`; `SYN-RECEIVED` + `ACK alındı` → `ESTABLISHED`; `ESTABLISHED` + `kapat` → `FIN-WAIT-1`; `ESTABLISHED` + `FIN alındı` → `CLOSE-WAIT`; `FIN-WAIT-1` + `ACK alındı` → `FIN-WAIT-2`; `FIN-WAIT-2` + `FIN alındı` → `TIME-WAIT`; `CLOSE-WAIT` + `kapat` → `LAST-ACK`; `LAST-ACK` + `ACK alındı` → `CLOSED`; `TIME-WAIT` + `süre doldu` → `CLOSED`. Her durumda `RST alındı` → `CLOSED`, yalnız `LISTEN` RST'yi yok sayar. Tanımsız olayda durum değişmez. Ayrıca `yuru(durum, olaylar)` son durumu döndürsün.",baslangic:`GECIS = {
    ("LISTEN", "SYN alındı"): "ESTABLISHED",
    ("ESTABLISHED", "kapat"): "CLOSED",
}

def sonraki(durum, olay):
    return GECIS[(durum, olay)]

def yuru(durum, olaylar):
    for olay in olaylar:
        durum = sonraki(durum, olay)
    return durum

print(yuru("LISTEN", ["SYN alındı"]))`,cozum:`GECIS = {
    ("LISTEN", "SYN alındı"): "SYN-RECEIVED",
    ("SYN-RECEIVED", "ACK alındı"): "ESTABLISHED",
    ("ESTABLISHED", "kapat"): "FIN-WAIT-1",
    ("ESTABLISHED", "FIN alındı"): "CLOSE-WAIT",
    ("FIN-WAIT-1", "ACK alındı"): "FIN-WAIT-2",
    ("FIN-WAIT-2", "FIN alındı"): "TIME-WAIT",
    ("CLOSE-WAIT", "kapat"): "LAST-ACK",
    ("LAST-ACK", "ACK alındı"): "CLOSED",
    ("TIME-WAIT", "süre doldu"): "CLOSED",
}

def sonraki(durum, olay):
    if olay == "RST alındı":
        return durum if durum == "LISTEN" else "CLOSED"
    return GECIS.get((durum, olay), durum)

def yuru(durum, olaylar):
    for olay in olaylar:
        durum = sonraki(durum, olay)
    return durum

print(yuru("LISTEN", ["SYN alındı"]))`,sinama:`for d, o, b in [
    ("LISTEN", ["SYN alındı"], "SYN-RECEIVED"),
    ("LISTEN", ["SYN alındı", "ACK alındı"], "ESTABLISHED"),
    ("LISTEN", ["SYN alındı", "ACK alındı", "FIN alındı"], "CLOSE-WAIT"),
    ("ESTABLISHED", ["FIN alındı", "kapat", "ACK alındı"], "CLOSED"),
    ("ESTABLISHED", ["kapat", "ACK alındı", "FIN alındı"], "TIME-WAIT"),
    ("ESTABLISHED", ["kapat", "ACK alındı", "FIN alındı", "süre doldu"], "CLOSED"),
    ("SYN-RECEIVED", ["RST alındı"], "CLOSED"),
    ("LISTEN", ["RST alındı"], "LISTEN"),
    ("ESTABLISHED", ["süre doldu"], "ESTABLISHED"),
]:
    g = yuru(d, o)
    assert g == b, f"{d} + {o}: {b} bekleniyordu, {g} geldi."`,ipuclari:["Geçişleri `(durum, olay)` anahtarlı tek bir sözlükte tut. İç içe koşullardan daha kolay okunur ve denetlenir.","`sozluk.get(anahtar, varsayilan)` tanımsız olayda hata yerine varsayılanı verir. Varsayılan, şu anki durumun kendisi olsun.","RST kuralını tabloya dokuz kez yazmak yerine işlevin başında ele al ve `LISTEN` için istisna koy."],aciklama:"Güvenlik duvarları da benzer bir tablo tutar. Bağlantıya ait olmayan bir ACK geldiğinde, uyan durum bulunmadığı için paket düşürülür. `ss` çıktısındaki adlar bu makinenin durumlarıdır."},m=[{id:`s1`,zorluk:`kolay`,tur:`bosluk`,soru:`TCP bağlantısını başlatan ilk pakette hangi bayrak kuruludur?`,cevaplar:[`SYN`,`SYN bayrağı`],aciklama:`SYN (synchronize) başlangıç sıra numarasını bildirir. Yanıtta SYN ve ACK birlikte gelir.`},{id:`s2`,zorluk:`kolay`,tur:`secmeli`,soru:`Hangisi UDP'nin özelliğidir?`,secenekler:[{metin:`Kaybolan veriyi kendisi yeniden gönderir`,aciklama:`Bunu TCP yapar. UDP'de gerekiyorsa uygulama üstlenir.`},{metin:`Bağlantı kurmadan 8 baytlık başlıkla veri yollar`,dogru:!0,aciklama:`Kaynak kapı, hedef kapı, boy ve sağlama toplamı. Hepsi bu.`},{metin:`Verinin sırasını korumayı garanti eder`,aciklama:`Datagramlar farklı sırada gelebilir. Sıra garantisi TCP'dedir.`},{metin:`İçeriği kendiliğinden şifreler`,aciklama:`Ne TCP ne UDP şifreler. Bunu TLS, DTLS veya QUIC gibi protokoller yapar.`}]},{id:`s3`,zorluk:`orta`,tur:`log`,soru:`Bir sunucunun bağlantı özeti aşağıda. En olası açıklama hangisi?`,metin:`Durum        Adet   Farklı kaynak IP
LISTEN          3   -
ESTAB          41   38
SYN-RECV     1987   1960
TIME-WAIT      52   40`,secenekler:[{metin:`Uygulama bağlantıları kapatmayı unutuyor`,aciklama:`Bu durumda CLOSE-WAIT birikirdi.`},{metin:`Çok sayıda kullanıcı sayfayı aynı anda okuyor`,aciklama:`Gerçek kullanıcılar el sıkışmayı bitirir ve ESTAB sayısı artardı.`},{metin:`El sıkışmaları tamamlanmıyor, SYN taşkını olabilir`,dogru:!0,aciklama:`Yarım kalan bağlantılar kurulu olanların onlarca katı. Kaynak adresler sahte olabileceği için yalnız IP engellemek yetmez.`}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:`Bir kapıya bağlanırken "Connection refused" ile "zaman aşımı" arasındaki fark en çok neyi gösterir?`,secenekler:[{metin:`İlkinde RST geldi, ikincisinde hiç yanıt gelmedi`,dogru:!0,aciklama:`RST, makineye ulaşıldığını ve orada dinleyen olmadığını düşündürür. Sessizlikte paket bir kuralla düşürülmüş veya makineye hiç ulaşmamış olabilir.`},{metin:`İlkinde parola yanlış, ikincisinde kullanıcı adı`,aciklama:`Bu aşamada henüz uygulamaya ulaşılmadı. Parola sorulmaz.`},{metin:`İkisi aynıdır, işletim sistemi rastgele birini yazar`,aciklama:`İleti, gelen veya gelmeyen pakete göre belirlenir ve tanılamada değerlidir.`}]},{id:`s5`,zorluk:`orta`,tur:`kod`,soru:`TCP bayraklarını oku.`,dil:`python`,yonerge:"`bayraklar(bayt)` işlevi, bayrak baytında kurulu olanların adlarını `FIN SYN RST PSH ACK URG` sırasıyla liste olarak döndürmeli. FIN'in değeri 1, SYN 2, RST 4, PSH 8, ACK 16, URG 32'dir. Başlangıç kodu eşitlik sınıyor, bu yüzden birleşik bayrakları göremiyor.",baslangic:`ADLAR = ["FIN", "SYN", "RST", "PSH", "ACK", "URG"]

def bayraklar(bayt):
    return [ad for i, ad in enumerate(ADLAR) if bayt == 2 ** i]

print(bayraklar(0x12))`,cozum:`ADLAR = ["FIN", "SYN", "RST", "PSH", "ACK", "URG"]

def bayraklar(bayt):
    return [ad for i, ad in enumerate(ADLAR) if bayt & 2 ** i]

print(bayraklar(0x12))`,sinama:`for b, s in [(0x02, ["SYN"]), (0x12, ["SYN", "ACK"]), (0x18, ["PSH", "ACK"]), (0x11, ["FIN", "ACK"]), (0x04, ["RST"]), (0, []), (0x29, ["FIN", "PSH", "URG"])]:
    g = bayraklar(b)
    assert g == s, f"{b:#04x} için {s} bekleniyordu, {g} geldi."`,ipuclari:["Her bayrak ayrı bir bittir. Bir bitin kurulu olup olmadığı `==` ile değil `&` ile sınanır.","`0x12` ikilikte `010010`'dır: SYN (2) ve ACK (16) birlikte. Koşul: `bayt & 2 ** i`."],aciklama:"Günlüklerde bayrak çoğu zaman tek sayı olarak saklanır. SYN'i arayan `== 2` koşulu SYN-ACK'leri dışarıda bırakır; hangisini istediğini bilerek seç."},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`Bir UDP hizmeti 60 baytlık isteğe 3000 bayt yanıt veriyor ve internete açık. Güvenlik açısından asıl sorun nedir?`,secenekler:[{metin:`Yanıt tek pakete sığmadığı için istemci onu okuyamaz`,aciklama:`Parçalama sorun çıkarabilir ama buradaki asıl güvenlik sorunu değildir.`},{metin:`Hizmet, kaynak adresi sahte isteklerle başkasına trafik yansıtabilir`,dogru:!0,aciklama:`UDP'de el sıkışma olmadığı için adres doğrulanmadan yanıt verilir. 50 kat büyütme, küçük trafikle büyük yük oluşturur. Erişimi sınırlamak ve yanıt hızını kısıtlamak gerekir.`},{metin:`UDP kullanan hizmetler günlük tutamaz`,aciklama:`Günlük uygulamanın işidir ve UDP hizmetleri de tutabilir.`},{metin:`UDP kapıları güvenlik duvarında engellenemez`,aciklama:`Engellenebilir. Durum tutan güvenlik duvarları UDP akışlarını da izler.`}]}],h=[{on:`TCP onay numarası neyi söyler?`,arka:`Sıradaki beklenen baytın numarasını. O numaraya kadarki her şey alınmıştır.`},{on:`TIME-WAIT kimde ve neden olur?`,arka:`İlk kapatan tarafta. Geç kalan paketler yeni bağlantıya karışmasın ve son onay yinelenebilsin diye.`},{on:`CLOSE-WAIT birikmesi neyi gösterir?`,arka:`Yerel uygulamanın bağlantıyı kapatmadığını.`},{on:`Akış denetimi ile tıkanıklık denetimi farkı?`,arka:`Akış denetimi alıcıyı, tıkanıklık denetimi ağı korur.`},{on:`SYN çerezi ne sağlar?`,arka:`Sunucunun yarım bağlantı için bellek ayırmadan SYN-ACK yollamasını.`}],g=[{terim:`Üçlü el sıkışma`,en:`three-way handshake`,tanim:`TCP bağlantısını kuran SYN, SYN-ACK, ACK değişimi.`},{terim:`Sıra numarası`,en:`sequence number`,tanim:`TCP akışındaki baytın 32 bitlik konumu.`},{terim:`Alma penceresi`,en:`receive window`,tanim:`Alıcının onaysız kabul edebileceği bayt miktarı.`},{terim:`Yansıtma`,en:`reflection`,tanim:`Sahte kaynak adresle bir hizmetin yanıtını kurbana yöneltme.`}],_=[{ad:`RFC 9293: TCP (RFC 793'ün yerini aldı)`,url:`https://www.rfc-editor.org/rfc/rfc9293.html`},{ad:`RFC 768: UDP`,url:`https://www.rfc-editor.org/rfc/rfc768.html`},{ad:`RFC 8085: UDP kullanım kuralları`,url:`https://www.rfc-editor.org/rfc/rfc8085.html`},{ad:`RFC 4987: SYN taşkını ve önlemler`,url:`https://www.rfc-editor.org/rfc/rfc4987.html`},{ad:`IANA: Hizmet adları ve kapı numaraları`,url:`https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml`},{ad:`man7: ss(8)`,url:`https://man7.org/linux/man-pages/man8/ss.8.html`}],v={Sezgi:`İki tür haberleşme düşün. Birincisi telefon: Önce "Alo, duyuyor musun?" dersin, karşıdaki "Duyuyorum, sen?" der. Konuşurken "Son cümleyi kaçırdım" deyince yinelersin. Sonunda vedalaşıp kapatırsın.

İkincisi megafon: Maçta "Top sağa geçti!" diye bağırırsın. Duyan duyar. Kaçıran için yinelemezsin, çünkü top çoktan başka yere gitmiştir.

TCP telefondur, UDP megafon. Banka işleminde eksik bir rakam kabul edilemez. Canlı yayında ise bir karenin kaybı, bütün yayının beklemesinden iyidir.

Benzetmenin sınırı: UDP kullanan uygulama güvenilir olamaz diye bir kural yok. QUIC gibi protokoller UDP üstünde kendi onay ve yineleme düzenini kurar. TCP'nin güvenilirliği de "karşı taraf işledi" demek değildir; yalnız baytların karşı işletim sistemine vardığını gösterir.`,"Teknik anlatım":`### Kapılar ve bağlantı kimliği

Kapı 16 bitlik bir sayıdır. IANA üç aralık tanımlar: 0-1023 sistem kapıları, 1024-49151 kayıtlı kapılar, 49152-65535 dinamik kapılar. İşletim sistemleri geçici kapı aralığını kendileri seçer ve bu aralık IANA'nınkinden farklı olabilir.

Bir TCP bağlantısı dört değerle tanınır: kaynak IP, kaynak kapı, hedef IP, hedef kapı. Bu yüzden binlerce istemci aynı 443 kapısına aynı anda bağlanabilir.

### TCP başlığı

\`\`\`
kaynak kapı 2 | hedef kapı 2 | sıra no 4 | onay no 4
boy + bayraklar 2 | pencere 2 | sağlama 2 | acil 2 | seçenekler
\`\`\`

Altı bayrağı tanıman yeter: **SYN** başlatır, **ACK** onaylar, **FIN** düzgün kapatır, **RST** anında keser, **PSH** veriyi bekletmeden uygulamaya verdirir, **URG** nadiren kullanılır.

### Güvenilirlik nasıl sağlanır

Her baytın bir sıra numarası vardır. Alıcı, kesintisiz aldığı son baytın bir fazlasını onaylar. Gönderen onay almazsa yeniden yollar. İki tetikleyici vardır: sürenin dolması ve aynı onayın art arda gelmesi. İkincisi "arada bir parça eksik" işaretidir ve daha hızlıdır.

Başlangıç numarası tahmin edilemez biçimde seçilir. Tahmin edilebilseydi, trafiği görmeyen biri bile bağlantıya veri sokmayı deneyebilirdi.

### İki ayrı fren

**Akış denetimi** alıcıyı korur. Alıcı her pakette "şu kadar yerim kaldı" der. Pencere sıfıra inerse gönderen durur. Yavaş okuyan bir uygulama kendini böyle ele verir.

**Tıkanıklık denetimi** ağı korur. Gönderen küçük bir hızla başlar, onay geldikçe artırır, kayıp görünce yavaşlar. Yeni bir bağlantının ilk saniyede yavaş olmasının nedeni budur ve bağlantıyı yeniden kullanmak bu yüzden kazandırır.

### Durumlar

| Durum | Anlamı | Birikirse |
|---|---|---|
| LISTEN | bağlantı bekliyor | beklenmeyen hizmet olabilir |
| SYN-RECEIVED | el sıkışma yarım | SYN taşkını veya dönüş yolu sorunu |
| ESTABLISHED | veri akabilir | yoğunluk |
| CLOSE-WAIT | karşı taraf kapattı, uygulama kapatmadı | uygulama hatası |
| TIME-WAIT | kapatan taraf bekliyor | çoğu zaman olağan |

\`ss\` bu adları kısaltır: \`ESTAB\`, \`SYN-RECV\` gibi. Kendi cihazında dinleyen TCP kapılarını aşağıdaki komutla görürsün. \`-t\` TCP, \`-l\` yalnız dinleyenler, \`-n\` sayıları ada çevirme demektir. Komut yalnız okur. Yeni Android sürümleri bu bilgiyi kısıtladığı için boş liste veya izin hatası alabilirsin; Linux bilgisayarda tam çalışır.

\`\`\`termux
ss -tln
\`\`\`

### UDP

Başlık 8 bayttır: iki kapı, boy, sağlama toplamı. Bağlantı, sıra, onay ve hız denetimi yoktur. DNS, NTP, DHCP ve canlı ses bu sadelikten yararlanır. Karşılığında sorumluluk uygulamaya geçer: Kaybı fark etmek, tıkanıklığa uyum sağlamak ve yanıtın gerçekten sorulana ait olduğunu denetlemek onun işidir.

### Hangisini seçmeli?

- Her bayt gerekli, sıra önemli: TCP.
- Tek soru, tek kısa yanıt: UDP, yanıt gelmezse yeniden sor.
- Eski veri değersiz: UDP.
- Düşük gecikme ile güvenilirlik bir arada: UDP üstünde QUIC gibi hazır bir protokol. Kendininkini yazmak genellikle kötü fikirdir.`,Örnekler:`İlk örnek 20 baytlık ham bir TCP başlığını çözer.

\`\`\`python calistir
import struct

ham = bytes.fromhex("01bbc35c" "00001388" "000003e9" "5012" "faf0" "0000" "0000")
kaynak, hedef, sira, onay, boy_bayrak, pencere, _, _ = struct.unpack("!HHIIHHHH", ham)

adlar = ["FIN", "SYN", "RST", "PSH", "ACK", "URG"]
kurulu = [a for i, a in enumerate(adlar) if boy_bayrak >> i & 1]
print(f"{kaynak} -> {hedef}  {'+'.join(kurulu)}")
print(f"seq={sira} ack={onay} pencere={pencere} başlık={(boy_bayrak >> 12) * 4} bayt")
\`\`\`
\`\`\`cikti
443 -> 50012  SYN+ACK
seq=5000 ack=1001 pencere=64240 başlık=20 bayt
\`\`\`

**Satır satır**

- \`HHIIHHHH\` toplam 20 bayttır ve başlıktaki alanlarla aynı sıradadır.
- \`boy_bayrak\` iki bilgi taşır. Üst 4 bit başlık boyudur, alt bitler bayraklardır.
- Kaynak kapı 443 ve bayraklar SYN+ACK olduğuna göre bu, sunucunun el sıkışmadaki ikinci paketidir.
- \`ack=1001\`, istemcinin 1000 numaralı SYN'ini onaylar.

İkinci örnek, alıcının eksik parçada nasıl davrandığını gösterir.

\`\`\`python calistir
def alici(paketler, beklenen):
    ara = {}
    for sira, veri in paketler:
        ara[sira] = veri
        while beklenen in ara:
            beklenen += len(ara.pop(beklenen))
        print(f"seq={sira} len={len(veri)}  ->  ack={beklenen}  bekleyen={sorted(ara)}")

alici([(1001, "a" * 100), (1201, "c" * 100), (1301, "d" * 100), (1101, "b" * 100)], 1001)
\`\`\`
\`\`\`cikti
seq=1001 len=100  ->  ack=1101  bekleyen=[]
seq=1201 len=100  ->  ack=1101  bekleyen=[1201]
seq=1301 len=100  ->  ack=1101  bekleyen=[1201, 1301]
seq=1101 len=100  ->  ack=1401  bekleyen=[]
\`\`\`

**Satır satır**

- İlk parça sırada olduğu için onay 1101'e ilerler.
- 1101 kaybolmuş. Sonraki iki parça saklanır ama onay ilerlemez; gönderen aynı \`ack=1101\` değerini yineleyen onaylar görür.
- Eksik parça gelince \`while\` döngüsü bekleyenleri de bir seferde işler ve onay 1401'e atlar.
- Uygulama bu süre boyunca hiçbir veri görmez. Tek kaybın arkadaki her şeyi bekletmesine baş tıkanması denir; HTTP dersinde yeniden karşına çıkacak.`,"Sık yapılan hatalar":"- **Bir `recv` çağrısının bir iletiye denk geldiğini sanmak.** TCP bayt akışıdır, ileti sınırı tutmaz. Düzeltme: Uzunluk alanı veya ayraç kullan.\n- **TIME-WAIT görünce hata aramak.** Kısa bağlantılar açan sistemde olağandır. Düzeltme: Bağlantıyı yeniden kullan, çekirdek ayarıyla oynamadan önce ölç.\n- **Hizmeti bütün adreslerde dinletmek.** `0.0.0.0` her arayüz demektir. Düzeltme: Yalnız yerel kullanılacaksa 127.0.0.1'e bağla.\n- **UDP'de yanıtı denetlemeden kabul etmek.** Kaynak adresi sahte olabilir. Düzeltme: İstek kimliğini ve kaynağı doğrula.","Güvenlik döngüsü":`### Neden

TCP sunucusu, SYN alınca yarım bağlantı için yer ayırır. Tamamlanmayan çok sayıda istek bu yeri doldurursa gerçek kullanıcı bağlanamaz. UDP'de ise adres doğrulaması yoktur; büyük yanıt veren açık bir hizmet, başkasına trafik yansıtmak için kullanılabilir. En sık görülen sorun daha sıradandır: Kimsenin bilmediği bir hizmet internete açık bir kapıda dinliyordur.

### Tespit

Durum başına bağlantı sayısını izle ve olağan değerini bil. SYN-RECEIVED artarken ESTABLISHED artmıyorsa taşkından kuşkulan. UDP hizmetinde çıkan baytın giren bayta oranını ölç. Dinleyen kapı listesini onaylı listeyle düzenli karşılaştır ve farkı uyarı yap.

### Düzeltme

SYN çerezlerini aç, yarım bağlantı kuyruğunu büyüt ve sağlayıcının süzme hizmetini devreye al. Kaynak IP'yi engellemek tek başına yetmez, adresler sahte olabilir. Yansıtmada kullanılan UDP hizmetini yalnız bilinen istemcilere aç ve yanıt hızını sınırla. Gereksiz hizmeti durdur.

### Önleme

Varsayılan kural engelleme olsun, yalnız gereken kapıları aç. Hizmetleri gereken en dar adrese bağla. Ağından sahte kaynak adresli paket çıkmasını engelle. Yeni bir hizmet yayına alınırken dinlediği adres ve kapıyı kontrol listesine yaz.`,Özet:`- TCP bağlantı kurar, baytları numaralar, onaylar ve gerekirse yineler. UDP yalnız yollar.
- Onay numarası sıradaki beklenen bayttır; SYN ve FIN birer numara tüketir.
- Akış denetimi alıcıyı, tıkanıklık denetimi ağı korur.
- SYN-RECEIVED ve CLOSE-WAIT birikmesi farklı sorunları gösterir.
- Her dinleyen kapının bir gerekçesi ve sahibi olmalıdır.`},y={id:e,baslik:t,sure:60,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};