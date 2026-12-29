var e=`1.5.5`,t=`Dosya okuma, yazma ve JSON`,n=50,r=[`1.5.4`,`0.3.2`],i=["`pathlib` ve `with` ile dosyayı doğru kodlamayla okuyup yazabilirsin",`Büyük bir dosyayı belleğe yüklemeden satır satır işleyebilirsin`,`Python verisini JSON'a çevirip geri okuyabilir ve biçimini denetleyebilirsin`,`Dışarıdan gelen dosya adının izin verilen dizinin dışına çıkmasını engelleyebilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-E`,l=`ajan-inceleyici-6`,u=`2026-12-23`,d={tur:`akis`,baslik:`Dışarıdan gelen dosya adı nasıl denetlenir`,adimlar:[{baslik:`Birleştir`,metin:`Kök dizin ile istenen ad birleşir.`,kod:`hedef = kok / ad`},{baslik:`Çöz`,metin:`İki nokta parçaları ve simgesel bağlar gerçek yola çevrilir.`,kod:`hedef = hedef.resolve()`},{baslik:`Karşılaştır`,metin:`Sonuç hâlâ kökün altında mı?`,kod:`hedef.is_relative_to(kok)`},{baslik:`Karar ver`,metin:`Değilse reddet, altındaysa aç.`,kod:`raise ValueError(...)`}]},f=[{yonerge:'Var olan bir dosyayı `"w"` kipiyle açtın ve hiçbir şey yazmadan kapattın. Dosyanın boyutu kaç bayt olur?',ipucu:"`w` kipi açılırken dosyanın içeriğine ne yapar?",cevaplar:[`0`,`0 bayt`,`sıfır`],aciklama:"`w` dosyayı açtığı anda boşaltır. Sona eklemek için `a`, var olanı ezmemek için `x` kullanılır."},{yonerge:"JSON'daki `null` Python'da hangi değere dönüşür?",ipucu:`"Değer yok" anlamındaki değer.`,cevaplar:[`None`],aciklama:"`true` ve `false` da `True` ve `False` olur."},{yonerge:"Kök dizin `/srv/belge`, istenen ad `../../etc/passwd`. Yol çözülünce hangi dosyaya ulaşılır?",ipucu:"Her `..` bir üst dizine çıkar. `/srv/belge` dizininden iki adım yukarısı neresi?",cevaplar:[`/etc/passwd`],aciklama:`İki adım yukarısı kök dizindir. İstek belge dizininden çıkıp sistem dosyasına ulaştı.`},{yonerge:"Bir nesneyi JSON **metnine** çeviren işlev hangisi: `json.dump` mı `json.dumps` mi?",ipucu:`Sondaki s harfi "string" sözcüğünden gelir.`,cevaplar:[`json.dumps`,`dumps`,`json.dumps()`],aciklama:"`dumps` metin döndürür, `dump` açık bir dosyaya yazar. `loads` ve `load` da aynı kuralla ayrılır."}],p={dil:`python`,yonerge:"Bir belge sunucusu kullanıcıdan dosya adı alıyor. `guvenli_yol(kok, ad)` işlevini yaz:\n\n- `ad`, `kok` dizininin altındaki bir yola denk geliyorsa çözülmüş `Path` nesnesini döndür. Alt dizinler serbesttir.\n- Kökün dışına çıkıyorsa `ValueError` ver. `/etc/passwd` gibi mutlak yollar da bu denetimden geçsin.\n\nDosyanın var olup olmadığı bu işlevin konusu değil. Yol denetimini metin karşılaştırmasıyla yapma, `/srv/belge-gizli` de `/srv/belge` ile başlar.",baslangic:`from pathlib import Path

def guvenli_yol(kok, ad):
    return Path(kok) / ad

print(guvenli_yol("/srv/belge", "rapor.txt"))`,cozum:`from pathlib import Path

def guvenli_yol(kok, ad):
    kok = Path(kok).resolve()
    hedef = (kok / ad).resolve()
    if not hedef.is_relative_to(kok):
        raise ValueError("istenen ad izin verilen dizinin dışında")
    return hedef

print(guvenli_yol("/srv/belge", "rapor.txt"))`,sinama:`import tempfile
from pathlib import Path as _P
with tempfile.TemporaryDirectory() as _t:
    _k = _P(_t).resolve() / "belge"
    _k.mkdir()
    (_k.parent / "belge-gizli").mkdir()
    for _ad in ["rapor.txt", "2026/mart.txt", "2026/../rapor.txt"]:
        _g = guvenli_yol(str(_k), _ad)
        assert _g == (_k / _ad).resolve(), f"{_ad} kabul edilmeli ve çözülmüş yol dönmeliydi, {_g} geldi."
    for _ad in ["../gizli.txt", "2026/../../gizli.txt", "/etc/passwd", "../belge-gizli/not.txt"]:
        try:
            guvenli_yol(str(_k), _ad)
        except ValueError:
            continue
        raise AssertionError(f"{_ad} kökün dışına çıkıyor, ValueError bekleniyordu.")
    (_k / "kisayol").symlink_to(_k.parent)
    try:
        guvenli_yol(str(_k), "kisayol/gizli.txt")
    except ValueError:
        pass
    else:
        raise AssertionError("Simgesel bağ kökün dışını gösteriyor. Karşılaştırmadan önce resolve() kullan.")`,ipuclari:["Önce kökü ve hedefi `resolve()` ile gerçek yola çevir.","`hedef.is_relative_to(kok)` yolu parça parça karşılaştırır, `belge` ile `belge-gizli` karışmaz.",'`Path("/srv/belge") / "/etc/passwd"` ilk parçayı atıp `/etc/passwd` verir. `is_relative_to` denetimi bunu da yakalar.'],aciklama:"Sıra önemlidir. Önce çözülür, sonra karşılaştırılır. Ters sırada `..` ve simgesel bağlar denetimi geçip sonra anlam değiştirir."},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:"`with` ile açılan dosya ne zaman kapanır?",secenekler:[{metin:`Bloktan çıkılınca, hata oluşsa bile`,dogru:!0,aciklama:"`with` kapatmayı güvenceye alır. Yazılan verinin diske gitmesi de böylece bir sonraki satıra kalmaz."},{metin:`Yalnız program biterken`,aciklama:"Kapatılmayan dosyada bu olabilirdi. `with` tam bunu önler."},{metin:`Blok hatasız biterse`,aciklama:`Hata durumunda da kapanır, asıl yararı budur.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:"Var olan günlüğün sonuna ekleme yapmak için `open` işlevine hangi tek harfli kipi verirsin?",cevaplar:[`a`,`"a"`,`'a'`],aciklama:"`a` append sözcüğündendir. `w` eski içeriği silerdi."},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:`Dosyada "İğde" yazıyor ama ekranda bozuk harfler var. En olası neden hangisi?`,metin:`with open("urun.txt", encoding="latin-1") as f:
    print(f.read())
# Ä°Ä\\x9fde`,secenekler:[{metin:`Dosya diske yazılırken bozulmuş, yedekten geri alınması gerekiyor`,aciklama:`Baytlar sağlam. Aynı dosya doğru kodlamayla açılınca düzgün okunur.`},{metin:`Dosya UTF-8 ile yazılmış, başka bir kodlamayla okunuyor`,dogru:!0,aciklama:'UTF-8\'de İ ve ğ ikişer bayttır. latin-1 her baytı ayrı harf sanar. `encoding="utf-8"` yazmak düzeltir.'},{metin:`print Türkçe harf yazamaz`,aciklama:"`print` Unicode metin yazar. Metin daha okunurken yanlış çözüldü."}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:"İnternetten gelen veriyi okumak için neden `pickle` yerine JSON seçilir?",secenekler:[{metin:`pickle yalnız sayı saklayabilir`,aciklama:"Tersine, `pickle` neredeyse her Python nesnesini saklar. Tehlikesi de bu esneklikten gelir."},{metin:`JSON aynı veri için her zaman daha küçük dosya üretir`,aciklama:`Boyut veriye göre değişir ve asıl gerekçe bu değildir.`},{metin:`pickle verisi açılırken kod çalıştırabilir`,dogru:!0,aciklama:`Python belgesi yalnız güvendiğin veriyi açmanı ister. JSON yalnız veri taşır.`},{metin:`pickle artık Python'da yok`,aciklama:`Modül duruyor. Güvenilen, kendi ürettiğin veri için kullanılabilir.`}]},{id:`s5`,zorluk:`zor`,tur:`hata`,soru:`Bu denetim hangi isteği yanlışlıkla kabul eder?`,metin:`KOK = "/srv/belge"
def izinli(ad):
    hedef = os.path.normpath(KOK + "/" + ad)
    return hedef.startswith(KOK)`,secenekler:[{metin:`rapor.txt`,aciklama:`Bu istek kökün altındadır, kabul edilmesi doğrudur.`},{metin:`../../../../etc/passwd`,aciklama:"Çözülünce `/etc/passwd` olur ve kökle başlamaz. Bu denetim onu yakalar."},{metin:`../belge-gizli/maas.txt`,dogru:!0,aciklama:"Sonuç `/srv/belge-gizli/maas.txt` olur ve metin olarak `/srv/belge` ile başlar. Yol parçalarıyla karşılaştıran `is_relative_to` gerekir."}]},{id:`s6`,zorluk:`orta`,tur:`kod`,soru:`Ayar dosyasını güvenle oku.`,dil:`python`,yonerge:'`ayar_coz(metin)` bir JSON metni alıp sözlük döndürsün. Metin `{"sure": 30}` gibi bir nesne değilse veya `sure` 1 ile 300 arasında bir **tamsayı** değilse `ValueError` versin. `True` tamsayı sayılmasın.',baslangic:`def ayar_coz(metin):
    return eval(metin)

print(ayar_coz('{"sure": 30}'))`,cozum:`import json

def ayar_coz(metin):
    veri = json.loads(metin)
    if not isinstance(veri, dict):
        raise ValueError("ayar bir nesne olmalı")
    sure = veri.get("sure")
    if type(sure) is not int or not 1 <= sure <= 300:
        raise ValueError("sure 1-300 arasında tamsayı olmalı")
    return veri

print(ayar_coz('{"sure": 30}'))`,sinama:`assert ayar_coz('{"sure": 30}') == {"sure": 30}
assert ayar_coz('{"sure": 300, "not": null}') == {"sure": 300, "not": None}, "null değeri None olmalı."
for m in ['{"sure": 0}', '{"sure": 301}', '{"sure": "30"}', '{"sure": true}', '{}', '[30]', '{"sure": 30', '{"sure": 20 + 10}']:
    try:
        ayar_coz(m)
    except ValueError:
        continue
    except Exception as e:
        raise AssertionError(f"{m} için ValueError beklenirken {type(e).__name__} geldi.")
    raise AssertionError(f"{m} kabul edildi, reddedilmeliydi.")`,ipuclari:["`eval` metni kod olarak çalıştırır. `json.loads` yalnız veriyi çözer, bozuk metinde `ValueError` türünden bir hata verir.","`bool`, `int` türünün alt türüdür. `isinstance(True, int)` doğrudur, bu yüzden `type(sure) is int` kullan."],aciklama:"Dışarıdan gelen veri önce çözülür, sonra biçimi ve sınırları denetlenir. `json.JSONDecodeError`, `ValueError` alt türü olduğu için çağıran tek tür hata yakalar."}],h=[{on:"`w`, `a` ve `x` kipleri ne yapar?",arka:"`w` boşaltıp yazar, `a` sona ekler, `x` yalnız dosya yoksa oluşturur."},{on:'Metin dosyası açarken neden `encoding="utf-8"` yazılır?',arka:`Eski Python sürümlerinde varsayılan kodlama sisteme göre değişir. Açık yazınca her yerde aynı okunur.`},{on:"`json.load` ile `json.loads` farkı nedir?",arka:"`load` açık dosyadan, `loads` metinden okur."},{on:`Yol denetiminde doğru sıra nedir?`,arka:"Birleştir, `resolve()` ile çöz, `is_relative_to` ile karşılaştır, sonra aç."},{on:"Güvenilmeyen veride neden `eval` ve `pickle` kullanılmaz?",arka:`İkisi de gelen veriye kod çalıştırma olanağı verir.`}],g=[{terim:`Kodlama`,en:`encoding`,tanim:`Karakterlerin bayta nasıl çevrileceğini belirleyen kural, örneğin UTF-8.`},{terim:`Serileştirme`,en:`serialization`,tanim:`Bellekteki veriyi saklanabilir veya gönderilebilir bir biçime çevirme.`},{terim:`Dizin aşma`,en:`path traversal`,tanim:"Dosya adına `..` gibi parçalar koyarak izin verilen dizinin dışına çıkma."},{terim:`Bağlam yöneticisi`,en:`context manager`,tanim:"`with` ile kullanılan ve çıkışta temizliği kendisi yapan nesne."}],_=[{ad:`Python belgeleri: pathlib`,url:`https://docs.python.org/3/library/pathlib.html`},{ad:`Python belgeleri: json`,url:`https://docs.python.org/3/library/json.html`},{ad:`Python belgeleri: open() işlevi`,url:`https://docs.python.org/3/builtins/functions.html#open`},{ad:`Python belgeleri: pickle güvenlik uyarısı`,url:`https://docs.python.org/3/library/pickle.html`},{ad:`CWE-22: Dizin aşma`,url:`https://cwe.mitre.org/data/definitions/22.html`},{ad:`CWE-502: Güvenilmeyen verinin geri açılması`,url:`https://cwe.mitre.org/data/definitions/502.html`}],v={Sezgi:`Kütüphanede bir defter istediğini düşün. Görevli defteri çıkarır, sen okur veya yazarsın, sonra geri verirsin. Geri vermezsen başkası alamaz. Yazdıklarını kurşun kalemle bir kenara not alıp "sonra geçiririm" dersen elektrik kesilince kaybolur.

Dosya işlemleri de böyledir: aç, kullan, kapat. \`with\` sözcüğü geri vermeyi unutmayan görevlidir. Aceleyle çıksan da defteri rafa koyar.

Görevliye "arka odadaki kasanın yanındaki defteri getir" dersen iyi bir görevli "yalnız bu salondakileri veriyorum" der. Dosya adını dışarıdan alan bir program da bu soruyu sormak zorundadır.

Benzetmenin sınırı: Görevli deftere bakınca Türkçe olduğunu anlar. Program anlamaz. Dosyada yalnız bayt vardır ve hangi kodlamayla okunacağını sen söylersin.`,"Teknik anlatım":'### Yol nesneleri\n\n`pathlib` standart kitaplıktadır ve yolu metin yerine nesne olarak tutar. `Path("veri") / "mart.txt"` ayırıcıyı işletim sistemine göre koyar. Sık kullanılanlar: `exists()`, `is_file()`, `mkdir(parents=True, exist_ok=True)`, `glob("*.log")`, `name`, `suffix`, `unlink()`.\n\nKüçük dosyalarda iki kısa yol vardır: `yol.read_text(encoding="utf-8")` ve `yol.write_text(metin, encoding="utf-8")`. İkisi de açar, işini yapar, kapatır.\n\n### open ve kipler\n\n| Kip | Anlamı | Dosya varsa |\n|---|---|---|\n| `r` | Oku (varsayılan) | Okur |\n| `w` | Yaz | **İçeriği siler** |\n| `a` | Ekle | Sonuna yazar |\n| `x` | Oluştur | `FileExistsError` verir |\n| `b` | İkili (`rb`, `wb`) | Metin değil bayt |\n\nKodlamayı her zaman açık yaz: `encoding="utf-8"`. Python 3.14 ve öncesinde varsayılan kodlama işletim sisteminin ayarına göre değişebilir. 3.15 ile varsayılan UTF-8 oldu. Açık yazılan kod iki durumda da aynı davranır.\n\n### with neden gerekli\n\nYazılan veri önce bellekteki bir tampona gider, dosya kapanınca diske aktarılır. Arada hata olursa ve dosya kapanmazsa veri eksik kalabilir. `with` bloğu nasıl biterse bitsin, hata ile bile, dosyayı kapatır.\n\n### Satır satır işleme\n\n`read_text()` dosyanın tamamını belleğe alır. Günlükler gigabaytlarca olabilir. `for satir in dosya:` ise her seferinde tek satır getirir. Gelen satırın sonunda `\\n` bulunur, `rstrip("\\n")` ile atılır.\n\n### JSON\n\nJSON programlar arasında veri taşımak için kullanılan bir metin biçimidir. RFC 8259 ile tanımlıdır.\n\n| Python | JSON |\n|---|---|\n| `dict` | nesne `{}` |\n| `list`, `tuple` | dizi `[]` |\n| `str` | metin, **yalnız çift tırnak** |\n| `int`, `float` | sayı |\n| `True`, `False`, `None` | `true`, `false`, `null` |\n\n`json.dumps(veri)` metin üretir, `json.loads(metin)` geri çevirir. Sonunda `s` olmayanlar dosyayla çalışır. `ensure_ascii=False` Türkçe harfleri olduğu gibi yazar, `indent=2` okunur biçim verir. Küme ve tarih JSON\'da yoktur, önce liste veya metne çevrilir. Sözlük anahtarları metin olur: `{1: "a"}` geri okununca anahtar `"1"` olarak gelir.\n\nJSON\'un geçerli olması doğru olduğu anlamına gelmez. Çözdükten sonra beklediğin alanların bulunduğunu, türlerini ve sınırlarını denetle.\n\n### Neden pickle veya eval değil\n\n`pickle` Python nesnelerini saklar ama geri açarken veri içindeki yönergeleri uygular. Python belgesi modülün güvenli olmadığını ve kötü niyetli verinin açılırken kod çalıştırabileceğini yazar. `eval` ise metni doğrudan Python kodu sayar. İkisi de dışarıdan gelen veri için uygun değildir. Veri alışverişinde JSON kullan.',Örnekler:`İlk örnek bir günlüğü yazar, sonra satır satır okuyup sayar.

\`\`\`python calistir
from pathlib import Path

yol = Path("ornek-gunluk.txt")
with yol.open("w", encoding="utf-8") as f:
    f.write("08:15 giriş Özge\\n")
    f.write("08:20 çıkış Özge\\n")
with yol.open("a", encoding="utf-8") as f:
    f.write("08:31 giriş İlker\\n")

girisler = 0
with yol.open(encoding="utf-8") as f:
    for no, satir in enumerate(f, start=1):
        satir = satir.rstrip("\\n")
        if " giriş " in satir:
            girisler += 1
            print(no, satir)
print("Giriş sayısı:", girisler)
print("Bayt:", yol.stat().st_size, "Karakter:", len(yol.read_text(encoding="utf-8")))
yol.unlink()
\`\`\`
\`\`\`cikti
1 08:15 giriş Özge
3 08:31 giriş İlker
Giriş sayısı: 2
Bayt: 61 Karakter: 52
\`\`\`

**Satır satır**

- \`w\` dosyayı sıfırdan oluşturur. İkinci blok \`a\` ile açtığı için ilk iki satır durur.
- \`f.write\` satır sonu eklemez, \`\\n\` yazmak senin işindir.
- \`for ... in f\` satırları tek tek getirir, dosyanın boyu önemli olmaz.
- Bayt sayısı karakter sayısından büyük çıktı. UTF-8'de \`ş\`, \`ç\`, \`ı\`, \`Ö\`, \`İ\` ikişer bayttır.
- \`unlink()\` örnek dosyasını siler.

İkinci örnek JSON'a yazıp geri okur ve veriyi denetler.

\`\`\`python calistir
import json

ozet = {"kurum": "Kurguardıç Kütüphanesi", "toplam": 3, "hatali": None, "adresler": {"192.0.2.10", "192.0.2.11"}}
ozet["adresler"] = sorted(ozet["adresler"])
metin = json.dumps(ozet, ensure_ascii=False, indent=2)
print(metin)

geri = json.loads(metin)
print(geri == ozet, type(geri["toplam"]).__name__)

try:
    json.loads("{'toplam': 3}")
except json.JSONDecodeError as hata:
    print("Bozuk JSON:", hata)
\`\`\`
\`\`\`cikti
{
  "kurum": "Kurguardıç Kütüphanesi",
  "toplam": 3,
  "hatali": null,
  "adresler": [
    "192.0.2.10",
    "192.0.2.11"
  ]
}
True int
Bozuk JSON: Expecting property name enclosed in double quotes: line 1 column 2 (char 1)
\`\`\`

**Satır satır**

- Küme JSON'a çevrilemez. \`sorted\` onu her seferinde aynı sırada bir listeye çevirir.
- \`ensure_ascii=False\` olmasaydı \`ı\` harfi \`\\u0131\` olarak yazılırdı. Veri aynı kalır, okunurluk azalır.
- \`None\` çıktıda \`null\` oldu ve geri okununca yine \`None\` oldu.
- Tek tırnaklı metin Python'da sözlüktür ama JSON değildir. İleti hangi satır ve sütunda takıldığını söyler.`,"Sık yapılan hatalar":'- **`w` ile açıp eski veriyi kaybetmek.** Düzeltme: Eklemek için `a`, yanlışlıkla ezmemek için `x` kullan.\n- **Kodlamayı yazmamak.** Kendi makinende çalışır, başkasında Türkçe harfler bozulur. Düzeltme: Her metin dosyasında `encoding="utf-8"`.\n- **Yolu metin toplayarak kurmak.** `dizin + ad` ayırıcıyı unutturur. Düzeltme: `Path(dizin) / ad`.\n- **`str(sozluk)` ile kaydetmek.** Tek tırnaklı çıktı JSON değildir, geri okumak için `eval` aratır. Düzeltme: `json.dumps`.\n- **Yol denetimini `startswith` ile yapmak.** `belge-gizli` de `belge` ile başlar. Düzeltme: `is_relative_to`.',"Güvenlik döngüsü":'### Neden\n\nProgram dosya adını kullanıcıdan alıp doğrudan kök dizine eklerse kullanıcı `..` ile yukarı çıkar veya mutlak yol verir. `Path("/srv/belge") / "/etc/passwd"` sonucu `/etc/passwd` olur. Python bunu hata saymaz, belgede yazılı davranıştır. Bu zafiyet CWE-22 olarak sınıflanır. Güvenilmeyen veriyi `pickle` ile açmak ise CWE-502\'dir ve sonucu kod çalıştırmaya varabilir.\n\n### Tespit\n\nErişim günlüğünde `..`, `%2e%2e` veya beklenmeyen mutlak yol içeren istekleri ara. Kodda `open(`, `Path(` ve `pickle.load` çağrılarını bul. Her biri için sor: Bu değerin herhangi bir parçası dışarıdan geliyor mu? Sınama dosyana bir üst dizine çıkan, mutlak yollu ve benzer adlı kardeş dizine giden üç istek ekle.\n\n### Düzeltme\n\nYolu önce `resolve()` ile çöz, sonra kökün altında olup olmadığını denetle, ancak ondan sonra aç. Hata iletisinde tam yolu kullanıcıya gösterme. Veri biçimi olarak `pickle` kullanılan yerde JSON\'a geç ve gelen alanları denetle.\n\n### Önleme\n\nMümkünse kullanıcıdan hiç dosya adı alma. Bir kimlik al ve gerçek adı sen seç. Programı yalnız gereken dizini okuyabilen bir hesapla çalıştır. Böylece denetim atlansa bile işletim sistemi izni ikinci engel olur. Gelen dosyalara boyut sınırı koy. Python belgesi büyük JSON verisinin işlemci ve belleği tüketebileceğini belirtir.',Özet:"- `with` dosyayı her durumda kapatır, `pathlib` yolları doğru ayırıcıyla birleştirir ama denetlemez.\n- `w` siler, `a` ekler, `x` var olanı korur.\n- Metin dosyasında kodlamayı açık yaz.\n- Büyük dosyayı satır satır oku.\n- Veri alışverişinde JSON kullan, çözdükten sonra alanları denetle.\n- Dışarıdan gelen yolu önce çöz, sonra kökle karşılaştır."},y={id:e,baslik:t,sure:50,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};