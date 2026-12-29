var e=`1.6.4`,t=`Günlükleme ve en küçük tekrar örneği`,n=50,r=[`1.6.3`],i=["`logging` modülüyle düzeyli ve bağlam taşıyan kayıt yazabilirsin",`Bir istisnayı yığın iziyle birlikte günlüğe kaydedebilirsin`,`Günlüğe parola, belirteç ve kişisel veri düşmesini önleyebilirsin`,`Büyük bir hatalı girdiyi, hatayı hâlâ gösteren en küçük örneğe indirebilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-E`,l=`ajan-inceleyici-6`,u=`2026-12-23`,d={tur:`karsilastirma`,baslik:`Aynı olay, iki kayıt`,sol:{baslik:`İşe yaramayan`,metin:`Ne zaman, hangi kayıt, neden belli değil. Üstelik gizli değer yazılmış.`,kod:`hata oldu!!
token=c2FobGU`},sag:{baslik:`İşe yarayan`,metin:`Zaman, düzey, bileşen, hangi kayıt ve hangi neden bir arada. Gizli değer yok.`,kod:`08:15:04 ERROR aktar siparis=K-1042
neden=ValueError belirtec=[gizlendi]`}},f=[{yonerge:"`logging` varsayılan ayarla hangi düzey ve üstünü gösterir? Düzeyin adını yaz.",ipucu:"`logging.info(...)` ayar yapmadan çağrılınca görünmez.",cevaplar:[`WARNING`,`warning`,`uyarı`],aciklama:"Varsayılan düzey `WARNING`. `INFO` ve `DEBUG` görmek için düzeyi `basicConfig(level=...)` ile düşürürsün."},{yonerge:"`except` bloğunda iletiyi yığın iziyle birlikte `ERROR` düzeyinde yazan yöntem hangisi? `log.` sonrasını yaz.",ipucu:`Adı "istisna" sözcüğünün İngilizcesidir.`,cevaplar:[`exception`,`log.exception`,`exception()`,`log.exception()`],aciklama:'`log.exception("...")` yalnız `except` bloğunda çağrılır. `log.error(..., exc_info=True)` aynı işi yapar.'},{yonerge:"Kayıtta `Authorization: Bearer abc123` satırı var. Bu satırdaki hangi parça günlükte bulunmamalıydı?",ipucu:`Bu değeri ele geçiren kişi senin yerine istek gönderebilir.`,cevaplar:[`abc123`,`bearer abc123`,`belirteç`,`token`],aciklama:`Belirteç parola gibidir. OWASP, erişim belirteçlerinin ve parolaların günlüğe doğrudan yazılmamasını ister.`},{yonerge:`200 satırlık dosya hata veriyor. Bir satırı çıkarınca hata kayboluyor. O satır en küçük örnekte kalmalı mı? evet veya hayır yaz.`,ipucu:`Örnek hatayı göstermeye devam etmeli.`,cevaplar:[`evet`,`kalmalı`,`evet kalmalı`],aciklama:`Çıkarılınca hatayı yok eden her parça gereklidir. Çıkarılınca hata süren her parça fazlalıktır.`}],p={dil:`python`,yonerge:"`kucult(satirlar, bozuk_mu)` işlevini yaz. `bozuk_mu(liste)` verilen satırlarla hatanın oluşup oluşmadığını söyler. İşlev, hatayı **hâlâ gösteren** ve içinden **hiçbir** satır tek başına çıkarılamayan bir liste döndürsün. Sıra korunsun, gelen liste değişmesin.\n\nBaşta hata yoksa `ValueError` ver, küçültülecek bir şey yoktur.",baslangic:`def kucult(satirlar, bozuk_mu):
    for satir in satirlar:
        if bozuk_mu([satir]):
            return [satir]
    return satirlar

print(kucult(["a", "BASLA", "b", "BITIR", "c"], lambda l: "BASLA" in l and "BITIR" in l))`,cozum:`def kucult(satirlar, bozuk_mu):
    kalan = list(satirlar)
    if not bozuk_mu(kalan):
        raise ValueError("hata tekrar üretilemedi")
    i = 0
    while i < len(kalan):
        aday = kalan[:i] + kalan[i + 1:]
        if bozuk_mu(aday):
            kalan = aday
            i = 0
        else:
            i += 1
    return kalan

print(kucult(["a", "BASLA", "b", "BITIR", "c"], lambda l: "BASLA" in l and "BITIR" in l))`,sinama:`_ornekler = [
    (["a", "BASLA", "b", "BITIR", "c"], lambda l: "BASLA" in l and "BITIR" in l, 2),
    ([str(i) for i in range(60)], lambda l: "41" in l, 1),
    (["x", "x", "x", "y"], lambda l: l.count("x") >= 2, 2),
    (["p", "q", "r"], lambda l: len(l) == 3 or l == ["q"], 3),
    (["a", "b", "c"], lambda l: list(l) in (["a", "b", "c"], ["a", "c"], ["c"]), 1),
]
for _girdi, _b, _n in _ornekler:
    _once = list(_girdi)
    _s = kucult(_girdi, _b)
    assert _girdi == _once, "Gelen listeyi değiştirme, kopyayla çalış."
    assert _b(list(_s)), f"Sonuç {_s} hatayı artık göstermiyor."
    for _i in range(len(_s)):
        assert not _b(_s[:_i] + _s[_i + 1:]), f"{_s[_i]!r} çıkarılınca hata sürüyor, sonuç yeterince küçük değil: {_s}"
    _it = iter(_once)
    assert all(_x in _it for _x in _s), f"Satır sırası korunmalı: {_s}"
    assert len(_s) == _n, f"{_n} satır bekleniyordu, {len(_s)} geldi: {_s}"
try:
    kucult(["a"], lambda l: False)
except ValueError:
    pass
else:
    raise AssertionError("Hata baştan yoksa ValueError bekleniyor.")`,ipuclari:[`Başlangıç kodu yalnız tek satırla oluşan hataları bulur. İki satır birlikte gerekiyorsa çalışmaz.`,"Her sırada bir satırı çıkarıp dene: `aday = kalan[:i] + kalan[i+1:]`.",`Hata sürüyorsa adayı benimse ve baştan başla. Kaybolduysa satır gereklidir, sonrakine geç.`],aciklama:`Bu, elle yaptığın işin otomatik hâlidir. Sonuç tek başına çıkarılabilecek hiçbir satır içermez. Çok büyük girdide önce yarımları, sonra çeyrekleri çıkarmayı denemek adım sayısını azaltır.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Program çalışmayı sürdürebiliyor ama disk %90 dolu. Hangi düzey uygun?`,secenekler:[{metin:`DEBUG`,aciklama:`Yalnız geliştirici ayrıntısı içindir ve canlı ortamda çoğunlukla kapalıdır. Uyarı kaybolur.`},{metin:`WARNING`,dogru:!0,aciklama:`İş sürüyor ama yakında sorun çıkabilir. Bu düzey tam bunun içindir.`},{metin:`CRITICAL`,aciklama:`Programın sürdüremediği durumlar içindir. Her şeye bu düzeyi vermek gerçek acil durumu gizler.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Python'da günlük kaydı için kullanılan standart modülün adı nedir?`,cevaplar:[`logging`],aciklama:"`import logging` yeter, kurulum gerekmez."},{id:`s3`,zorluk:`orta`,tur:`log`,soru:`Bu kayıtlardan hangisi acil düzeltme gerektiren bir güvenlik sorununu **günlüğün kendisinde** gösteriyor?`,metin:`1  08:15:04 INFO  giris hesap=ece sonuc=basarili ip=192.0.2.10
2  08:15:09 WARN  giris hesap=can sonuc=basarisiz ip=192.0.2.11
3  08:15:12 DEBUG istek /sifirla?belirtec=9f27c1e0a4 hesap=can
4  08:15:20 ERROR rapor yazilamadi neden=PermissionError`,secenekler:[{metin:`1`,aciklama:`Hesap ve adres bir giriş kaydında beklenen alanlardır. Erişimi ve saklama süresi yine de sınırlanır.`},{metin:`2`,aciklama:`Başarısız girişin kaydı istenen bir şeydir. Parola yazılmamış.`},{metin:`3`,dogru:!0,aciklama:`Parola sıfırlama belirteci açıkça yazılmış. Günlüğü okuyabilen herkes can'ın parolasını değiştirebilir.`},{metin:`4`,aciklama:`İşletim sorunudur. Gizli bir değer açığa çıkmıyor.`}]},{id:`s4`,zorluk:`orta`,tur:`hata`,soru:`INFO kayıtları neden görünmüyor?`,metin:`import logging
log = logging.getLogger("aktar")
log.info("başladı")
log.warning("yavaş")

yavaş`,secenekler:[{metin:`getLogger ile alınan kaydedici yalnız uyarı ve üstünü yazabilir`,aciklama:`Kaydedici bütün düzeyleri kabul eder. Süzen şey ayarlanan düzeydir.`},{metin:`info adında bir yöntem yok`,aciklama:"Olmasaydı `AttributeError` alırdın."},{metin:`Düzey ayarlanmadığı için varsayılan WARNING geçerli`,dogru:!0,aciklama:"Programın başında `logging.basicConfig(level=logging.INFO)` çağrılırsa görünür."}]},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:`Forumda yardım isterken hangi örnek en çok işe yarar?`,secenekler:[{metin:`Projenin tamamı, böylece hiçbir ayrıntı eksik kalmaz`,aciklama:`Kimse binlerce satırı okumaz ve gizli bir değer sızabilir.`},{metin:`Kopyalanınca çalışan, hatayı gösteren on satır ve tam ileti`,dogru:!0,aciklama:`Küçük, eksiksiz ve tekrar üretilebilir. Hazırlarken çoğu kez nedeni kendin bulursun.`},{metin:`Ekranın fotoğrafı`,aciklama:`Kopyalanıp çalıştırılamaz ve aranamaz.`},{metin:`Yalnız "çalışmıyor" cümlesi`,aciklama:`Beklenen ve gelen sonuç bilinmeden yardım edilemez.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:'`log.info("giriş: " + ad)` satırında `ad` değerini kullanıcı belirliyor. `ad` içine satır sonu koyarsa ne olabilir?',secenekler:[{metin:`Python satır sonunu kendiliğinden siler`,aciklama:`Varsayılan biçimleyici metni olduğu gibi yazar.`},{metin:`Günlüğe gerçek kayıt gibi görünen sahte bir satır eklenir`,dogru:!0,aciklama:"CWE-117. `%r` ile yazmak satır sonunu `\\n` olarak gösterir. Yapılandırılmış (JSON) günlük de bunu önler."},{metin:`Program kaydı yazamaz ve TypeError vererek isteği yarıda bırakır`,aciklama:`Satır sonu metnin olağan bir karakteridir, hata oluşmaz.`}]},{id:`s7`,zorluk:`orta`,tur:`kod`,soru:`Gizli değerleri günlükten önce maskele.`,dil:`python`,yonerge:"`gizle(metin)` işlevi `parola=`, `belirtec=` ve `anahtar=` alanlarının değerini `[gizlendi]` ile değiştirsin. Değer, boşluk veya `&` gelene dek sürer. Alan adında büyük-küçük harf fark etmesin ve özgün yazım korunsun. Başka alanlara dokunma.",baslangic:`def gizle(metin):
    return metin.replace("parola", "[gizlendi]")

print(gizle("hesap=ece parola=mavi-tren sonuc=ret"))`,cozum:`import re

GIZLI = re.compile(r"\\b(parola|belirtec|anahtar)=[^\\s&]*", re.IGNORECASE)

def gizle(metin):
    return GIZLI.sub(r"\\1=[gizlendi]", metin)

print(gizle("hesap=ece parola=mavi-tren sonuc=ret"))`,sinama:`for g, b in [
    ("hesap=ece parola=mavi-tren sonuc=ret", "hesap=ece parola=[gizlendi] sonuc=ret"),
    ("/sifirla?belirtec=9f27&dil=tr", "/sifirla?belirtec=[gizlendi]&dil=tr"),
    ("Parola=a ANAHTAR=b", "Parola=[gizlendi] ANAHTAR=[gizlendi]"),
    ("hesap=parola sonuc=ok", "hesap=parola sonuc=ok"),
]:
    s = gizle(g)
    assert s == b, f"{g!r} için {b!r} bekleniyordu, {s!r} geldi."`,ipuclari:["`re.sub` ile alan adını bir grupta yakala: `(parola|belirtec|anahtar)=`.","Değer kısmı `[^\\s&]*` olabilir. Yerine `\\1=[gizlendi]` yaz ve `re.IGNORECASE` kullan."],aciklama:`Maskeleme son güvenlik ağıdır. Asıl önlem gizli değeri günlük satırına hiç vermemektir, çünkü kalıbın tanımadığı bir alan adı gözden kaçar.`}],h=[{on:`Günlük düzeyleri hangi sırayla artar?`,arka:`DEBUG, INFO, WARNING, ERROR, CRITICAL.`},{on:`İyi bir kaydın dört öğesi nedir?`,arka:`Ne zaman, ne oldu, hangi nesne üzerinde, sonuç veya neden.`},{on:`Günlüğe asla ne yazılmaz?`,arka:`Parola, erişim belirteci, oturum kimliği, şifreleme anahtarı, kart verisi, gereksiz kişisel veri.`},{on:`En küçük tekrar örneğinin üç özelliği?`,arka:`Küçük: fazlalık yok. Eksiksiz: kopyalanınca çalışır. Tekrar üretilebilir: hatayı gerçekten gösterir.`},{on:"`log.exception` nerede çağrılır?",arka:"`except` bloğunda. İletiyi ERROR düzeyinde yığın iziyle yazar."}],g=[{terim:`Günlük kaydı`,en:`log record`,tanim:`Programın çalışırken yazdığı zamanlı ve düzeyli olay satırı.`},{terim:`Kaydedici`,en:`logger`,tanim:`Kayıtları alan ve düzeye göre süzüp hedeflere ileten adlandırılmış nesne.`},{terim:`En küçük tekrar örneği`,en:`minimal reproducible example`,tanim:`Hatayı hâlâ gösteren en kısa ve kendi başına çalışan kod ile veri.`},{terim:`Maskeleme`,en:`redaction`,tanim:`Gizli değeri kayda yazmadan önce sabit bir metinle değiştirme.`}],_=[{ad:`Python belgeleri: logging nasıl kullanılır`,url:`https://docs.python.org/3/howto/logging.html`},{ad:`Python belgeleri: logging`,url:`https://docs.python.org/3/library/logging.html`},{ad:`OWASP: Günlükleme yönergesi`,url:`https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html`},{ad:`CWE-532: Günlük dosyasında hassas bilgi`,url:`https://cwe.mitre.org/data/definitions/532.html`},{ad:`CWE-117: Günlük çıktısının yanlış arındırılması`,url:`https://cwe.mitre.org/data/definitions/117.html`},{ad:`Stack Overflow: En küçük tekrar üretilebilir örnek`,url:`https://stackoverflow.com/help/minimal-reproducible-example`}],v={Sezgi:`Doktora gidip "kendimi kötü hissediyorum" dersen sana yardım etmesi güçtür. "Üç gündür, her yemekten yarım saat sonra, sağ tarafım ağrıyor" dersen iş kolaylaşır. İlk cümle bir belirti, ikincisi bir **kayıttır**: ne zaman, ne oldu, hangi koşulda.

Günlük, programının tuttuğu bu kayıttır. Gece üçte bir hata olduğunda sen orada değilsin. Geriye yalnız yazdıkları kalır.

Bir de şu var: Doktor sana "yemekte ne vardı" diye sorar ve şüphelileri tek tek çıkarır. Süt kaldırılınca ağrı geçiyorsa listeden geri kalanını silersin. Hatayı gösteren en küçük örneği bulmak da böyle bir elemedir.

Benzetmenin sınırı: Doktorun defteri kilitli dolapta durur. Günlük dosyasını ise yöneticiler, izleme araçları, bazen dış hizmetler okur. Deftere yazmaktan çekinmeyeceğin şeyi günlüğe yazmadan önce iki kez düşün.`,"Teknik anlatım":`### print neden yetmez

\`print\` geliştirirken işe yarar. Canlı programda ise zamanı, önemi ve kaynağı yoktur, kapatmak için satırı silmen gerekir. \`logging\` modülü bunları çözer.

\`\`\`
import logging

log = logging.getLogger(__name__)

def main(yol):
    logging.basicConfig(level=logging.INFO,
                        format="%(asctime)s %(levelname)s %(name)s %(message)s")
    log.info("aktarım başladı dosya=%s", yol)
\`\`\`

\`getLogger(__name__)\` modülün adını taşıyan bir kaydedici verir. \`basicConfig\` ise yalnız programın girişinde, **bir kez** çağrılır. Modüller ayar yapmaz, yalnız yazar. Varsayılan hedef standart hata akışıdır (stderr), varsayılan düzey \`WARNING\`.

### Düzeyler

| Düzey | Ne zaman |
|---|---|
| \`DEBUG\` | Sorun ararken gereken ayrıntı |
| \`INFO\` | Beklenen önemli olay: başladı, bitti, 42 kayıt işlendi |
| \`WARNING\` | Beklenmedik ama iş sürüyor |
| \`ERROR\` | Bir iş yapılamadı |
| \`CRITICAL\` | Program sürdüremiyor |

Düzey bir süzgeçtir. \`INFO\` seçilirse \`DEBUG\` kayıtları yazılmaz. Sorun ararken kodu değiştirmeden yalnız düzeyi düşürürsün.

### İyi bir kayıt

"Hata oluştu" bir şey anlatmaz. Dört soruya yanıt ver: ne zaman, ne oldu, **hangi** nesnede, neden. \`siparis=K-1042 neden=ValueError\` gibi ad=değer çiftleri hem okunur hem aranır.

Değerleri virgülle ayrı ver: \`log.info("işlendi adet=%d", adet)\`. Böylece metin yalnız kayıt gerçekten yazılacaksa birleştirilir. Kullanıcıdan gelen metin için \`%r\` kullan. Satır sonu ve denetim karakterleri görünür biçimde yazılır.

\`except\` bloğunda \`log.exception("aktarılamadı siparis=%s", no)\` yığın izini de ekler. Aynı hatayı her katmanda yeniden kaydetme, tek olay beş olay gibi görünür. Ya karşıla ve kaydet ya da yukarı bırak.

### En küçük tekrar örneği

Hatayı buldun ama nedenini göremiyorsun, ya da başkasından yardım isteyeceksin. Üç özelliği olan bir örnek hazırla:

- **Küçük:** Hatayla ilgisi olmayan her şey çıkarılmış.
- **Eksiksiz:** Kopyalanıp çalıştırıldığında başka dosya aramıyor.
- **Tekrar üretilebilir:** Aynı hatayı gerçekten gösteriyor.

İki yoldan yapılır. **Çıkararak:** Kopyasını al, bir parçayı sil, çalıştır. Hata sürüyorsa parça gereksizdi. Kaybolduysa geri koy. **Kurarak:** Boş dosyadan başla, şüphelendiğin iki satırı yaz. Hata oluşursa bitti.

Veriyi de küçült. Gerçek müşteri kaydı yerine aynı biçimde uydurma değer koy. Hata sürüyorsa gerçek veriye gerek yoktur. Kaybolursa önemli bir şey öğrendin, neden o değerin biçimindedir.

Yanına şunları ekle: beklenen, gelen, iletinin tamamı, Python sürümü. Bu örneği düzeltmeden sonra atma, sınamaya çevir.`,Örnekler:`İlk örnek düzeyleri, bağlamı ve yığın izini gösterir.

\`\`\`python calistir
import logging
import sys

logging.basicConfig(stream=sys.stdout, level=logging.INFO, force=True,
                    format="%(levelname)-7s %(name)s %(message)s")
log = logging.getLogger("aktar")

def isle(no, tutar):
    log.debug("ham değer no=%s tutar=%r", no, tutar)
    return int(tutar)

toplam = 0
for no, tutar in [("K-1041", "120"), ("K-1042", "12o"), ("K-1043", "80")]:
    try:
        toplam += isle(no, tutar)
    except ValueError:
        log.exception("kayıt atlandı no=%s", no)
log.info("bitti toplam=%d", toplam)
\`\`\`
\`\`\`cikti
ERROR   aktar kayıt atlandı no=K-1042
Traceback (most recent call last):
  File "<exec>", line 15, in <module>
  File "<exec>", line 10, in isle
ValueError: invalid literal for int() with base 10: '12o'
INFO    aktar bitti toplam=200
\`\`\`

**Satır satır**

- \`stream=sys.stdout\` kayıtları bu ekranda görmek içindir. \`force=True\` önceki ayarı kaldırır, örnek kaç kez çalışırsa çalışsın aynı çıkar.
- \`format\` başına düzeyi ve kaydedicinin adını koyar. Gerçek programda \`%(asctime)s\` de eklenir. Çıktı her seferinde aynı kalsın diye burada zaman yok.
- \`log.debug\` satırı görünmez, çünkü düzey \`INFO\`. \`DEBUG\` yapınca ham değerler de yazılır.
- \`log.exception\` hangi kaydın atlandığını ve yığın izini birlikte verir. \`'12o'\` içindeki harf iletiden okunuyor: sıfır yerine o harfi yazılmış.
- Bozuk kayıt işi durdurmadı ama sessizce de kaybolmadı.

İkinci örnek maskelemeyi bir süzgeçle merkezî hâle getirir ve kullanıcıdan gelen metnin sahte satır üretmesini gösterir.

\`\`\`python calistir
import logging
import re
import sys

class Gizleyici(logging.Filter):
    KALIP = re.compile(r"\\b(parola|belirtec)=[^\\s&]+", re.IGNORECASE)

    def filter(self, kayit):
        kayit.msg = self.KALIP.sub(r"\\1=[gizlendi]", kayit.getMessage())
        kayit.args = None
        return True

hedef = logging.StreamHandler(sys.stdout)
hedef.setFormatter(logging.Formatter("%(levelname)s %(message)s"))
hedef.addFilter(Gizleyici())
log = logging.getLogger("web-ornek")
log.handlers = [hedef]
log.setLevel(logging.INFO)
log.propagate = False

log.info("istek yol=%s", "/sifirla?belirtec=9f27c1&dil=tr")
ad = "ece\\nINFO giris hesap=yonetici sonuc=basarili"
log.info("giris hesap=%s sonuc=ret", ad)
log.info("giris hesap=%r sonuc=ret", ad)
\`\`\`
\`\`\`cikti
INFO istek yol=/sifirla?belirtec=[gizlendi]&dil=tr
INFO giris hesap=ece
INFO giris hesap=yonetici sonuc=basarili sonuc=ret
INFO giris hesap='ece\\nINFO giris hesap=yonetici sonuc=basarili' sonuc=ret
\`\`\`

**Satır satır**

- \`Filter\` sınıfından türeyen nesne her kaydı yazılmadan önce görür. \`getMessage()\` değerleri yerleştirilmiş metni verir.
- Süzgeç hedefe (\`StreamHandler\`) eklendi. O hedefe giden her iletinin metni maskeden geçer. \`log.exception\` ile eklenen yığın izi ayrı tutulur, bu süzgeç onu maskelemez.
- İkinci çağrı iki satır yazdı. Alttaki, yöneticinin girdiğini söyleyen sahte bir kayıttır ve gerçeğinden ayırt edilemez.
- Üçüncü çağrıda \`%r\` satır sonunu \`\\n\` olarak yazdı, olay tek satırda kaldı.
- \`propagate = False\` kaydın üst kaydediciye de gidip iki kez yazılmasını önler.`,"Sık yapılan hatalar":`- **Her şeyi ERROR yazmak.** Kimse gerçek hatayı göremez. Düzeltme: Düzeyi tablodaki anlama göre seç.
- **İletiyi bağlamsız bırakmak.** Düzeltme: Hangi kayıt, hangi dosya, hangi neden, ad=değer olarak ekle.
- **İsteğin tamamını günlüğe dökmek.** Parola ve belirteç de gider. Düzeltme: Yalnız gereken alanları seç.
- **Örneği hatayı göstermeyecek kadar küçültmek.** Düzeltme: Her çıkarmadan sonra çalıştır, hata kaybolduysa geri koy.
- **Yardım isterken gerçek veriyi paylaşmak.** Düzeltme: Aynı biçimde uydurma değer kullan.`,"Güvenlik döngüsü":`### Neden

Günlükler çoğu zaman uygulamanın verisinden daha geniş bir kitleye açıktır: işletim ekibi, izleme hizmeti, yedekler. İçine düşen parola veya belirteç, veritabanı hiç ele geçirilmeden hesap ele geçirtir. Bu zafiyet CWE-532 olarak sınıflanır. Kullanıcıdan gelen metnin arındırılmadan yazılması ise sahte kayıt üretmeye yarar (CWE-117) ve olay incelemesini yanıltır.

### Tespit

Günlük dizininde gizli değer kalıplarını ara: \`grep -rniE "parola=|token=|authorization:" gunluk/\`. Bu komut yalnız okur. Çıktısı gizli değer içerebileceği için onu da paylaşma. Kodda bütün isteği veya bütün ayar nesnesini yazan satırları bul. Sınamaya, içinde belli bir uydurma belirteç geçen bir istek ekle ve günlükte görünmediğini denetle.

### Düzeltme

Gizli değer günlüğe düştüyse satırı silmek yetmez. Değer ele geçmiş sayılır, önce **yenile**: parolayı değiştir, belirteci iptal et. Sonra yazan kodu düzelt. Kopyaların gittiği yerleri, yedekleri ve dış hizmetleri de listele. Olay incelemesi sürüyorsa günlüğü silmeden önce sorumlu ekiple konuş, kanıt olabilir.

### Önleme

OWASP parola, erişim belirteci, oturum kimliği, şifreleme anahtarı ve kart verisinin doğrudan yazılmamasını önerir. Yazılacak alanları açıkça seç, merkezî bir maskeleme süzgecini ikinci engel olarak kullan. Yapılandırılmış günlük (satır başına bir JSON) satır sonu hilesini de önler. Günlük dosyasının iznini dar tut, saklama süresini belirle. Hata bildirimi ve destek örneklerinde yalnız uydurma veri kullan.`,Özet:"- `logging` zaman, düzey ve kaynak ekler, düzey ayarı kodu değiştirmeden ayrıntıyı açar.\n- Kayıt dört soruya yanıt verir: ne zaman, ne, hangi nesnede, neden.\n- `log.exception` yığın izini saklar.\n- Parola ve belirteç günlüğe yazılmaz. Yazıldıysa önce yenilenir.\n- Kullanıcı metnini `%r` ile yaz.\n- En küçük örnek küçük, eksiksiz ve tekrar üretilebilirdir. Düzeltmeden sonra sınamaya dönüşür."},y={id:e,baslik:t,sure:50,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};