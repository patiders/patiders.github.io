var e=`3.1.4`,t=`IPv6`,n=50,r=[`3.1.2`,`3.1.3`],i=[`Bir IPv6 adresini standart kısa biçime getirebilirsin`,`Bağlantı yerel, küresel ve benzersiz yerel adresleri önekinden ayırabilirsin`,`Bir cihazın yönlendirici duyurusuyla kendine nasıl adres ürettiğini anlatabilirsin`,`Yalnız IPv4 için yazılmış güvenlik kurallarının bıraktığı açığı bulabilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-J`,l=`ajan-inceleyici-11`,u=`2026-12-23`,d={tur:`akis`,baslik:`Bir cihaz IPv6 ağına nasıl katılır`,adimlar:[{baslik:`Bağlantı yerel adres`,metin:`Arayüz açılınca cihaz kimseye sormadan fe80 ile başlayan bir adres üretir.`,kod:`fe80::a1b2:c3d4:e5f6:1234`},{baslik:`Çakışma denetimi`,metin:`Adresi kullanmadan önce "bu adresi kullanan var mı?" diye sorar. Yanıt gelmezse adres onundur.`,kod:`ICMPv6 135  kaynak ::`},{baslik:`Yönlendirici sorusu ve duyurusu`,metin:`Cihaz yönlendirici arar. Yönlendirici ağın önekini ve ömrünü duyurur.`,kod:`133 ->  /  <- 134  önek 2001:db8:42:7::/64`},{baslik:`Küresel adres`,metin:`Cihaz öneki alır, son 64 biti kendisi üretir. Gizlilik için bu bölüm rastgele ve geçici olabilir.`,kod:`2001:db8:42:7:9d3e:51aa:7c20:88f1`},{baslik:`Komşu keşfi`,metin:`Yerel bir hedefin MAC adresi ARP ile değil ICMPv6 komşu sorusuyla bulunur.`,kod:`135 kimde?  /  136 bende`}]},f=[{yonerge:"`2001:0db8:0000:0042:0000:0000:0000:0010` adresini en kısa standart biçimde yaz.",ipucu:"Her grubun baştaki sıfırlarını sil. Sonra en uzun sıfır dizisini `::` yap.",cevaplar:[`2001:db8:0:42::10`],aciklama:"Üç gruplu dizi, tek gruptan uzundur; `::` oraya konur. Tek sıfır grubu `0` olarak kalır."},{yonerge:`Bir IPv6 alt ağının olağan önek uzunluğu kaçtır? (/ ile yaz)`,ipucu:`Adresin tam yarısı.`,cevaplar:[`/64`,`64`],aciklama:`Otomatik adres üretimi son 64 biti cihaza bırakır. Bu yüzden yerel ağlara /64 verilir.`},{yonerge:"`fe80::1` adresi yönlendiriciden geçip başka ağa ulaşabilir mi? (evet/hayır)",ipucu:`fe80::/10 bloğunun adında yanıt gizli: bağlantı yerel.`,cevaplar:[`hayır`,`ulaşamaz`,`geçemez`],aciklama:"Bağlantı yerel adresler yalnız o bağlantıda geçerlidir ve yönlendirilmez. Bu yüzden kullanırken arayüz de yazılır: `fe80::1%eth0`."},{yonerge:`Bir kuruma 2001:db8:42::/48 verildi. Kaç tane /64 alt ağ kurabilir?`,ipucu:`64 - 48 = 16 bit alt ağ numarasına kalır.`,cevaplar:[`65536`,`65.536`,`65 536`,`2^16`],aciklama:`2 üssü 16 = 65.536. IPv6 planlamasında soru "kaç makine" değil "kaç alt ağ" olur.`}],p={dil:`python`,yonerge:"`kisalt(adres)` işlevi sekiz grubu da yazılmış bir IPv6 adresini RFC 5952'ye göre kısaltmalı: harfler küçük, baştaki sıfırlar silinmiş, **en uzun** sıfır dizisi `::`. Eşitlik varsa ilk dizi kısalır. Tek bir sıfır grubu `::` yapılmaz. `ipaddress` modülünü kullanma. Başlangıç kodu ilk bulduğu sıfırı kısaltıyor.",baslangic:`def kisalt(adres):
    g = [format(int(x, 16), "x") for x in adres.split(":")]
    if "0" in g:
        i = g.index("0")
        return ":".join(g[:i]) + "::" + ":".join(g[i + 1:])
    return ":".join(g)

print(kisalt("2001:0DB8:0000:0042:0000:0000:0000:0010"))`,cozum:`def kisalt(adres):
    g = [format(int(x, 16), "x") for x in adres.split(":")]
    en_bas, en_boy, i = 0, 0, 0
    while i < 8:
        j = i
        while j < 8 and g[j] == "0":
            j += 1
        if j - i > en_boy:
            en_bas, en_boy = i, j - i
        i = max(j, i + 1)
    if en_boy < 2:
        return ":".join(g)
    return ":".join(g[:en_bas]) + "::" + ":".join(g[en_bas + en_boy:])

print(kisalt("2001:0DB8:0000:0042:0000:0000:0000:0010"))`,sinama:`for a, b in [
    ("2001:0DB8:0000:0042:0000:0000:0000:0010", "2001:db8:0:42::10"),
    ("0000:0000:0000:0000:0000:0000:0000:0001", "::1"),
    ("0000:0000:0000:0000:0000:0000:0000:0000", "::"),
    ("2001:0db8:0000:0001:0001:0001:0001:0001", "2001:db8:0:1:1:1:1:1"),
    ("2001:0db8:0000:0000:0001:0000:0000:0001", "2001:db8::1:0:0:1"),
    ("fe80:0000:0000:0000:0000:0000:0000:0000", "fe80::"),
    ("2001:0db8:0001:0002:0003:0004:0005:0006", "2001:db8:1:2:3:4:5:6"),
]:
    g = kisalt(a)
    assert g == b, f"{a} için {b} bekleniyordu, {g} geldi."`,ipuclari:[`Önce en uzun sıfır dizisinin başını ve boyunu bul, sonra kes. Bulmak ve kesmek ayrı işlerdir.`,"İç içe iki `while` kullan: Dıştaki konumu ilerletir, içteki sıfırları sayar. Yeni dizi ancak eskisinden **büyükse** onun yerine geçsin; böylece eşitlikte ilki kalır.",'Boy 2\'den küçükse `":".join(g)` döndür. Değilse `":".join(g[:bas]) + "::" + ":".join(g[bas+boy:])` hem baştaki hem sondaki durumu doğru verir.'],aciklama:"Aynı adresin birden çok geçerli yazımı vardır. Günlükte `2001:DB8::10` arayıp `2001:db8:0:0:0:0:0:10` satırını kaçırmak kolaydır. Karşılaştırmadan önce tek biçime getirmek bu yüzden güvenlik işidir."},m=[{id:`s1`,zorluk:`kolay`,tur:`bosluk`,soru:`IPv6 adresi kaç bittir?`,cevaplar:[`128`,`128 bit`],aciklama:`Sekiz grup, her biri 16 bit: 8 × 16 = 128.`},{id:`s2`,zorluk:`kolay`,tur:`secmeli`,soru:`Hangisi geçersiz bir IPv6 yazımıdır?`,secenekler:[{metin:"`::1`",aciklama:`Geçerlidir. Makinenin kendisini gösteren geri döngü adresidir.`},{metin:"`2001:db8::42::1`",dogru:!0,aciklama:"`::` iki kez kullanılmış. Her birinin kaç grup sakladığı bilinemez, bu yüzden yalnız bir kez yazılabilir."},{metin:"`fe80::1:0:0:1`",aciklama:`Geçerlidir. Kısaltmadan sonra sıfır grupları açık yazılabilir.`},{metin:"`2001:db8:0:1:1:1:1:1`",aciklama:`Geçerlidir. Tek sıfır grubu olduğu gibi yazılır.`}]},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:`IPv6'da ARP'nin görevini ne üstlenir?`,secenekler:[{metin:`DHCPv6`,aciklama:`DHCPv6 adres ve ayar dağıtabilir ama komşunun MAC'ini bulmaz.`},{metin:`Yayın çerçeveleriyle çalışan yeni bir ARP sürümü`,aciklama:`IPv6'da yayın adresi yoktur; onun yerine çoklu yayın kullanılır.`},{metin:`ICMPv6 ile taşınan komşu keşfi`,dogru:!0,aciklama:`Komşu sorusu 135, komşu duyurusu 136 türündedir (RFC 4861). ICMPv6'yı bütünüyle kapatmak bu yüzden IPv6'yı bozar.`}]},{id:`s4`,zorluk:`orta`,tur:`log`,soru:`Sunucudaki dinleyen kapılar ve güvenlik duvarı özeti aşağıda. Asıl açık nerede?`,metin:`LISTEN 0.0.0.0:443      nginx
LISTEN [::]:443         nginx
LISTEN 0.0.0.0:5432     postgres
LISTEN [::]:5432        postgres

ipv4 kural: 443 izin, diğerleri engelle
ipv6 kural: (kural yok, varsayılan izin)`,secenekler:[{metin:`Web sunucusu iki sürümde de dinliyor`,aciklama:`Herkese açık bir web hizmetinde beklenen durumdur.`},{metin:`Veritabanına IPv6 üzerinden ulaşılabiliyor`,dogru:!0,aciklama:`IPv4'te engellenen 5432, IPv6'da kuralsız kalmış. Kuralın iki sürümde de olması, veritabanının da yalnız gereken adreste dinlemesi gerekir.`},{metin:`Veritabanı IPv4'te internete açık`,aciklama:`0.0.0.0'da dinliyor ama IPv4 kuralı 443 dışındakileri engelliyor.`}]},{id:`s5`,zorluk:`orta`,tur:`hata`,soru:`Bu planda hangi satır otomatik adres üretimini (SLAAC) bozar?`,metin:`kurum     2001:db8:42::/48
ofis      2001:db8:42:1::/64
depo      2001:db8:42:2::/64
misafir   2001:db8:42:3::/120`,secenekler:[{metin:`kurum`,aciklama:`/48 bir kurum için olağan büyüklüktür ve 65.536 alt ağ verir.`},{metin:`ofis`,aciklama:`/64, yerel ağ için beklenen önektir.`},{metin:`depo`,aciklama:`Farklı alt ağ numarası ve /64. Sorun yok.`},{metin:`misafir`,dogru:!0,aciklama:`/120 yalnız 256 adres bırakır. Cihazlar son 64 biti kendileri ürettiği için yerel ağda /64 gerekir. IPv4'teki tasarruf alışkanlığı burada zarar verir.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:"Kurgu bir ofiste IPv6 hiç kurulmamış. Buna karşın bilgisayarlar birden `2001:db8:bad::/64` önekinden adres alıyor ve DNS istekleri tanınmayan bir makineye gidiyor. En olası neden?",secenekler:[{metin:`Yerel ağdaki bir cihaz yönlendirici duyurusu yapıyor`,dogru:!0,aciklama:`Modern işletim sistemleri IPv6'yı açık tutar ve gelen duyuruya uyar. Duyuru DNS sunucusu da bildirebilir. Kasıtlı saldırı da olabilir, yanlışlıkla takılmış bir ev yönlendiricisi de.`},{metin:`İnternet sağlayıcısı uzaktan bilgisayarlara adres atıyor`,aciklama:`Yönlendirici duyurusu bağlantı yereldir, uzaktan yönlendirilip gelmez.`},{metin:`Bilgisayarlar IPv4 adreslerini kendiliğinden IPv6'ya çeviriyor`,aciklama:`Böyle bir dönüşüm yeni bir önek ve tanınmayan bir DNS sunucusu ortaya çıkarmaz.`}]}],h=[{on:"IPv6 kısaltmada `::` kaç kez kullanılır?",arka:`Yalnız bir kez ve en uzun sıfır dizisi için.`},{on:`fe80::/10 nedir?`,arka:`Bağlantı yerel adresler. Yönlendirilmez, her IPv6 arayüzünde bulunur.`},{on:`fc00::/7 nedir?`,arka:`Benzersiz yerel adresler. Kurum içi kullanım içindir, internette yönlendirilmez.`},{on:`SLAAC nedir?`,arka:`Cihazın, yönlendiricinin duyurduğu /64 öneke kendi ürettiği 64 biti ekleyerek adres almasıdır.`},{on:`IPv6'da NAT olmaması güvenlik duvarını gereksiz kılar mı?`,arka:`Hayır. Cihazlar küresel adresli olduğu için durum bilgili bir güvenlik duvarı özellikle gerekir.`}],g=[{terim:`SLAAC`,en:`Stateless Address Autoconfiguration`,tanim:`Cihazın yönlendirici duyurusundan kendi IPv6 adresini üretmesi.`},{terim:`Komşu keşfi`,en:`Neighbor Discovery`,tanim:`IPv6'da MAC bulma, yönlendirici arama ve çakışma denetimini yapan ICMPv6 iletileri.`},{terim:`Yönlendirici duyurusu`,en:`Router Advertisement`,tanim:`Yönlendiricinin öneki ve ağ ayarlarını bildirdiği ICMPv6 134 iletisi.`},{terim:`Çoklu yayın`,en:`multicast`,tanim:`Yalnız bir gruba üye olan cihazlara gönderim.`},{terim:`Çift yığın`,en:`dual stack`,tanim:`Bir cihazın IPv4 ve IPv6'yı birlikte kullanması.`}],_=[{ad:`RFC 8200: IPv6`,url:`https://www.rfc-editor.org/rfc/rfc8200.html`},{ad:`RFC 4291: IPv6 adres mimarisi`,url:`https://www.rfc-editor.org/rfc/rfc4291.html`},{ad:`RFC 5952: IPv6 adreslerinin yazımı`,url:`https://www.rfc-editor.org/rfc/rfc5952.html`},{ad:`RFC 4861: Komşu keşfi`,url:`https://www.rfc-editor.org/rfc/rfc4861.html`},{ad:`RFC 8981: Geçici adresler`,url:`https://www.rfc-editor.org/rfc/rfc8981.html`},{ad:`RFC 6105: Yönlendirici duyurusu koruması (RA-Guard)`,url:`https://www.rfc-editor.org/rfc/rfc6105.html`},{ad:`IANA: IPv6 özel amaçlı adresler`,url:`https://www.iana.org/assignments/iana-ipv6-special-registry/iana-ipv6-special-registry.xhtml`}],v={Sezgi:`Bir şehirde telefon numaraları tükenmiş. Çözüm olarak her apartmana tek numara verilmiş, içerideki daireler santral üzerinden ayrılıyor. İşe yarıyor ama dışarıdan bir daireyi doğrudan arayamıyorsun, santral her görüşmeyi defterine yazmak zorunda.

Sonra numaralar uzatılıyor. Artık her daireye, hatta her odaya ayrı numara düşüyor. Santrale gerek kalmıyor. IPv6 budur: 32 bit yerine 128 bitlik adres.

Yalnız dikkat: Santral, istemeden bir kapıcı görevi de görüyordu. Dışarıdan arayan daireye doğrudan ulaşamıyordu. Herkesin kendi numarası olunca kapıya gerçek bir görevli koyman gerekir. IPv6'da bu görevli güvenlik duvarıdır.

Benzetmenin sınırı: Telefon numarası sana verilir. IPv6'da cihazın adresinin son yarısını çoğu zaman kendisi üretir ve bu bölümü düzenli olarak değiştirebilir.`,"Teknik anlatım":`### Yazım kuralları

Adres 16 bitlik sekiz gruptur. RFC 5952 tek bir önerilen biçim tanımlar:

1. Her grubun baştaki sıfırları yazılmaz. \`0042\` yerine \`42\`.
2. En uzun sıfır dizisi \`::\` olur. Eşitse ilki seçilir.
3. Tek sıfır grubu \`::\` yapılmaz.
4. Harfler küçüktür.

Kapı numarası eklerken adres köşeli ayraca alınır: \`[2001:db8::10]:443\`. Yoksa son grubun nerede bittiği anlaşılmaz.

### Adres türleri

| Blok | Tür | Kapsam |
|---|---|---|
| \`::1/128\` | geri döngü | makinenin kendisi |
| \`fe80::/10\` | bağlantı yerel | yalnız o bağlantı |
| \`fc00::/7\` | benzersiz yerel | kurum içi |
| \`2000::/3\` | küresel tekil | internet |
| \`ff00::/8\` | çoklu yayın | gruba göre |
| \`2001:db8::/32\`, \`3fff::/20\` | belge | örneklerde |

Bir arayüzün aynı anda birkaç IPv6 adresi olması olağandır: bir bağlantı yerel, bir kalıcı küresel ve bir veya daha çok geçici adres. **Yayın adresi yoktur**; yerine çoklu yayın gelir.

### Başlıkta neler değişti

IPv6 başlığı sabit 40 bayttır. Sağlama toplamı kaldırılmıştır, çünkü üst katmanlar zaten denetler. TTL'nin adı **hop limit** olur. Seçenekler, asıl başlığın ardına zincirlenen uzantı başlıklarına taşınır. Yönlendiriciler paket parçalamaz; büyük gelen paketi atıp gönderene ICMPv6 "paket çok büyük" iletisi yollar. Her bağlantı en az 1280 baytlık paketi taşımalıdır.

### Adresin oluşması

Cihaz önce bağlantı yerel adresini üretir ve çakışma olup olmadığını sorar. Sonra yönlendirici arar. Yönlendirici duyurusu (RA) öneki, geçerlilik süresini ve isteğe bağlı olarak DNS sunucusunu bildirir. Cihaz önekin arkasına kendi 64 bitini ekler. Buna **SLAAC** denir.

Eskiden son 64 bit MAC adresinden türetilirdi. Bu, telefonun hangi ağda olursa olsun aynı kuyruğu taşıması, yani izlenebilmesi demekti. Bugün iki yöntem kullanılır: ağa göre değişen ama aynı ağda kararlı kalan kimlik (RFC 7217) ve dışarı bağlanırken kullanılan kısa ömürlü **geçici adres** (RFC 8981).

Kurumlar ayrıca DHCPv6 kullanabilir. Hangisinin kullanılacağını yine yönlendirici duyurusundaki bayraklar söyler.

### Alt ağ planı

Yerel ağa her zaman /64 verilir. Bu israf gibi görünür ama tasarım böyledir. /48 alan bir kurumda alt ağ numarası için 16 bit kalır ve bu grup okunaklı kullanılabilir: \`2001:db8:42:10::/64\` ofis, \`2001:db8:42:20::/64\` sunucular.

### IPv4 ile birlikte yaşamak

Çoğu ağ **çift yığındır**: Her cihazda iki sürüm birden çalışır. Ad çözülürken hem A hem AAAA sorulur ve uygulama genellikle hızlı yanıt vereni seçer. Buradan çıkan güvenlik kuralı kısadır: Her kural, her günlük ve her envanter iki sürümü de kapsamalıdır.`,Örnekler:`İlk örnek aynı adresin farklı yazımlarını karşılaştırır ve adresleri türüne göre ayırır.

\`\`\`python calistir
import ipaddress

yazimlar = ["2001:0DB8:0:0:0:0:0:10", "2001:db8::10", "2001:db8:0:0::0010"]
print(len(set(yazimlar)), "farklı yazım,", len({ipaddress.ip_address(y) for y in yazimlar}), "adres")

for y in ["fe80::1", "fd42:7:1::5", "ff02::1", "::1"]:
    a = ipaddress.ip_address(y)
    tur = ("geri döngü" if a.is_loopback else "bağlantı yerel" if a.is_link_local
           else "çoklu yayın" if a.is_multicast else "benzersiz yerel" if a in ipaddress.ip_network("fc00::/7")
           else "diğer")
    print(f"{y:12} {tur}")
\`\`\`
\`\`\`cikti
3 farklı yazım, 1 adres
fe80::1      bağlantı yerel
fd42:7:1::5  benzersiz yerel
ff02::1      çoklu yayın
::1          geri döngü
\`\`\`

**Satır satır**

- Metin olarak üç ayrı değer var. \`ip_address\` hepsini aynı 128 bitlik sayıya çevirir.
- Günlük karşılaştırırken ve engelleme listesi yazarken bu dönüşümü yapmazsan satır kaçırırsın.
- Koşulların sırası önemlidir; özel türler önce denenir.

İkinci örnek, bir kurumun /48 bloğundan alt ağ çıkarır ve geçici adreslerin günlükte ne anlama geldiğini gösterir.

\`\`\`python calistir
import ipaddress
from collections import Counter

kurum = ipaddress.ip_network("2001:db8:42::/48")
adlar = {0x10: "ofis", 0x20: "sunucu", 0x30: "misafir"}
plan = {ipaddress.ip_network((int(kurum.network_address) | no << 64, 64)): ad for no, ad in adlar.items()}

gunluk = ["2001:db8:42:30:9d3e:51aa:7c20:88f1", "2001:db8:42:30:1c02:9e4f:aa10:3b7d",
          "2001:db8:42:30:9d3e:51aa:7c20:88f1", "2001:db8:42:10::25"]
print("adrese göre:", len(set(gunluk)), "kaynak")
print("/64'e göre :", Counter(plan[ipaddress.ip_network(a + "/64", strict=False)] for a in gunluk))
\`\`\`
\`\`\`cikti
adrese göre: 3 kaynak
/64'e göre : Counter({'misafir': 3, 'ofis': 1})
\`\`\`

**Satır satır**

- \`no << 64\` alt ağ numarasını dördüncü gruba yerleştirir. Son 64 bit cihaza kalır.
- \`strict=False\` makine adresinden ağını bulmamıza izin verir.
- Adrese göre saydığında üç kaynak görürsün. Oysa misafir ağındaki iki adres, geçici adresini yenilemiş tek bir telefon olabilir.
- Bu yüzden IPv6'da deneme sınırı koyarken çoğu zaman tek adres yerine /64 öneki sayılır.`,"Sık yapılan hatalar":`- **ICMPv6'yı bütünüyle engellemek.** Komşu keşfi ve paket boyu bildirimi durur. Düzeltme: RFC 4890'daki gibi türe göre süz.
- **"IPv6 kullanmıyoruz" demek.** İşletim sistemleri onu açık getirir. Düzeltme: Ya düzgün yönet ya da bilinçli biçimde kapat ve denetle.
- **Yerel ağa /64'ten uzun önek vermek.** SLAAC çalışmaz. Düzeltme: Yerel ağ için /64 kullan.
- **Adresi metin olarak karşılaştırmak.** Aynı adresin çok yazımı var. Düzeltme: Önce ayrıştır, sonra karşılaştır.
- **Tek adresi engelleyip bitti sanmak.** Cihaz aynı /64 içinde yeni adres üretir. Düzeltme: Öneki değerlendir.`,"Güvenlik döngüsü":`### Neden

IPv6 açık ama yönetilmeyen bir ağda iki sorun doğar. Birincisi, güvenlik duvarı kuralı yalnız IPv4 için yazılmıştır ve hizmet diğer sürümden görünür. İkincisi, yönlendirici duyurusu varsayılan durumda doğrulanmaz; yerel bir cihaz kendini yönlendirici ve DNS sunucusu olarak tanıtabilir.

### Tespit

Dinleyen kapılar listesinde \`[::]\` satırlarını ara ve her birinin IPv6 kuralı olup olmadığına bak. Uç cihazlarda beklenmeyen önek, ağ geçidi veya DNS sunucusu görülmesi uyarıdır. Beklenen yönlendiricinin bağlantı yerel adresini kaydet ve başka kaynaktan gelen 134 türü iletileri işaretle.

### Düzeltme

Eksik IPv6 kuralını IPv4 kuralıyla aynı anlama gelecek biçimde ekle. Yalnız iç kullanım için olan hizmeti belirli bir adrese bağla. Sahte duyuru yapan girişi anahtardan bulup kapat, sonra istemcilerin adres ve DNS ayarını yenile.

### Önleme

Anahtarlarda yönlendirici duyurusu korumasını (RA-Guard) aç; duyuruya yalnız yönlendiricinin bağlı olduğu girişten izin ver. İçeri doğru varsayılan kuralı iki sürümde de "engelle" yap. Denetim listelerine "IPv6'da da denendi mi?" maddesini ekle. NAT yokluğunu açık sayma; koruyan şey NAT değil, durum tutan güvenlik duvarıdır.`,Özet:`- 128 bit, sekiz grup, tek \`::\`. Karşılaştırmadan önce tek biçime getir.
- fe80::/10 bağlantı içinde, fc00::/7 kurum içinde, 2000::/3 internette kullanılır.
- Yerel ağ /64'tür; cihaz son yarıyı kendisi üretir ve değiştirebilir.
- ARP'nin yerini ICMPv6 komşu keşfi alır, bu yüzden ICMPv6 bütünüyle kapatılmaz.
- Güvenlik kuralları iki sürümü birden kapsamıyorsa eksiktir.`},y={id:e,baslik:t,sure:50,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};