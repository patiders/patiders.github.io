var e=`1.6.2`,t=`Yığın izi (stack trace) ve hata ayıklayıcı`,n=45,r=[`1.6.1`,`1.5.3`],i=[`Yığın izinde çağrı sırasını kurup sana ait çerçeveyi bulabilirsin`,`Zincirlenmiş istisnalarda ilk nedeni ayırt edebilirsin`,"`breakpoint()` ile programı durdurup değişkenlere bakabilirsin","`pdb` içinde adım adım ilerleyip hatanın doğduğu satırı gösterebilirsin"],a=!1,o=`onayli`,s=1,c=`ajan-yazar-E`,l=`ajan-inceleyici-6`,u=`2026-12-23`,d={tur:`akis`,baslik:`Çağrı yığını nasıl büyür`,adimlar:[{baslik:`<module>`,metin:`Program başlar. Yığının tabanı budur, izde en üstte yazılır.`,kod:`main()`},{baslik:`main`,metin:`Dosyayı okur, her satır için coz çağırır.`,kod:`coz(satir)`},{baslik:`coz`,metin:`Alanı sayıya çevirmek ister.`,kod:`int(alan)`},{baslik:`Hata`,metin:`İstisna oluşur. İz, en eski çağrıdan en yeniye doğru yazılır ve son çerçeve en altta durur.`,kod:`ValueError`}]},f=[{yonerge:"İzde sırayla `<module>`, `main`, `coz` yazıyor. Hata hangi işlevin içinde oluştu?",ipucu:`"most recent call last": en son çağrı en sonda.`,cevaplar:[`coz`,`coz()`],aciklama:`En alttaki çerçeve hatanın oluştuğu yerdir.`},{yonerge:"Aynı izde `coz` işlevini kim çağırdı?",ipucu:`Bir üstteki çerçeve.`,cevaplar:[`main`,`main()`],aciklama:`Her çerçeve bir altındakini çağırmıştır. Yanlış değeri kimin gönderdiğini yukarı çıkarak bulursun.`},{yonerge:"`pdb` içinde bir işlevin **içine girmeden** sonraki satıra geçen komut hangisi? Tek harf veya tam ad yaz.",ipucu:'`step` içeri girer. Öbürü "sonraki" demektir.',cevaplar:[`n`,`next`,`n(ext)`],aciklama:"`n` çağrıyı tek adımda bitirir, `s` çağrılan işlevin ilk satırında durur."},{yonerge:"`pdb` içinde `toplam` değişkeninin değerini yazdıran komutu yaz.",ipucu:"`p` komutu bir ifade alır.",cevaplar:[`p toplam`,`print(toplam)`,`pp toplam`,`p(toplam)`,`toplam`,`!toplam`],aciklama:"`p` yerine herhangi bir ifade de yazabilirsin: `p len(liste)`, `p type(toplam)`."}],p={dil:`python`,yonerge:'Yığın izi `etiket` işlevini gösteriyor: `TypeError: \'NoneType\' object is not subscriptable`. Belirti orada, neden başka yerde.\n\nDüzeltilmiş davranış:\n- `etiket(rehber, "ece")` ile `etiket(rehber, "Ece")` aynı sonucu versin: `Ece <1001>`\n- Rehberde olmayan kişi için `KeyError` oluşsun ve aranan ad iletide görünsün.\n\n`etiket` içine `None` denetimi ekleyip belirtiyi gizleme. Değerin doğduğu yeri düzelt.',baslangic:`def kisi_bul(rehber, ad):
    for kisi in rehber:
        if kisi["ad"] == ad:
            return kisi

def etiket(rehber, ad):
    kisi = kisi_bul(rehber, ad)
    return f"{kisi['ad']} <{kisi['no']}>"

rehber = [{"ad": "Ece", "no": 1001}, {"ad": "Can", "no": 1002}]
print(etiket(rehber, "ece"))`,cozum:`def kisi_bul(rehber, ad):
    for kisi in rehber:
        if kisi["ad"].casefold() == ad.casefold():
            return kisi
    raise KeyError(ad)

def etiket(rehber, ad):
    kisi = kisi_bul(rehber, ad)
    return f"{kisi['ad']} <{kisi['no']}>"

rehber = [{"ad": "Ece", "no": 1001}, {"ad": "Can", "no": 1002}]
print(etiket(rehber, "ece"))`,sinama:`_r = [{"ad": "Ece", "no": 1001}, {"ad": "Can", "no": 1002}]
for _a, _b in [("ece", "Ece <1001>"), ("Ece", "Ece <1001>"), ("CAN", "Can <1002>")]:
    _g = etiket(_r, _a)
    assert _g == _b, f"etiket(rehber, {_a!r}) için {_b!r} bekleniyordu, {_g!r} geldi."
for _f in (etiket, kisi_bul):
    try:
        _s = _f(_r, "Zeynep")
    except KeyError as _e:
        assert "Zeynep" in str(_e), "KeyError iletisinde aranan ad bulunmalı."
    except TypeError:
        raise AssertionError("Belirti sürüyor: kisi_bul hâlâ None döndürüyor.")
    else:
        raise AssertionError(f"{_f.__name__} olmayan kişi için {_s!r} döndürdü, KeyError bekleniyordu.")`,ipuclari:["`kisi_bul` hangi durumda `return` satırına hiç ulaşmaz? O zaman ne döndürür?","Karşılaştırmada iki tarafı da `.casefold()` ile küçült. Döngü bitip kimse bulunmadıysa `raise KeyError(ad)` yaz."],aciklama:'İşlev "bulamadım" bilgisini `None` ile sessizce taşıyordu. İstisna, haberi doğduğu yerde ve aranan adla birlikte verir. Türkçe `I` ve `İ` için `casefold` yeterli olmayabilir, böyle adlarda ayrı bir kural gerekir.'},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Python yığın izinde hatanın oluştuğu çerçeve nerededir?`,secenekler:[{metin:`En altta, ileti satırının hemen üstünde`,dogru:!0,aciklama:`"most recent call last" bunu söyler: en yeni çağrı en sondadır.`},{metin:`En üstte, Traceback satırının hemen altında`,aciklama:`En üstte programın başladığı yer durur. Bazı diller izi ters yazar, Python yazmaz.`},{metin:`Rastgele bir sırada`,aciklama:`Sıra her zaman çağrı sırasıdır.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Kodun istediğin satırında hata ayıklayıcıyı açan yerleşik işlevin adı nedir?`,cevaplar:[`breakpoint`,`breakpoint()`],aciklama:"`breakpoint()` varsayılan olarak `pdb` hata ayıklayıcısını o noktada başlatır."},{id:`s3`,zorluk:`orta`,tur:`log`,soru:`Bu izde ilk önce hangi satıra bakmalısın?`,metin:`Traceback (most recent call last):
  File "/home/deniz/rapor/main.py", line 21, in <module>
    ayar = yukle("ayar.json")
  File "/home/deniz/rapor/ayar.py", line 8, in yukle
    return json.loads(metin)
  File "/usr/lib/python3.15/json/__init__.py", line 371, in loads
    return _default_decoder.decode(s)
  File "/usr/lib/python3.15/json/decoder.py", line 358, in decode
    obj, end = self.raw_decode(s, idx=_w(s, 0).end())
  File "/usr/lib/python3.15/json/decoder.py", line 376, in raw_decode
    raise JSONDecodeError("Expecting value", s, err.value) from None
