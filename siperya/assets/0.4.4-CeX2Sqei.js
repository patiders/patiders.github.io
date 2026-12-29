var e=`0.4.4`,t=`Wi-Fi, modem ve yönlendirici`,n=35,r=[`0.4.2`,`0.4.3`],i=[`Modem, yönlendirici, anahtar ve erişim noktasının görevlerini ayırabilirsin`,`Bir cihazın DHCP ile adres almasını ve NAT ile internete çıkmasını anlatabilirsin`,`Bağlantı sorununu en yakın duraktan başlayarak daraltabilirsin`,`Ev ağının kablosuz güvenliği için yapılacak ayarları öncelik sırasına koyabilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-B`,l=`ajan-inceleyici-3`,u=`2026-12-22`,d={tur:`akis`,baslik:`Telefonun internete çıkış yolu`,adimlar:[{baslik:`Kablosuz bağlantı`,metin:`Telefon, erişim noktasına radyo dalgasıyla bağlanır. Parola doğruysa iki taraf şifreleme anahtarını oluşturur.`,kod:`telefon  ~~~  erişim noktası`},{baslik:`Adres alma`,metin:`Telefon ağa adres sorar. Yönlendiricideki DHCP hizmeti boş bir özel adres kiralar ve çıkış kapısını bildirir.`,kod:`192.168.1.24   çıkış: 192.168.1.1`},{baslik:`Adres çevirme`,metin:`Yönlendirici, dışarı giden pakette özel adresin yerine genel adresi yazar ve bu eşleşmeyi tabloya not eder.`,kod:`192.168.1.24:51000  ->  203.0.113.7:40001`},{baslik:`Sağlayıcıya geçiş`,metin:`Modem, sinyali telefon hattına, kabloya veya fibere uygun hâle getirir ve sağlayıcının ağına iletir.`,kod:`yönlendirici -> modem -> sağlayıcı`}]},f=[{yonerge:"Telefonun Wi-Fi'ye bağlandı ve `192.168.1.24` adresini aldı. Bu adresi ona hangi hizmet verdi? Kısaltmasını yaz.",ipucu:`Dört harf. Otomatik adres dağıtan protokol.`,cevaplar:[`DHCP`],aciklama:`DHCP boş bir adresi belirli bir süreliğine kiralar. Yanında çıkış kapısını ve DNS çözümleyicisini de bildirir.`},{yonerge:"Bilgisayarın adresi `192.168.1.24`, çıkış kapısı `192.168.1.1`. İnternete giden paket önce hangi adresteki cihaza verilir?",ipucu:`Evden dışarı açılan kapı hangi cihaz?`,cevaplar:[`192.168.1.1`,`192.168.1.1 (yönlendirici)`],aciklama:`Hedef yerel ağda değilse paket çıkış kapısına, yani yönlendiriciye verilir.`},{yonerge:`Evde beş cihaz aynı anda aynı siteye giriyor. Site kaç farklı genel IPv4 adresi görür? (Evde tek internet bağlantısı var.)`,ipucu:`NAT özel adresleri neye çevirir?`,cevaplar:[`1`,`bir`,`tek`,`1 tane`,`tek bir adres`],aciklama:`Beşi de tek genel adresle görünür. Yönlendirici yanıtları kapı numarasına bakarak doğru cihaza dağıtır.`},{yonerge:`Yönlendiricinde WEP, WPA2 ve WPA3 seçenekleri var ve bütün cihazların en yenisini destekliyor. Hangisini seçersin?`,ipucu:`En yeni olanı en güçlüsüdür.`,cevaplar:[`WPA3`,`WPA3-Personal`,`WPA3 Personal`,`WPA 3`],aciklama:`WPA3 bugün en güçlü seçenektir. Eski bir cihaz desteklemiyorsa WPA2 (AES) kabul edilebilir; WEP ise kırılmış kabul edilir.`}],p={dil:`python`,yonerge:'Bir yönlendiricinin NAT tablosu, dışarıdan gelen yanıtın hangi cihaza ait olduğunu söyler. `teslim_et(tablo, kapi)` işlevini tamamla: kapı tabloda varsa o cihazın adresini, yoksa `"at"` metnini döndürsün. Şu an işlev her zaman ilk cihazı döndürüyor.',baslangic:`tablo = {40001: "192.168.1.24", 40002: "192.168.1.30"}

def teslim_et(tablo, kapi):
    # Koşulu yaz: kapı tabloda var mı?
    return "192.168.1.24"

print(teslim_et(tablo, 40002))
print(teslim_et(tablo, 50000))`,cozum:`tablo = {40001: "192.168.1.24", 40002: "192.168.1.30"}

def teslim_et(tablo, kapi):
    if kapi in tablo:
        return tablo[kapi]
    return "at"

print(teslim_et(tablo, 40002))
print(teslim_et(tablo, 50000))`,sinama:`t = {40001: "192.168.1.24", 40002: "192.168.1.30", 40003: "192.168.1.77"}
for kapi, beklenen in [(40001, "192.168.1.24"), (40002, "192.168.1.30"), (40003, "192.168.1.77"), (50000, "at")]:
    gelen = teslim_et(t, kapi)
    assert gelen == beklenen, f"{kapi} kapısı için {beklenen} bekleniyordu, {gelen} geldi."
assert teslim_et({}, 40001) == "at", "Tablo boşken hiçbir paket içeri alınmamalı."`,ipuclari:["Bir anahtarın sözlükte olup olmadığını `kapi in tablo` ile sorarsın.","Değeri köşeli ayraçla alırsın: `tablo[kapi]`.",'Önce `if kapi in tablo:` yaz, altında `return tablo[kapi]` olsun. Koşul tutmazsa en alttaki satır `return "at"` çalışsın.'],aciklama:`İçeriden başlatılmamış bir bağlantı tabloda karşılık bulamaz ve atılır. NAT bu yüzden yan etki olarak dışarıdan gelen isteklerin çoğunu durdurur; yine de güvenlik duvarının yerini tutmaz.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Yönlendiricinin temel görevi nedir?`,secenekler:[{metin:`Paketleri iki ağ arasında iletmek`,dogru:!0,aciklama:`Bir tarafında ev ağın, öbür tarafında sağlayıcının ağı vardır. Hedef adrese bakıp hangi tarafa gideceğine karar verir.`},{metin:`Web sayfalarını saklamak`,aciklama:`Sayfalar web sunucularında durur.`},{metin:`Bilgisayarın ekran görüntüsünü üretmek`,aciklama:`Bu ekran kartının işidir ve ağla ilgisi yoktur.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Kablosuz ağ listesinde gördüğün ağ adının İngilizce kısaltması nedir?`,cevaplar:[`SSID`],aciklama:`Service Set Identifier. Bu bir addır; gizlemek ağı korumaz, çünkü bağlantı sırasında havada yine görünür.`},{id:`s3`,zorluk:`orta`,tur:`log`,soru:`Üç sınamanın sonucuna göre sorun hangi bölümde?`,metin:`cihaz adresi            : 192.168.1.24
ping 192.168.1.1        : yanıt var   (yönlendirici)
ping 203.0.113.1        : yanıt yok   (sağlayıcının ilk durağı)
yönlendirici sayfası    : "WAN: bağlantı yok"`,secenekler:[{metin:`Cihaz ile erişim noktası arasında`,aciklama:`Cihaz adres almış ve yönlendiriciye ulaşıyor; bu bölüm çalışıyor.`},{metin:`DNS ayarlarında`,aciklama:`Sınamalar ad değil adresle yapıldı. DNS bozuk olsa da adrese ulaşılabilirdi.`},{metin:`Yönlendirici ile sağlayıcı arasında`,dogru:!0,aciklama:`İç taraf çalışıyor, dış taraf (WAN) bağlı değil. Kablo, modem veya sağlayıcı arızasına bakılır.`}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:`Kafede parolası duvarda yazan bir kablosuz ağa bağlandın. Hangi davranış en doğrusudur?`,secenekler:[{metin:`Parola olduğu için her şeyi evdeki gibi yapmak`,aciklama:`Parolayı kafedeki herkes biliyor. Ağı kimin işlettiğini ve kimlerin bağlı olduğunu bilmiyorsun.`},{metin:`HTTPS sitelerde kalmak, uyarıyı geçmemek`,dogru:!0,aciklama:`HTTPS içeriği yol boyunca korur. Uyarı çıkarsa araya biri girmiş olabilir; devam etmemek gerekir.`},{metin:`Hızlanması için güvenlik duvarını kapatmak`,aciklama:`Güvenlik duvarı yabancı bir ağda en çok işe yaradığı yerdedir. Kapatmak hız da kazandırmaz.`}]},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:`Yönlendiricinin **yönetici** parolası ile Wi-Fi parolası arasındaki fark nedir?`,secenekler:[{metin:`İkisi aynı paroladır, yalnız adları farklıdır`,aciklama:`Bazı cihazlarda başlangıçta aynı değer verilse de iki ayrı kapıyı açarlar.`},{metin:`Yönetici parolası yalnız sağlayıcıya aittir ve değiştirilemez`,aciklama:`Çoğu cihazda değiştirilir. Sağlayıcının kısıtladığı durumda destek hattına sorulur.`},{metin:`Wi-Fi parolası daha önemlidir, öbürünü değiştirmek gerekmez`,aciklama:`Varsayılan yönetici parolaları internette bulunabilir. Ele geçiren kişi bütün ağın ayarını değiştirir.`},{metin:`Biri ağa sokar, öbürü ayarları değiştirtir`,dogru:!0,aciklama:`Misafirine Wi-Fi parolasını verebilirsin ama yönetici parolasını vermezsin. İkisi farklı olmalı.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`Eski bir akıllı prizin yalnız WPA2 destekliyor, diğer cihazların WPA3 kullanıyor. En iyi çözüm hangisi?`,secenekler:[{metin:`Bütün cihazlar bağlansın diye ağın parolasını kaldırmak`,aciklama:`Bir cihaz için bütün cihazların korumasını kaldırırsın; trafiğin şifresiz kalabilir.`},{metin:`Prizi WPA2 kullanan misafir ağına almak`,dogru:!0,aciklama:`Zayıf halka ayrı bir ağda kalır. Priz ele geçirilse bile ana ağdaki bilgisayarına doğrudan ulaşması zorlaşır.`},{metin:`Ana ağı WEP'e çevirmek`,aciklama:`WEP, WPA2'den de zayıftır ve priz için gerekli değildir.`}]}],h=[{on:`Modem ile yönlendiricinin farkı nedir?`,arka:`Modem sinyali sağlayıcının hattına uygun hâle çevirir. Yönlendirici ağlar arasında paket iletir. Evlerde ikisi çoğu zaman tek kutudadır.`},{on:`DHCP cihaza neleri bildirir?`,arka:`Kiralık IP adresini, alt ağ bilgisini, çıkış kapısını ve DNS çözümleyicisini.`},{on:`NAT ne yapar?`,arka:`Özel adresleri genel adrese çevirir ve yanıtları doğru cihaza dağıtmak için kapı numaralarını tabloda tutar.`},{on:`Ev ağında ilk değiştirilecek iki parola hangileri?`,arka:`Yönlendiricinin yönetici parolası ve Wi-Fi parolası; ikisi birbirinden farklı olmalı.`},{on:`Bağlantı sorununda sınama sırası nedir?`,arka:`Cihazın adresi, yönlendirici, dış adres, sonra ad çözümü. En yakından uzağa.`}],g=[{terim:`Modem`,en:`modem`,tanim:`Veriyi sağlayıcının hattında taşınacak sinyale ve geri çeviren cihaz.`},{terim:`Erişim noktası`,en:`access point`,tanim:`Kablosuz cihazları kablolu ağa bağlayan cihaz.`},{terim:`Ağ adresi çevirme`,en:`NAT, Network Address Translation`,tanim:`Paketlerdeki özel adresleri genel adrese ve geri çevirme.`},{terim:`Varsayılan ağ geçidi`,en:`default gateway`,tanim:`Yerel ağ dışına giden paketlerin verildiği yönlendirici adresi.`},{terim:`Otomatik adres dağıtımı`,en:`DHCP, Dynamic Host Configuration Protocol`,tanim:`Cihazlara adres ve ağ ayarlarını otomatik veren protokol.`}],_=[{ad:`CISA: Ev ağı güvenliği`,url:`https://www.cisa.gov/news-events/news/home-network-security`},{ad:`CISA: Kablosuz ağları güvenli hâle getirme`,url:`https://www.cisa.gov/news-events/news/securing-wireless-networks`},{ad:`RFC 2131: Dynamic Host Configuration Protocol`,url:`https://www.rfc-editor.org/rfc/rfc2131.html`},{ad:`RFC 3022: Geleneksel NAT`,url:`https://www.rfc-editor.org/rfc/rfc3022.html`},{ad:`Wi-Fi Alliance: Güvenlik`,url:`https://www.wi-fi.org/security`},{ad:`RFC 3927: 169.254 ile başlayan yerel bağlantı adresleri`,url:`https://www.rfc-editor.org/rfc/rfc3927.html`},{ad:`Netgear Destek: 2,4, 5 ve 6 GHz bantlarının farkı`,url:`https://kb.netgear.com/29396/What-is-the-difference-between-2-4-GHz-and-5-GHz-wireless-frequencies`},{ad:`Apple Destek: Wi-Fi yönlendiricileri için önerilen ayarlar`,url:`https://support.apple.com/en-us/102766`}],v={Sezgi:`Büyük bir apartman düşün. Her dairenin iç kapı numarası var: 24, 30, 77. Postacı bunları bilmez; zarfın üzerinde yalnız apartmanın sokak adresi yazar. Girişteki görevli, dışarı giden her mektuba apartmanın adresini yazar ve defterine "bu mektubu 24 numara gönderdi" diye not düşer. Yanıt gelince deftere bakıp doğru daireye çıkarır.

Evindeki **yönlendirici** bu görevlidir. Cihazlarının iç numaralarını kendisi dağıtır, dışarıya tek adres gösterir, yanıtları paylaştırır. Defterde karşılığı olmayan bir mektup gelirse kime vereceğini bilemez ve almaz.

Benzetmenin sınırı: Görevli kapıya geleni yüzünden tanıyabilir. Yönlendirici yalnız adres ve numaraya bakar, niyeti görmez. İçerideki bir cihaz kötü bir siteye kendisi bağlanırsa yanıtı da sorgusuz içeri alır.`,"Teknik anlatım":`Evdeki kutuya herkes "modem" der. Aslında tek kutunun içinde dört ayrı görev vardır.

| Görev | Ne yapar |
|---|---|
| Modem | Sinyali telefon hattı, kablo veya fiber gibi sağlayıcı hattına uygun hâle çevirir |
| Yönlendirici (router) | Ev ağı ile sağlayıcı ağı arasında paket iletir |
| Anahtar (switch) | Kabloyla bağlı ev cihazlarını birbirine bağlar |
| Erişim noktası (access point) | Kablosuz cihazları aynı ağa katar |

Fiber bağlantıda modemin yerini çoğu zaman ONT adlı bir çevirici alır. Bazı evlerde bu parçalar ayrı kutulardadır. Ayrımı bilmek sorunu bulurken işine yarar.

### Cihazın adres alması

Telefon ağa katılınca kendi adresini bilmez. Ağa "bana ayar verecek biri var mı?" diye seslenir. Yönlendiricideki **DHCP** hizmeti dört bilgi gönderir: boş bir IP adresi, ağın sınırı, **varsayılan ağ geçidi** ve DNS çözümleyicisinin adresi. Adres kiralıktır; süresi dolunca yenilenir. Bu yüzden telefonunun adresi yarın farklı olabilir.

Bir cihaz \`169.254\` ile başlayan bir adres gösteriyorsa çoğunlukla DHCP yanıtı gelmemiş demektir. Cihaz bu adresi kendi kendine seçer (RFC 3927). Adres yalnız aynı yerel bağlantıdaki cihazlarla konuşmaya yarar, internete çıkarmaz. Bunu görürsen önce yönlendiricinin açık olduğuna bak, sonra bağlantıyı kesip yeniden kur.

### Dışarı çıkış: NAT

\`192.168.1.24\` internette yönlendirilmez. Yönlendirici giden pakette kaynak adresi kendi genel adresiyle değiştirir, bir kapı numarası atar ve eşleşmeyi tabloya yazar. Buna **NAT** (network address translation) denir. Yanıt aynı kapıya döner, tablo hangi cihaza ait olduğunu söyler.

NAT'ın bir yan etkisi vardır: dışarıdan kendiliğinden gelen bağlantının tabloda karşılığı yoktur ve genellikle içeri alınmaz. Bu yararlıdır ama güvenlik duvarının yerine geçmez. Bazı cihazlar kapı açılmasını kendileri isteyebilir. IPv6 kullanan cihazlar da çoğu zaman NAT olmadan çalışır; onları yönlendiricinin güvenlik duvarı korur.

### Wi-Fi

**Wi-Fi** kablo yerine radyo dalgası kullanır. Ağın adına **SSID** denir. Ev cihazlarında iki bant yaygındır.

- **2,4 GHz**: Duvardan daha iyi geçer, daha uzağa ulaşır. Daha kalabalıktır ve genellikle yavaştır.
- **5 GHz**: Daha hızlıdır ama menzili kısadır ve duvarda daha çok zayıflar.

Yeni cihazlarda 6 GHz bandı da bulunur. Çekim zayıfsa yeni cihaz almadan önce yönlendiriciyi evin ortasına, yerden yüksek ve açık bir yere koymayı dene.

Radyo dalgası evin duvarında durmaz. Kablosuz ağ bu yüzden **şifrelenir**.

| Yöntem | Durum |
|---|---|
| Açık (parolasız) | Trafik kablosuz bölümde korunmayabilir |
| WEP, eski WPA | Zayıf, kullanma |
| WPA2 (AES) | Kabul edilebilir |
| WPA3 | En güçlü ve önerilen seçenek |

### Ev ağını güvenli hâle getirme sırası

Aşağıdaki ayarları yönlendiricinin yönetim sayfasından yaparsın. Adresi çoğunlukla cihazın altındaki etikette yazar. Yalnız kendi cihazında veya sahibinin izniyle değiştir. Değişiklikten önce eski ayarı not al; Wi-Fi ayarı değişince bütün cihazların bağlantısı kopar ve yeni parolayla yeniden bağlanmaları gerekir.

1. **Yönetici parolasını değiştir.** Varsayılan parolalar internette kolayca bulunur.
2. **Yazılımını güncelle** ve varsa otomatik güncellemeyi aç.
3. **WPA3 seç**, olmuyorsa WPA2 (AES). Uzun ve tahmin edilemez bir Wi-Fi parolası koy.
4. **Güvenlik duvarının açık olduğunu doğrula.**
5. **Kullanmadığın özellikleri kapat**: uzaktan yönetim, WPS ve kendiliğinden kapı açan UPnP.
6. **Misafir ağı aç.** Konukları ve akıllı ev cihazlarını oraya bağla.

Üretici artık güncelleme yayımlamıyorsa cihazı yenilemeyi planla.

### Başkasının ağındayken

Kafe, otel veya otobüs ağını kimin işlettiğini bilemezsin. HTTPS kullanan sitelerde içerik korunur. Sertifika uyarısı görürsen devam etme. Önemli bir işlem için telefonunun mobil verisini kullanmak basit ve iyi bir seçenektir.`,Örnekler:`İlk örnek, bir cihazın hedefe doğrudan mı yoksa yönlendirici üzerinden mi gideceğine nasıl karar verdiğini gösterir.

\`\`\`python calistir
from ipaddress import ip_address, ip_network

ev = ip_network("192.168.1.0/24")
kapi = "192.168.1.1"
for hedef in ["192.168.1.30", "192.0.2.10"]:
    if ip_address(hedef) in ev:
        print(hedef, "-> aynı ağda, doğrudan gönder")
    else:
        print(hedef, "-> dışarıda, önce", kapi)
\`\`\`
\`\`\`cikti
192.168.1.30 -> aynı ağda, doğrudan gönder
192.0.2.10 -> dışarıda, önce 192.168.1.1
\`\`\`

**Satır satır**

- \`ip_network("192.168.1.0/24")\` ilk üç bölümü \`192.168.1\` olan adreslerin kümesidir.
- \`ip_address(hedef) in ev\` hedefin bu kümede olup olmadığını sorar.
- \`192.168.1.30\` evdeki yazıcı olabilir. Paket yönlendirmeye gerek kalmadan ona gider.
- \`192.0.2.10\` dışarıdadır, bu yüzden paket ağ geçidine verilir.

İkinci örnek NAT tablosunun nasıl dolduğunu canlandırır.

\`\`\`python calistir
genel = "203.0.113.7"
tablo = {}
sonraki = 40001

for cihaz in ["192.168.1.24", "192.168.1.30", "192.168.1.24"]:
    tablo[sonraki] = cihaz
    print(f"{cihaz} dışarıda {genel}:{sonraki} olarak görünür")
    sonraki = sonraki + 1

print("40002 kapısına gelen yanıt:", tablo[40002])
\`\`\`
\`\`\`cikti
192.168.1.24 dışarıda 203.0.113.7:40001 olarak görünür
192.168.1.30 dışarıda 203.0.113.7:40002 olarak görünür
192.168.1.24 dışarıda 203.0.113.7:40003 olarak görünür
40002 kapısına gelen yanıt: 192.168.1.30
\`\`\`

**Satır satır**

- \`tablo[sonraki] = cihaz\` "bu kapıyı bu cihaz kullanıyor" notudur.
- Üç bağlantıda da genel adres aynıdır, yalnız kapı numarası değişir.
- \`192.168.1.24\` iki kez geçer, çünkü bir cihaz aynı anda birçok bağlantı kurabilir.
- Son satır, yanıtın kapı numarasından doğru cihaza ulaştığını gösterir.`,"Sık yapılan hatalar":`- **Wi-Fi çubukları doluysa internetin çalıştığını sanmak.** Çubuklar yalnız erişim noktasına uzaklığını anlatır. Düzeltme: Önce yönlendiriciye, sonra dışarıya ulaşmayı sına.
- **Yalnız Wi-Fi parolasını değiştirmek.** Yönetici parolası varsayılan kalırsa ağdaki herkes ayarları değiştirebilir. Düzeltme: İkisini de değiştir ve farklı yap.
- **Ağ adını gizlemeyi güvenlik saymak.** Ad yine bağlantı sırasında görünür. Bazı rehberler adı gizlemeyi ek önlem olarak anar ama bu yetkisiz erişimi durdurmaz. Düzeltme: Güçlü şifreleme ve uzun parola kullan.
- **Sorunda ilk iş fabrika ayarlarına dönmek.** Sağlayıcı ayarları silinir ve internet tamamen gidebilir. Düzeltme: Önce kapatıp aç, ışıklara bak, sınamaları sırayla yap.`,Özet:`- Evdeki tek kutuda modem, yönlendirici, anahtar ve erişim noktası bir aradadır.
- DHCP cihaza adres ve ağ geçidini verir, NAT özel adresleri tek genel adrese çevirir.
- Sorunu en yakın duraktan başlayarak daralt: cihaz, yönlendirici, dış adres, ad.
- WPA3 veya WPA2 (AES) kullan, yönetici parolasını değiştir, yönlendiriciyi güncel tut.
- Tanımadığın ağda HTTPS'e bağlı kal ve sertifika uyarısını geçme.`},y={id:e,baslik:t,sure:35,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};