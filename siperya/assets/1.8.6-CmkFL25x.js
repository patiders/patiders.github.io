var e=`1.8.6`,t=`Eşzamansız kod ve fetch`,n=50,r=[`1.8.5`,`0.4.3`],i=[`Bir promise'in bekliyor, yerine geldi ve reddedildi durumlarını ayırabilirsin`,`async ve await ile sıralı ve birlikte çalışan istekler yazabilirsin`,`fetch yanıtında durum kodunu denetleyip hatayı kullanıcıya anlaşılır biçimde aktarabilirsin`,`Yükleniyor, hata ve boş sonuç durumlarını ayrı ayrı ele alabilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-G`,l=`ajan-inceleyici-8`,u=`2026-12-23`,d={tur:`akis`,baslik:`Bir fetch isteğinin yolu`,adimlar:[{baslik:`İste`,metin:`fetch hemen bir promise döndürür. Sayfa donmaz, başka olaylar işlenir.`,kod:`const y = await fetch('/api/urunler')`},{baslik:`Başlıklar geldi`,metin:`Promise yerine gelir. Durum 404 veya 500 olsa bile hata fırlatılmaz.`,kod:`y.status, y.ok`},{baslik:`Denetle`,metin:`ok yalnız 200-299 aralığında doğrudur. Değilse hatayı kendin üret.`,kod:`if (!y.ok) throw new Error(...)`},{baslik:`Gövdeyi oku`,metin:`Gövde ayrıca beklenir. JSON bozuksa burada hata alırsın.`,kod:`const veri = await y.json()`},{baslik:`Göster`,metin:`Liste boş olabilir. Bu bir hata değil, ayrı bir durumdur.`,kod:`veri.length === 0`}]},f=[{yonerge:"İçinde `await` kullanılacak bir işlevin başına hangi sözcük yazılır?",ipucu:`Eşzamansız sözcüğünün İngilizcesinin kısaltması.`,cevaplar:[`async`],aciklama:"`async` işlev her zaman bir promise döndürür; `return 5` bile 5 değerine ulaşan bir promise olur."},{yonerge:"Sunucu 404 yanıtı verdi. `fetch` promise'i reddedilir mi? (evet/hayır)",ipucu:`Yanıt geldi mi, gelmedi mi?`,cevaplar:[`hayır`,`reddedilmez`,`hayır, reddedilmez`],aciklama:`Yanıt alındığı için promise yerine gelir. Reddedilme, ağ hatası gibi yanıtın hiç alınamadığı durumlardadır.`},{yonerge:"`y` yanıtının başarılı aralıkta (200-299) olup olmadığını veren özelliği yaz.",ipucu:`İki harfli bir özellik.`,cevaplar:[`y.ok`,`ok`,`.ok`],aciklama:`Durum kodunu tek tek saymaktan kısadır.`},{yonerge:"Birbirine bağlı olmayan iki isteği birlikte başlatıp ikisini de bekleyen çağrı hangisidir? (`Promise.` ile başla)",ipucu:`"Hepsi" anlamına gelen sözcük.`,cevaplar:[`Promise.all`,`Promise.all()`,`Promise.all([])`,`Promise.allSettled`,`Promise.allSettled()`],aciklama:"`all` biri reddedilirse hemen reddedilir. `allSettled` hepsinin sonucunu, başarılı ya da başarısız, tek tek verir."}],p={dil:`js`,yonerge:"`urunleriGetir(getir)` işlevini yaz. `getir`, `fetch` gibi davranan bir işlevdir; `/api/urunler` adresini iste. Sonuç her zaman bir nesne olsun: başarılı ve doluysa `{ durum: 'hazir', urunler }`, liste boşsa `{ durum: 'bos' }`, durum kodu başarısızsa veya istek hiç tamamlanamadıysa `{ durum: 'hata' }`. İşlev dışarıya hata fırlatmasın.",kurulum:`// fetch taklidi: ağa çıkmaz, bellekteki yanıtı verir.
const yanit = (govde, status = 200) => async () => new Response(JSON.stringify(govde), { status });
const kopuk = async () => { throw new TypeError('ağ yok'); };`,baslangic:`async function urunleriGetir(getir) {
  const y = await getir('/api/urunler');
  return { durum: 'hazir', urunler: await y.json() };
}

console.log(await urunleriGetir(yanit([{ ad: 'kalem' }])));
console.log(await urunleriGetir(yanit({ hata: 'bakım' }, 503)));`,cozum:`async function urunleriGetir(getir) {
  try {
    const y = await getir('/api/urunler');
    if (!y.ok) return { durum: 'hata' };
    const urunler = await y.json();
    return urunler.length === 0 ? { durum: 'bos' } : { durum: 'hazir', urunler };
  } catch {
    return { durum: 'hata' };
  }
}

console.log(await urunleriGetir(yanit([{ ad: 'kalem' }])));
console.log(await urunleriGetir(yanit({ hata: 'bakım' }, 503)));`,sinama:`const dene = async (g) => { try { return await urunleriGetir(g); } catch { throw new Error('İşlev dışarıya hata fırlattı.'); } };
const a = await dene(yanit([{ ad: 'kalem' }]));
bekle(a.durum === 'hazir' && a.urunler[0].ad === 'kalem', 'Dolu liste hazir durumunu vermeli.');
bekle((await dene(yanit([]))).durum === 'bos', 'Boş liste bos durumunu vermeli.');
bekle((await dene(yanit([{ ad: 'x' }], 500))).durum === 'hata', '500 yanıtı hata sayılmalı.');
bekle((await dene(kopuk)).durum === 'hata', 'Ağ hatası yakalanmalı.');
bekle((await dene(async () => new Response('<h1>x</h1>'))).durum === 'hata', 'JSON olmayan gövde hata sayılmalı.');
let adres = '';
await dene(async (u) => { adres = u; return new Response('[]'); });
bekle(adres === '/api/urunler', 'İstenen adres /api/urunler olmalı.');`,ipuclari:["`fetch` 503 için hata fırlatmaz. `y.ok` değerini gövdeyi okumadan önce denetle.","Hem isteği hem `y.json()` çağrısını aynı `try` bloğuna al.","`return` ile `await y.json()` çağrısını ayır; önce sonucu değişkene al, sonra uzunluğuna bak."],aciklama:`Üç sonuç da kullanıcıya farklı bir şey söyler. "Ürün yok" ile "ürünler alınamadı" aynı ekrana düşerse kişi yanlış karar verir.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:"`await` bir promise beklerken sayfanın geri kalanı ne yapar?",secenekler:[{metin:`Donar; yanıt gelene kadar hiçbir tıklama işlenmez`,aciklama:"Bu, uzun süren eşzamanlı bir hesapta olur. `await` işlevi durdurur, sayfayı değil."},{metin:`Tıklama ve çizim gibi işleri sürdürür`,dogru:!0,aciklama:`Yalnız o async işlev bekler. Olay döngüsü başka işlere geçer.`},{metin:`Yeni bir sekmede çalışır`,aciklama:`Yeni sekme veya iş parçacığı açılmaz.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:"Bir `Response` nesnesinin gövdesini JSON olarak çözen yöntemin adı nedir?",cevaplar:[`json`,`json()`,`.json()`,`y.json()`],aciklama:"Bu yöntem de promise döndürür, yani `await` ister."},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:"Ekranda ürün adı yerine `undefined` görünüyor. Neden?",metin:`async function getir() {
  const y = await fetch('/api/urun/7');
  const urun = y.json();
  return urun.ad;
}`,secenekler:[{metin:"`y.json()` önünde `await` yok",dogru:!0,aciklama:"`urun` nesne değil promise olur; promise üzerinde `ad` alanı yoktur."},{metin:"`fetch` için `method: 'GET'` yazılmamış",aciklama:`GET varsayılandır.`},{metin:"`async` işlevler değer döndüremez",aciklama:"Döndürür; çağıran `await` ile alır."}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:`Profil ve bildirimler birbirinden bağımsız iki istek. Her biri yaklaşık bir saniye sürüyor. En kısa bekleme hangisiyle olur?`,secenekler:[{metin:"`await profil(); await bildirim();`",aciklama:`İkinci istek birincisi bitince başlar, toplam yaklaşık iki saniye sürer.`},{metin:"`for` döngüsünde iki isteği sırayla başlatıp beklemek",aciklama:`Bu da sıralı çalışır.`},{metin:"`await Promise.all([profil(), bildirim()])`",dogru:!0,aciklama:`İki istek de başlar, en uzun süreni kadar beklenir.`}]},{id:`s5`,zorluk:`orta`,tur:`kod`,soru:`Yeniden deneyen bir işlev yaz.`,dil:`js`,yonerge:"`dene(is, hak)` işlevi `is()` çağrısını bekler ve sonucunu döndürür. `is` hata fırlatırsa en çok `hak` kez dener. Hepsi başarısızsa **son** hatayı fırlatır. Başarılı olunca yeniden çağırmaz.",kurulum:`const bozukSonra = (kac) => {
  let n = 0;
  const is = async () => { n++; if (n <= kac) throw new Error('deneme ' + n); return 'tamam ' + n; };
  is.sayi = () => n;
  return is;
};`,baslangic:`async function dene(is, hak) {
  return await is();
}

console.log(await dene(bozukSonra(0), 3));`,cozum:`async function dene(is, hak) {
  let son;
  for (let i = 0; i < hak; i++) {
    try {
      return await is();
    } catch (hata) {
      son = hata;
    }
  }
  throw son;
}

console.log(await dene(bozukSonra(0), 3));`,sinama:`const a = bozukSonra(2);
let s = '';
try { s = await dene(a, 3); } catch { throw new Error('Üçüncü denemede başarılı olmalıydı.'); }
bekle(s === 'tamam 3' && a.sayi() === 3, 'İki hatadan sonra üçüncü deneme sonucu dönmeli.');
const b = bozukSonra(9);
let ileti = '';
try { await dene(b, 3); } catch (e) { ileti = e.message; }
bekle(ileti === 'deneme 3' && b.sayi() === 3, 'Haklar bitince son hata fırlatılmalı ve en çok 3 kez denenmeli.');
const c = bozukSonra(0);
await dene(c, 3);
bekle(c.sayi() === 1, 'Başarılı olunca yeniden çağrılmamalı.');`,ipuclari:["`for` döngüsünün içinde `try` ve `catch` kullan. Başarılı `return` döngüyü bitirir.","`return is()` yazarsan hata `catch` bloğuna düşmez. `return await is()` gerekir."],aciklama:"`try` içinde promise'i `await` olmadan döndürürsen yürütme bloktan çıkar. Sonradan gelen reddedilmeyi `catch` göremez. Gerçek kodda denemeler arasına artan bir bekleme koy ve yalnız yinelenmesi güvenli istekleri yinele."},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:"Kullanıcı arama kutusuna önce `ka`, sonra `kalem` yazdı. `ka` isteğinin yanıtı daha geç geldi ve ekranda onun sonuçları kaldı. En uygun çözüm?",secenekler:[{metin:`Her yanıtın önüne sabit iki saniye beklemek`,aciklama:`Sıra yine karışabilir, üstelik her arama yavaşlar.`},{metin:"Yeni istekte öncekini `AbortController` ile iptal etmek",dogru:!0,aciklama:`Eski istek AbortError ile sonlanır ve ekranı değiştiremez. Bu hatayı kullanıcıya gösterme.`},{metin:"`Promise.all` ile bütün aramaları birlikte beklemek",aciklama:`Bütün yanıtlar gelir ama hangisinin güncel olduğu sorusu sürer.`}]}],h=[{on:`Promise'in üç durumu?`,arka:`Bekliyor (pending), yerine geldi (fulfilled), reddedildi (rejected). Son ikisinden sonra değişmez.`},{on:"`fetch` ne zaman reddedilir?",arka:`Yanıt alınamadığında: ağ hatası, CORS engeli, iptal. 404 ve 500 için reddedilmez.`},{on:"`y.ok` ne demektir?",arka:`Durum kodu 200-299 aralığında.`},{on:`CORS neyi denetler?`,arka:`Başka kökenden gelen yanıtı sayfadaki kodun okuyup okuyamayacağını. Sunucunun kimlik denetiminin yerini tutmaz.`},{on:`Her veri ekranının dört durumu?`,arka:`Yükleniyor, hazır, boş, hata.`}],g=[{terim:`Eşzamansız`,en:`asynchronous`,tanim:`Sonucu sonra gelecek işi başlatıp bu sırada başka işlere devam edebilen çalışma biçimi.`},{terim:`Söz nesnesi`,en:`promise`,tanim:`İleride belli olacak bir sonucu veya hatayı temsil eden nesne.`},{terim:`Olay döngüsü`,en:`event loop`,tanim:`Bekleyen işleri sırayla alıp çalıştıran düzenek.`},{terim:`Köken`,en:`origin`,tanim:`Şema, makine adı ve kapı üçlüsü.`}],_=[{ad:`MDN: Using the Fetch API`,url:`https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch`},{ad:`MDN: Using promises`,url:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises`},{ad:`MDN: AbortSignal.timeout()`,url:`https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal/timeout_static`},{ad:`MDN: CORS`,url:`https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS`},{ad:`WHATWG: Fetch Standard`,url:`https://fetch.spec.whatwg.org/`}],v={Sezgi:`Kalabalık bir çay bahçesinde tezgâhta sipariş veriyorsun. Görevli sana titreşimli bir çağrı aleti uzatıyor. Çayın henüz elinde değil ama alet, ileride gelecek çayın **sözüdür**. Tezgâhın önünde dikilmezsin. Masana oturur, sohbet edersin. Alet titreyince gidip alırsın. Ya çayın hazırdır ya da "kalmadı" derler.

JavaScript ağ isteğini böyle yapar. \`fetch\` sana hemen çağrı aletini verir. Adı promise'tir. Yanıt gelene kadar sayfa tıklamaları işlemeyi sürdürür.

Dikkat edilecek bir nokta var. Alet titredi diye çay doğru gelmiş sayılmaz. Tepside "bu ürün kalmadı" yazan bir kâğıt da olabilir. Aletin titremesi yalnız **yanıt geldi** demektir. İçine bakman gerekir.

Benzetmenin sınırı: Çay bahçesinde sipariş kaybolursa gidip sorarsın. Kodda bekleme süresini ve iptali sen yazmazsan kişi ekranda dönen bir simgeye uzun süre bakabilir.`,"Teknik anlatım":`### Neden beklemiyoruz

Sayfadaki JavaScript tek bir ana iş parçacığında çalışır. Bir kod uzun süre dönerse tıklama ve çizim durur. Ağ yanıtı ise milisaniyeler de sürebilir, saniyeler de. Bu yüzden tarayıcı isteği arka planda yürütür ve sonucu **olay döngüsüne** bırakır. Döngü, elindeki iş bitince sıradakini alır.

### Promise ve await

Promise üç durumdan birindedir: bekliyor, yerine geldi, reddedildi. Sonucu almanın okunaklı yolu \`await\`tir:

\`\`\`
1  async function adGetir() {
2    const y = await fetch('/api/ben');
3    const ben = await y.json();
4    return ben.ad;
5  }
\`\`\`

- **1:** \`await\` kullanmak için işlev \`async\` olmalı.
- **2:** Yanıtın başlıkları gelene kadar **bu işlev** bekler.
- **3:** Gövdenin okunması ayrı bir beklemedir.
- **4:** Çağıran taraf da sonucu \`await adGetir()\` ile alır.

Reddedilen promise, \`await\` satırında hata fırlatır. Bu yüzden bildiğin \`try\` ve \`catch\` burada da çalışır.

### Sıralı mı, birlikte mi

İkinci iş birincinin sonucuna bağlıysa sırayla bekle. Bağlı değilse \`Promise.all([a(), b()])\` ile birlikte başlat. Biri reddedilirse \`all\` hemen reddedilir. Parçalardan biri bozulduğunda ötekini yine göstermek istiyorsan \`Promise.allSettled\` kullan.

### fetch ve durum kodu

En çok atlanan kural: \`fetch\`, 404 ve 500 yanıtlarında hata fırlatmaz. Sunucudan yanıt gelmiştir ve ona göre iş tamamdır. Başarıyı sen denetlersin:

\`\`\`
if (!y.ok) throw new Error(\`Sunucu \${y.status} yanıtı verdi\`);
\`\`\`

Veri gönderirken yöntem, başlık ve gövde verirsin:

\`\`\`
await fetch('/api/yorum', {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ metin }),
});
\`\`\`

\`JSON.stringify\` nesneyi metne çevirir. Gövdeye nesneyi doğrudan verirsen \`[object Object]\` yazısı gider.

Adrese kullanıcı metni koyarken elle birleştirme. \`new URLSearchParams({ q: aranan })\` özel karakterleri kodlar. Parola ve belirteç gibi gizli değerleri adrese yazma; adresler geçmişte ve sunucu günlüğünde kalır.

### Süre sınırı ve iptal

\`\`\`
const y = await fetch('/api/rapor', { signal: AbortSignal.timeout(8000) });
\`\`\`

Sekiz saniyede tamamlanmazsa promise reddedilir. Bir POST isteğinin süresi dolduysa sunucunun işi yapıp yapmadığını bilemezsin. Körlemesine yinelemek siparişi iki kez oluşturabilir.

### Aynı köken ve CORS

Şema, makine adı ve kapı birlikte **kökeni** belirler. Sayfandaki kod, başka bir kökenden gelen yanıtı ancak o sunucu izin veren başlıklar gönderirse okuyabilir. Bu düzenin adı CORS'tur. Yöntem GET, HEAD veya POST dışındaysa, \`Authorization\` gibi özel bir başlık ekliyorsan veya içerik türü \`application/json\` ise tarayıcı önce bir OPTIONS isteğiyle izin sorar.

CORS bir tarayıcı kuralıdır. Tarayıcı dışındaki araçları bağlamaz. Sunucun yetkiyi her istekte kendisi denetlemelidir.

### Dört ekran durumu

Veri gösteren her bölüm için dört durum düşün: yükleniyor, hazır, boş, hata. Hata iletisinde kişiye ne yapabileceğini söyle: "Liste alınamadı. Yeniden dene." Teknik ayrıntıyı kişiye değil, günlüğe yaz.`,Örnekler:`Örneklerde ağ yok. \`sahteFetch\` bellekteki yanıtı gerçek bir \`Response\` nesnesi olarak veriyor.

\`\`\`js calistir
const sahteFetch = async (yol) =>
  yol === '/api/ben'
    ? new Response('{"ad":"Ada"}', { status: 200 })
    : new Response('{"hata":"yok"}', { status: 404 });

async function getir(yol) {
  const y = await sahteFetch(yol);
  console.log(yol, y.status, 'ok:', y.ok);
  if (!y.ok) throw new Error(\`Sunucu \${y.status} yanıtı verdi\`);
  return y.json();
}

console.log((await getir('/api/ben')).ad);
try {
  await getir('/api/silinmis');
} catch (hata) {
  console.log('Yakalandı:', hata.message);
}
\`\`\`
\`\`\`cikti
/api/ben 200 ok: true
Ada
/api/silinmis 404 ok: false
Yakalandı: Sunucu 404 yanıtı verdi
\`\`\`

**Satır satır**

- \`sahteFetch\` gerçek \`fetch\` gibi promise döndürür. 404 için hata fırlatmaz.
- \`getir\` içindeki \`if (!y.ok)\` satırı olmasaydı \`{"hata":"yok"}\` gövdesi başarılı veri gibi dönerdi.
- \`throw\` promise'i reddeder. Çağıran \`await\` satırında hatayı \`catch\` ile alır.
- \`return y.json()\` bir promise verir. \`async\` işlev onu kendiliğinden bekleyip sonucu aktarır.

Şimdi işlerin hangi sırayla çalıştığına bak.

\`\`\`js calistir
const bekle_ms = (ms, ad) => new Promise((tamam) => setTimeout(() => { console.log('bitti', ad); tamam(ad); }, ms));

const is = bekle_ms(30, 'yavaş');
console.log('istek başladı, kod sürüyor');
await is;

console.log(await Promise.all([bekle_ms(60, 'A'), bekle_ms(10, 'B')]));

const s = await Promise.allSettled([Promise.resolve(1), Promise.reject(new Error('koptu'))]);
console.log(s.map((x) => x.status));
\`\`\`
\`\`\`cikti
istek başladı, kod sürüyor
bitti yavaş
bitti B
bitti A
["A","B"]
["fulfilled","rejected"]
\`\`\`

**Satır satır**

- \`bekle_ms\` verilen süre sonra yerine gelen bir promise kurar. Ağ gecikmesini taklit eder.
- "kod sürüyor" satırı "bitti yavaş" satırından önce yazılır. İş başlatılmış ama beklenmemiştir.
- \`B\` daha kısa sürdüğü için önce biter. \`Promise.all\` ise sonuçları bitiş sırasıyla değil, **verdiğin sırayla** döndürür.
- \`allSettled\` bir reddedilme yüzünden bütün sonucu kaybetmez; her birinin durumunu bildirir.`,"Sık yapılan hatalar":"- **`await` yazmayı unutmak.** Elinde veri yerine promise olur, alanlar `undefined` görünür. Düzeltme: Hem `fetch` hem `json()` için `await` yaz.\n- **Yalnız `catch` ile yetinmek.** 500 yanıtı oraya düşmez. Düzeltme: `y.ok` değerini denetle.\n- **Bağımsız istekleri sırayla beklemek.** Süreler toplanır. Düzeltme: `Promise.all`.\n- **Boş `catch {}` bırakmak.** Kişi neden veri göremediğini anlamaz. Düzeltme: Hata durumunu ekranda göster, ayrıntıyı kaydet.\n- **API anahtarını sayfadaki koda koymak.** Tarayıcıya giden her şeyi kullanıcı okuyabilir. Düzeltme: Anahtarı sunucuda tut, sayfa kendi sunucunla konuşsun.",Özet:"- `fetch` hemen bir promise verir; `await` yalnız o işlevi bekletir.\n- 404 ve 500 reddedilme değildir, `y.ok` ile denetlenir.\n- Bağımsız işleri `Promise.all` ile birlikte başlat.\n- Yükleniyor, hazır, boş ve hata durumlarını ayrı ele al.\n- CORS tarayıcı kuralıdır; yetki denetimi sunucunun işidir."},y={id:e,baslik:t,sure:50,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};