json.decoder.JSONDecodeError: Expecting value: line 1 column 1 (char 0)`,secenekler:[{metin:`decoder.py, 376. satır`,aciklama:`Hata orada fark edildi ama standart kitaplığın bozuk olması çok düşük olasılık. Ona ne verildiğine bak.`},{metin:`main.py, 21. satır`,aciklama:"Başlangıç noktasıdır ama değeri `json`a veren satır daha aşağıdadır."},{metin:`ayar.py, 8. satır`,dogru:!0,aciklama:"Sana ait en alttaki çerçeve budur. `metin` değişkeninin değerini yazdır. 1. satır 1. sütun iletisi boş metni düşündürür."}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:"`pdb` içinde `n` yerine `s` ne zaman seçilir?",secenekler:[{metin:`Programı baştan başlatmak istediğinde`,aciklama:"Baştan başlatmak `restart` komutudur."},{metin:`Çağrılan işlevin içinde ne olduğunu görmek istediğinde`,dogru:!0,aciklama:"`s` çağrının içine girer. İçerisi güvendiğin bir işlevse `n` ile geçmek zaman kazandırır."},{metin:`Bütün değişkenleri silip temiz bir durumla sürdürmek istediğinde`,aciklama:`Adımlama komutları değişken silmez.`}]},{id:`s5`,zorluk:`zor`,tur:`hata`,soru:`Bu dökümde kök neden hangisi?`,metin:`Traceback (most recent call last):
  File "kur.py", line 5, in sayi_oku
    return int(metin)
