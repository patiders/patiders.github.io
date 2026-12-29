var e=`1.5.8`,t=`Sınıflara giriş`,n=45,r=[`1.5.7`],i=[`Veriyi ve onunla çalışan işlevleri bir sınıfta toplayabilirsin`,"`self` ve `__init__` adlarının görevini açıklayabilirsin",`Sınıf özniteliği ile nesne özniteliğini ayırt edebilirsin`,`Sınıfın ne zaman gerekli, ne zaman fazla olduğuna karar verebilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-E`,l=`ajan-inceleyici-6`,u=`2026-12-23`,d={tur:`karsilastirma`,baslik:`Sınıf ve nesne`,sol:{baslik:`Sınıf: tarif`,metin:`Hangi bilginin tutulacağını ve neler yapılabileceğini tanımlar. Bir kez yazılır.`,kod:`class Sayac:
    def __init__(self):
        self.deger = 0`},sag:{baslik:`Nesneler: örnekler`,metin:`Aynı tariften çıkan, kendi verisini taşıyan ayrı varlıklar.`,kod:`a = Sayac()   # a.deger: 0
b = Sayac()   # b.deger: 0
a.deger = 5   # b.deger hâlâ 0`}},f=[{yonerge:"`class Kedi:` tanımından yeni bir nesne üretip `k` adına bağlayan satırı yaz.",ipucu:`Sınıfı işlev gibi çağır.`,cevaplar:[`k = Kedi()`,`k=Kedi()`],aciklama:"Parantez çağrıdır. Python yeni nesneyi oluşturur ve varsa `__init__` yöntemini çalıştırır."},{yonerge:"`k.miyavla(3)` çağrısında yöntem tanımı `def miyavla(self, kez):`. `self` hangi nesneye bağlanır?",ipucu:`Noktanın solunda ne var?`,cevaplar:[`k`,`k nesnesi`,`k'ye`],aciklama:`Python noktanın solundaki nesneyi ilk argüman olarak kendisi verir. Sen yalnız 3'ü yazarsın.`},{yonerge:"`a = Sayac()` ve `b = Sayac()` yazdın, sonra `a.deger = 7`. `b.deger` başlangıçta 0 idi, şimdi kaç?",ipucu:"`self.deger` her nesnenin kendisinde durur.",cevaplar:[`0`,`sıfır`],aciklama:`İki nesne ayrı veri taşır. Birini değiştirmek öbürünü etkilemez.`},{yonerge:"`@dataclass` içinde `etiketler: list = []` yazmak hata verir. Her nesneye yeni liste vermek için `field(...)` içine hangi parametreyi yazarsın?",ipucu:"Varsayılanı üreten bir çağrılabilir ister, adı `default_` ile başlar.",cevaplar:[`default_factory`,`default_factory=list`],aciklama:"`field(default_factory=list)` her nesne için `list()` çağırır. Paylaşılan varsayılan tuzağı böylece önlenir."}],p={dil:`python`,yonerge:"Giriş denemelerini sayan `DenemeSayaci` sınıfını tamamla.\n\n- `DenemeSayaci(esik=3)`: eşik 1'den küçükse `ValueError` ver.\n- `kaydet(hesap, basarili)`: başarısızsa hesabın **arka arkaya** hata sayısını artırır. Başarılıysa ve hesap kilitli değilse sıfırlar.\n- `kilitli(hesap)`: sayı eşiğe ulaştıysa `True`. Hiç görülmemiş hesap için `False`.\n- Kilitlenen hesap, sonradan başarılı deneme gelse de `ac(hesap)` çağrılana dek kilitli kalır.\n\nİki sayaç nesnesi birbirini etkilememeli.",baslangic:`class DenemeSayaci:
    hatalar = {}

    def __init__(self, esik=3):
        self.esik = esik

    def kaydet(self, hesap, basarili):
        if basarili:
            self.hatalar[hesap] = 0
        else:
            self.hatalar[hesap] = self.hatalar.get(hesap, 0) + 1

    def kilitli(self, hesap):
        return self.hatalar.get(hesap, 0) >= self.esik

    def ac(self, hesap):
        pass

s = DenemeSayaci()
for _ in range(3):
    s.kaydet("ece", False)
print(s.kilitli("ece"))`,cozum:`class DenemeSayaci:
    def __init__(self, esik=3):
        if esik < 1:
            raise ValueError("eşik en az 1 olmalı")
        self.esik = esik
        self.hatalar = {}

    def kaydet(self, hesap, basarili):
        if not basarili:
            self.hatalar[hesap] = self.hatalar.get(hesap, 0) + 1
        elif not self.kilitli(hesap):
            self.hatalar.pop(hesap, None)

    def kilitli(self, hesap):
        return self.hatalar.get(hesap, 0) >= self.esik

    def ac(self, hesap):
        self.hatalar.pop(hesap, None)

s = DenemeSayaci()
for _ in range(3):
    s.kaydet("ece", False)
print(s.kilitli("ece"))`,sinama:`_a, _b = DenemeSayaci(), DenemeSayaci(esik=1)
_a.kaydet("can", False)
assert not _b.kilitli("can"), "İki nesne aynı sözlüğü paylaşıyor. hatalar sözlüğünü __init__ içinde self'e bağla."
assert not _a.kilitli("hic"), "Görülmemiş hesap kilitli sayılmamalı."
_a.kaydet("can", False); _a.kaydet("can", True); _a.kaydet("can", False)
assert not _a.kilitli("can"), "Başarılı giriş sayacı sıfırlamalı."
_a.kaydet("can", False); _a.kaydet("can", False)
assert _a.kilitli("can") is True, "Arka arkaya 3 hatadan sonra kilitlenmeli."
_a.kaydet("can", True)
assert _a.kilitli("can"), "Kilitli hesap başarılı denemeyle kendiliğinden açılmamalı."
_a.ac("can")
assert not _a.kilitli("can"), "ac() kilidi kaldırmalı."
_a.ac("hic")
for _e in (0, -2):
    try:
        DenemeSayaci(_e)
    except ValueError:
        continue
    raise AssertionError(f"esik={_e} için ValueError bekleniyordu.")`,ipuclari:["`hatalar = {}` sınıf gövdesinde duruyor ve bütün nesneler paylaşıyor. `__init__` içine `self.hatalar = {}` olarak taşı.","`kaydet` içinde başarılı durumda önce `self.kilitli(hesap)` sor.","`self.hatalar.pop(hesap, None)` anahtar yoksa hata vermez."],aciklama:'Değişebilir veri `__init__` içinde her nesneye ayrı kurulur. Kuralın tek yerde durması, "kilitli mi" sorusunu soran her kodun aynı yanıtı almasını sağlar.'},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:"`__init__` ne zaman çalışır?",secenekler:[{metin:`Sınıf tanımı okunurken, yalnız bir kez`,aciklama:`Tanım sırasında yöntem yalnız oluşturulur, çağrılmaz.`},{metin:`Her yeni nesne oluşturulurken`,dogru:!0,aciklama:"`Sayac()` çağrısı nesneyi üretir ve ilk değerlerini vermek için `__init__` çalışır."},{metin:`Nesne silinirken`,aciklama:"Silinmeyle ilgisi yoktur. Kaynak bırakmak için `with` kullanılır."}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Yöntem tanımlarının ilk parametresine geleneksel olarak ne ad verilir?`,cevaplar:[`self`],aciklama:`Zorunlu bir sözcük değil, herkesin uyduğu bir gelenektir. Yöntemin üstünde çalıştığı nesneyi gösterir.`},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:`Bu çağrı neden hata veriyor?`,metin:`class Lamba:
    def yak():
        print("yandı")

Lamba().yak()

TypeError: Lamba.yak() takes 0 positional arguments but 1 was given`,secenekler:[{metin:`Lamba() yerine Lamba yazılmalıydı`,aciklama:`Nesne üretmek için parantez doğru. Sorun yöntemin tanımında.`},{metin:`print sınıf içinde kullanılamaz`,aciklama:`Yöntemler her deyimi kullanabilir.`},{metin:`__init__ yazılmadığı için nesne oluşmadı`,aciklama:"`__init__` isteğe bağlıdır. Nesne oluştu, hata yöntem çağrısında."},{metin:`Yöntem tanımında self eksik`,dogru:!0,aciklama:"Sen argüman yazmadın ama nokta yazımı nesneyi ekler. `def yak(self):` düzeltir."}]},{id:`s4`,zorluk:`orta`,tur:`hata`,soru:`İki sepet neden aynı ürünleri gösteriyor?`,metin:`class Sepet:
    urunler = []
    def ekle(self, u):
        self.urunler.append(u)

a, b = Sepet(), Sepet()
a.ekle("kalem")
print(b.urunler)   # ['kalem']`,secenekler:[{metin:`urunler sınıfa ait tek bir liste ve bütün nesneler onu görüyor`,dogru:!0,aciklama:"`__init__` içinde `self.urunler = []` yazılırsa her nesne kendi listesini alır."},{metin:`İkinci Sepet() çağrısı yeni nesne üretmez, ilk nesneyi geri verir`,aciklama:"`Sepet()` iki kez çağrıldı, iki ayrı nesne var. Ortak olan yalnız liste."},{metin:`append nesneleri birbirine bağlar`,aciklama:"`append` yalnız çağrıldığı listeye ekler."}]},{id:`s5`,zorluk:`zor`,tur:`secmeli`,soru:`Bir metni ters çeviren tek bir işleve gereksinimin var, saklanacak durum yok. En uygun yapı hangisi?`,secenekler:[{metin:`Tek yöntemli bir sınıf`,aciklama:`Saklanacak veri yokken nesne üretmek okuyana ek yük getirir.`},{metin:`Bir üst sınıf ve ondan türeyen alt sınıf`,aciklama:`Ortak davranışı paylaşan birkaç tür olmadan kalıtım yalnız karmaşıklık ekler.`},{metin:`Sıradan bir işlev`,dogru:!0,aciklama:`Girdiden çıktı üreten, durum tutmayan iş için işlev yeter. Sınıf, veri ile davranış birlikte yaşadığında değer kazanır.`}]},{id:`s6`,zorluk:`orta`,tur:`kod`,soru:`Veri sınıfı yaz.`,dil:`python`,yonerge:"`Cihaz` adlı bir `@dataclass` yaz: `ad` (metin), `ip` (metin) ve varsayılanı boş liste olan `kapilar`. `web_mi()` yöntemi `kapilar` içinde 80 veya 443 varsa `True` döndürsün.",baslangic:`from dataclasses import dataclass, field

@dataclass
class Cihaz:
    ad: str

print(Cihaz("yazici"))`,cozum:`from dataclasses import dataclass, field

@dataclass
class Cihaz:
    ad: str
    ip: str
    kapilar: list[int] = field(default_factory=list)

    def web_mi(self):
        return 80 in self.kapilar or 443 in self.kapilar

print(Cihaz("yazici", "192.0.2.30"))`,sinama:`a, b = Cihaz("a", "192.0.2.1"), Cihaz("b", "192.0.2.2", [22, 443])
a.kapilar.append(22)
assert Cihaz("c", "192.0.2.3").kapilar == [], "Varsayılan liste nesneler arasında paylaşılmamalı."
assert a.web_mi() is False and b.web_mi() is True, "web_mi 80 veya 443 varsa True döndürmeli."
assert Cihaz("x", "192.0.2.9") == Cihaz("x", "192.0.2.9"), "@dataclass aynı değerli nesneleri eşit saymalı."
assert "192.0.2.2" in repr(b)`,ipuclari:["Liste varsayılanı için `field(default_factory=list)` kullan.","Yöntem olağan biçimde yazılır: `def web_mi(self):`"],aciklama:"`@dataclass`, `__init__`, `__repr__` ve `__eq__` yöntemlerini alan tanımlarından üretir."}],h=[{on:`Sınıf ile nesne farkı nedir?`,arka:`Sınıf tanımdır, nesne o tanımdan üretilmiş ve kendi verisini taşıyan örnektir.`},{on:"`self` nedir?",arka:`Yöntemin üstünde çalıştığı nesne. Python noktanın solundakini kendisi gönderir.`},{on:"Sınıf gövdesindeki `liste = []` neden tuzaktır?",arka:"Tek bir liste oluşur, bütün nesneler paylaşır. `__init__` içinde `self.liste = []` yaz."},{on:"`@dataclass` neyi hazır verir?",arka:"`__init__`, `__repr__` ve `__eq__` yöntemlerini alan tanımlarından üretir."},{on:`Ne zaman sınıf yazmazsın?`,arka:`Saklanacak durum yoksa. İşlev veya sözlük yeterlidir.`}],g=[{terim:`Sınıf`,en:`class`,tanim:`Nesnelerin hangi veriyi taşıyacağını ve neler yapabileceğini tanımlayan yapı.`},{terim:`Nesne`,en:`object / instance`,tanim:`Bir sınıftan üretilen, kendi verisini taşıyan varlık.`},{terim:`Öznitelik`,en:`attribute`,tanim:"Nesneye veya sınıfa noktayla bağlanan ad, örneğin `s.esik`."},{terim:`Yöntem`,en:`method`,tanim:`Sınıf içinde tanımlanan ve nesne üzerinden çağrılan işlev.`},{terim:`Kalıtım`,en:`inheritance`,tanim:`Bir sınıfın başka bir sınıfın özellik ve yöntemlerini alması.`}],_=[{ad:`Python eğitimi: Sınıflar`,url:`https://docs.python.org/3/tutorial/classes.html`},{ad:`Python belgeleri: dataclasses`,url:`https://docs.python.org/3/library/dataclasses.html`},{ad:`Python başvurusu: object.__init__`,url:`https://docs.python.org/3/reference/datamodel.html#object.__init__`}],v={Sezgi:`Bir pastanenin kurabiye kalıbını düşün. Kalıp yenmez. Kalıpla kesilen kurabiyeler yenir. Hepsi yıldız biçimindedir ama birine çikolata, ötekine fındık konur. Bir kurabiyeyi ısırınca öbürleri eksilmez.

**Sınıf** kalıptır, **nesne** kurabiyedir. Kalıp hangi bilgilerin tutulacağını belirler, her nesne kendi değerlerini taşır.

Şimdiye dek veriyi sözlükte, işi işlevde tuttun. İkisi hep birlikte dolaşmaya başlayınca, örneğin aynı sözlüğü beş işleve ayrı ayrı geçirince, onları bir araya koymak düzen getirir. Sınıf bunu yapar.

Benzetmenin sınırı: Kalıptan çıkan kurabiye artık kalıba bağlı değildir. Python nesnesi ise sınıfını tanımayı sürdürür. Kendisinde bulamadığı özniteliği sınıfta arar. Paylaşılan liste tuzağı da buradan doğar.`,"Teknik anlatım":'### İlk sınıf\n\n```\nclass Sayac:\n    def __init__(self, baslangic=0):\n        self.deger = baslangic\n\n    def artir(self, miktar=1):\n        self.deger += miktar\n        return self.deger\n```\n\n`class` yeni bir tür tanımlar. PEP 8 sınıf adlarında her sözcüğün büyük harfle başlamasını önerir: `DenemeSayaci`.\n\n`Sayac(10)` yazınca Python boş bir nesne oluşturur, sonra `__init__` yöntemini çağırıp ilk değerleri verdirir. `self` o anda üstünde çalışılan nesnedir. `self.deger = ...` nesneye bir **öznitelik** bağlar.\n\nSınıf içindeki işlevlere **yöntem** denir. `s.artir(5)` çağrısı aslında `Sayac.artir(s, 5)` demektir. Noktanın solundaki nesne ilk argüman olur. `self` yazmayı unutursan "takes 0 positional arguments but 1 was given" iletisini görürsün. O "1" senin nesnendir.\n\n### Nesnenin verisi, sınıfın verisi\n\nBir öznitelik okunurken önce nesneye, bulunmazsa sınıfa bakılır. Sınıf gövdesine yazılan ad bütün nesnelerde ortaktır.\n\n```\nclass Kapi:\n    EN_COK = 65535          # ortak, sabit\n    def __init__(self, no):\n        self.no = no        # her nesnede ayrı\n```\n\nOrtak sabitler için bu uygundur. Liste veya sözlük için değildir. `urunler = []` sınıf gövdesinde durursa bütün sepetler aynı listeye yazar. Değişebilen veriyi her zaman `__init__` içinde kur. 1.5.3 dersinde gördüğün varsayılan argüman tuzağının kardeşidir.\n\n### Geçerli durumu korumak\n\nSınıfın asıl yararı kuralları tek yerde toplamaktır. `__init__` içinde değeri denetleyip uygunsuzsa `ValueError` verirsen geçersiz nesne hiç oluşmaz. Değişiklikleri yöntemlerle yaptırırsan kural her yolda işler.\n\nTek alt çizgiyle başlayan ad, örneğin `self._onbellek`, "bu iç ayrıntıdır, dışarıdan dokunma" demektir. Python bunu zorla engellemez, bir anlaşmadır. Güvenlik sınırı değildir. Parolayı `_parola` adında tutmak onu gizlemez.\n\n### Okunur çıktı\n\nVarsayılan yazım `<__main__.Sayac object at 0x...>` biçimindedir ve hata ararken işe yaramaz. `__repr__` yöntemi nesnenin nasıl gösterileceğini belirler. İki yanında çift alt çizgi olan bu adlar Python\'un kendisinin çağırdığı özel yöntemlerdir. `__repr__` günlüğe düşebileceği için gizli alanları oraya koyma.\n\n### Veri sınıfı\n\nÇoğu sınıf yalnız birkaç alan taşır. `@dataclass` süsleyicisi alan tanımlarından `__init__`, `__repr__` ve `__eq__` üretir. `frozen=True` verilirse alanlar sonradan değiştirilemez, bu günlük kaydı gibi değişmemesi gereken veriler için uygundur. Listeli varsayılan için `field(default_factory=list)` yazılır. Alan türleri ipucudur, çalışırken denetlenmez.\n\n### Kalıtım ve birleştirme\n\n`class AgCihazi(Cihaz):` yazımı `Cihaz` sınıfının her şeyini alır, üstüne ekler. `super().__init__(...)` üst sınıfın kurulumunu çağırır. Kendi istisnanı `class KayitHatasi(Exception)` diye yazarken bunu zaten kullandın.\n\nKalıtım "bir türüdür" ilişkisi içindir: yönlendirici bir cihaz türüdür. "İçerir" ilişkisi için nesneyi alanda tut: ağın cihaz listesi vardır, ağ bir cihaz değildir. Kuşkudaysan içermeyi seç, bağ daha gevşektir.\n\n### Ne zaman gerekmez\n\nSaklanacak durum yoksa işlev yaz. Yalnız birkaç alan taşınacaksa `@dataclass` veya sözlük yeter. Sınıf bir amaç değildir. Aynı veriyi birçok işleve taşımaya başladığında gerekir.',Örnekler:`İlk örnek kuralı kendi içinde koruyan küçük bir sınıf kurar.

\`\`\`python calistir
class Kumbara:
    """Kuruş tutar, bakiye eksiye düşmez."""

    def __init__(self, sahip, kurus=0):
        if kurus < 0:
            raise ValueError("başlangıç eksi olamaz")
        self.sahip = sahip
        self.kurus = kurus

    def at(self, miktar):
        if miktar <= 0:
            raise ValueError("miktar artı olmalı")
        self.kurus += miktar

    def al(self, miktar):
        if not 0 < miktar <= self.kurus:
            return False
        self.kurus -= miktar
        return True

    def __repr__(self):
        return f"Kumbara({self.sahip!r}, {self.kurus})"

a = Kumbara("Ece")
b = Kumbara("Can", 500)
a.at(250)
print(a, b)
print(a.al(300), b.al(300))
print(a, b)
try:
    a.at(-100)
except ValueError as hata:
    print("Reddedildi:", hata)
\`\`\`
\`\`\`cikti
Kumbara('Ece', 250) Kumbara('Can', 500)
False True
Kumbara('Ece', 250) Kumbara('Can', 200)
Reddedildi: miktar artı olmalı
\`\`\`

**Satır satır**

- \`__init__\` geçersiz başlangıcı baştan reddeder. Var olan her kumbara kurala uygundur.
- \`a.at(250)\` yalnız Ece'nin kumbarasını değiştirir. İki nesnenin verisi ayrıdır.
- \`al\` yetersiz bakiyede \`False\` döndürür. Bu olağan bir sonuçtur, hata değildir. Eksi para atmak ise yanlış kullanımdır ve istisna üretir.
- \`__repr__\` sayesinde \`print(a, b)\` anlamlı bir yazı verir.

İkinci örnek veri sınıfını, değişmezliği ve kalıtımı gösterir.

\`\`\`python calistir
from dataclasses import dataclass, FrozenInstanceError

@dataclass(frozen=True)
class Olay:
    zaman: str
    ad: str

    def ozet(self):
        return f"{self.zaman} {self.ad}"

@dataclass(frozen=True)
class GirisOlayi(Olay):
    basarili: bool = False

    def ozet(self):
        return super().ozet() + (" başarılı" if self.basarili else " BAŞARISIZ")

olaylar = [Olay("08:00", "yedekleme"), GirisOlayi("08:15", "ece"), GirisOlayi("08:16", "ece", True)]
for o in olaylar:
    print(o.ozet())
print(olaylar[1])
print(isinstance(olaylar[1], Olay), olaylar[1] == GirisOlayi("08:15", "ece"))
try:
    olaylar[1].basarili = True
except FrozenInstanceError as hata:
    print("Değiştirilemedi:", hata)
\`\`\`
\`\`\`cikti
08:00 yedekleme
08:15 ece BAŞARISIZ
08:16 ece başarılı
GirisOlayi(zaman='08:15', ad='ece', basarili=False)
True True
Değiştirilemedi: cannot assign to field 'basarili'
\`\`\`

**Satır satır**

- \`@dataclass\` alanlardan \`__init__\` üretir, \`Olay("08:00", "yedekleme")\` bu yüzden çalışır.
- \`GirisOlayi(Olay)\` iki alanı üst sınıftan alır, üçüncüsünü ekler.
- \`super().ozet()\` üst sınıfın metnini alır, alt sınıf sonuna ekleme yapar.
- Döngü türü sormaz. Her nesne kendi \`ozet\` yöntemini bilir.
- \`frozen=True\` olay kaydının sonradan yanlışlıkla değişmesini engeller. Kötü niyetli koda karşı koruma değildir.`,"Sık yapılan hatalar":"- **`self` yazmayı unutmak.** Tanımda unutulursa `TypeError`, gövdede unutulursa `NameError` çıkar. Düzeltme: `def yontem(self, ...)` ve `self.alan`.\n- **Liste veya sözlüğü sınıf gövdesinde kurmak.** Nesneler paylaşır. Düzeltme: `__init__` içinde kur veya `default_factory` kullan.\n- **Parantezsiz nesne üretmek.** `s = Sayac` sınıfa ikinci bir ad verir. Düzeltme: `s = Sayac()`.\n- **Alanı dışarıdan değiştirip kuralı atlamak.** `k.kurus = -5` denetimden geçmez. Düzeltme: Değişikliği yöntemle yap.\n- **Her şeyi sınıf yapmak.** Tek yöntemli, durumsuz sınıf fazlalıktır. Düzeltme: İşlev yaz.",Özet:'- Sınıf tanımdır, nesne kendi verisini taşıyan örnektir.\n- `__init__` ilk değerleri verir ve geçersiz nesneyi engeller, `self` üstünde çalışılan nesnedir.\n- Değişebilir veri sınıf gövdesinde değil `__init__` içinde kurulur.\n- `@dataclass` alan taşıyan sınıfları kısaltır.\n- Kalıtım "bir türüdür", alan "içerir" ilişkisidir.\n- Durum yoksa işlev yeter.'},y={id:e,baslik:t,sure:45,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};