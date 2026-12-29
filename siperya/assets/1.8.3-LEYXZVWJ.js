var e=`1.8.3`,t=`Duyarlı tasarım ve erişilebilirlik`,n=50,r=[`1.8.2`,`1.1.9`,`1.2.4`],i=[`Dar ekrandan başlayıp medya sorgusuyla genişleyen bir düzen kurabilirsin`,`Metin ile arka planın karşıtlık oranını hesaplayıp WCAG 2.2 sınırıyla karşılaştırabilirsin`,`Bir sayfayı yalnız klavyeyle denetleyip kusurunu yazabilirsin`,`Otomatik taramanın neyi yakalayıp neyi kaçırdığını açıklayabilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-G`,l=`ajan-inceleyici-8`,u=`2026-12-23`,d={tur:`akis`,baslik:`Bir sayfayı on dakikada denetle`,adimlar:[{baslik:`Daralt`,metin:`Pencereyi 320 piksele indir. Metni okumak için yana kaydırman gerekiyor mu?`,kod:`WCAG 2.2: 1.4.10 Reflow (AA)`},{baslik:`Büyüt`,metin:`Yazıyı yüzde 200 yap. Metin kesiliyor veya üst üste biniyor mu?`,kod:`1.4.4 Resize Text (AA)`},{baslik:`Fareyi bırak`,metin:`Yalnız Tab, Shift+Tab, Enter ve boşluk kullan. Her yere ulaşıp nerede olduğunu görebiliyor musun?`,kod:`2.1.1 Keyboard (A), 2.4.7 Focus Visible (AA)`},{baslik:`Karşıtlığı ölç`,metin:`Soluk yazıların oranını hesapla.`,kod:`1.4.3 Contrast (AA): 4.5:1`},{baslik:`Dinle`,metin:`Ekran okuyucuyu aç, gözünü kapat, formu doldurmayı dene.`,kod:`TalkBack, VoiceOver, NVDA`}]},f=[{yonerge:`Medya sorgusunda en az 600 piksel genişliği anlatan koşulu yaz. Yalnız ayraç içini yaz.`,ipucu:`En az, İngilizcede minimum. Özellik ile değer iki noktayla ayrılır.`,cevaplar:[`min-width: 600px`,`min-width:600px`,`(min-width: 600px)`,`(min-width:600px)`,`width >= 600px`,`(width >= 600px)`,`600px <= width`,`(600px <= width)`],aciklama:`Dar ekran kuralları koşulsuz yazılır, geniş ekran farkları bu sorgunun içine girer.`},{yonerge:`WCAG 2.2 AA düzeyinde olağan boyuttaki metin için en düşük karşıtlık oranı kaçtır?`,ipucu:`Büyük metinde 3:1 yeterlidir, olağan metinde daha yüksektir.`,cevaplar:[`4.5:1`,`4,5:1`,`4.5`,`4,5`],aciklama:`Ölçüt 1.4.3'tür. Büyük metin, en az 18 punto veya kalın yazılmış 14 punto demektir.`},{yonerge:`Oranı 4.48 çıkan olağan metin sınırı geçer mi? (evet/hayır)`,ipucu:`Sınır "en az 4.5" diyor.`,cevaplar:[`hayır`,`geçmez`,`hayır, geçmez`],aciklama:`Oran yukarı yuvarlanmaz. 4.48 sınırın altındadır.`},{yonerge:`WCAG 2.2'nin 2.5.8 ölçütü dokunulacak hedef için en az kaç CSS pikseli kenar ister? (tek sayı)`,ipucu:`Kare bir alan. Yeterli aralık bırakılması gibi istisnaları var.`,cevaplar:[`24`,`24px`,`24 px`,`24x24`,`24 x 24`],aciklama:`En az 24 × 24 CSS pikseli. Parmakla rahat dokunmak için daha büyük tutmak iyidir.`}],p={lab:`web-sayfasi-denetimi`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Telefonda sayfa küçücük, masaüstü sitesi gibi görünüyor. İlk neye bakarsın?`,secenekler:[{metin:`Sayfadaki resimlerin dosya boyutuna ve biçimine`,aciklama:`Büyük resim yavaş yüklenir ama sayfanın ölçeğini belirlemez.`},{metin:"`viewport` meta etiketinin bulunup bulunmadığına",dogru:!0,aciklama:"`width=device-width` yoksa mobil tarayıcı sayfayı geniş bir sanal ekrana çizip küçültür."},{metin:`Sayfanın HTTPS olup olmadığına`,aciklama:`Bağlantının şifrelenmesi yerleşimi etkilemez.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Klavyede bir sonraki bağlantıya veya düğmeye geçiren tuş hangisidir?`,cevaplar:[`Tab`,`Tab tuşu`,`sekme`,`sekme tuşu`],aciklama:`Shift ile birlikte basılınca geriye gider.`},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:`Bu biçim kimi zor durumda bırakır?`,metin:`a { color: #1d4ed8; }
a:focus { outline: none; }
.zorunlu { color: red; }  /* zorunlu alanlar kırmızı */`,secenekler:[{metin:`Yalnız eski tarayıcı kullananları`,aciklama:`Bu özellikler eskiden beri desteklenir. Sorun tarayıcının yaşı değildir.`},{metin:`Klavye kullananları ve kırmızıyı ayırt edemeyenleri`,dogru:!0,aciklama:`Odak çizgisi silinmiş, zorunluluk yalnız renkle anlatılmış. Görünür bir odak ve "(zorunlu)" yazısı gerekir.`},{metin:`Hiç kimseyi; bağlantı rengi beyaz üstünde yeterince koyu`,aciklama:`Rengin karşıtlığı iyi olabilir ama odak ve yalnız renkle bilgi verme kusurları sürer.`}]},{id:`s4`,zorluk:`orta`,tur:`kod`,soru:`Karşıtlık denetimini tamamla.`,dil:`python`,yonerge:"`yeterli(oran, punto, kalin)` işlevi, metnin WCAG 2.2 AA karşıtlık sınırını geçip geçmediğini döndürsün. Olağan metin 4.5, büyük metin 3 ister. Büyük metin: en az 18 punto veya kalın ve en az 14 punto. Oranı yuvarlama.",baslangic:`def yeterli(oran, punto, kalin):
    return round(oran, 1) >= 4.5

print(yeterli(4.48, 12, False))`,cozum:`def yeterli(oran, punto, kalin):
    buyuk = punto >= 18 or (kalin and punto >= 14)
    return oran >= (3 if buyuk else 4.5)

print(yeterli(4.48, 12, False))`,sinama:`for girdi, beklenen in [((4.48, 12, False), False), ((4.5, 12, False), True), ((3.2, 18, False), True), ((3.2, 14, True), True), ((3.2, 14, False), False), ((2.9, 24, True), False)]:
    gelen = yeterli(*girdi)
    assert gelen == beklenen, f"{girdi} için {beklenen} bekleniyordu, {gelen} geldi."`,ipuclari:[`Önce metnin büyük olup olmadığını ayrı bir değişkende hesapla.`,"Sonra sınırı seç: `3 if buyuk else 4.5`. Oranı olduğu gibi karşılaştır."],aciklama:`Yuvarlamak 4.48'i 4.5 yapar ve kusuru gizler. Sınır, büyük metinde 3'e iner.`},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:`Otomatik araç sayfada sıfır kusur buldu. Ne sonuç çıkarırsın?`,secenekler:[{metin:`Sayfa WCAG 2.2 AA düzeyine uyuyor, bunu yazılı bildirebiliriz`,aciklama:`Birçok ölçütü yalnız insan değerlendirebilir. Araç uygunluğu kanıtlayamaz.`},{metin:`Araç bozuk, sonuç kullanılamaz`,aciklama:`Araç işini yapmış olabilir; yakaladığı kusur türleri sınırlıdır.`},{metin:`Makinenin görebildiği kusurlar yok, elle denetim sürmeli`,dogru:!0,aciklama:'`alt="resim"` araca göre doludur, dinleyen kişiye göre boştur.'}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:'Tıklanan bir `div` için `role="button"` yazdın. Bu niteliğin tek başına sağladığı nedir?',secenekler:[{metin:`Yardımcı teknolojiye düğme olarak tanıtılır, davranışı değişmez`,dogru:!0,aciklama:"ARIA rol bildirir ama odak veya klavye desteği eklemez. `<button>` hepsini birlikte verir."},{metin:`Öğe Tab ile odaklanır, Enter ve boşluk tuşuyla kendiliğinden çalışır`,aciklama:"Bunlar için ayrıca `tabindex` ve klavye olayları yazman gerekir."},{metin:`Düğme görünümü kazanır`,aciklama:"`role` görünümü değiştirmez."}]}],h=[{on:`Dar ekrandan başlamak ne demektir?`,arka:"Temel kurallar küçük ekrana göre yazılır, geniş ekran için `min-width` sorgusuyla ekleme yapılır."},{on:`WCAG 2.2 AA karşıtlık sınırları?`,arka:`Olağan metin 4.5:1, büyük metin 3:1, düğme kenarı gibi arayüz parçaları 3:1.`},{on:`WCAG'ın dört ilkesi?`,arka:`Algılanabilir, işletilebilir, anlaşılabilir, sağlam.`},{on:`ARIA'nın ilk kuralı?`,arka:`İşi gören yerel bir HTML öğesi varsa ARIA eklemek yerine onu kullan.`},{on:"`user-scalable=no` neden yazılmaz?",arka:`Az gören kişinin sayfayı büyütmesini engellemeye çalışır.`}],g=[{terim:`Duyarlı tasarım`,en:`responsive design`,tanim:`Sayfanın farklı ekran boyutlarına aynı HTML ile uyum sağlaması.`},{terim:`Medya sorgusu`,en:`media query`,tanim:`CSS kurallarını ekran genişliği gibi bir koşula bağlayan yapı.`},{terim:`Erişilebilirlik`,en:`accessibility (a11y)`,tanim:`Engelli kişilerin de içeriği algılayıp kullanabilmesi.`},{terim:`Karşıtlık oranı`,en:`contrast ratio`,tanim:`İki rengin parlaklığını karşılaştıran, 1:1 ile 21:1 arasındaki değer.`},{terim:`ARIA`,en:`Accessible Rich Internet Applications`,tanim:`Yardımcı teknolojilere rol, ad ve durum bildiren HTML nitelikleri.`}],_=[{ad:`W3C: WCAG 2.2`,url:`https://www.w3.org/TR/WCAG22/`},{ad:`W3C WAI: Karşıtlık ölçütünü anlamak (1.4.3)`,url:`https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html`},{ad:`W3C WAI: Yeniden akış ölçütünü anlamak (1.4.10)`,url:`https://www.w3.org/WAI/WCAG22/Understanding/reflow.html`},{ad:`W3C WAI: Hedef boyutu ölçütünü anlamak (2.5.8)`,url:`https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html`},{ad:`MDN: viewport meta etiketi`,url:`https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport`}],v={Sezgi:`Bir apartmanın girişinde yalnız merdiven olduğunu düşün. Tekerlekli sandalye kullanan komşu giremez. Bebek arabası iten, ağır koli taşıyan ve bacağı alçıda olan da zorlanır. Rampa yapılınca hepsi rahatlar ve merdivenden çıkanlar bir şey kaybetmez.

Web sayfasında da böyledir. Güneş altında telefona bakan kişi soluk gri yazıyı okuyamaz. Kolu kırık olan fareyi tutamaz. Gürültülü otobüsteki kişi videonun sesini duyamaz. Engelli kullanıcı için yaptığın düzeltme çoğu zaman bu insanlara da yarar.

Ekran boyutu da benzer bir sorudur: Kapının önüne kim, hangi araçla gelecek, bilemezsin. Tek bir boyuta göre kurmak yerine, gelen ekrana uyan bir düzen kurarsın.

Benzetmenin sınırı: Rampa bir kez yapılır ve yerinde durur. Sayfa her güncellemede değişir; bugün erişilebilir olan form yarın eklenen bir kutuyla bozulabilir. Denetim bu yüzden bir kerelik iş değildir.`,"Teknik anlatım":`### Ekrana uymak

İlk adım \`head\` içindeki şu satırdır:

\`\`\`
<meta name="viewport" content="width=device-width, initial-scale=1">
\`\`\`

\`width=device-width\` sayfanın genişliğini cihazın genişliğine eşitler. Buraya \`user-scalable=no\` veya \`maximum-scale=1\` ekleme; bunlar büyütmeyi engellemeye çalışır.

Sonra **dar ekrandan başla**. Temel kurallar telefona göredir. Yer açıldıkça düzeni zenginleştirirsin:

\`\`\`
1  .sayfa { display: grid; gap: 1rem; }
2  img { max-width: 100%; height: auto; }
3  @media (min-width: 48rem) {
4    .sayfa { grid-template-columns: 1fr 3fr; }
5  }
\`\`\`

- **1:** Dar ekranda her şey tek sütundur.
- **2:** Resim kapsayıcısından taşmaz ve oranı bozulmaz.
- **3:** Koşul doğruysa içindeki kurallar eklenir. Kırılma noktasını telefon modeline göre değil, içeriğin sıkıştığı yere göre seç.
- **4:** Geniş ekranda menü ve içerik yan yana gelir.

WCAG 2.2'nin 1.4.10 ölçütü, dikey kayan içeriğin 320 CSS pikseli genişlikte iki yöne kaydırma gerektirmemesini ister. Harita ve büyük tablo gibi iki boyutlu içerikler istisnadır.

### WCAG 2.2 nasıl okunur

WCAG, W3C'nin erişilebilirlik ölçütleridir. Dört ilkeye dayanır: içerik **algılanabilir**, **işletilebilir**, **anlaşılabilir** ve **sağlam** olmalıdır. Her ölçütün düzeyi A, AA veya AAA'dır. Hedef olarak çoğunlukla AA seçilir; AA, A düzeyini de kapsar.

| Ölçüt | Düzey | Kısaca |
|---|---|---|
| 1.1.1 Metin olmayan içerik | A | Bilgi veren resmin metin karşılığı var |
| 1.4.1 Renk kullanımı | A | Bilgi yalnız renkle verilmiyor |
| 1.4.3 Karşıtlık | AA | Metin 4.5:1, büyük metin 3:1 |
| 2.1.1 Klavye | A | Her işlev klavyeyle yapılıyor |
| 2.4.7 Görünür odak | AA | Seçili öğe belli oluyor |
| 2.5.8 Hedef boyutu | AA | Dokunma alanı en az 24 × 24, istisnalarla |
| 3.3.2 Etiketler | A | Kullanıcı girdisi isteyen alanın etiketi var |

### Karşıtlık nasıl hesaplanır

Her rengin bir **göreli parlaklığı** vardır: siyah 0, beyaz 1. Göz yeşile daha duyarlı olduğu için kanallar farklı ağırlık alır. Oran, \`(açık + 0.05) / (koyu + 0.05)\` formülüyle bulunur. Siyah ile beyaz 21:1 verir, aynı iki renk 1:1 verir.

Oran eşitse sınır geçilmiştir, altındaysa geçilmemiştir. Yuvarlama yapılmaz.

### Klavye ve odak

Fare kullanamayan kişi Tab ile gezer. Üç şey gerekir. Etkileşimli her öğeye ulaşılmalı. Sıra anlamlı olmalı. Odağın nerede olduğu görülmeli. \`a href\`, \`button\` ve \`input\` bunları kendiliğinden sağlar.

\`\`\`
:focus-visible { outline: 3px solid #1d4ed8; outline-offset: 2px; }
\`\`\`

\`:focus-visible\` çizgiyi tarayıcının gerekli gördüğü durumlarda, özellikle klavyeyle gezerken gösterir.

### ARIA: önce HTML

\`aria-label\`, \`aria-expanded\` ve \`role\` gibi nitelikler, HTML'nin anlatamadığını ekran okuyucuya bildirir. Davranış eklemezler. İlk kural şudur: İşi gören yerel bir öğe varsa onu kullan. Yanlış ARIA, hiç ARIA olmamasından kötü olabilir, çünkü kişiye yanlış bilgi verir.`,Örnekler:`WCAG'daki parlaklık formülünü uygula. \`#777777\` gri, beyaz üstünde ilk bakışta yeterli görünür.

\`\`\`python calistir
def parlaklik(renk):
    kanallar = []
    for i in (1, 3, 5):
        s = int(renk[i:i + 2], 16) / 255
        kanallar.append(s / 12.92 if s <= 0.04045 else ((s + 0.055) / 1.055) ** 2.4)
    k, y, m = kanallar
    return 0.2126 * k + 0.7152 * y + 0.0722 * m

def oran(a, b):
    koyu, acik = sorted([parlaklik(a), parlaklik(b)])
    return (acik + 0.05) / (koyu + 0.05)

for yazi in ("#000000", "#767676", "#777777", "#aaaaaa"):
    o = oran(yazi, "#ffffff")
    print(yazi, f"{o:.2f}", "geçer" if o >= 4.5 else "kalır")
\`\`\`
\`\`\`cikti
#000000 21.00 geçer
#767676 4.54 geçer
#777777 4.48 kalır
#aaaaaa 2.32 kalır
\`\`\`

**Satır satır**

- \`int(renk[i:i + 2], 16)\` onaltılık renk kodundan bir kanalı alır. 255'e bölünce 0 ile 1 arasına gelir.
- Koşullu satır, ekran renklerinin doğrusal olmayan kodlamasını çözer.
- \`k, y, m\` kırmızı, yeşil ve mavidir. Ağırlıkları farklıdır.
- \`sorted\` küçüğü öne alır, böylece hangi rengin yazı olduğu sonucu değiştirmez.
- \`#767676\` geçer, bir ton açığı \`#777777\` kalır. Gözle ayırt edemezsin, bu yüzden ölçülür.

İkinci örnek küçük bir form denetleyicisidir. Etiketi olmayan kutuları bulur.

\`\`\`python calistir
from html.parser import HTMLParser

class FormDenetci(HTMLParser):
    def __init__(self):
        super().__init__()
        self.kutular, self.etiketler = [], set()

    def handle_starttag(self, etiket, nitelikler):
        n = dict(nitelikler)
        if etiket == "label" and n.get("for"):
            self.etiketler.add(n["for"])
        if etiket == "input" and n.get("type") != "hidden":
            self.kutular.append(n.get("id", "(kimliksiz)"))

d = FormDenetci()
d.feed("""
<label for="ad">Ad</label> <input id="ad">
<span>Şehir</span> <input id="sehir">
<label for="posta">x</label> <input id="posta">
""")
print("Etiketsiz:", [k for k in d.kutular if k not in d.etiketler])
\`\`\`
\`\`\`cikti
Etiketsiz: ['sehir']
\`\`\`

**Satır satır**

- \`etiketler\` kümesi \`for\` değerlerini, \`kutular\` listesi \`input\` kimliklerini toplar.
- \`hidden\` kutular kullanıcıya gösterilmediği için etiket istemez.
- \`sehir\` bulunur, çünkü \`span\` ile kutu arasında bağ yoktur.
- \`posta\` ise bulunmaz: etiketi var ama metni "x". Araç bağı görür, anlamı göremez. Bunu ancak insan yakalar.
- Bu küçük denetleyici, kutuyu saran \`label\` ve \`aria-label\` gibi başka geçerli yolları tanımaz. Gerçek araçlar tanır.`,"Sık yapılan hatalar":`- **Erişilebilirliği en sona bırakmak.** Yapı oturduktan sonra düzeltmek zordur. Düzeltme: Her yeni bileşeni klavyeyle dene.
- **Yalnız renkle bilgi vermek.** "Kırmızı alanları doldurun" herkese ulaşmaz. Düzeltme: Renge ek olarak yazı veya simge kullan.
- **Kırılma noktasını telefon modeline göre seçmek.** Yeni model çıkınca bozulur. Düzeltme: Pencereyi yavaşça daralt, içeriğin sıkıştığı yere koy.
- **Her öğeye \`aria-label\` eklemek.** Görünen yazıyı ezer ve bilgi çelişir. Düzeltme: Önce doğru HTML öğesini seç.
- **Otomatik tarama puanını uygunluk belgesi saymak.** Düzeltme: Klavye, büyütme ve ekran okuyucu denetimini ekle.`,Özet:`- \`viewport\` satırı ve dar ekrandan başlayan CSS duyarlı sayfanın temelidir.
- Büyütmeyi engelleme; 320 pikselde yana kaydırma gerektirme.
- AA düzeyinde olağan metin 4.5:1, büyük metin 3:1 karşıtlık ister ve oran yuvarlanmaz.
- Klavyeyle ulaşılabilirlik ve görünür odak, doğru HTML öğesi seçince çoğunlukla hazır gelir.
- Otomatik araç ilk elemedir; anlamı insan denetler.`},y={id:e,baslik:t,sure:50,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};