ValueError: invalid literal for int() with base 10: ''

The above exception was the direct cause of the following exception:

Traceback (most recent call last):
  File "kur.py", line 14, in <module>
    baslat()
  File "kur.py", line 11, in baslat
    sure = sayi_oku("")
  File "kur.py", line 7, in sayi_oku
    raise AyarHatasi("zaman aşımı okunamadı") from hata
AyarHatasi: zaman aşımı okunamadı`,secenekler:[{metin:`Ağ yavaş olduğu için süre doldu`,aciklama:`"zaman aşımı" burada ayarın adıdır. Ağdan söz eden hiçbir satır yok.`},{metin:`AyarHatasi sınıfı tanımlanmamış`,aciklama:"Tanımlı olmasaydı `NameError` görürdün."},{metin:`baslat işlevi iki kez çağrılmış`,aciklama:`İki döküm iki çağrı değil, birbirine bağlı iki istisnadır.`},{metin:`Ayar değeri boş metin olarak gelmiş`,dogru:!0,aciklama:`"direct cause" satırının üstündeki istisna ilk olandır. \`int('')\` başarısız olmuş, sonra anlamlı bir hataya çevrilmiş.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:"Unutulan bir `breakpoint()` satırı sunucuda çalışan programa giderse ne olur?",secenekler:[{metin:`Bir şey olmaz, yalnız geliştirme makinesinde çalışır`,aciklama:"Python hangi makinede olduğunu bilmez. `PYTHONBREAKPOINT=0` ayarlanmadıysa satır her yerde işler."},{metin:`Program o satırda durur`,dogru:!0,aciklama:"Komut girecek kimse olmadığından istek yanıtsız kalır veya program yarıda kesilir. Göndermeden önce kodda `breakpoint(` araması yapmak ve bunu otomatik denetime eklemek gerekir."},{metin:`Program kendini siler`,aciklama:`Hata ayıklayıcı dosya silmez.`}]}],h=[{on:`Çerçeve (frame) nedir?`,arka:`Bir işlev çağrısının kaydı: hangi satırda olduğu ve yerel değişkenleri.`},{on:`Python izinde yön nasıldır?`,arka:`Yukarıda en eski çağrı, aşağıda en yeni çağrı ve hata.`},{on:"`n` ile `s` farkı?",arka:"`n` çağrıyı tek adımda geçer. `s` çağrılan işlevin içine girer."},{on:"`python3 -m pdb betik.py` ne yapar?",arka:`Betiği hata ayıklayıcı altında başlatır. Yakalanmayan hatada çöküş anına bakmana izin verir.`},{on:`Zincirlenmiş istisnada ilk neden nerede?`,arka:`"direct cause" satırının üstündeki dökümde.`}],g=[{terim:`Çağrı yığını`,en:`call stack`,tanim:`Şu anda sürmekte olan işlev çağrılarının üst üste kaydı.`},{terim:`Çerçeve`,en:`frame`,tanim:`Tek bir çağrının satırını ve yerel değişkenlerini tutan yığın öğesi.`},{terim:`Hata ayıklayıcı`,en:`debugger`,tanim:`Programı durdurup adım adım ilerletmeye ve değerlere bakmaya yarayan araç.`},{terim:`Kesme noktası`,en:`breakpoint`,tanim:`Programın durup denetimi hata ayıklayıcıya vereceği satır.`}],_=[{ad:`Python belgeleri: pdb`,url:`https://docs.python.org/3/library/pdb.html`},{ad:`Python belgeleri: traceback`,url:`https://docs.python.org/3/library/traceback.html`},{ad:`Python eğitimi: Hatalar ve istisnalar`,url:`https://docs.python.org/3/tutorial/errors.html`}],v={Sezgi:`Mutfakta çorba yapıyorsun. Tuz bitmiş, yazdığın yeri işaretleyip dolaba gidiyorsun. Dolap kilitli, işini yarım bırakıp anahtar için komşuya çıkıyorsun. Komşu evde yok. Şu an merdivendesin ama buraya nasıl geldiğini geriye doğru sayabilirsin: anahtar için, çünkü dolap kilitli, çünkü tuz gerekli, çünkü çorba.

Program da işlevden işleve geçerken yarım kalan işleri üst üste koyar. Bu yığına **çağrı yığını** denir. Bir yerde takılınca Python bütün zinciri yazar. Bu döküm **yığın izi**dir.

**Hata ayıklayıcı** ise zamanı durdurma düğmesidir. Merdivende donup cebinde ne olduğuna, dolabın önünde ne düşündüğüne bakabilirsin.

Benzetmenin sınırı: Sen geriye dönüp dolabın kapısını yeniden deneyebilirsin. \`pdb\` olağan kullanımda geriye gitmez. Kaçırdığın satır için programı yeniden başlatırsın.`,"Teknik anlatım":'### Yığın ve çerçeve\n\nHer işlev çağrısı yığına bir **çerçeve** ekler. Çerçevede çağrının kendi yerel değişkenleri ve kaldığı satır bulunur. İşlev bitince çerçeve kalkar ve çağıran kaldığı yerden sürer. Hata yakalanmazsa çerçeveler tek tek kapanır, Python da yazdığı izde hepsini gösterir.\n\n### İzi okuma\n\nPython izi **en eski çağrıdan en yeniye** yazar. Okuma sırası şöyledir:\n\n1. Son satırı oku: tür ve ayrıntı.\n2. Yukarı doğru çıkıp **sana ait** ilk dosyayı bul. Standart kitaplık veya kurulu paket yolları genellikle suçlu değildir, onlara yanlış değer verilmiştir.\n3. O satırdaki değerlerin ne olması gerektiğini söyle.\n4. Değer yanlışsa bir çerçeve yukarı çık: Kim gönderdi?\n\nPython 3.11\'den beri izde satırın hangi parçasının sorunlu olduğu `^^^^` işaretiyle gösterilir, önünde `~~~~` da bulunabilir. `a["x"]["y"]` gibi satırlarda hangi köşeli parantezin patladığını buradan anlarsın.\n\n### Zincirlenmiş istisnalar\n\nBir hata işlenirken ikincisi oluşursa iki döküm art arda gelir. Aradaki cümle önemlidir:\n\n- `The above exception was the direct cause of...`: Programcı `raise ... from hata` yazmış, bilerek çevirmiş.\n- `During handling of the above exception, another exception occurred`: `except` bloğunun **kendisi** hata vermiş olabilir.\n\nİki durumda da üstteki döküm önce olandır. Çoğu kez kök neden oradadır.\n\n### Hata ayıklayıcıyı başlatma\n\nKendi bilgisayarında üç yol vardır:\n\n- Kodda `breakpoint()` yazarsın, program oraya gelince durur ve `(Pdb)` istemi açılır.\n- `python3 -m pdb betik.py` ile en baştan başlatırsın. `-m pdb` hata ayıklayıcı modülünü çalıştırır, ardından betiğin adı gelir. Hata olursa çöküş anında durup değerlere bakabilirsin.\n- `pdb.post_mortem()` yakalanmış bir istisnanın olduğu çerçeveyi açar.\n\nHata ayıklayıcıda yazdığın Python ifadeleri **gerçekten çalışır**. `p dosya_sil()` dosyayı siler. Canlı bir sistemde kullanma.\n\n### Temel komutlar\n\n| Komut | Yaptığı |\n|---|---|\n| `n` (next) | Sonraki satıra geç, çağrının içine girme |\n| `s` (step) | Bir adım at, çağrının içine gir |\n| `r` (return) | Bu işlev dönene dek sürdür |\n| `c` (continue) | Bir sonraki kesme noktasına dek sürdür |\n| `p ifade` | İfadenin değerini yaz |\n| `l` (list) | Çevredeki kodu göster |\n| `w` (where) | Yığını göster |\n| `u`, `d` | Bir çerçeve yukarı, aşağı git |\n| `b 12` | 12. satıra kesme noktası koy |\n| `q` (quit) | Çık |\n\n`b 12, toplam < 0` yalnız koşul doğru olunca durur. Bin turluk döngüde 731. turu beklemek için bin kez `n` yazman gerekmez.\n\n`p` komutunun `n` veya `c` adlı değişkenlerle karışmasına dikkat et. `n` yazınca değişken değil komut çalışır. Değeri görmek için `p n` yaz.\n\n### print mi, hata ayıklayıcı mı\n\n`print` hızlıdır ve zaman içindeki değişimi bir listede gösterir. Hata ayıklayıcı, neyi yazdırman gerektiğini bilmediğinde öne çıkar. Durduğun yerde her şeye bakabilirsin. Zamanlamaya duyarlı sorunlarda ise durmak davranışı değiştirebilir, orada günlük daha uygundur.',Örnekler:`İlk örnek yakalanan bir hatanın çerçevelerini gezip her birinin yerel değişkenlerini gösterir. Hata ayıklayıcının \`u\` ve \`p\` ile yaptığı da budur.

\`\`\`python calistir
import traceback

def fiyat_coz(alan):
    return int(alan)

def satir_coz(satir):
    ad, alan = satir.split(";")
    return ad, fiyat_coz(alan)

def topla(satirlar):
    toplam = 0
    for no, satir in enumerate(satirlar, start=1):
        toplam += satir_coz(satir)[1]
    return toplam

try:
    topla(["kalem;12", "defter;30", "silgi;"])
except ValueError as hata:
    for cerceve, satir_no in traceback.walk_tb(hata.__traceback__):
        ad = cerceve.f_code.co_name
        if ad != "<module>":
            print(f"{ad} (satır {satir_no}):", cerceve.f_locals)
    print(type(hata).__name__, "-", hata)
\`\`\`
\`\`\`cikti
topla (satır 13): {'satirlar': ['kalem;12', 'defter;30', 'silgi;'], 'toplam': 42, 'no': 3, 'satir': 'silgi;'}
satir_coz (satır 8): {'satir': 'silgi;', 'ad': 'silgi', 'alan': ''}
fiyat_coz (satır 4): {'alan': ''}
ValueError - invalid literal for int() with base 10: ''
\`\`\`

**Satır satır**

- \`walk_tb\` izdeki çerçeveleri en eskiden en yeniye verir.
- \`topla\` çerçevesi hatanın 3 numaralı satırda, toplam 42 iken oluştuğunu söyler. Yalnız iletiye baksaydın bunu bilemezdin.
- \`satir_coz\` çerçevesinde \`alan\` boş metindir. Değer burada, ayırma sonucunda doğdu.
- \`fiyat_coz\` belirtinin görüldüğü yerdir. Ona düşen, eline verilen boş metni çeviremediğini bildirmektir.

İkinci örnekte gerçek \`pdb\` çalışıyor. Klavye olmadığı için komutlar bir metinden geliyor ve ekrana yansıtılıyor.

\`\`\`python calistir
import io
import pdb
import sys

class Komutlar(io.StringIO):
    def readline(self, *a):
        satir = super().readline(*a)
        print(satir, end="")
        return satir

def en_kucuk(sayilar):
    en_az = 0
    for s in sayilar:
        if s < en_az:
            en_az = s
    return en_az

ayiklayici = pdb.Pdb(stdin=Komutlar("a\\nn\\nn\\np s, en_az\\nn\\np s < en_az\\nc\\n"), stdout=sys.stdout)
print("Sonuç:", ayiklayici.runcall(en_kucuk, [5, 3, 8]))
\`\`\`
\`\`\`cikti
> <exec>(12)en_kucuk()
(Pdb) a
sayilar = [5, 3, 8]
(Pdb) n
> <exec>(13)en_kucuk()
(Pdb) n
> <exec>(14)en_kucuk()
(Pdb) p s, en_az
(5, 0)
(Pdb) n
> <exec>(13)en_kucuk()
(Pdb) p s < en_az
False
(Pdb) c
Sonuç: 0
\`\`\`

**Satır satır**

- \`>\` ile başlayan satırlar nerede durulduğunu gösterir: satır numarası ve işlev adı.
- \`a\` işlevin argümanlarını yazar. Girdi doğru gelmiş, sorun içeride.
- İki \`n\` ile döngüye girildi. \`p s, en_az\` komutu 5 ve 0 gösterdi.
- \`p s < en_az\` sonucu \`False\`. Bütün sayılar 0'dan büyük olduğu için hiçbir turda doğru olmayacak.
- Neden bulundu: \`en_az = 0\` başlangıcı listede olmayan bir değer. Düzeltme \`en_az = sayilar[0]\` veya hazır \`min(sayilar)\`.
- \`Komutlar\` sınıfı yalnız bu gösterim içindir. Kendi bilgisayarında komutları sen yazarsın.`,"Sık yapılan hatalar":'- **İzin ilk satırından başlamak.** Orada yalnız başlangıç noktası vardır. Düzeltme: En alttan başla, sana ait ilk çerçeveye çık.\n- **Kitaplığı suçlamak.** Düzeltme: Ona verdiğin değeri yazdır.\n- **Belirtinin olduğu yere `if x is None` eklemek.** Hata başka yerde yeniden çıkar. Düzeltme: `None` nerede doğdu, orayı düzelt.\n- **`breakpoint()` satırını kodda bırakmak.** Düzeltme: Göndermeden önce `grep -rn "breakpoint(" .` ile ara.\n- **Her satırda `s` yazmak.** Kitaplığın içinde kaybolursun. Düzeltme: Güvendiğin çağrıyı `n` ile geç, yanlışlıkla girdiysen `r` ile çık.',Özet:"- Yığın izi, yarım kalan çağrıların en eskiden en yeniye listesidir.\n- Son satır neyi, sana ait en alttaki çerçeve nereyi söyler.\n- Yanlış değer için çerçeve çerçeve yukarı çık.\n- Zincirde ilk neden üstteki dökümdedir.\n- `breakpoint()`, `n`, `s`, `p`, `c` çoğu iş için yeter.\n- Hata ayıklayıcıyı canlı sistemde kullanma, kodda bırakma."},y={id:e,baslik:t,sure:45,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};