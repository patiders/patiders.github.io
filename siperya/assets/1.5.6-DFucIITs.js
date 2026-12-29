var e=`1.5.6`,t=`Hatalar ve istisnalar`,n=40,r=[`1.5.5`],i=["`try`, `except`, `else` ve `finally` bloklarının ne zaman çalıştığını söyleyebilirsin",`Yalnız beklediğin istisnayı yakalayıp geri kalanını görünür bırakabilirsin`,"`raise` ile anlamlı bir hata üretebilir ve nedenini zincirleyebilirsin",`Tek bir bozuk kaydın bütün işi durdurmasını önleyebilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-E`,l=`ajan-inceleyici-6`,u=`2026-12-23`,d={tur:`akis`,baslik:`Bir istisna yukarı nasıl çıkar`,adimlar:[{baslik:`Oluşur`,metin:`int("abc") anlamlı sonuç üretemez.`,kod:`ValueError`},{baslik:`Yakalayan aranır`,metin:`Bulunduğu işlevde uygun except yoksa işlev yarıda kesilir.`,kod:`satir_coz()`},{baslik:`Çağırana geçer`,metin:`Bir üstteki işlevde aynı soru sorulur.`,kod:`dosya_isle()`},{baslik:`Yakalanır veya biter`,metin:`Uygun except bulunursa program sürer. Bulunmazsa yığın izi yazılır ve program durur.`,kod:`except ValueError:`}]},f=[{yonerge:'`int("on")` hangi istisnayı verir? Adını yaz.',ipucu:`Tür doğru (metin), ama değeri uygun değil.`,cevaplar:[`ValueError`],aciklama:"`int` metin kabul eder, bu metnin değeri sayıya çevrilemiyor. Tür yanlış olsaydı `TypeError` olurdu."},{yonerge:'`{"a": 1}["b"]` hangi istisnayı verir?',ipucu:`Aranan anahtar yok.`,cevaplar:[`KeyError`],aciklama:"Listede olmayan sıra ise `IndexError` verir."},{yonerge:"`try` bloğu hatasız bitti. Hangi blok çalışır: `except` mi `else` mi?",ipucu:"`except` yalnız istisna oluşursa çalışır.",cevaplar:[`else`],aciklama:"`else` yalnız hatasız bitişte, `finally` ise her durumda çalışır."},{yonerge:`Yakaladığın istisnayı günlüğe yazdıktan sonra **aynısını** yukarı göndermek istiyorsun. Tek sözcük yaz.`,ipucu:"`except` bloğunda argümansız kullanılır.",cevaplar:[`raise`],aciklama:"Yalın `raise` özgün istisnayı yığın iziyle birlikte yeniden verir."}],p={dil:`python`,yonerge:"Bir ayar dosyasından kapı (port) listesi okunuyor. İki işlev yaz:\n\n1. `kapi_coz(metin)`: baştaki ve sondaki boşlukları yok say, 1-65535 aralığındaki değeri `int` olarak döndür. Sayı değilse veya aralık dışındaysa `ValueError` ver. İletide **özgün metin** geçsin.\n2. `kapilari_ayir(metinler)`: `(gecerli, hatali)` döndür. `gecerli` tamsayı listesi, `hatali` çözülemeyen özgün metinlerin listesi. Bozuk bir kayıt işi durdurmasın.",baslangic:`def kapi_coz(metin):
    return int(metin)

def kapilari_ayir(metinler):
    gecerli = []
    hatali = []
    for m in metinler:
        gecerli.append(kapi_coz(m))
    return gecerli, hatali

print(kapilari_ayir(["22", " 443 "]))`,cozum:`def kapi_coz(metin):
    try:
        kapi = int(metin)
    except ValueError as hata:
        raise ValueError(f"kapı sayı değil: {metin!r}") from hata
    if not 1 <= kapi <= 65535:
        raise ValueError(f"kapı aralık dışında: {metin!r}")
    return kapi

def kapilari_ayir(metinler):
    gecerli = []
    hatali = []
    for m in metinler:
        try:
            kapi = kapi_coz(m)
        except ValueError:
            hatali.append(m)
        else:
            gecerli.append(kapi)
    return gecerli, hatali

print(kapilari_ayir(["22", " 443 "]))
print(kapilari_ayir(["22", "abc", "70000"]))`,sinama:`assert kapi_coz(" 443 ") == 443
for _m in ["abc", "", "0", "65536", "-1", "80.5"]:
    try:
        kapi_coz(_m)
    except ValueError as _e:
        assert _m in str(_e) and str(_e), f"İletide özgün metin {_m!r} geçmeli: {_e}"
    else:
        raise AssertionError(f"kapi_coz({_m!r}) ValueError vermeliydi.")
_g = kapilari_ayir(["22", "abc", " 443 ", "70000", "65535"])
assert tuple(_g) == ([22, 443, 65535], ["abc", "70000"]), f"Beklenen ([22, 443, 65535], ['abc', '70000']), gelen {_g}"
try:
    kapilari_ayir([None])
except (TypeError, AttributeError):
    pass
else:
    raise AssertionError("None bir programlama hatasıdır, istisna görünmeliydi. \`except Exception\` ile yutma, yalnız ValueError yakala.")`,ipuclari:["`int` baştaki ve sondaki boşluğu kendisi yok sayar. Aralığı `1 <= kapi <= 65535` ile denetle ve dışındaysa `raise ValueError(...)`.","İletiye `{metin!r}` koy. `!r` tırnaklarla gösterir, boş metin ve boşluk görünür olur.","Döngünün **içinde** `try` kullan ve yalnız `ValueError` yakala."],aciklama:`Beklenen bozukluk (kötü değer) ile programcı hatası (yanlış tür) ayrı davranılmayı hak eder. İlki sayılıp raporlanır, ikincisi görünür kalmalıdır.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:"`finally` bloğu ne zaman çalışır?",secenekler:[{metin:`Yalnız istisna yakalanınca`,aciklama:"Bu `except` bloğunun işidir."},{metin:`Yalnız hiç istisna oluşmazsa`,aciklama:"Bu `else` bloğunun işidir."},{metin:`Her durumda`,dogru:!0,aciklama:"Hata olsa da olmasa da, `return` ile çıkılsa bile çalışır. Kaynak bırakmak için kullanılır."}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Bir işlevin geçersiz değer aldığını bildirmek için hangi anahtar sözcükle istisna üretirsin?`,cevaplar:[`raise`],aciklama:'`raise ValueError("açıklama")` akışı keser ve çağırana haber verir.'},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:`Program her dosya için "dosya yok" yazıyor, oysa dosyalar yerinde. Neden?`,metin:`try:
    with open(yol, encoding="utf-8") as f:
        veri = f.raed()
except:
    print("dosya yok")`,secenekler:[{metin:`Yalın except, yazım yanlışından doğan AttributeError'u da yakalıyor`,dogru:!0,aciklama:"`raed` diye bir yöntem yok. `except FileNotFoundError:` yazılsaydı gerçek hata görünürdü."},{metin:`encoding verilince dosya bulunamaz`,aciklama:`Kodlama dosyanın bulunmasını etkilemez.`},{metin:`with bloğu hatayı kendisi karşıladığı için except ile birlikte kullanılamaz`,aciklama:"Birlikte kullanılmaları olağandır. `with` dosyayı kapatır, `except` hatayı karşılar."}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:'`raise RaporHatasi("satır 7 okunamadı") from hata` yazımındaki `from hata` ne sağlar?',secenekler:[{metin:`İlk istisnayı siler`,aciklama:"Silmek için `from None` yazılır. `from hata` tersini yapar."},{metin:`Hatayı kendiliğinden düzeltip sürdürür`,aciklama:"`raise` akışı keser. Düzeltme ayrıca yazılmalıdır."},{metin:`Yığın izinde özgün nedeni de gösterir`,dogru:!0,aciklama:`"The above exception was the direct cause" satırıyla iki hata birbirine bağlanır.`}]},{id:`s5`,zorluk:`zor`,tur:`secmeli`,soru:`Bir yetki denetimi işlevi veritabanına ulaşamayınca istisna veriyor. Çağıran kod ne yapmalı?`,secenekler:[{metin:`İstisnayı yakalayıp erişime izin vermeli, kullanıcı beklemesin`,aciklama:`Denetim yapılamadıysa sonucu bilmiyorsun. İzin vermek, arızayı bir açık kapıya çevirir.`},{metin:`Erişimi reddedip hatayı kaydetmeli`,dogru:!0,aciklama:`Belirsizlikte kapalı kalmak güvenli davranıştır. Kayıt, arızanın fark edilmesini sağlar.`},{metin:`İstisnayı pass ile geçip bir sonraki satıra devam etmeli`,aciklama:`Sonraki satır yetkiliymiş gibi çalışır ve kimse arızayı görmez.`},{metin:`Kullanıcıya veritabanı hatasını olduğu gibi göstermeli`,aciklama:`Ayrıntılı ileti iç yapıyı açığa çıkarır. Ayrıntı günlüğe, kullanıcıya genel bir ileti gider.`}]},{id:`s6`,zorluk:`orta`,tur:`kod`,soru:`Sıfıra bölmeyi doğru yerde karşıla.`,dil:`python`,yonerge:"`oran(pay, payda)` bölümü döndürsün. `payda` 0 ise `None` döndürsün. Başka hatalar (örneğin metin verilmesi) **gizlenmesin**.",baslangic:`def oran(pay, payda):
    try:
        return pay / payda
    except Exception:
        return None

print(oran(3, 4), oran(1, 0))`,cozum:`def oran(pay, payda):
    try:
        return pay / payda
    except ZeroDivisionError:
        return None

print(oran(3, 4), oran(1, 0))`,sinama:`assert oran(3, 4) == 0.75
assert oran(1, 0) is None, "Payda 0 iken None beklenir."
try:
    oran("3", 4)
except TypeError:
    pass
else:
    raise AssertionError("Metin verilince TypeError görünmeliydi. Yakaladığın istisna çok geniş.")`,ipuclari:["`Exception` neredeyse her hatayı kapsar. Beklediğin tek hatanın adını yaz.","Sıfıra bölmenin istisnası `ZeroDivisionError`."],aciklama:"Dar `except` beklenen durumu karşılar, beklenmeyen yanlışları görünür bırakır."}],h=[{on:"`else` bloğu `try` içinde neden kullanılır?",arka:"Yalnız hata bekleyen satırı `try` içinde bırakmak için. Hatasız bitince `else` çalışır."},{on:"Yalın `except:` neden sakıncalıdır?",arka:`Yazım yanlışlarını ve Ctrl+C ile durdurmayı bile yakalar, gerçek hatayı gizler.`},{on:"`TypeError` ile `ValueError` farkı?",arka:"Tür uygun değil: `TypeError`. Tür uygun ama değer uygun değil: `ValueError`."},{on:"`raise ... from hata` ne sağlar?",arka:`Yeni istisnayı özgün nedene bağlar, yığın izinde ikisi de görünür.`},{on:`Güvenlik denetimi hata verirse ne yapılır?`,arka:`Erişim reddedilir ve olay kaydedilir. Belirsizlikte kapalı kalınır.`}],g=[{terim:`İstisna`,en:`exception`,tanim:`Çalışma sırasında oluşan ve olağan akışı kesen hata nesnesi.`},{terim:`Yakalama`,en:`catching`,tanim:"Oluşan istisnayı uygun `except` bloğunda karşılama."},{terim:`Yığın izi`,en:`traceback`,tanim:`Hatanın oluştuğu yeri ve oraya gelen çağrıları gösteren döküm.`},{terim:`Kapalı kalma`,en:`fail closed`,tanim:`Denetim yapılamadığında erişimi reddetme ilkesi.`}],_=[{ad:`Python eğitimi: Hatalar ve istisnalar`,url:`https://docs.python.org/3/tutorial/errors.html`},{ad:`Python belgeleri: Yerleşik istisnalar`,url:`https://docs.python.org/3/builtins/exceptions.html`},{ad:`CWE-703: Olağan dışı durumların yanlış ele alınması`,url:`https://cwe.mitre.org/data/definitions/703.html`},{ad:`CWE-209: Hata iletisinde hassas bilgi`,url:`https://cwe.mitre.org/data/definitions/209.html`}],v={Sezgi:`Bir kargo şubesinde çalışıyorsun. Sıradaki kolinin etiketi okunmuyor. Üç seçeneğin var. Şubeyi kapatıp eve gidebilirsin. Koliyi görmezden gelip rastgele bir araca atabilirsin. Ya da koliyi "adres okunmadı" rafına koyar, sıradakine geçersin ve akşam rafı sorumluya bildirirsin.

Yakalanmayan istisna birinci seçenektir, program durur. Her hatayı yutan kod ikinci seçenektir, iş yürüyor görünür ama koliler kaybolur. İyi yazılmış hata yönetimi üçüncüsüdür: beklenen sorunu tanır, ayırır, kaydeder.

Peki şubede yangın çıkarsa? "Adres okunmadı" rafı bunun yeri değildir. Şubeyi boşaltır, haber verirsin. Tanımadığın hatayı da yukarı bırakırsın.

Benzetmenin sınırı: Sen yangını dumandan tanırsın. Program yalnız istisnanın türüne bakar. Hangi türün "raflık", hangisinin "yangın" olduğunu sen belirlersin.`,"Teknik anlatım":'### İstisna nedir\n\nPython bir işi tamamlayamayınca bir **istisna** nesnesi üretir. Akış o satırda kesilir. Python önce bulunduğu işlevde, sonra onu çağıranda, sonra onun çağıranında uygun bir `except` arar. En üste kadar bulamazsa yığın izini yazıp programı bitirir.\n\nDurmak her zaman kötü değildir. Yanlış veriyle sessizce süren program, duran programdan daha çok zarar verir.\n\n### Sık görülenler\n\n| İstisna | Ne zaman |\n|---|---|\n| `NameError` | Ad tanımlı değil, çoğunlukla yazım yanlışı |\n| `TypeError` | İşlem bu türde yapılamaz: `"5" + 3` |\n| `ValueError` | Tür uygun, değer uygun değil: `int("on")` |\n| `KeyError`, `IndexError` | Sözlükte anahtar, listede sıra yok |\n| `FileNotFoundError`, `PermissionError` | Dosya yok, izin yok (ikisi de `OSError` alt türü) |\n| `ZeroDivisionError` | Sıfıra bölme |\n\nİstisnalar bir soy ağacı oluşturur. `except OSError:` yazınca `FileNotFoundError` da yakalanır, çünkü onun alt türüdür. Birden çok `except` varsa ilk uyan çalışır. Bu yüzden dar olanı üste yaz.\n\n### try yapısı\n\n```\ntry:\n    hata verebilecek en az sayıda satır\nexcept ValueError as hata:\n    beklenen sorunu karşıla\nelse:\n    hata oluşmadıysa sürdür\nfinally:\n    her durumda temizle\n```\n\n`try` bloğunu kısa tut. On satırı birden sarmalarsan hangisinin hata verdiğini ayırt edemezsin. Hatasız duruma ait işi `else` bloğuna yaz. `finally` çıkış nasıl olursa olsun çalışır. Dosyalar için `with` aynı güvenceyi daha kısa verir.\n\n### Neyi yakalamalı\n\nŞu soruyu sor: "Bu hata oluşursa ne yapacağımı biliyor muyum?" Biliyorsan yakala. Bilmiyorsan bırak, yukarıda bilen biri olabilir.\n\nYalın `except:` her şeyi yakalar. Yazım yanlışından doğan `NameError`, hatta kullanıcının Ctrl+C ile verdiği `KeyboardInterrupt` da içine düşer. `except Exception:` biraz daha dardır ama yine de programcı hatalarını gizler. Yalnız programın en dış katmanında, hatayı **kaydedip** düzgünce kapanmak için uygundur.\n\n### raise ile hata üretmek\n\nKendi işlevin geçersiz veri aldığında `None` veya -1 döndürmek yerine istisna üretsin. Çağıran dönüş değerini denetlemeyi unutabilir, istisnayı görmezden gelemez.\n\n```\nif not 1 <= kapi <= 65535:\n    raise ValueError(f"kapı aralık dışında: {kapi}")\n```\n\nİletide **hangi değer** ve **hangi kural** bulunsun. Parola veya anahtar gibi gizli değerleri iletiye koyma, ileti günlüğe düşer.\n\nKendi istisna türünü tanımlayabilirsin: `class RaporHatasi(Exception): pass`. Çağıran kod yalnız senin hatanı yakalayabilir. Düşük düzeyli bir hatayı kendi türüne çevirirken `raise RaporHatasi(...) from hata` yaz. Özgün neden yığın izinde kalır.\n\n### Önce sormak mı, denemek mi\n\n`if yol.exists(): yol.open()` yazımı iki adım arasında dosyanın silinebileceğini unutur. `try` ile doğrudan açıp `FileNotFoundError` yakalamak bu boşluğu bırakmaz. Python topluluğunda ikinci yol daha yaygındır.',Örnekler:`İlk örnek dört bloğun hangi durumda çalıştığını gösterir.

\`\`\`python calistir
def bol(a, b):
    print(f"bol({a!r}, {b!r})")
    try:
        sonuc = a / b
    except ZeroDivisionError as hata:
        print("  yakalandı:", hata)
        return None
    else:
        print("  hatasız")
        return sonuc
    finally:
        print("  temizlik")

print(bol(6, 3))
print(bol(1, 0))
print(bol("6", 3))
\`\`\`
\`\`\`cikti
bol(6, 3)
  hatasız
  temizlik
2.0
bol(1, 0)
  yakalandı: division by zero
  temizlik
None
bol('6', 3)
  temizlik

Traceback (most recent call last):
  File "<exec>", line 16, in <module>
  File "<exec>", line 4, in bol
TypeError: unsupported operand type(s) for /: 'str' and 'int'
\`\`\`

**Satır satır**

- İlk çağrıda \`else\` ve ardından \`finally\` çalışır. \`return\` yazılmış olsa da \`finally\` atlanmaz.
- İkinci çağrıda bölme kesilir, \`except\` bloğu \`None\` döndürür. \`else\` çalışmaz.
- Üçüncü çağrı \`TypeError\` üretir. Bizim \`except\` onu tanımadığı için yakalamaz. "temizlik" yine yazılır, sonra hata yukarı çıkar ve program durur.
- \`!r\` değeri tırnaklarıyla gösterir. \`6\` ile \`"6"\` böylece ayırt edilir.

İkinci örnek bozuk kayıtları ayırır ve nedeni zincirler.

\`\`\`python calistir
class KayitHatasi(Exception):
    """Bir ölçüm satırı çözülemedi."""

def coz(no, satir):
    try:
        ad, deger = satir.split("=")
        return ad.strip(), float(deger)
    except ValueError as hata:
        raise KayitHatasi(f"satır {no}: {satir!r}") from hata

satirlar = ["sicaklik = 21.5", "nem = yok", "basinc 1013", "isik = 300"]
olcum, atilan = {}, []
for no, satir in enumerate(satirlar, start=1):
    try:
        ad, deger = coz(no, satir)
    except KayitHatasi as hata:
        atilan.append(f"{hata} ({hata.__cause__})")
    else:
        olcum[ad] = deger
print(olcum)
print(*atilan, sep="\\n")
\`\`\`
\`\`\`cikti
{'sicaklik': 21.5, 'isik': 300.0}
satır 2: 'nem = yok' (could not convert string to float: ' yok')
satır 3: 'basinc 1013' (not enough values to unpack (expected 2, got 1))
\`\`\`

**Satır satır**

- \`class KayitHatasi(Exception)\` kendi hata türümüzdür. Gövdedeki belge metni yeterlidir.
- \`split("=")\` iki parça vermezse demete ayırma \`ValueError\` üretir. \`float("yok")\` da aynı türü üretir. İkisi de "satır bozuk" demektir.
- \`from hata\` özgün nedeni \`__cause__\` alanında saklar.
- Döngüdeki \`try\` tek satırı kapsar. Bozuk kayıt atılanlar listesine gider, döngü sürer.
- Atılan kayıtlar sayılıp gösterildi. Sessizce atmak, eksik veriyi tam sanmana yol açardı.`,"Sık yapılan hatalar":"- **`except: pass` yazmak.** Hata kaybolur, belirti çok sonra başka yerde çıkar. Düzeltme: Belirli türü yakala, en azından kaydet.\n- **Büyük bloğu `try` içine almak.** Hangi satırın hata verdiği belirsizleşir. Düzeltme: Yalnız riskli satırı sar, gerisini `else` içine koy.\n- **Hata yerine özel değer döndürmek.** `-1` döndüren işlevin sonucu hesaba karışır. Düzeltme: `raise` kullan.\n- **Yakalayıp yeni hata üretirken nedeni kaybetmek.** Düzeltme: `raise YeniHata(...) from hata`.\n- **Denetim hata verince izin vermek.** Düzeltme: Güvenlik kararında belirsizliği ret say.",Özet:"- İstisna, uygun `except` bulunana dek çağrı zincirinde yukarı çıkar.\n- `else` hatasız bitişte, `finally` her durumda çalışır.\n- Yalnız ne yapacağını bildiğin istisnayı, dar türüyle yakala.\n- Geçersiz veride `raise` ile açıklayıcı hata üret, nedeni `from` ile bağla.\n- Bozuk kaydı ayır, say ve bildir. Sessizce atma."},y={id:e,baslik:t,sure:40,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};