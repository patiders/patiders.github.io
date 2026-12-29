var e=`0.4.2`,t=`IP adresi ve alan adı`,n=30,r=[`0.4.1`,`0.2.1`],i=[`Bir IPv4 adresinin geçerli yazılıp yazılmadığını denetleyebilirsin`,`Özel adres ile genel adresi ayırabilirsin`,`DNS'in bir adı adrese nasıl çevirdiğini sırayla anlatabilirsin`,`Bir web adresindeki alan adını bulup kime ait olduğunu sağdan sola okuyabilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-B`,l=`ajan-inceleyici-3`,u=`2026-12-22`,d={tur:`akis`,baslik:`Bir ad adrese nasıl çevrilir`,adimlar:[{baslik:`Önce yakındaki belleğe bakılır`,metin:`Bilgisayarın bu adı az önce sorduysa yanıtı hatırlar ve kimseye sormaz.`,kod:`www.dusmarti.lab  ->  kayıt yok`},{baslik:`Çözümleyiciye sorulur`,metin:`Soru, çoğu zaman internet sağlayıcısının veya seçtiğin bir hizmetin işlettiği DNS çözümleyicisine gider.`,kod:`bilgisayar -> çözümleyici`},{baslik:`Yetkili sunucu bulunur`,metin:`Çözümleyici sağdan başlar. Kök sunucular .lab bölgesini, o bölge dusmarti.lab adından sorumlu sunucuyu gösterir.`,kod:`kök -> .lab -> dusmarti.lab`},{baslik:`Yanıt döner ve saklanır`,metin:`Adres sana ulaşır. Yanıtın üzerindeki süre dolana dek yeniden sorulmaz.`,kod:`192.0.2.10  (300 saniye sakla)`}]},f=[{yonerge:"`203.0.113.256` geçerli bir IPv4 adresi mi? (evet/hayır)",ipucu:`Her bölüm 8 bittir. 8 bitin en büyük değeri kaçtı?`,cevaplar:[`hayır`,`hayır değil`,`geçersiz`,`değil`],aciklama:`Son bölüm 256. Sekiz bit en çok 255 tutar, bu yüzden adres geçersizdir.`},{yonerge:`Bir IPv4 adresi toplam kaç bittir?`,ipucu:`Dört bölüm var ve her biri 8 bit.`,cevaplar:[`32`,`32 bit`,`otuz iki`],aciklama:`4 × 8 = 32 bit. Bu yaklaşık 4,3 milyar farklı adres demektir.`},{yonerge:"`http://kitap.dusmarti.lab/ara` adresinde DNS'e hangi ad sorulur?",ipucu:"`http://` bölümünü ve ilk `/` işaretinden sonrasını at.",cevaplar:[`kitap.dusmarti.lab`],aciklama:"DNS yalnız makine adını bilir. `/ara` yolu, bağlantı kurulduktan sonra web sunucusuna söylenir."},{yonerge:"`dusmarti.lab.kampanya.lab` adını kim yönetir: `dusmarti.lab` adını alan mı, `kampanya.lab` adını alan mı? Alan adını yaz.",ipucu:`Adı sağdan sola oku.`,cevaplar:[`kampanya.lab`,`kampanya.lab adını alan`,`kampanya`],aciklama:"En sağdaki `kampanya.lab` bölümünü alan kişi, soluna istediği her şeyi yazabilir. Bu bilgi oltalamayı tanımada çok işine yarayacak."}],p={dil:`python`,yonerge:"`gecerli_mi(adres)` işlevini tamamla. Adres noktayla ayrılmış dört bölümden oluşmalı ve her bölüm 0 ile 255 arasında bir sayı olmalı. Uyuyorsa `True`, uymuyorsa `False` döndür. Eksik olan tek denetimi ekle.",baslangic:`def gecerli_mi(adres):
    bolumler = adres.split(".")
    if len(bolumler) != 4:
        return False
    for bolum in bolumler:
        if not bolum.isdigit():
            return False
        # Eksik denetim: bölüm 255'ten büyükse False döndür
    return True

print(gecerli_mi("192.0.2.10"))
print(gecerli_mi("192.0.2.300"))`,cozum:`def gecerli_mi(adres):
    bolumler = adres.split(".")
    if len(bolumler) != 4:
        return False
    for bolum in bolumler:
        if not bolum.isdigit():
            return False
        if int(bolum) > 255:
            return False
    return True

print(gecerli_mi("192.0.2.10"))
print(gecerli_mi("192.0.2.300"))`,sinama:`for adres, beklenen in [("192.0.2.10", True), ("0.0.0.0", True), ("255.255.255.255", True), ("192.0.2.256", False), ("192.0.2.300", False), ("192.0.2", False), ("192.0.2.x", False), ("1.2.3.4.5", False)]:
    gelen = gecerli_mi(adres)
    assert gelen == beklenen, f"{adres} için {beklenen} bekleniyordu, {gelen} geldi."`,ipuclari:["`bolum` bir metindir. Metni sayıyla karşılaştırmadan önce `int(bolum)` ile sayıya çevir.","`if` satırı, üstündeki `if` ile aynı hizada başlamalı.","`if int(bolum) > 255:` yaz, altına bir girinti daha bırakıp `return False` ekle."],aciklama:"Üç kural birlikte çalışır: dört bölüm, yalnız rakam ve en çok 255. Eksi sayıları ayrıca denetlemedik, çünkü `isdigit` eksi işaretini zaten reddeder."},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`DNS ne işe yarar?`,secenekler:[{metin:`Alan adını IP adresine çevirir`,dogru:!0,aciklama:`İnsan adı hatırlar, paket adrese gider. Aradaki çeviriyi DNS yapar.`},{metin:`Web sayfasını şifreler`,aciklama:`Şifrelemeyi HTTPS altında çalışan TLS yapar.`},{metin:`Bilgisayara virüs taraması yapar`,aciklama:`DNS bir ad rehberidir, dosyalarını incelemez.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`IPv4 adresinde noktayla ayrılan bir bölümün alabileceği en büyük değer kaçtır?`,cevaplar:[`255`,`iki yüz elli beş`],aciklama:`Her bölüm 8 bittir: 0'dan 255'e kadar 256 farklı değer.`},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:"Telefonunun adresi `192.168.1.24`. Arkadaşının evindeki tablet de `192.168.1.24`. Bu mümkün mü?",secenekler:[{metin:`Hayır, dünyada her adres tek bir cihaza verilir`,aciklama:`Bu, genel adresler için geçerli bir düşüncedir. Bu adres özel bloktan.`},{metin:`Yalnız ikisi aynı anda açık değilse olur`,aciklama:`Açık olmaları sorun değil, çünkü iki ağ birbirinden ayrıdır.`},{metin:`Evet, özel adresler yinelenebilir`,dogru:!0,aciklama:`192.168.0.0/16 bloğu özel kullanıma ayrılmıştır ve internette yönlendirilmez. Çakışma yalnız aynı ağın içinde sorun olur.`}]},{id:`s4`,zorluk:`orta`,tur:`hata`,soru:`Öğrenci DNS sorgusu yaptı ama yanıt alamadı. Hatası nedir?`,metin:`$ dig +short http://www.dusmarti.lab/saatler.html
(yanıt yok)`,secenekler:[{metin:"`+short` seçeneği yanlış yerde",aciklama:`Seçenek doğru kullanılmış; yalnız kısa yanıt ister.`},{metin:`Makine adı yerine tam web adresi yazdı`,dogru:!0,aciklama:"DNS yalnız `www.dusmarti.lab` bölümünü bilir. `http://` ve yol, DNS'in işi değildir."},{metin:`Sorguyu tarayıcıdan yapması gerekirdi`,aciklama:"Tarayıcı bunu kendiliğinden yapar ama `dig` de aynı soruyu sorar."}]},{id:`s5`,zorluk:`zor`,tur:`secmeli`,soru:`Kütüphane web sunucusunu yeni bir adrese taşıdı ve DNS kaydını değiştirdi. Bazı ziyaretçiler bir süre daha eski sunucuya gidiyor. En olası neden nedir?`,secenekler:[{metin:`Ziyaretçilerin internet hızı düşük`,aciklama:`Yavaş bağlantı sayfayı geciktirir ama başka bir adrese götürmez.`},{metin:`Alan adının süresi dolmuş`,aciklama:`Öyle olsaydı ad hiç çözülmezdi veya herkes etkilenirdi.`},{metin:`Yeni sunucunun adresi özel bloktan`,aciklama:`Bu durumda dışarıdan kimse yeni sunucuya ulaşamazdı. Soruda yalnız bazıları etkileniyor.`},{metin:`Eski yanıt önbellekte duruyor`,dogru:!0,aciklama:`DNS yanıtı, üzerindeki süre (TTL) dolana dek saklanır. Süresi dolan ziyaretçi yeni adresi öğrenir.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:"`www.hayalkopru.lab.takip.lab` adındaki bir site için hangisi kesindir?",secenekler:[{metin:"`takip.lab` sahibinin denetimindedir",dogru:!0,aciklama:"Yetki sağdan sola devredilir. `takip.lab` sahibi soluna istediği adı ekleyebilir."},{metin:"`hayalkopru.lab` sahibinin izniyle açılmıştır",aciklama:`Alt ad eklemek için kimseden izin alınmaz; bu yüzden tanıdık bir ad görmek kanıt sayılmaz.`},{metin:"Adı `www` ile başladığı için resmî bir sitedir",aciklama:"`www` yalnız yaygın bir alışkanlıktır, resmiyet göstermez."}]}],h=[{on:`IPv4 ve IPv6 adresleri kaç bittir?`,arka:`IPv4 32 bit, IPv6 128 bit.`},{on:`Özel IPv4 blokları hangileridir?`,arka:`10.0.0.0/8, 172.16.0.0/12 ve 192.168.0.0/16 (RFC 1918).`},{on:`Alan adında yetki hangi yönde okunur?`,arka:`Sağdan sola. En sağda üst düzey alan, solunda alınan ad, onun solunda alt adlar bulunur.`},{on:`TTL ne demektir?`,arka:`Bir DNS yanıtının saniye olarak ne kadar süre saklanabileceği.`},{on:"`dig +short ad` ne yapar?",arka:`Adı DNS'e sorar ve yalnız yanıttaki değeri, çoğunlukla IP adresini yazar.`}],g=[{terim:`IP adresi`,en:`IP address`,tanim:`Ağdaki bir arayüzü belirten ve paketlerin yönlendirilmesinde kullanılan sayı.`},{terim:`Alan adı`,en:`domain name`,tanim:`Noktayla ayrılmış bölümlerden oluşan, insanın hatırlayabileceği ad.`},{terim:`Alan adı sistemi`,en:`DNS, Domain Name System`,tanim:`Alan adlarını adres gibi kayıtlara çeviren dağıtık sistem.`},{terim:`Önbellek`,en:`cache`,tanim:`Yeniden kullanılmak üzere kısa süre saklanan yanıtların tutulduğu yer.`},{terim:`Özel adres`,en:`private address`,tanim:`Yalnız yerel ağlarda kullanılan, internette yönlendirilmeyen adres.`}],_=[{ad:`RFC 1034: Alan adları, kavramlar ve olanaklar`,url:`https://www.rfc-editor.org/rfc/rfc1034.html`},{ad:`RFC 3596: DNS ve IPv6 (AAAA kaydı)`,url:`https://www.rfc-editor.org/rfc/rfc3596.html`},{ad:`RFC 1918: Özel ağlar için adres ayırma`,url:`https://www.rfc-editor.org/rfc/rfc1918.html`},{ad:`RFC 8200: Internet Protocol, Version 6`,url:`https://www.rfc-editor.org/rfc/rfc8200.html`},{ad:`RFC 4291: IPv6 adres yapısı ve kısaltma`,url:`https://www.rfc-editor.org/rfc/rfc4291.html`},{ad:`RFC 3849: Belgeler için ayrılmış IPv6 öneki`,url:`https://www.rfc-editor.org/rfc/rfc3849.html`},{ad:`RFC 5737: Belgeler için ayrılmış IPv4 adresleri`,url:`https://www.rfc-editor.org/rfc/rfc5737.html`},{ad:`IANA: Sayı kaynakları`,url:`https://www.iana.org/numbers`}],v={Sezgi:`Arkadaşını aramak istediğinde rehberden adına dokunursun. Telefon şebekesi adını bilmez; numarayı arar. Arkadaşın numarasını değiştirirse sen rehberi günceller, yine aynı ada dokunursun.

İnternette de böyledir. Paketler sayılardan oluşan bir **IP adresine** gider. Sen ise \`www.dusmarti.lab\` gibi bir **alan adı** yazarsın. Aradaki rehberin adı **DNS**'tir. Site başka bir sunucuya taşınsa bile adı aynı kalır, yalnız rehberdeki sayı değişir.

Benzetmenin sınırı: Telefon rehberin yalnız sana aittir. DNS ise dünyaya yayılmış, bölüm bölüm yönetilen ortak bir rehberdir ve hiçbir makine tamamını tutmaz. Ayrıca bir IP adresi kişiye değil bağlantıya aittir; aynı adresin arkasında bütün bir okul olabilir.`,"Teknik anlatım":'### IPv4 adresi\n\n`192.0.2.10` bir IPv4 adresidir. Aslında 32 bitlik tek bir sayıdır. İnsan okuyabilsin diye 8 bitlik dört bölüme ayrılır ve her bölüm onluk yazılır. Bu yüzden hiçbir bölüm 255\'i geçemez.\n\n32 bit yaklaşık 4,3 milyar adres eder. Bu sayı dünyadaki cihazlara yetmez. İki çözüm birlikte kullanılıyor: özel adresler ve IPv6.\n\n### Özel ve genel adres\n\nRFC 1918 üç bloğu yerel ağlara ayırır. Bu adresler her evde yeniden kullanılabilir, çünkü internette yönlendirilmez.\n\n| Blok | Aralık | Sık görüldüğü yer |\n|---|---|---|\n| 10.0.0.0/8 | 10.0.0.0 - 10.255.255.255 | Büyük kurum ağları |\n| 172.16.0.0/12 | 172.16.0.0 - 172.31.255.255 | Kurum ağları |\n| 192.168.0.0/16 | 192.168.0.0 - 192.168.255.255 | Ev ağları |\n\n`/16` gibi yazımlar baştan kaç bitin sabit olduğunu söyler. Ayrıntısını ağ modülünde göreceksin. Şimdilik "192.168 ile başlıyorsa evin içi" demen yeterli.\n\nİnternette görünen adrese **genel adres** (public address) denir. Evindeki yönlendirici, cihazlarının özel adreslerini tek bir genel adrese çevirir. Bunu "Wi-Fi, modem ve yönlendirici" dersinde inceleyeceğiz.\n\nÖzel bir adres daha var: `127.0.0.1`. Bu her bilgisayarda "kendim" demektir ve `localhost` adıyla da anılır.\n\n### IPv6\n\nIPv6 adresi 128 bittir ve onaltılık yazılır: `2001:db8::10`. Art arda gelen sıfır grupları bir kez `::` ile kısaltılabilir. Bugün birçok bağlantı IPv4 ile IPv6\'yı birlikte kullanır.\n\nBu derslerde gördüğün `192.0.2.x`, `198.51.100.x`, `203.0.113.x` ve `2001:db8::` adresleri belgelerde örnek olarak kullanılsın diye ayrılmıştır. Gerçek bir siteye ait değildirler.\n\n### Alan adı sağdan sola okunur\n\n`kitap.dusmarti.lab` adını parçala:\n\n- `lab` **üst düzey alandır** (top-level domain). Gerçek internette burada `com`, `org`, `tr` gibi adlar bulunur.\n- `dusmarti` bu alanın altında alınmış addır. Adı alan kişi veya kurum, altındaki her şeyi yönetir.\n- `kitap` bir **alt addır** (subdomain). Bunu `dusmarti.lab` sahibi kendisi ekler, kimseden izin istemez.\n\nBuradan önemli bir kural çıkar: **yetki sağdadır.** `dusmarti.lab.kampanya.lab` adını kütüphane değil, `kampanya.lab` sahibi oluşturmuştur.\n\nTürkiye\'deki `com.tr`, `edu.tr`, `gov.tr` gibi uzantılar iki parçadan oluşur. `ornekokul.edu.tr` adında alınan bölüm `ornekokul`dur. Bu yüzden "her zaman son iki parçaya bak" kuralı gerçek hayatta yetmez; önce uzantının nerede bittiğini gör.\n\n### DNS sorgusu nasıl ilerler\n\n1. Bilgisayarın önce kendi önbelleğine bakar.\n2. Yanıt yoksa soruyu bir **çözümleyiciye** (resolver) gönderir. Bunu çoğunlukla internet sağlayıcın işletir; ayarlardan başka bir hizmet de seçilebilir.\n3. Çözümleyici de bilmiyorsa sağdan başlar: kök sunucular üst düzey alanın sunucusunu, o da alınan adın **yetkili sunucusunu** gösterir.\n4. Yetkili sunucu kaydı verir. IPv4 adresi tutan kayda **A**, IPv6 adresi tutana **AAAA** kaydı denir.\n5. Yanıt yol boyunca saklanır. Ne kadar saklanacağını **TTL** (time to live) değeri belirler.\n\nSaklama sayesinde sistem hızlıdır. Karşılığında, değiştirilen bir kaydı herkes aynı anda görmez.\n\n### DNS\'e elle sormak\n\nTarayıcı bu soruyu senin yerine sorar. Aynı soruyu terminalde kendin de sorabilirsin. Linux ve macOS\'ta bunun yaygın aracı `dig` komutudur:\n\n```\ndig +short www.dusmarti.lab\n192.0.2.10\n```\n\nİlk satır komut, ikinci satır yanıttır. `+short` "ayrıntıyı atla, yalnız değeri yaz" demektir. Komuta yalnız **makine adını** verirsin; başına `http://`, sonuna `/saatler.html` ekleme. Yanıt boşsa o ada ait bir adres kaydı bulunamamıştır; önce yazımı denetle. Windows\'ta aynı iş için `nslookup www.dusmarti.lab` yazılır. Bu komutlar yalnız soru sorar, bilgisayarında bir ayarı değiştirmez.',Örnekler:`İlk örnek bir IPv4 adresinin aslında tek bir sayı olduğunu gösterir.

\`\`\`python calistir
adres = "192.0.2.10"
for bolum in adres.split("."):
    print(bolum.rjust(3), format(int(bolum), "08b"))
\`\`\`
\`\`\`cikti
192 11000000
  0 00000000
  2 00000010
 10 00001010
\`\`\`

**Satır satır**

- \`adres.split(".")\` metni noktalardan ayırır ve dört parça verir.
- \`int(bolum)\` parçayı sayıya çevirir. Çevirmezsen \`"10"\` yalnız iki karakterdir.
- \`format(..., "08b")\` sayıyı 8 bitle yazar. Dört satır, 32 bit eder.
- \`rjust(3)\` yalnız sütunları hizalar.

İkinci örnek, kısa bir rehberle DNS önbelleğini canlandırır. Gerçek ağa bağlanmaz.

\`\`\`python calistir
yetkili = {"www.dusmarti.lab": "192.0.2.10", "resim.dusmarti.lab": "198.51.100.25"}
onbellek = {}

def coz(ad):
    if ad in onbellek:
        return onbellek[ad] + " (önbellekten)"
    if ad not in yetkili:
        return "böyle bir ad yok"
    onbellek[ad] = yetkili[ad]
    return yetkili[ad] + " (soruldu)"

print(coz("www.dusmarti.lab"))
print(coz("www.dusmarti.lab"))
print(coz("ww.dusmarti.lab"))
\`\`\`
\`\`\`cikti
192.0.2.10 (soruldu)
192.0.2.10 (önbellekten)
böyle bir ad yok
\`\`\`

**Satır satır**

- \`yetkili\` adı adrese bağlayan bir sözlüktür ve yetkili sunucunun yerini tutar.
- \`if ad in onbellek\` daha önce sorulup sorulmadığına bakar. İlk çağrıda boştur.
- \`onbellek[ad] = yetkili[ad]\` yanıtı saklar, bu yüzden ikinci çağrı kimseye sormadan döner.
- \`ww.dusmarti.lab\` tek harf eksik olduğu için bulunamaz. DNS tahmin yürütmez; ad ya vardır ya yoktur.`,"Sık yapılan hatalar":"- **Web adresinin tamamını alan adı sanmak.** DNS yolu ve `http://` bölümünü bilmez. Düzeltme: `//` ile ondan sonraki ilk `/` arasını al.\n- **Alan adını soldan okumak.** Tanıdık bir kurum adını solda görmek hiçbir şey kanıtlamaz. Düzeltme: Uzantıyı bul, hemen solundaki ada bak.\n- **IP adresini kişi kimliği sanmak.** Aynı genel adresi bir ev, okul veya operatörün birçok abonesi paylaşabilir. Düzeltme: Adresi bir ipucu olarak gör, kesin kimlik olarak değil.\n- **DNS değişikliğinin anında yayılmasını beklemek.** Eski yanıtlar TTL dolana dek saklanır. Düzeltme: Önce TTL değerini düşür, eski TTL süresi kadar bekle, kaydı ondan sonra değiştir.",Özet:`- IPv4 adresi 32 bittir, dört bölümün her biri 0-255 arasındadır. IPv6 128 bittir.
- 10.x, 172.16-31.x ve 192.168.x özel adreslerdir, her yerel ağda yeniden kullanılır.
- DNS alan adını adrese çevirir ve yanıtı TTL süresince saklar.
- Alan adında yetki sağdan sola okunur; soldaki tanıdık ad kanıt değildir.`},y={id:e,baslik:t,sure:30,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};