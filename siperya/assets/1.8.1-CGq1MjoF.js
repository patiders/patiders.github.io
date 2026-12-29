var e=`1.8.1`,t=`HTML ve anlamlı yapı`,n=40,r=[`0.4.3`,`1.5.4`],i=[`Öğe, etiket ve nitelik arasındaki farkı bir HTML satırında gösterebilirsin`,`Sayfayı header, nav, main ve başlık düzeyleriyle anlamına göre kurabilirsin`,`Resme uygun alt metni, form kutusuna bağlı bir etiket yazabilirsin`,`Kullanıcıdan gelen metni HTML'e koymadan önce kaçışlayabilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-G`,l=`ajan-inceleyici-8`,u=`2026-12-23`,d={tur:`karsilastirma`,baslik:`Aynı görünüm, farklı anlam`,sol:{baslik:`Yalnız kutular`,metin:`Stil verilince düzgün görünür. Ekran okuyucu ise başlık, menü veya düğme bulamaz; klavye ile de düğmeye ulaşılmaz.`,kod:`<div class="baslik">Sergiler</div>
<div class="dugme">Bilet al</div>`},sag:{baslik:`Anlamlı öğeler`,metin:`Tarayıcı ne olduklarını bilir. Başlık listesine girer, düğme Tab ile seçilir ve Enter ile çalışır.`,kod:`<h2>Sergiler</h2>
<button type="button">Bilet al</button>`}},f=[{yonerge:'`<a href="/saatler">Saatler</a>` satırında nitelik adı nedir?',ipucu:`Nitelik, açılış etiketinin içinde durur ve bir değeri vardır.`,cevaplar:[`href`,`href niteliği`],aciklama:"`a` öğenin adı, `href` niteliğin adı, `/saatler` değeridir. `Saatler` ise öğenin içeriğidir."},{yonerge:`Sayfanın asıl içeriğini saran ve görünür olarak bir kez kullanılan öğenin adını yaz.`,ipucu:`İngilizcede "ana" demektir.`,cevaplar:[`main`,`<main>`],aciklama:`Ekran okuyucu kullanan kişi tek tuşla main bölümüne atlayıp menüyü geçebilir.`},{yonerge:'`<input id="tel">` kutusuna bağlanan etiketin açılış etiketini yaz.',ipucu:"`for` değeri kutunun `id` değeriyle aynı olur.",cevaplar:[`<label for="tel">`,`<label for='tel'>`,`<label for=tel>`],aciklama:`Bağ kurulunca etikete dokunmak da kutuyu seçer. Küçük ekranda dokunma alanı büyür.`},{yonerge:"Yalnız süs olan bir çizgi resminin `alt` niteliği nasıl yazılır?",ipucu:`Niteliği silmiyorsun, değerini boş bırakıyorsun.`,cevaplar:[`alt=""`,`alt=''`,`alt`,`boş`,`boş bırakılır`],aciklama:`Boş alt, "bunu atla" demektir. Nitelik hiç yoksa bazı ekran okuyucular dosya adını okur.`}],p={dil:`python`,yonerge:"Bir müze sitesinin yorum bölümü için `yorum_html(ad, metin)` işlevini yaz. İşlev şu biçimde tek satır döndürsün: `<article><h3>AD</h3><p>METİN</p></article>`. Kullanıcının yazdığı `<`, `>`, `&` ve tırnaklar etikete dönüşmemeli; `html.escape` kullan.",baslangic:`import html

def yorum_html(ad, metin):
    return "<article><h3>" + ad + "</h3><p>" + metin + "</p></article>"

print(yorum_html("Ada", "3 < 5 & 5 > 3"))`,cozum:`import html

def yorum_html(ad, metin):
    return f"<article><h3>{html.escape(ad)}</h3><p>{html.escape(metin)}</p></article>"

print(yorum_html("Ada", "3 < 5 & 5 > 3"))`,sinama:`assert yorum_html("Ada", "Güzeldi") == "<article><h3>Ada</h3><p>Güzeldi</p></article>", "Olağan yorum aynı biçimde kalmalı."
assert "<p>3 &lt; 5 &amp; 5 &gt; 3</p>" in yorum_html("Ada", "3 < 5 & 5 > 3"), "Metindeki işaretler kaçışlanmadı."
assert "<b>" not in yorum_html("<b>Can</b>", "x"), "Ad alanı da kullanıcıdan geliyor; onu da kaçışla."
assert '"' not in yorum_html("Ada", 'a"b'), "Tırnak da kaçışlanmalı; html.escape bunu kendiliğinden yapar."
assert "&amp;lt;" not in yorum_html("Ada", "<"), "Metin iki kez kaçışlanmış."`,ipuclari:["`html.escape(metin)` özel işaretlerin yerine karakter başvurusu koyar.",`İki değer de kullanıcıdan geliyor. İkisini de kaçışla.`,"Bütün sonucu değil, yalnız `ad` ve `metin` değerlerini kaçışla. Yoksa kendi etiketlerin de yazıya dönüşür."],aciklama:`Etiketleri sen yazarsın, değerleri kullanıcı. Kaçış yalnız değerlere uygulanır ve değer HTML'e konduğu anda yapılır.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`HTML'nin görevi nedir?`,secenekler:[{metin:`Yazı rengini, boşlukları ve sütun düzenini belirlemek`,aciklama:`Bu CSS'in işidir.`},{metin:`İçeriğin yapısını ve anlamını bildirmek`,dogru:!0,aciklama:`Hangi metin başlık, hangisi bağlantı, hangisi liste: bunu HTML söyler.`},{metin:`Sunucuda hesap yapmak`,aciklama:`HTML bir programlama dili değildir; hesap yapmaz.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:"Sayfanın dilini Türkçe olarak bildirmek için `<html>` etiketine hangi nitelik ve değer yazılır?",cevaplar:[`lang="tr"`,`lang='tr'`,`lang=tr`,`lang="tr-TR"`,`<html lang="tr">`],aciklama:`Ekran okuyucu seslendirme dilini, tarayıcı heceleme ve çeviri önerisini buna göre seçer.`},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:`Ekran okuyucu kullanan kişi bu formda ne ile karşılaşır?`,metin:`1  <form action="/kayit" method="post">
2    <span>Telefon</span>
3    <input id="tel" name="tel" type="tel">
4    <button>Kaydol</button>
5  </form>`,secenekler:[{metin:`Düğmenin türü yazılmadığı için form gönderilmez`,aciklama:"Form içindeki `button` öğesinin varsayılan türü `submit` olduğu için form gönderilir."},{metin:"`method` küçük harfle yazıldığı için hata alır",aciklama:`HTML bu değerde büyük ve küçük harfi ayırmaz.`},{metin:`Kutunun adını duymaz; yazı kutuya bağlı değil`,dogru:!0,aciklama:'`span` yalnız gözle yakındır. `<label for="tel">Telefon</label>` bağı kurar.'}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:"Kimi başlıkları küçük göstermek için `h1`'den sonra doğrudan `h4` kullanılmış. Doğru yaklaşım hangisi?",secenekler:[{metin:`Düzeyi içeriğin sırasına göre seçmek, boyutu CSS ile ayarlamak`,dogru:!0,aciklama:`Başlık düzeyi içindekiler tablosu gibidir. Boyut ise görünüm işidir.`},{metin:"Bütün başlıkları `h1` yapmak",aciklama:`O zaman hangi bölümün hangisine bağlı olduğu kaybolur.`},{metin:"Başlık öğesi yerine kalın ve büyük yazılmış bir `p` öğesi kullanmak",aciklama:`Göze başlık gibi görünür ama başlık listesinde yer almaz.`}]},{id:`s5`,zorluk:`orta`,tur:`kod`,soru:`Alt metni olmayan resimleri bul.`,dil:`python`,yonerge:'`Denetci` sınıfı HTML\'yi ayrıştırıyor. `alt` niteliği **hiç olmayan** `img` öğelerinin `src` değerini `eksik` listesine eklesin. Boş `alt=""` süs resmi demektir, kusur sayılmaz.',baslangic:`from html.parser import HTMLParser

class Denetci(HTMLParser):
    def __init__(self):
        super().__init__()
        self.eksik = []

    def handle_starttag(self, etiket, nitelikler):
        n = dict(nitelikler)
        if etiket == "img" and not n.get("alt"):
            self.eksik.append(n.get("src"))

d = Denetci()
d.feed('<img src="a.png"><img src="cizgi.png" alt="">')
print(d.eksik)`,cozum:`from html.parser import HTMLParser

class Denetci(HTMLParser):
    def __init__(self):
        super().__init__()
        self.eksik = []

    def handle_starttag(self, etiket, nitelikler):
        n = dict(nitelikler)
        if etiket == "img" and "alt" not in n:
            self.eksik.append(n.get("src"))

d = Denetci()
d.feed('<img src="a.png"><img src="cizgi.png" alt="">')
print(d.eksik)`,sinama:`def dene(h):
    x = Denetci()
    x.feed(h)
    return x.eksik
assert dene('<img src="a.png">') == ["a.png"], "alt niteliği olmayan resim bulunmalı."
assert dene('<img src="b.png" alt="">') == [], "Boş alt kusur değildir."
assert dene('<img alt="Kapı" src="c.png"><p>img</p>') == [], "Alt metni olan resim listeye girmemeli."`,ipuclari:['`n.get("alt")` nitelik yoksa da boşsa da yanlış sayılan bir değer verir. İki durumu ayırman gerekiyor.',"Sözlükte anahtarın bulunup bulunmadığını `in` ile sor."],aciklama:'`"alt" not in n` yalnız niteliğin yokluğunu yakalar. Boş değer yazarın bilinçli kararıdır.'},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:'Bir düğme `<div onclick="kaydet()">Kaydet</div>` olarak yazılmış ve fareyle çalışıyor. Eksik olan nedir?',secenekler:[{metin:`Bir şey eksik değil; tıklanan her öğe düğmedir`,aciklama:`Tıklanabilmek öğenin rolünü değiştirmez. Yardımcı teknoloji bunu düz metin olarak görür.`},{metin:`Yalnız CSS ile imleç biçimi vermek`,aciklama:`İmleç yalnız fare kullananlara ipucu verir.`},{metin:`Odaklanma, klavyeyle çalıştırma ve düğme rolü`,dogru:!0,aciklama:"`button` üçünü de kendiliğinden getirir. `div` ile her birini elle eklemen gerekirdi."}]}],h=[{on:`Öğe, etiket, nitelik: farkları ne?`,arka:"Etiket `<a>` gibi işarettir. Öğe, açılıştan kapanışa kadar bütündür. Nitelik açılış etiketindeki ad-değer çiftidir."},{on:'`alt=""` ile `alt` yazmamak aynı mı?',arka:`Hayır. Boş değer "süs, atla" der. Hiç yazmamak bilgi eksikliğidir.`},{on:`Kutuya etiket nasıl bağlanır?`,arka:"`label` öğesinin `for` değeri, kutunun `id` değeriyle aynı yapılır."},{on:`Bağlantı mı, düğme mi?`,arka:"Bir yere götürüyorsa `a href`, bulunduğun yerde bir iş yapıyorsa `button`."},{on:"HTML kaçışında `<` neye dönüşür?",arka:"`&lt;`. Tarayıcı bunu etiket başlangıcı değil, küçüktür işareti olarak gösterir."}],g=[{terim:`Öğe`,en:`element`,tanim:`Açılış etiketi, içerik ve varsa kapanış etiketinden oluşan HTML parçası.`},{terim:`Nitelik`,en:`attribute`,tanim:`Açılış etiketinde öğeye ek bilgi veren ad-değer çifti.`},{terim:`Anlamlı HTML`,en:`semantic HTML`,tanim:`Öğeyi görünüşüne göre değil, içeriğin rolüne göre seçme yaklaşımı.`},{terim:`Kaçışlama`,en:`escaping`,tanim:`Özel anlamı olan karakteri, yazı olarak gösterilecek karşılığıyla değiştirme.`}],_=[{ad:`WHATWG HTML Standard: Bölümler`,url:`https://html.spec.whatwg.org/multipage/sections.html`},{ad:`WHATWG HTML Standard: Formlar`,url:`https://html.spec.whatwg.org/multipage/forms.html`},{ad:`MDN: Semantics`,url:`https://developer.mozilla.org/en-US/docs/Glossary/Semantics`},{ad:`W3C WAI: Resim öğreticisi`,url:`https://www.w3.org/WAI/tutorials/images/`},{ad:`W3C WAI: Başlıklar`,url:`https://www.w3.org/WAI/tutorials/page-structure/headings/`}],v={Sezgi:`Bir gazete sayfasını düşün. Büyük puntolu satıra bakınca başlık olduğunu anlarsın. Kenardaki çerçeveli liste hava durumudur. Bunu yazıların boyutundan ve yerinden çıkarırsın.

Şimdi aynı gazeteyi telefonda birine okuduğunu düşün. "Büyük yazı" demek işe yaramaz. "Birinci haberin başlığı şu, altında iki paragraf var, sonra bir liste geliyor" dersin. Görüntüyü değil, **rolleri** aktarırsın.

HTML bu ikinci anlatımdır. Her parçanın yanına ne olduğunu yazar: bu başlık, bu bağlantı, bu düğme. Tarayıcı, arama motoru ve ekran okuyucu bu notlara göre davranır.

Benzetmenin sınırı: Telefondaki kişi eksik bıraktığını sorabilir. Tarayıcı sormaz. Yanlış veya eksik HTML'yi hata vermeden kendince tamamlar. Sayfa "çalışıyor" görünür, kusur ise başka bir kullanıcıda ortaya çıkar.`,"Teknik anlatım":'### Bir öğenin parçaları\n\n```\n<a href="/saatler">Ziyaret saatleri</a>\n```\n\n- `<a ...>` açılış etiketi, `</a>` kapanış etiketidir.\n- `href="/saatler"` niteliktir: adı `href`, değeri `/saatler`.\n- `Ziyaret saatleri` içeriktir.\n- Hepsi birlikte bir **öğedir** (element).\n\n`img`, `input`, `br` ve `meta` gibi öğelerin içeriği yoktur, bu yüzden kapanış etiketi de olmaz. Öğeler iç içe konur ama kesişmez: `<p><b>metin</b></p>` doğrudur, `<p><b>metin</p></b>` değildir.\n\n### Sayfanın iskeleti\n\n```\n1   <!doctype html>\n2   <html lang="tr">\n3   <head>\n4     <meta charset="utf-8">\n5     <title>Kurgulale Müzesi</title>\n6   </head>\n7   <body>\n8     <header><h1>Kurgulale Müzesi</h1></header>\n9     <nav aria-label="Ana menü"><a href="/saatler">Saatler</a></nav>\n10    <main>\n11      <h2>Bu ayın sergisi</h2>\n12      <p>Eski haritalar, 1. katta.</p>\n13    </main>\n14    <footer><p>Kurgu Sokak 1</p></footer>\n15  </body>\n16  </html>\n```\n\n- **1:** Tarayıcıya güncel kurallarla çalışmasını söyler. Yazmazsan eski davranışları taklit eden bir kipe geçer.\n- **2:** Sayfanın dilini bildirir.\n- **4:** Dosyanın UTF-8 olduğunu söyler. Eksikse `ş` ve `ğ` bozulabilir.\n- **5:** Sekmede ve arama sonucunda görünen addır. Her sayfada farklı olsun.\n- **8-14:** `header`, `nav`, `main`, `footer` bölgeleri adlandırır. Ekran okuyucu kullanan kişi bölgeler arasında atlayabilir.\n\n### Başlık düzeyleri\n\n`h1`\'den `h6`\'ya altı düzey vardır. Düzey, yazının boyutunu değil **bağlılığını** anlatır. `h2`\'nin altındaki konu `h3` olur. Aşağı inerken düzey atlama; yukarı dönerken atlayabilirsin, örneğin `h4` bölümünden sonra yeni bir `h2` başlayabilir.\n\n### Resimler\n\n`alt` resim görülemediğinde yerine geçen metindir. Kendine "Bu resmi kaldırsam yerine ne yazardım?" diye sor.\n\n| Resim | Uygun alt |\n|---|---|\n| Bilgi taşıyan fotoğraf | Gösterdiği şey: `alt="Müzenin tekerlekli sandalye rampası"` |\n| Bağlantı olan simge | Yaptığı iş: `alt="Ana sayfa"` |\n| Süs çizgisi | Boş: `alt=""` |\n\n"... resmi" diye başlama; ekran okuyucu bunun resim olduğunu zaten söyler.\n\n### Formlar\n\nHer kutunun bir adı olmalı. Bunu `label` verir. `placeholder` yeterli değildir; kişi yazmaya başlayınca kaybolur.\n\n```\n<label for="eposta">E-posta</label>\n<input id="eposta" name="eposta" type="email" autocomplete="email" required>\n```\n\n`id` sayfa içinde etiketle bağ kurar. `name` ise sunucuya giden alanın adıdır. `type="email"` telefonda uygun klavyeyi açar. `required` tarayıcıda boş gönderimi durdurur, ama bu yalnız kolaylıktır. İsteği tarayıcı dışından gönderen biri bu denetimi hiç görmez; sunucu her alanı yeniden denetlemelidir.\n\n### Özel karakterler\n\n`<` işareti HTML\'de etiket başlatır. Onu yazı olarak göstermek istiyorsan `&lt;` yazarsın. `&` için `&amp;`, `>` için `&gt;`, çift tırnak için `&quot;` kullanılır. Bu değişime **kaçışlama** denir. Sayfaya kullanıcıdan gelen bir metin koyuyorsan kaçışlama zorunludur. Yoksa kişinin yazdığı işaretler sayfanın yapısına karışır.',Örnekler:`İlk örnek bir sayfayı ekran okuyucunun başlık listesine benzer biçimde çıkarır. Python'un kendi HTML ayrıştırıcısını kullanıyoruz.

\`\`\`python calistir
from html.parser import HTMLParser

sayfa = """
<h1>Kurgulale Müzesi</h1>
<h2>Sergiler</h2>
<h4>Eski haritalar</h4>
<div class="baslik">Atölyeler</div>
"""

class Basliklar(HTMLParser):
    duzey = 0
    onceki = 0

    def handle_starttag(self, etiket, nitelikler):
        if etiket in ("h1", "h2", "h3", "h4", "h5", "h6"):
            self.duzey = int(etiket[1])

    def handle_data(self, metin):
        if self.duzey:
            uyari = "  <- düzey atlandı" if self.duzey > self.onceki + 1 else ""
            print("  " * (self.duzey - 1) + metin + uyari)
            self.onceki, self.duzey = self.duzey, 0

Basliklar().feed(sayfa)
\`\`\`
\`\`\`cikti
Kurgulale Müzesi
  Sergiler
      Eski haritalar  <- düzey atlandı
\`\`\`

**Satır satır**

- \`handle_starttag\` her açılış etiketinde çağrılır. Başlıksa düzeyini saklar.
- \`handle_data\` etiketler arasındaki metni verir. Yalnız başlıktan hemen sonra gelen metni yazıyoruz.
- \`h2\`'den \`h4\`'e geçiş uyarı üretir. Okuyan kişi arada bir bölüm kaçırdığını sanabilir.
- "Atölyeler" listede yok. Göze başlık gibi görünse de \`div\` başlık değildir.

İkinci örnek kaçışlamanın ne yaptığını gösterir.

\`\`\`python calistir
import html

yorum = 'Harita <b>çok</b> eski & "güzel"'
print("<p>" + yorum + "</p>")
print("<p>" + html.escape(yorum) + "</p>")
\`\`\`
\`\`\`cikti
<p>Harita <b>çok</b> eski & "güzel"</p>
<p>Harita &lt;b&gt;çok&lt;/b&gt; eski &amp; &quot;güzel&quot;</p>
\`\`\`

**Satır satır**

- İlk satırda kullanıcının \`<b>\` yazısı gerçek etiket olur. Bugün yalnız kalın yazı; yarın başka bir etiket olabilir.
- İkinci satırda tarayıcı ekrana \`<b>çok</b>\` yazısını olduğu gibi basar. Okuyan kişi, yazanın yazdığını görür.
- \`<p>\` etiketlerini biz yazdığımız için onları kaçışlamadık.`,"Sık yapılan hatalar":'- **Öğeyi görünüşüne göre seçmek.** `h3` "daha güzel boyutta" diye seçilmez. Düzeltme: Anlamına göre seç, boyutu CSS ile ver.\n- **`placeholder` değerini etiket saymak.** Yazınca kaybolur. Düzeltme: Her kutuya `label` ekle.\n- **`alt` metnine dosya adı yazmak.** `alt="IMG_2041.jpg"` hiçbir şey anlatmaz. Düzeltme: Resmin taşıdığı bilgiyi yaz.\n- **Aynı `id` değerini iki kez kullanmak.** Etiket yalnız ilk kutuya bağlanır. Düzeltme: Her `id` sayfada tek olsun.\n- **Kaçışlamayı bütün sayfaya uygulamak.** Kendi etiketlerin de yazıya döner. Düzeltme: Yalnız dışarıdan gelen değeri, HTML\'e koyduğun anda kaçışla.',Özet:"- HTML görünümü değil, içeriğin yapısını ve rolünü bildirir.\n- `lang`, `charset`, `title` ve bölge öğeleri her sayfanın temelidir.\n- Başlık düzeyi içindekiler tablosudur; aşağı inerken atlama.\n- Her bilgi veren resme `alt`, her kutuya `label` gerekir.\n- Dışarıdan gelen metni HTML'e koyarken kaçışla; `required` gibi denetimleri sunucuda yinele."},y={id:e,baslik:t,sure:40,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};