var e=`1.8.7`,t=`Tarayıcı geliştirici araçları`,n=40,r=[`1.8.6`],i=[`Öğeler, Konsol, Kaynaklar, Ağ ve Uygulama panellerinden soruna uygun olanı seçebilirsin`,`Ağ panelindeki bir isteğin yöntemini, durumunu, süresini ve yükünü okuyabilirsin`,`Kesme noktasıyla kodu durdurup değişkeni inceleyebilirsin`,`Tarayıcıdaki bir denetimin neden güvenlik sınırı olmadığını kendi uygulamanda gösterebilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-G`,l=`ajan-inceleyici-8`,u=`2026-12-23`,d={tur:`akis`,baslik:`Kaydet düğmesi çalışmıyor. Nereye bakarsın?`,adimlar:[{baslik:`Konsol`,metin:`Kırmızı bir hata var mı? Dosya adı ve satır numarası çoğu zaman yeri gösterir.`,kod:`TypeError ... uygulama.js:42`},{baslik:`Ağ`,metin:`Düğmeye basınca istek çıkıyor mu? Çıkıyorsa durum kodu ne?`,kod:`POST /api/siparis 422`},{baslik:`İstek ayrıntısı`,metin:`Gönderilen yük ve dönen yanıt ne diyor?`,kod:`{"hata":"adet sayı olmalı"}`},{baslik:`Kaynaklar`,metin:`Yükü kuran satıra kesme noktası koy, değişkene bak.`,kod:`adet = "2 "`},{baslik:`Düzelt ve yinele`,metin:`Aynı adımları yeniden yap. Konsol temiz, durum 201.`,kod:`POST /api/siparis 201`}]},f=[{yonerge:`Bir isteğin hangi durum koduyla döndüğünü görmek için hangi paneli açarsın?`,ipucu:`Panelin İngilizce adı Network.`,cevaplar:[`Ağ`,`Network`,`Ağ paneli`,`Network paneli`,`Ağ sekmesi`,`Network sekmesi`],aciklama:`Geliştirici araçları açıkken yapılan istekler kaydedilir. Bu yüzden önce araçları aç, sonra işlemi yinele.`},{yonerge:`Bir öğenin kenarındaki beklenmedik boşluğun hangi CSS kuralından geldiğini bulmak için hangi panel uygundur?`,ipucu:`HTML ağacını ve uygulanan stilleri birlikte gösterir.`,cevaplar:[`Öğeler`,`Elements`,`Inspector`,`Denetçi`,`Öğeler paneli`,`Elements paneli`,`Inspector paneli`,`Denetçi paneli`,`Öğeler sekmesi`,`Elements sekmesi`],aciklama:`Panel, ezilen kuralların üstünü çizerek hangi kuralın kazandığını gösterir. Adı Chrome'da Elements, Firefox'ta Inspector'dır.`},{yonerge:`Kodun içine yazıldığında, geliştirici araçları açıkken çalışmayı o satırda durduran JavaScript sözcüğü nedir?`,ipucu:`Hata ayıklayıcı sözcüğünün İngilizcesi.`,cevaplar:[`debugger`,`debugger;`],aciklama:`Araçlar kapalıyken etkisi yoktur. Yine de yayına göndermeden önce sil.`},{yonerge:"Sayfadaki `maxlength` niteliğini Öğeler panelinden silip formu gönderdin. Bu uzunluğu son olarak kim denetlemelidir?",ipucu:`Kullanıcının değiştiremediği taraf.`,cevaplar:[`sunucu`,`sunucu tarafı`,`sunucudaki kod`,`server`,`backend`,`arka uç`],aciklama:`Tarayıcıdaki her şey kullanıcının elindedir. Sınırı sunucu yeniden uygular.`}],p={dil:`js`,yonerge:"Sunucu tarafındaki `siparisDenetle(istek)` işlevini yaz. Tarayıcıdan `{ urunId, adet, birimKurus }` geliyor ama `birimKurus` geliştirici araçlarıyla değiştirilebilir. İşlev fiyatı yalnız `FIYATLAR` tablosundan alsın. Ürün yoksa veya `adet` 1-20 arasında bir tamsayı **sayısı** değilse `{ durum: 422 }`, geçerliyse `{ durum: 201, toplamKurus }` döndürsün.",kurulum:`const FIYATLAR = new Map([['defter', 3550], ['kalem', 1200]]);`,baslangic:`function siparisDenetle(istek) {
  return { durum: 201, toplamKurus: istek.birimKurus * istek.adet };
}

console.log(siparisDenetle({ urunId: 'defter', adet: 2, birimKurus: 3550 }));
console.log(siparisDenetle({ urunId: 'defter', adet: 2, birimKurus: 1 }));`,cozum:`function siparisDenetle(istek) {
  const birim = FIYATLAR.get(istek.urunId);
  if (birim === undefined) return { durum: 422 };
  if (!Number.isInteger(istek.adet) || istek.adet < 1 || istek.adet > 20) return { durum: 422 };
  return { durum: 201, toplamKurus: birim * istek.adet };
}

console.log(siparisDenetle({ urunId: 'defter', adet: 2, birimKurus: 3550 }));
console.log(siparisDenetle({ urunId: 'defter', adet: 2, birimKurus: 1 }));`,sinama:`const o = siparisDenetle({ urunId: 'defter', adet: 2, birimKurus: 3550 });
bekle(o.durum === 201 && o.toplamKurus === 7100, 'Olağan sipariş 7100 kuruş olmalı.');
bekle(siparisDenetle({ urunId: 'defter', adet: 2, birimKurus: 1 }).toplamKurus === 7100, 'İstekteki fiyat toplamı değiştirmemeli.');
bekle(siparisDenetle({ urunId: 'kalem', adet: 20 }).toplamKurus === 24000, 'Fiyat gönderilmese de hesap yapılmalı; 20 adet geçerli.');
for (const adet of [0, -3, 21, 1.5, '2', NaN, undefined])
  bekle(siparisDenetle({ urunId: 'kalem', adet, birimKurus: 1200 }).durum === 422, \`adet = \${adet} geri çevrilmeli.\`);
bekle(siparisDenetle({ urunId: 'altin', adet: 1, birimKurus: 1 }).durum === 422, 'Bilinmeyen ürün geri çevrilmeli.');`,ipuclari:["Fiyatı `FIYATLAR.get(istek.urunId)` ile al; `istek.birimKurus` değerini hiç kullanma.","`Number.isInteger('2')` false verir. Bu denetim metinleri, küsuratı ve NaN'ı birlikte eler.",`Eksi adet toplamı eksiye düşürür. Alt sınırı unutma.`],aciklama:`Sunucu, istemciden yalnız neyin istendiğini öğrenir. Fiyat, yetki ve sınır gibi kararların kaynağı sunucudaki veridir.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Öğeler panelinde bir başlığın metnini değiştirdin. Sayfayı yenileyince ne olur?`,secenekler:[{metin:`Değişiklik sunucuya kaydedilmiştir`,aciklama:`Panel yalnız kendi tarayıcındaki DOM'u değiştirir.`},{metin:`Eski metin geri gelir`,dogru:!0,aciklama:`Tarayıcı HTML'yi yeniden alır ve DOM'u baştan kurar.`},{metin:`Bütün ziyaretçiler yeni metni görür`,aciklama:`Başkasının tarayıcısına erişimin yoktur.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:"Nesne dizisini konsolda tablo olarak yazdıran `console` yönteminin adı nedir?",cevaplar:[`table`,`console.table`,`console.table()`,`table()`],aciklama:`Çok alanlı kayıtları karşılaştırmayı kolaylaştırır.`},{id:`s3`,zorluk:`orta`,tur:`log`,soru:`Ağ panelinde aşağıdaki kayıtlar var. Sayfa ürünleri neden gösteremiyor?`,metin:`Yöntem  Yol               Durum  Tür       Boyut   Süre
GET     /                 200    document  4.1 kB  80 ms
GET     /uygulama.js      200    script    22 kB   65 ms
GET     /api/urunler      401    fetch     48 B    31 ms
GET     /logo.svg         304    svg       0 B     12 ms`,secenekler:[{metin:`logo.svg alınamamış`,aciklama:`304, tarayıcının elindeki kopyanın güncel olduğunu söyler. Hata değildir.`},{metin:`uygulama.js çok yavaş yüklendiği için kod çalışmamış`,aciklama:`65 ms olağandır ve istek 200 ile bitmiş.`},{metin:`Ürün isteği kimlik doğrulaması istemiş`,dogru:!0,aciklama:`401, geçerli bir oturum gerektiğini söyler. Çerezin gönderilip gönderilmediğine bak.`}]},{id:`s4`,zorluk:`orta`,tur:`kod`,soru:`Ağ kayıtlarını özetle.`,dil:`js`,yonerge:"`ozetle(kayitlar)` işlevi `{ hatali, enYavas }` döndürsün. `hatali`: durum kodu 400 ve üstü olan kayıtların yolları (kayıttaki sırayla). `enYavas`: süresi en uzun kaydın yolu; liste boşsa `null`.",kurulum:`const kayitlar = [
  { yol: '/', durum: 200, ms: 80 },
  { yol: '/api/urunler', durum: 500, ms: 31 },
  { yol: '/kapak.jpg', durum: 200, ms: 940 },
  { yol: '/eski.css', durum: 404, ms: 12 },
];`,baslangic:`function ozetle(kayitlar) {
  return { hatali: kayitlar.filter((k) => k.durum !== 200), enYavas: kayitlar[0].yol };
}

console.log(ozetle(kayitlar));`,cozum:`function ozetle(kayitlar) {
  const hatali = kayitlar.filter((k) => k.durum >= 400).map((k) => k.yol);
  const enYavas = kayitlar.length ? kayitlar.reduce((a, b) => (b.ms > a.ms ? b : a)).yol : null;
  return { hatali, enYavas };
}

console.log(ozetle(kayitlar));`,sinama:`const s = ozetle(kayitlar);
bekle(JSON.stringify(s.hatali) === '["/api/urunler","/eski.css"]', 'hatali yalnız 400 ve üstü yolları içermeli.');
bekle(s.enYavas === '/kapak.jpg', 'En yavaş kayıt /kapak.jpg.');
let b;
try { b = ozetle([]); } catch { throw new Error('Boş listede hata fırlatmamalı.'); }
bekle(b.enYavas === null && b.hatali.length === 0, 'Boş listede enYavas null olmalı.');
bekle(ozetle([{ yol: '/a', durum: 304, ms: 1 }]).hatali.length === 0, '304 hata değildir.');`,ipuclari:["Önce `filter`, sonra yalnız yolları almak için `map`.","En büyüğü bulmak için `reduce((a, b) => (b.ms > a.ms ? b : a))`. Başlangıç değeri verilmezse boş dizide hata alırsın, onu ayrıca ele al."],aciklama:`304 ve yönlendirmeler hata değildir; 400'lü kodlar isteği, 500'lü kodlar sunucuyu işaret eder.`},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:`Destek ekibi sorunlu oturumun HAR dosyasını istiyor. Göndermeden önce ne yaparsın?`,secenekler:[{metin:`Dosyayı olduğu gibi gönderirim, yalnız süreleri içerir`,aciklama:`HAR istek ve yanıtların ayrıntısını tutar; süreler yalnız bir bölümüdür.`},{metin:`Çerez, belirteç ve kişisel veriyi ayıklarım, sonra oturumu kapatırım`,dogru:!0,aciklama:`Dosyada oturum çerezi kaldıysa onu alan kişi senin yerine istek gönderebilir. Oturumu kapatmak, sunucu onu geçersiz kılıyorsa riski azaltır.`},{metin:`Uzantısını değiştiririm`,aciklama:`Uzantı içeriği gizlemez.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:'Yönetici düğmesi olağan kullanıcıda `disabled` geliyor. Bir ekip arkadaşın "düğme kapalı, sunucuya denetim eklemeye gerek yok" diyor. Doğru değerlendirme hangisi?',secenekler:[{metin:`Yanlış; niteliği silen veya isteği elle gönderen biri işlemi başlatabilir`,dogru:!0,aciklama:"`disabled` kullanım kolaylığıdır. Yetkiyi her istekte sunucu denetler."},{metin:"Doğru; tarayıcı `disabled` niteliğinin sonradan silinmesine izin vermez",aciklama:`Öğeler panelinden birkaç saniyede silinir.`},{metin:`Düğmeyi CSS ile gizlemek yeterli olur`,aciklama:`Gizlenen düğme HTML'de durur, isteğin adresi de kodda okunur.`}]}],h=[{on:`Kod hatası için ilk panel?`,arka:`Konsol. İletinin yanındaki dosya adı ve satır numarasına tıkla.`},{on:`Ağ panelinde istek görünmüyorsa?`,arka:`Araçlar istekten sonra açılmış veya süzgeç açık olabilir. Süzgeci temizle, araçlar açıkken işlemi yinele.`},{on:`Koşullu kesme noktası ne işe yarar?`,arka:`Yalnız yazdığın koşul doğruyken durur; uzun döngüde aradığın adıma götürür.`},{on:`HAR dosyası neden hassastır?`,arka:`Çerez, belirteç, form verisi ve yanıt gövdesi içerebilir.`},{on:`Konsola tanımadığın kodu neden yapıştırmazsın?`,arka:`Kod, açık sayfada senin oturumunla çalışır. Bu yönteme self-XSS denir.`}],g=[{terim:`Geliştirici araçları`,en:`developer tools (DevTools)`,tanim:`Tarayıcının sayfayı inceleme ve hata ayıklama panelleri.`},{terim:`Kesme noktası`,en:`breakpoint`,tanim:`Kodun durup durumunun incelenebildiği işaretli satır.`},{terim:`Yük`,en:`payload`,tanim:`İsteğin gövdesinde veya sorgusunda gönderilen veri.`},{terim:`HAR`,en:`HTTP Archive`,tanim:`Ağ panelindeki kayıtların dışa aktarıldığı JSON tabanlı dosya biçimi.`}],_=[{ad:`Chrome DevTools belgeleri`,url:`https://developer.chrome.com/docs/devtools`},{ad:`Chrome DevTools: Ağ etkinliğini inceleme`,url:`https://developer.chrome.com/docs/devtools/network`},{ad:`Chrome DevTools: Ağ paneli özellikleri ve HAR`,url:`https://developer.chrome.com/docs/devtools/network/reference`},{ad:`Chrome DevTools: Android cihazı uzaktan inceleme`,url:`https://developer.chrome.com/docs/devtools/remote-debugging`},{ad:`Firefox DevTools kullanıcı belgeleri`,url:`https://source.firefox.dev/docs/devtools-user/`},{ad:`MDN: Tarayıcı geliştirici araçları nedir`,url:`https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools`},{ad:`OWASP Input Validation Cheat Sheet`,url:`https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html`}],v={Sezgi:`Arabanın kaputunu açtığını düşün. Dışarıdan yalnız "çalışmıyor" görünür. Kaputun altında ise yağ çubuğu, akü ve kayışlar vardır. Usta rastgele parça sökmez. Önce belirtiyi dinler, sonra ona uygun yere bakar: ışık yanmıyorsa aküye, su kaynatıyorsa radyatöre.

Geliştirici araçları sayfanın kaputudur. Her panel başka bir soruyu yanıtlar. "Neden kırmızı değil?" sorusu Öğeler paneline, "Neden veri gelmiyor?" sorusu Ağ paneline gider.

Kaput bir şey daha öğretir: Arabanın sahibi motora her zaman ulaşabilir. Sayfan da ziyaretçinin bilgisayarında çalışır. Kaputu o da açabilir, bir kabloyu o da çekebilir.

Benzetmenin sınırı: Arabada çıkardığın parça çıkmış kalır. Burada yaptığın değişiklikler sayfayı yenileyince çoğunlukla kaybolur ve başka kimseyi etkilemez.`,"Teknik anlatım":`### Açmak

Masaüstü tarayıcıların çoğunda F12 veya sağ tıklayıp "İncele" araçları açar. Telefon tarayıcılarında bu paneller genellikle yoktur; Android'deki Chrome, USB ile bağlı bir bilgisayardan incelenebilir. Panel adları tarayıcıya ve dile göre değişir.

### Hangi soru, hangi panel

| Soru | Panel (Chrome / Firefox) |
|---|---|
| Bu boşluk nereden geliyor? | Elements / Inspector |
| Kodum hata mı verdi? | Console |
| İstek gitti mi, ne döndü? | Network |
| Bu satırda değişkenin değeri ne? | Sources / Debugger |
| Çerezde ve yerel depoda ne var? | Application / Storage |
| Sayfa neden takılıyor? | Performance |

### Öğeler

Panel **DOM'u** gösterir, sunucudan gelen dosyayı değil. JavaScript bir öğe eklediyse burada görürsün. "Kaynağı görüntüle" ise ilk gelen HTML'dir. İkisi arasındaki fark, öğeyi kimin eklediğini anlatır.

Yandaki stil bölümünde ezilen kuralların üstü çizilidir. Kutu modeli çizimi iç ve dış boşluğu sayıyla verir. Erişilebilirlik bölümünde öğenin adı ve rolü bulunur. Adı boş bir düğme görürsen etiket eksiktir.

### Konsol

Hata iletisinin sağındaki dosya ve satır seni koda götürür. Yalnız sonuncuya değil **ilk** hataya bak; sonrakiler çoğu zaman onun sonucudur. \`console.log\` yanında \`console.table\` dizileri tablo, \`console.error\` iletileri hata olarak gösterir.

Konsolda çalıştırdığın kod açık sayfanın yetkisiyle çalışır. Birinin "şunu yapıştır, ödül kazan" dediği kodu yapıştırma. Saldırgana oturumunu kendi elinle vermiş olursun.

### Ağ

Önce araçları aç, sonra işlemi yinele; istekler yalnız araçlar açıkken kaydedilir. Bir isteğe tıklayınca şunları görürsün:

- **Headers:** yöntem, adres, durum kodu, istek ve yanıt başlıkları
- **Payload:** gönderdiğin veri
- **Response:** gelen gövde
- **Timing:** zamanın nerede geçtiği. Uzun ilk bayt süresi sunucuda veya yolda, uzun indirme süresi boyutta beklemeyi gösterir.

Yönlendirmeden sonra kayıtların silinmemesi için "Preserve log" seçeneği vardır. Hız kısıtlama ile yavaş bağlantıyı taklit edebilirsin.

### Kesme noktası

\`console.log\` ekleyip silmek yerine kodu durdurabilirsin. Kaynaklar panelinde satır numarasına tıkla, işlemi yinele. Kod orada durur ve o andaki bütün değişkenleri görürsün. Sonra satır satır ilerle. Varsayımını sına: "Burada \`adet\` sayı olmalı." Panel \`"2 "\` gösteriyorsa neden bulunmuştur.

### Uygulama

Çerezler, \`localStorage\` ve önbellek burada durur. \`HttpOnly\` işaretli bir çerezi sayfadaki JavaScript okuyamaz, ama panelde görünür. Bu, cihazın başındaki kişinin zaten her şeye ulaştığını hatırlatır.`,Örnekler:`Panelin yaptığı işi kodla yap: kayıtlardan sorunlu isteği ayıkla.

\`\`\`js calistir
const kayitlar = [
  { yontem: 'GET', yol: '/', durum: 200, ilkBayt: 60, indirme: 20 },
  { yontem: 'GET', yol: '/kapak.jpg', durum: 200, ilkBayt: 40, indirme: 900 },
  { yontem: 'GET', yol: '/api/rapor', durum: 200, ilkBayt: 1800, indirme: 5 },
  { yontem: 'POST', yol: '/api/siparis', durum: 422, ilkBayt: 35, indirme: 1 },
];

for (const k of kayitlar) {
  const neden =
    k.durum >= 500 ? 'sunucu hatası'
    : k.durum >= 400 ? 'istek kabul edilmedi, yüke bak'
    : k.ilkBayt > 1000 ? 'yanıt geç başladı'
    : k.indirme > 500 ? 'dosya büyük olabilir'
    : 'olağan';
  console.log(\`\${k.yontem} \${k.yol} \${k.durum}: \${neden}\`);
}
\`\`\`
\`\`\`cikti
GET / 200: olağan
GET /kapak.jpg 200: dosya büyük olabilir
GET /api/rapor 200: yanıt geç başladı
POST /api/siparis 422: istek kabul edilmedi, yüke bak
\`\`\`

**Satır satır**

- Her kayıt, paneldeki bir satırın sade hâlidir. Süreler milisaniyedir.
- Önce durum koduna bakılır. Hatalı istekte sürenin önemi ikincildir.
- \`ilkBayt\` ile \`indirme\` ayrıldığı için iki yavaş isteğin nedeni farklı çıkar. Resmi küçültmek raporu hızlandırmaz.
- Eşikler (1000 ve 500) bu örnek içindir, evrensel değildir.

İkinci örnek, tarayıcıdaki denetimin neden atlanabildiğini tek dosyada gösterir. Üç istek de aynı sunucu işlevine gidiyor.

\`\`\`js calistir
const formDenetimi = (v) => v.not >= 0 && v.not <= 100;
const sunucu = (v) => (Number.isInteger(v.not) && v.not >= 0 && v.not <= 100 ? 'kaydedildi' : 'geri çevrildi');

const formdanGonder = (v) => (formDenetimi(v) ? sunucu(v) : 'form durdurdu');
const elleGonder = (v) => sunucu(v);

console.log('form, 85  :', formdanGonder({ not: 85 }));
console.log('form, 850 :', formdanGonder({ not: 850 }));
console.log('elle, 850 :', elleGonder({ not: 850 }));
\`\`\`
\`\`\`cikti
form, 85  : kaydedildi
form, 850 : form durdurdu
elle, 850 : geri çevrildi
\`\`\`

**Satır satır**

- \`formDenetimi\` sayfada çalışır. Kişiye hemen yanıt verdiği için yararlıdır.
- \`elleGonder\` formu hiç kullanmaz. Ağ panelindeki isteği kopyalayıp değiştiren biri bunu yapmış olur.
- Üçüncü satırı durduran tek şey sunucudaki denetimdir. O olmasaydı 850 kaydedilirdi.
- İki denetim birbirinin yerine geçmez: biri kolaylık, öteki güvencedir.`,"Sık yapılan hatalar":`- **Araçları sorundan sonra açmak.** İstek kaydedilmemiştir. Düzeltme: Aç, sonra işlemi yinele.
- **Panelde düzeltip dosyayı unutmak.** Yenileyince kaybolur. Düzeltme: Denemeyi panelde yap, değişikliği kaynağa taşı.
- **Eski dosyaya bakmak.** Önbellek eski kodu verebilir. Düzeltme: Araçlar açıkken "Disable cache" seçeneğini kullan.
- **HAR dosyasını olduğu gibi paylaşmak.** Oturum çerezi içerebilir. Güncel Chrome çerez ve \`Authorization\` başlıklarını varsayılan olarak ayıklar, ama form verisi ve yanıt gövdesi yine kişisel bilgi taşıyabilir. Düzeltme: Gizli değerleri ayıkla, oturumu kapat.
- **\`debugger\` satırını kodda bırakmak.** Araçları açan ziyaretçide sayfa durur. Düzeltme: Yayından önce ara ve sil.`,"Güvenlik döngüsü":`### Neden

Geliştirici formu doldurarak dener ve formun durdurduğu her şeyin durdurulduğunu varsayar. Oysa tarayıcıdaki HTML, JavaScript ve istekler kullanıcının elindedir. \`disabled\`, \`maxlength\`, gizli \`input\` ve fiyat hesaplayan betik değiştirilebilir. Sunucu gelen değere güvenirse yetki, fiyat veya sınır atlanır.

### Tespit

Kendi uygulamanda, kendi test ortamında dene. Öğeler panelinden bir sınırı kaldır ve formu gönder. Ağ panelinde sunucunun ne yanıt verdiğine bak. 2xx dönüyorsa sunucu denetimi eksiktir. Günlükte ise formun izin vermeyeceği değerlerin (eksi adet, listede olmayan ürün) görülmesi bir işarettir. Başkasının sitesinde böyle deneme yapma; yetki gerekir.

### Düzeltme

Kuralı sunucuda yeniden uygula. Fiyatı, rolü ve indirim oranını istekten değil, sunucudaki veriden al. Geçersiz istekte açık ama ayrıntısız bir hata döndür. Sonra aynı denemeyi yinele ve geri çevrildiğini gör. Olağan siparişin çalıştığını da denetle.

### Önleme

Her uç için "form olmadan gelen istek" sınaması yaz. Sayfaya gizli anahtar, iç adres veya kullanıcının görmemesi gereken kayıt gönderme; "ekranda göstermiyoruz" bir koruma değildir. Doğrulama kurallarını tek yerde tanımlayıp hem formda hem sunucuda kullanmak ikisinin ayrışmasını önler.`,Özet:`- Soruyu belirle, sonra paneli seç: görünüm Öğeler, hata Konsol, veri Ağ, değişken Kaynaklar.
- Ağ kaydı geliştirici araçları açıkken tutulur; durum kodu, yük ve yanıta sırayla bak.
- Kesme noktası varsayımını o anki değerle sınar.
- Paneldeki değişiklik yalnız senin tarayıcındadır ve yenileyince gider.
- Kullanıcı tarayıcıdaki her şeyi değiştirebilir; kararı sunucu verir.`},y={id:e,baslik:t,sure:40,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};