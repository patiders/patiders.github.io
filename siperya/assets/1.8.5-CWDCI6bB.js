var e=`1.8.5`,t=`DOM ve olaylar`,n=50,r=[`1.8.4`],i=[`DOM ağacında bir öğeyi seçip yazısını, sınıfını ve durumunu değiştirebilirsin`,`Olayın yukarı yayılmasını kullanarak tek dinleyiciyle bütün listeyi yönetebilirsin`,`Durumu tek yerde tutup ekranı ondan üretebilirsin`,`Kullanıcı metnini textContent ile göstermenin innerHTML'den neden güvenli olduğunu açıklayabilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-G`,l=`ajan-inceleyici-8`,u=`2026-12-23`,d={tur:`karsilastirma`,baslik:`Kullanıcı adı alanına <b>Ada</b> yazıldı`,sol:{baslik:`innerHTML`,metin:`Tarayıcı metni HTML olarak ayrıştırır. Kullanıcının yazdığı etiket sayfanın gerçek bir öğesi olur.`,kod:`kutu.innerHTML = ad;
// kutunun içinde bir <b> öğesi var`},sag:{baslik:`textContent`,metin:`Tarayıcı ayrıştırma yapmaz, tek bir metin düğümü kurar. Ekranda yazılanın aynısı görünür.`,kod:`kutu.textContent = ad;
// ekranda: <b>Ada</b>`}},f=[{yonerge:"`id` değeri `sonuc` olan öğeyi seçen çağrıyı yaz (`document.` ile başla).",ipucu:`CSS seçicisi alan yöntem veya kimlikle arayan yöntem.`,cevaplar:[`document.querySelector('#sonuc')`,`document.querySelector("#sonuc")`,`document.getElementById('sonuc')`,`document.getElementById("sonuc")`],aciklama:"Öğe yoksa ikisi de `null` verir. Ardından özellik okumaya çalışırsan TypeError alırsın."},{yonerge:"`kutu` öğesinin yazısını `ad` değişkeniyle, HTML ayrıştırmadan değiştir.",ipucu:`Metin içeriği anlamına gelen özellik.`,cevaplar:[`kutu.textContent = ad`,`kutu.textContent=ad`,`kutu.textContent = ad;`],aciklama:`Değer hangi karakteri içerirse içersin yalnız yazıdır.`},{yonerge:"Form gönderilince tarayıcının sayfayı yenilemesini durduran olay yöntemini yaz. Olay değişkeninin adı `e`.",ipucu:`Varsayılan davranışı engelle.`,cevaplar:[`e.preventDefault()`,`e.preventDefault();`,`preventDefault()`,`preventDefault`],aciklama:`Bundan sonra gönderimi kendi kodun yönetir.`},{yonerge:"Tek dinleyicili listede, tıklanan yerden yukarı doğru en yakın `button` öğesini bulan çağrıyı yaz. Olay değişkeni `e`.",ipucu:'`e.target` üzerinde, adı "en yakın" anlamına gelen yöntem.',cevaplar:[`e.target.closest('button')`,`e.target.closest("button")`,`e.target.closest('button');`],aciklama:`Düğmenin içindeki simgeye tıklansa bile düğmeyi bulur. Düğme dışına tıklanırsa null verir.`}],p={dil:`js`,yonerge:"Bir yapılacaklar listesinin durum mantığını yaz. `guncelle(durum, olay)` **yeni** bir dizi döndürsün. Olay türleri: `ekle` (`metin` alanıyla; boş veya yalnız boşluksa durumu değiştirme), `degistir` (`id` alanıyla; o işin `bitti` değerini tersine çevir), `sil` (`id` alanıyla). Yeni işin `id` değeri en büyük `id` + 1 olsun. Eski diziyi ve içindeki nesneleri değiştirme.",baslangic:`function guncelle(durum, olay) {
  if (olay.tur === 'ekle') {
    durum.push({ id: durum.length + 1, metin: olay.metin, bitti: false });
  }
  return durum;
}

let durum = [];
durum = guncelle(durum, { tur: 'ekle', metin: 'Süt al' });
console.log(durum);`,cozum:`function guncelle(durum, olay) {
  if (olay.tur === 'ekle') {
    const metin = olay.metin.trim();
    if (!metin) return durum;
    const id = Math.max(0, ...durum.map((i) => i.id)) + 1;
    return [...durum, { id, metin, bitti: false }];
  }
  if (olay.tur === 'degistir') return durum.map((i) => (i.id === olay.id ? { ...i, bitti: !i.bitti } : i));
  if (olay.tur === 'sil') return durum.filter((i) => i.id !== olay.id);
  return durum;
}

let durum = [];
durum = guncelle(durum, { tur: 'ekle', metin: 'Süt al' });
console.log(durum);`,sinama:`const a = Object.freeze([Object.freeze({ id: 1, metin: 'A', bitti: false }), Object.freeze({ id: 4, metin: 'B', bitti: true })]);
const dene = (o) => { try { return guncelle(a, o); } catch { throw new Error('Eski durum değiştirilmeye çalışıldı.'); } };
const e = dene({ tur: 'ekle', metin: ' C ' });
bekle(e.length === 3 && e[2].id === 5 && e[2].metin === 'C' && e[2].bitti === false, 'Yeni iş en büyük id + 1 ile, boşlukları atılmış olarak eklenmeli.');
bekle(dene({ tur: 'ekle', metin: '   ' }).length === 2, 'Boş metin eklenmemeli.');
const d = dene({ tur: 'degistir', id: 1 });
bekle(d[0].bitti === true && d[1].bitti === true && a[0].bitti === false, 'Yalnız 1 numaralı iş, yeni bir nesnede değişmeli.');
const s = dene({ tur: 'sil', id: 4 });
bekle(s.length === 1 && s[0].id === 1, '4 numaralı iş silinmeli.');
bekle(guncelle([], { tur: 'ekle', metin: 'x' })[0].id === 1, 'Boş listede ilk id 1 olmalı.');`,ipuclari:["Yeni dizi için `[...durum, yeniOge]`, `map` ve `filter` kullan; `push` eskisini değiştirir.","Nesneyi kopyalayıp bir alanını değiştirmek: `{ ...i, bitti: !i.bitti }`.","Silinen işlerden sonra uzunluk + 1 aynı kimliği iki kez üretebilir. `Math.max(0, ...kimlikler) + 1` kullan."],aciklama:`Bu işlev DOM'a hiç dokunmaz, bu yüzden tarayıcısız sınanabilir. Olay dinleyicisi yalnız olayı buna verir, çizim işlevi de yeni durumu ekrana basar.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`DOM nedir?`,secenekler:[{metin:`Sunucuda duran ve her ziyarette yeniden yazılan HTML dosyası`,aciklama:`Dosya değişmez. DOM, tarayıcının ondan kurduğu canlı ağaçtır.`},{metin:`Tarayıcının sayfadan kurduğu ve kodla değiştirilebilen nesne ağacı`,dogru:!0,aciklama:`Kod ağacı değiştirince ekran da değişir.`},{metin:`CSS kurallarının listesi`,aciklama:`Stil kuralları ayrı bir yapıda tutulur.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Bir öğeye tıklama dinleyicisi ekleyen yöntemin adı nedir?`,cevaplar:[`addEventListener`,`addEventListener()`,`.addEventListener`],aciklama:"`dugme.addEventListener('click', islev)` biçiminde kullanılır."},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:"Sayfa açılır açılmaz `kaydet` çalışıyor, düğmeye basınca ise hiçbir şey olmuyor. Neden?",metin:`const dugme = document.querySelector('#kaydet');
dugme.addEventListener('click', kaydet());`,secenekler:[{metin:`Ayraçlar işlevi hemen çağırıyor`,dogru:!0,aciklama:"Dinleyiciye işlevin kendisi değil sonucu veriliyor. `kaydet` yaz, ayraçsız."},{metin:"`click` yerine `onclick` yazılmalı",aciklama:"`addEventListener` olay adını `on` öneki olmadan alır."},{metin:"`querySelector` kimlikle arama yapamaz",aciklama:"`#kaydet` geçerli bir CSS seçicisidir."}]},{id:`s4`,zorluk:`orta`,tur:`kod`,soru:`HTML metnini güvenli kur.`,dil:`js`,yonerge:"Sunucuda çalışan bir işlev HTML **metni** üretiyor, bu yüzden `textContent` kullanılamıyor. `kacir(deger)` işlevini tamamla: `&`, `<`, `>`, `\"` ve `'` karakterleri sırasıyla `&amp;`, `&lt;`, `&gt;`, `&quot;` ve `&#39;` olsun. Sonra `satir` işlevinde kullanıcıdan gelen iki değeri de kaçışla.",baslangic:`function kacir(deger) {
  return String(deger).replace('<', '&lt;').replace('&', '&amp;');
}

function satir(yorum) {
  return \`<li title="\${yorum.ad}">\${kacir(yorum.metin)}</li>\`;
}

console.log(satir({ ad: 'Ada', metin: '1 < 2 && 2 < 3' }));`,cozum:`const TABLO = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

function kacir(deger) {
  return String(deger).replace(/[&<>"']/g, (k) => TABLO[k]);
}

function satir(yorum) {
  return \`<li title="\${kacir(yorum.ad)}">\${kacir(yorum.metin)}</li>\`;
}

console.log(satir({ ad: 'Ada', metin: '1 < 2 && 2 < 3' }));`,sinama:`bekle(kacir('1 < 2 && 2 < 3') === '1 &lt; 2 &amp;&amp; 2 &lt; 3', 'Bütün geçişler, her biri bir kez kaçışlanmalı.');
bekle(kacir(\`"x" 'y' >\`) === '&quot;x&quot; &#39;y&#39; &gt;', 'Tırnaklar ve > de kaçışlanmalı.');
bekle(kacir(5) === '5', 'Sayı da kabul edilmeli.');
bekle(satir({ ad: 'A" id="z', metin: 'm' }) === '<li title="A&quot; id=&quot;z">m</li>', 'ad değeri niteliğin dışına çıkmamalı.');`,ipuclari:["Metinle verilen `replace` yalnız ilk geçişi değiştirir. `/[&<>\"']/g` hepsini tek geçişte bulur.","`&` işaretini en son değiştirirsen `&lt;` yazdığın yeri yeniden bozarsın. Tek geçiş bunu önler.","`title` niteliğindeki `yorum.ad` değeri de kullanıcıdan gelir."],aciklama:`Tek geçişli değiştirme sıra sorununu ortadan kaldırır. Tırnakların kaçışlanması, değerin nitelikten dışarı taşmasını önler.`},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:`Listeye sonradan eklenen satırların düğmeleri çalışmıyor. Dinleyiciler sayfa açılırken her düğmeye tek tek eklenmişti. En sade çözüm?`,secenekler:[{metin:`Saniyede bir bütün düğmelere yeniden dinleyici eklemek`,aciklama:`Eski düğmelere yinelenen dinleyiciler eklenir ve iş birden çok kez yapılır.`},{metin:"Listenin kendisine tek dinleyici koyup `closest` ile düğmeyi bulmak",dogru:!0,aciklama:`Tıklama yukarı yayılır. Liste, sonradan eklenen satırların olaylarını da alır.`},{metin:`Her satır eklendiğinde sayfayı yenilemek`,aciklama:`Durumu kaybettirir ve asıl nedeni çözmez.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:'Bir ekip arkadaşın "`innerHTML` ile eklenen `<script>` çalışmıyor, demek ki güvenli" diyor. Hangi yanıt doğru?',secenekler:[{metin:`Haklı; başka bir çalışma yolu yoktur`,aciklama:`Betik etiketi tek yol değildir.`},{metin:`Yalnız yıllardır güncellenmemiş eski tarayıcılarda risk vardır`,aciklama:`Davranış güncel tarayıcılarda da geçerlidir.`},{metin:`Yanlış; olay niteliği taşıyan başka öğeler kod çalıştırabilir`,dogru:!0,aciklama:"MDN bunu yüklenemeyen bir resmin `onerror` niteliğiyle gösterir. Metin göstereceksen `textContent` kullan."}]}],h=[{on:"`textContent` neden güvenlidir?",arka:"Değeri HTML olarak ayrıştırmaz, metin düğümü yapar. Olağan öğelerde geçerlidir; `script` öğesinin içeriğine kullanıcı verisi yazma."},{on:`Olay yayılması nedir?`,arka:`Olayın hedef öğeden yukarıdaki kapsayıcılara doğru ilerlemesi (bubbling).`},{on:`Olay devri (delegation) nasıl yapılır?`,arka:"Kapsayıcıya tek dinleyici konur, `e.target.closest(...)` ile asıl öğe bulunur."},{on:"`e.preventDefault()` neyi durdurur?",arka:`Tarayıcının varsayılan davranışını: form gönderme, bağlantıya gitme gibi.`},{on:`Durum neden DOM'dan okunmaz?`,arka:`Aynı bilgi iki yerde tutulunca ayrışır. Durum bir nesnede durur, ekran ondan üretilir.`}],g=[{terim:`DOM`,en:`Document Object Model`,tanim:`Tarayıcının belgeden kurduğu, kodla okunup değiştirilebilen ağaç.`},{terim:`Olay`,en:`event`,tanim:`Tıklama, tuşa basma, gönderme gibi tarayıcının koda bildirdiği durum.`},{terim:`Olay devri`,en:`event delegation`,tanim:`Çocukların olaylarını kapsayıcıdaki tek dinleyiciyle yönetme.`},{terim:`Siteler arası betik çalıştırma`,en:`cross-site scripting (XSS)`,tanim:`Başkasının verdiği metnin sayfada kod olarak çalışabilmesine yol açan zafiyet.`}],_=[{ad:`WHATWG: DOM Standard`,url:`https://dom.spec.whatwg.org/`},{ad:`MDN: textContent`,url:`https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent`},{ad:`MDN: innerHTML ve güvenlik notları`,url:`https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML`},{ad:`OWASP DOM based XSS Prevention Cheat Sheet`,url:`https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html`},{ad:`CWE-79: Siteler arası betik çalıştırma`,url:`https://cwe.mitre.org/data/definitions/79.html`}],v={Sezgi:`HTML dosyası bir evin çizimidir. Tarayıcı çizimi okur ve gerçek evi kurar. Sen artık çizimle değil, evle ilgilenirsin: bir odanın kapısını açar, duvara bir not asarsın. Bu gerçek evin adı DOM'dur.

Evde ziller de vardır. Birinin zile basması bir **olaydır**. "Zil çalınca şunu yap" dersen dinleyici kurmuş olursun.

Bir ziyaretçi sana kâğıt verip "bunu duvara as" dediğinde iki yol var. Kâğıdı çerçeveye koyar, herkesin okumasını sağlarsın. Ya da kâğıtta yazanı inşaat ustasına verirsin ve usta ne yazıyorsa yapar. Kâğıtta "arka duvara bir kapı aç" yazıyorsa kapı açılır. \`textContent\` çerçevedir, \`innerHTML\` ustadır.

Benzetmenin sınırı: Usta tuhaf bir isteği sorgular. Tarayıcı sorgulamaz; geçerli HTML gördüğü her şeyi kurar.`,"Teknik anlatım":`### Ağaç ve seçim

\`\`\`
<ul id="isler">
  <li data-id="1">Süt al <button type="button">Sil</button></li>
</ul>
\`\`\`

Bu parçada \`ul\` kök, \`li\` onun çocuğu, metin ve \`button\` ise \`li\` öğesinin çocuklarıdır. Seçmek için CSS seçicisi kullanırsın:

\`\`\`
1  const liste = document.querySelector('#isler');
2  const satirlar = liste.querySelectorAll('li');
3  satirlar[0].dataset.id          // '1'
4  satirlar[0].classList.add('acil');
\`\`\`

- **1:** İlk uyan öğeyi verir, yoksa \`null\`.
- **2:** Uyanların hepsini verir.
- **3:** \`data-\` ile başlayan nitelikler \`dataset\` içinde okunur ve her zaman metindir.
- **4:** Sınıf ekler. Görünümü CSS belirler, kod yalnız durumu bildirir.

Bu dersteki DOM parçaları düz kod olarak gösteriliyor, çünkü uygulamanın çalışma alanında sayfa yok. Mantık bölümlerini çalıştırabilirsin.

### İçerik yazmanın iki yolu

\`textContent\` değeri metin düğümü yapar. \`innerHTML\` değeri HTML olarak ayrıştırır. Metnin içinde kullanıcıdan, adres çubuğundan veya veritabanından gelen bir parça varsa \`innerHTML\` o parçanın sayfaya öğe eklemesine izin verir.

Yeni öğe gerekiyorsa parça parça kur:

\`\`\`
1  const li = document.createElement('li');
2  li.dataset.id = String(is.id);
3  li.textContent = is.metin;
4  liste.append(li);
\`\`\`

Yapıyı sen kurarsın, kullanıcıdan gelen değer yalnız üçüncü satırda ve yalnız yazı olarak girer.

Kullanıcının biçimli metin yazması gerçekten gerekiyorsa kendi süzgecini yazma. Bakımı yapılan bir temizleme kitaplığı kullan ve güncel tut.

### Olaylar

\`\`\`
1  form.addEventListener('submit', (e) => {
2    e.preventDefault();
3    const metin = new FormData(form).get('metin');
4    gonder({ tur: 'ekle', metin });
5  });
\`\`\`

- **1:** Düğmedeki \`click\` yerine formdaki \`submit\` dinlenir. Böylece Enter tuşu da çalışır.
- **2:** Sayfanın yenilenmesini durdurur.
- **3:** Alanı \`name\` değeriyle okur.
- **4:** Ne olduğunu bildirir. \`gonder\`, senin yazacağın bir işlevdir: durumu günceller ve ekranı yeniden çizdirir.

Birçok olay hedeften kapsayıcılara doğru **yayılır**. Bundan yararlanıp listeye tek dinleyici koyabilirsin:

\`\`\`
liste.addEventListener('click', (e) => {
  const dugme = e.target.closest('button');
  if (!dugme) return;
  const id = Number(dugme.closest('li').dataset.id);
  gonder({ tur: 'sil', id });
});
\`\`\`

Sonradan eklenen satırlar da çalışır, çünkü dinleyici satırda değil listededir.

### Durum tek yerde

Küçük sayfalarda bile şu döngü işi kolaylaştırır: **olay → durumu güncelle → ekranı çiz**. Durum bir dizi veya nesnedir. Ekran ondan üretilir. "Kaç iş kaldı?" sorusunu ekrandaki satırları sayarak değil, diziden yanıtlarsın.

Ekranı değiştirince klavye odağını da düşün. Silinen satırdaki düğme odaktaydıysa odak kaybolur; onu yakındaki anlamlı bir öğeye taşı. "Kaydedildi" gibi iletileri \`role="status"\` olan bir öğeye yaz, ekran okuyucu da duyursun.`,Örnekler:`DOM olmadan durum döngüsünü çalıştır. \`ciz\` ekran yerine metin üretiyor.

\`\`\`js calistir
let durum = { sayi: 0, acik: false };

function guncelle(d, olay) {
  if (olay === 'artir') return { ...d, sayi: d.sayi + 1 };
  if (olay === 'menu') return { ...d, acik: !d.acik };
  return d;
}
const ciz = (d) => \`sepet: \${d.sayi}, aria-expanded="\${d.acik}"\`;

for (const olay of ['artir', 'menu', 'artir', 'bilinmeyen']) {
  durum = guncelle(durum, olay);
  console.log(olay.padEnd(10), ciz(durum));
}
\`\`\`
\`\`\`cikti
artir      sepet: 1, aria-expanded="false"
menu       sepet: 1, aria-expanded="true"
artir      sepet: 2, aria-expanded="true"
bilinmeyen sepet: 2, aria-expanded="true"
\`\`\`

**Satır satır**

- \`guncelle\` eski durumu değiştirmez, \`{ ...d, ... }\` ile kopyasını döndürür.
- Tanımadığı olayda durumu olduğu gibi verir; hata yerine etkisizlik burada bilinçli bir seçimdir.
- \`ciz\` yalnız duruma bakar. Aynı durum her zaman aynı görüntüyü verir.
- \`aria-expanded\` menünün açık olduğunu ekran okuyucuya bildirir. O da durumdan üretilir, ayrıca hatırlanmaz.

İkinci örnek, metni HTML'e yapıştırmanın yapıyı nasıl değiştirdiğini sayıyla gösterir. Zararsız bir etiket yeterli.

\`\`\`js calistir
const kacir = (s) => s.replace(/[&<>"']/g, (k) => \`&#\${k.charCodeAt(0)};\`);
const etiketSay = (h) => (h.match(/<[a-z]/gi) ?? []).length;

const ad = '<b>Ada</b>';
const birlesik = '<p>Merhaba ' + ad + '</p>';
const guvenli = '<p>Merhaba ' + kacir(ad) + '</p>';

console.log(etiketSay(birlesik), birlesik);
console.log(etiketSay(guvenli), guvenli);
\`\`\`
\`\`\`cikti
2 <p>Merhaba <b>Ada</b></p>
1 <p>Merhaba &#60;b&#62;Ada&#60;/b&#62;</p>
\`\`\`

**Satır satır**

- Biz tek öğe yazdık: \`p\`. Birleştirilen metinde iki öğe var. İkincisini kullanıcı ekledi.
- Kaçışlanan metinde öğe sayısı bizim yazdığımız kadar kalır. \`&#60;\` ekranda \`<\` olarak görünür.
- \`etiketSay\` yalnız gösterim içindir. Güvenliği böyle bir sayımla sağlamaya çalışma.`,"Sık yapılan hatalar":"- **`addEventListener('click', kaydet())` yazmak.** İşlev hemen çalışır. Düzeltme: Ayraçsız `kaydet` ver.\n- **Betiği öğeden önce çalıştırmak.** `querySelector` `null` verir. Düzeltme: `<script defer src=\"...\">` kullan.\n- **Kullanıcı metnini `innerHTML` ile yazmak.** Düzeltme: `textContent` veya `createElement`.\n- **`dataset.id === 3` diye karşılaştırmak.** Soldaki metindir, hep yanlış çıkar. Düzeltme: `Number(...)` ile çevir.\n- **`div` öğesine tıklama dinleyicisi koymak.** Klavye ile çalışmaz. Düzeltme: `button` kullan.","Güvenlik döngüsü":"### Neden\n\nGeliştirici hızlıca bir satır göstermek ister ve şablon metnini `innerHTML` özelliğine atar. Denemede kullandığı adlar olağandır, sayfa düzgün görünür. Metnin bir parçası dışarıdan geliyorsa o kişi sayfaya öğe ve olay niteliği ekleyebilir. Eklenen kod, sayfayı açan kişinin oturumuyla çalışır. Bu zafiyetin adı XSS'tir ve CWE listesinde 79 numaradır.\n\n### Tespit\n\nKodda `innerHTML`, `outerHTML`, `insertAdjacentHTML` ve `document.write` ara. Her sonuç için \"Buraya giren metnin her parçasını ben mi yazdım?\" diye sor. Çalışan sayfada, kendi uygulamanın alanlarına `<b>deneme</b>` yaz. Kalın yazı görüyorsan metin ayrıştırılıyordur. `O'Brien` ve `3 < 5` gibi olağan metinlerin de bozulmadan göründüğüne bak.\n\n### Düzeltme\n\nAtamayı `textContent` yap. Yapı gerekiyorsa `createElement` ile kur. HTML metni üretmek zorundaysan (sunucu tarafı şablon gibi) değeri konduğu yere uygun biçimde kaçışla. Sonra aynı denemeyi yinele. Kayıtlı veride zararlı metin kaldıysa çıkışı düzeltmek onu etkisiz kılar, ama başka hangi ekranların aynı veriyi gösterdiğini de araştır.\n\n### Önleme\n\nKod denetiminde bu özellikleri yasaklayan bir kural kullan. Şablon motorunun kendiliğinden yaptığı kaçışlamayı kapatma. İçerik Güvenlik Politikası (CSP) ikinci katmandır: kaçan bir hatanın etkisini azaltır, hatayı gidermez. Ayrıntısı Seviye 4'teki XSS modülünde.",Özet:"- DOM canlı ağaçtır; seç, değiştir, dinle.\n- Olay yukarı yayılır; tek dinleyici ve `closest` bütün listeye yeter.\n- Durumu bir yerde tut, ekranı ondan üret.\n- Dışarıdan gelen metin `textContent` ile gösterilir; `innerHTML` onu yapıya dönüştürür.\n- Formda `submit` olayını dinle ve gerçek `button` kullan."},y={id:e,baslik:t,sure:50,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};