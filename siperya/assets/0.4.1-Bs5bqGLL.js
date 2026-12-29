var e=`0.4.1`,t=`Ağ ve internet nedir`,n=25,r=[`0.1.1`,`0.2.3`],i=[`Ağ, internet ve web kavramlarını birbirinden ayırabilirsin`,`Verinin neden paketlere bölündüğünü ve karşıda nasıl birleştirildiğini açıklayabilirsin`,`İstemci ile sunucunun rolünü bir örnek üzerinde gösterebilirsin`,`Bant genişliği ile gecikme arasındaki farkı günlük bir durumla anlatabilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-B`,l=`ajan-inceleyici-3`,u=`2026-12-22`,d={tur:`akis`,baslik:`Bir fotoğraf arkadaşına nasıl ulaşır`,adimlar:[{baslik:`Bölme`,metin:`Telefonun fotoğrafı küçük parçalara böler. Her parçaya sıra bilgisi ve hedef adres eklenir.`,kod:`foto.jpg  ->  paket 1, 2, 3, 4`},{baslik:`Yola çıkma`,metin:`Paketler önce evdeki yönlendiriciye, oradan internet sağlayıcısının ağına geçer.`,kod:`telefon -> yönlendirici -> sağlayıcı`},{baslik:`Yönlendirme`,metin:`Yol üzerindeki her yönlendirici hedef adrese bakar ve paketi bir sonraki durağa iletir. Paketler farklı yollardan gidebilir.`,kod:`1 ve 3: kuzey yolu   2 ve 4: güney yolu`},{baslik:`Birleştirme`,metin:`Karşıdaki cihaz paketleri sıra bilgisine göre dizer. Eksik olan varsa yeniden gönderilmesi sağlanır.`,kod:`3, 1, 4, 2  ->  1, 2, 3, 4  ->  foto.jpg`}]},f=[{yonerge:`Evdeki bilgisayarın ile yazıcın aynı kablosuz ağda. İnternet bağlantısı kesildi. Yazıcıya belge gönderebilir misin? (evet/hayır)`,ipucu:`Belgenin evden dışarı çıkması gerekiyor mu?`,cevaplar:[`evet`,`evet gönderebilirim`,`evet, gönderebilirim`],aciklama:`Yerel ağ çalışmayı sürdürür. İnternet, bu ağın dış dünyaya açılan kapısıdır. (Belgeyi buluta gönderip oradan yazdıran yazıcılar bunun dışındadır.)`},{yonerge:`6000 baytlık bir dosya, her biri en çok 1500 bayt veri taşıyan paketlere bölünüyor. En az kaç paket gerekir?`,ipucu:`6000'i 1500'e böl.`,cevaplar:[`4`,`dört`,`4 paket`],aciklama:`6000 / 1500 = 4. Gerçekte her pakette adres ve sıra bilgisi de yer kapladığı için sayı biraz artar.`},{yonerge:`Aynı bağlantıda dosya 6001 bayt olsaydı en az kaç paket gerekirdi?`,ipucu:`Dört paket 6000 bayt taşır. Kalan bir bayt nereye gidecek?`,cevaplar:[`5`,`beş`,`5 paket`],aciklama:`Tek bayt için bile yeni bir paket gerekir. Bölmede kalan varsa sonuç yukarı yuvarlanır.`},{yonerge:`Paketler alıcıya 3, 1, 4, 2 sırasıyla ulaştı. Alıcı hangi bilgiye bakarak doğru sırayı kurar? Tek kelime yaz.`,ipucu:`Gönderen, bölme sırasında her parçaya bir şey yazmıştı.`,cevaplar:[`numara`,`sıra`,`sıra numarası`,`sıra numarasına`,`numaraya`,`numarasına`,`sıra bilgisi`],aciklama:`Sıra numarası sayesinde varış sırasının önemi kalmaz.`}],p={dil:`python`,yonerge:"Bir mesaj paketlere bölünmüş ve paketler karışık sırayla ulaşmış. Her paket `(sıra, metin)` biçiminde. `birlestir(paketler)` işlevini tamamla: paketleri sıra numarasına göre dizsin ve metinleri birleştirip döndürsün.",baslangic:`def birlestir(paketler):
    sirali = paketler          # 1) burayı düzelt: sıraya diz
    mesaj = ""
    for sira, metin in sirali:
        mesaj = mesaj + metin  # 2) burası hazır: parçayı sona ekler
    return mesaj

gelen = [(3, "nasıl"), (1, "Mer"), (4, "sın?"), (2, "haba, ")]
print(birlestir(gelen))`,cozum:`def birlestir(paketler):
    sirali = sorted(paketler)
    mesaj = ""
    for sira, metin in sirali:
        mesaj = mesaj + metin
    return mesaj

gelen = [(3, "nasıl"), (1, "Mer"), (4, "sın?"), (2, "haba, ")]
print(birlestir(gelen))`,sinama:`assert birlestir([(2, "haba"), (1, "Mer")]) == "Merhaba", "Paketler (2, haba), (1, Mer) ile geldi. Sonuç Merhaba olmalıydı."
assert birlestir([(1, "a"), (2, "b"), (3, "c")]) == "abc", "Zaten sıralı gelen paketler bozulmamalı."
assert birlestir([(10, "son"), (9, "en")]) == "enson", "Sıra numaraları sayı olarak karşılaştırılmalı: 9, 10'dan önce gelir."
assert birlestir([]) == "", "Hiç paket yoksa boş metin dönmeli."`,ipuclari:[`Yalnız ilk satırı değiştirmen yeterli. Döngü zaten doğru çalışıyor.`,"Python'da `sorted(liste)` listenin sıralanmış bir kopyasını verir. İkililerde önce ilk değere, yani sıra numarasına bakar.","`sirali = sorted(paketler)`"],aciklama:`Alıcı cihaz da bunu yapar: varış sırasını önemsemez, numaraya bakar. Gerçek TCP protokolü ayrıca eksik parçayı fark eder ve yeniden gönderilmesini sağlar.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`İnternet en doğru nasıl tanımlanır?`,secenekler:[{metin:`Web sitelerinin tamamı`,aciklama:`Bu web'dir. Web, internetin üzerinde çalışan hizmetlerden yalnız biridir.`},{metin:`Büyük bir şirketin işlettiği tek bir ağ`,aciklama:`İnternetin tek bir sahibi yoktur; bağımsız işletilen ağların birleşmesinden oluşur.`},{metin:`Birbirine bağlı ağların ağı`,dogru:!0,aciklama:`Ev, okul, şirket ve sağlayıcı ağları ortak kurallarla konuşur. Adı da buradan gelir: ağlar arası.`},{metin:`Kablosuz bağlantı`,aciklama:`Wi-Fi yalnız cihazını yerel ağa bağlayan bir yöntemdir. İnternete kabloyla da çıkılır.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Bir hizmeti isteyen tarafa istemci denir. İsteği yanıtlayan tarafa ne denir?`,cevaplar:[`sunucu`,`server`,`sunucu (server)`],aciklama:`Tarayıcın istemci, sayfayı gönderen makine sunucudur. Aynı bilgisayar farklı işlerde iki rolü de üstlenebilir.`},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:`Büyük bir dosya neden tek parça yerine paketler hâlinde gönderilir?`,secenekler:[{metin:`Bir parça bozulursa yalnız o parça yeniden gönderilir ve hat paylaşılır`,dogru:!0,aciklama:`Tek parça olsaydı küçük bir hata bütün aktarımı baştan başlatır, hat da o sırada başkasına kapanırdı.`},{metin:`Paketlenen veri kendiliğinden şifrelenmiş olur`,aciklama:`Bölmek gizlemek değildir. Şifreleme ayrı bir iştir ve ayrıca yapılması gerekir.`},{metin:`Paketler dosyanın toplam boyutunu küçültür`,aciklama:`Tam tersi: her pakete adres ve sıra bilgisi eklendiği için toplam biraz büyür.`}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:`Görüntülü konuşmada görüntü net ama karşındaki her sözüne iki saniye geç yanıt veriyor. Sorun en çok hangisiyle ilgilidir?`,secenekler:[{metin:`Bant genişliği`,aciklama:`Yetersiz olsaydı önce görüntü bulanıklaşır veya donardı. Soruda görüntü net.`},{metin:`Gecikme`,dogru:!0,aciklama:`Veri yeterince akıyor ama yolculuğu uzun sürüyor. Bu süreye gecikme denir.`},{metin:`Depolama alanı`,aciklama:`Canlı görüşmede veri saklanmadan akar; diskin doluluğu yanıt süresini bu biçimde etkilemez.`}]},{id:`s5`,zorluk:`zor`,tur:`log`,soru:`Bir öğrenci üç sınama yaptı. Sorun büyük olasılıkla nerede?`,metin:`1) Evdeki yazıcıya belge gönderme     : başarılı
2) Evdeki yönlendiricinin sayfası     : açılıyor
3) Üç farklı internet sitesi          : hiçbiri açılmıyor`,secenekler:[{metin:`Yazıcının ayarlarında`,aciklama:`Yazıcı sınaması başarılı. Ayrıca yazıcının siteye ulaşmakla ilgisi yok.`},{metin:`Bilgisayarın kablosuz bağlantısında`,aciklama:`Bağlantı bozuk olsaydı yazıcıya ve yönlendiriciye de ulaşamazdı.`},{metin:`Üç sitenin de sunucusunda`,aciklama:`Üç bağımsız sitenin aynı anda çökmesi çok düşük olasılıktır. Ortak noktaya bakmak gerekir.`},{metin:`Yönlendiriciden sonraki bölümde`,dogru:!0,aciklama:`Yerel ağ çalışıyor, dışarısı çalışmıyor. Ortak nokta ev ile sağlayıcı arasındaki bağlantıdır.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`Bir kamyon dolusu diski başka şehre göndermek ile aynı veriyi fiber hattan göndermek karşılaştırılıyor. Kamyon için hangisi doğrudur?`,secenekler:[{metin:`Bant genişliği düşük, gecikmesi düşüktür`,aciklama:`İlk baytın ulaşması saatler sürer, bu yüzden gecikmesi düşük olamaz.`},{metin:`Bant genişliği yüksek, gecikmesi de yüksektir`,dogru:!0,aciklama:`Birim zamanda taşınan toplam veri çok olabilir ama ilk bayt bile saatler sonra ulaşır. İki ölçü birbirinden bağımsızdır.`},{metin:`İki ölçü de yalnız elektronik hatlar için anlamlıdır`,aciklama:`İkisi de genel kavramlardır: ne kadar veri taşındığı ve ilk verinin ne zaman vardığı.`}]}],h=[{on:`İnternet ile web arasındaki fark nedir?`,arka:`İnternet ağların ağıdır. Web, onun üzerinde çalışan hizmetlerden biridir; e-posta ve oyunlar da aynı ağı kullanır.`},{on:`Paket nedir?`,arka:`Verinin, kaynak ve hedef adresi gibi bilgilerle birlikte gönderilen küçük parçası.`},{on:`Protokol nedir?`,arka:`İki tarafın anlaşabilmesi için uyduğu ortak kurallar.`},{on:`Bant genişliği neyi, gecikme neyi ölçer?`,arka:`Bant genişliği saniyede taşınabilen veri miktarını, gecikme verinin varması için geçen süreyi.`},{on:`Yönlendirici (router) ne yapar?`,arka:`Paketin hedef adresine bakar ve onu bir sonraki ağa iletir.`}],g=[{terim:`Ağ`,en:`network`,tanim:`Veri alışverişi yapabilen, birbirine bağlı cihazlar topluluğu.`},{terim:`Paket`,en:`packet`,tanim:`Adres bilgisiyle birlikte gönderilen veri parçası.`},{terim:`Protokol`,en:`protocol`,tanim:`Cihazların veri alışverişinde uyduğu ortak kurallar.`},{terim:`İstemci`,en:`client`,tanim:`Bir hizmeti isteyen cihaz veya program.`},{terim:`Sunucu`,en:`server`,tanim:`Gelen istekleri yanıtlayan cihaz veya program.`},{terim:`Gecikme`,en:`latency`,tanim:`Verinin bir noktadan diğerine varması için geçen süre.`}],_=[{ad:`MDN: İnternet nasıl çalışır`,url:`https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work`},{ad:`RFC 791: Internet Protocol`,url:`https://www.rfc-editor.org/rfc/rfc791.html`},{ad:`RFC 9293: Transmission Control Protocol (TCP)`,url:`https://www.rfc-editor.org/rfc/rfc9293.html`}],v={Sezgi:`Uzaktaki bir arkadaşına 400 sayfalık bir kitabı mektupla göndereceksin ama posta kutusuna yalnız ince zarflar sığıyor. Sayfaları yirmişerlik demetlere ayırırsın. Her zarfa arkadaşının adresini, kendi adresini ve "20 zarftan 7'ncisi" gibi bir numara yazarsın. Zarflar farklı araçlarla gider, bazıları geç kalır, sıraları karışır. Arkadaşın numaralara bakıp kitabı yeniden dizer. Yedinci zarf gelmediyse yalnız onu yeniden istersin.

İnternette de böyle olur. Gönderdiğin fotoğraf, izlediğin video ve yazdığın mesaj küçük parçalara ayrılır. Yol üzerindeki dağıtım merkezleri zarfın içini değil, üzerindeki adresi okuyup onu bir sonraki durağa gönderir.

Benzetmenin sınırı: Mektup kapalı zarfta gider. İnternette ise içerik kendiliğinden kapalı değildir; ayrıca şifrelenmemişse yol üzerindeki cihazlar onu okuyabilir. Şifrelemenin nasıl eklendiğini "Bir web sayfası açılırken neler olur" dersinde göreceksin.`,"Teknik anlatım":`**Ağ**, veri alışverişi yapabilen, birbirine bağlı cihazlardan oluşur. İki bilgisayarı bir kabloyla bağlaman bile bir ağ kurar. Evindeki telefon, televizyon ve yazıcı aynı kablosuz bağlantıyı kullanıyorsa bir **yerel ağ** (local area network, LAN) oluşturur.

**İnternet**, bağımsız işletilen ağların birbirine bağlanmasıyla oluşur: ev ağları, okullar, şirketler, telefon operatörleri. Tek bir merkezi veya sahibi yoktur. Bu ağların anlaşabilmesinin nedeni aynı kuralları kullanmalarıdır.

### İnternet ile web aynı şey değildir

Günlük konuşmada karışır ama ayrım işine yarar. İnternet yoldur; **web** o yolda giden araç türlerinden biridir. E-posta, görüntülü görüşme ve çevrim içi oyunlar da aynı yolu kullanır. Bu yüzden "tarayıcıda site açılmıyor ama mesajlar geliyor" cümlesi anlamlıdır: yol açık, tek bir hizmet sorunludur.

### Paketler

Veri, **paket** (packet) denen parçalara bölünür. Her pakette iki bölüm vardır.

| Bölüm | İçinde ne var | Kim kullanır |
|---|---|---|
| Başlık (header) | Kaynak adres, hedef adres, uzunluk gibi bilgiler | Yol üzerindeki yönlendiriciler ve alıcı |
| Yük (payload) | Gönderilen verinin bir parçası | Alıcıdaki program |

Bölmenin üç yararı var. Birincisi, bir parça bozulursa bütün dosya değil yalnız o parça yeniden gönderilir. İkincisi, hat paylaşılır; senin videon ile kardeşinin mesajı aynı kablodan sırayla geçer. Üçüncüsü, bir yol tıkanırsa sonraki paketler başka yoldan gidebilir.

### Yönlendirici ne yapar

**Yönlendirici** (router) iki veya daha çok ağı birbirine bağlayan cihazdır. Paketin hedef adresine bakar ve "bunu hangi komşuma vermeliyim?" sorusunu yanıtlar. Yolun tamamını bilmesi gerekmez, sonraki durağı bilmesi yeter. Bir paket hedefe varana dek böyle birkaç duraktan geçer.

### Protokol: ortak dil

**Protokol**, iki tarafın uyduğu kurallar bütünüdür: hangi bilgi hangi sırayla yazılır, karşı taraf ne yanıt verir. Telefonda "alo" demek de bir protokoldür. Şimdilik iki ad yeter.

- **IP** (Internet Protocol) adresleri tanımlar ve paketi hedefe doğru iletir. Paketin ulaşacağına söz vermez.
- **TCP** (Transmission Control Protocol) parçalara sıra numarası verir, ulaşanı onaylatır, kaybolanı yeniden gönderir.

Her uygulama TCP kullanmaz. Canlı görüşmede geç gelen bir ses parçasının değeri kalmaz, bu yüzden böyle uygulamalar kaybı göze alıp daha hızlı yöntemleri seçebilir.

### İstemci ve sunucu

Bir hizmeti isteyen tarafa **istemci** (client), yanıtlayan tarafa **sunucu** (server) denir. Bunlar cihaz türü değil, roldür. Sunucu özel bir makine olmak zorunda değildir; evdeki bilgisayarın da dosya paylaşınca sunucu olur. Bazı uygulamalarda cihazlar doğrudan birbiriyle konuşur ve buna eşler arası (peer-to-peer) iletişim denir.

### Hız denince iki ayrı şey

**Bant genişliği** (bandwidth), saniyede en çok ne kadar veri taşınabildiğidir. **Gecikme** (latency), verinin varması için geçen süredir. Otoyolun şerit sayısı ile yolun uzunluğu gibi düşün: şerit eklemek daha çok araç geçirir ama yolu kısaltmaz.

Büyük dosya indirirken bant genişliği, çevrim içi oyunda gecikme öne çıkar. Bağlantı hızı **bit**, dosya boyutu **bayt** ile yazılır. 1 bayt 8 bit olduğu için saniyede 100 megabitlik bağlantı en iyi durumda saniyede 12,5 megabayt indirir.`,Örnekler:`İlk örnek bir mesajı paketlere böler. Her paket en çok 6 karakter taşıyor.

\`\`\`python calistir
mesaj = "Yarın saat onda buluşalım"
boyut = 6
paketler = []
for yer in range(0, len(mesaj), boyut):
    parca = mesaj[yer:yer + boyut]
    paketler.append((len(paketler) + 1, parca))
for paket in paketler:
    print(paket)
\`\`\`
\`\`\`cikti
(1, 'Yarın ')
(2, 'saat o')
(3, 'nda bu')
(4, 'luşalı')
(5, 'm')
\`\`\`

**Satır satır**

- \`boyut = 6\` bir pakete sığan karakter sayısıdır. Gerçek ağlarda sınır genellikle bin baytın üzerindedir; burada görebilmek için küçük seçtik.
- \`range(0, len(mesaj), boyut)\` 0, 6, 12 diye ilerler. Bunlar parçaların başladığı yerlerdir.
- \`mesaj[yer:yer + boyut]\` o yerden başlayıp 6 karakter alır.
- \`len(paketler) + 1\` pakete sıra numarası verir. Numara olmasaydı karşı taraf doğru sırayı bilemezdi.
- Son paket daha kısadır. Kalan ne kadarsa o gider.

İkinci örnek, bant genişliğinden indirme süresini hesaplar.

\`\`\`python calistir
dosya_megabayt = 500
hiz_megabit = 100

hiz_megabayt = hiz_megabit / 8
saniye = dosya_megabayt / hiz_megabayt
print("Saniyede", hiz_megabayt, "megabayt")
print("En az", saniye, "saniye")
\`\`\`
\`\`\`cikti
Saniyede 12.5 megabayt
En az 40.0 saniye
\`\`\`

**Satır satır**

- \`hiz_megabit / 8\` biti bayta çevirir, çünkü bir bayt sekiz bittir.
- \`dosya_megabayt / hiz_megabayt\` aynı birimde iki değeri böler. Birimleri eşitlemeden bölseydin 5 saniye gibi yanlış bir sonuç çıkardı.
- "En az" dedik; paket başlıkları, yoğunluk ve karşı sunucunun hızı süreyi uzatır.`,"Sık yapılan hatalar":`- **"Wi-Fi var, öyleyse internet var" demek.** Wi-Fi simgesi yalnız evdeki yönlendiriciye bağlandığını gösterir. Düzeltme: Yerel ağ ile dış bağlantıyı ayrı ayrı sına.
- **Megabit ile megabaytı karıştırmak.** Aralarında 8 kat fark vardır. Düzeltme: Hesaba başlamadan önce ikisini aynı birime çevir.
- **Hızlı paket alınca gecikmenin biteceğini sanmak.** Bant genişliği artsa da mesafe ve durak sayısı aynı kalır. Düzeltme: Sorunun veri miktarı mı, yanıt süresi mi olduğuna önce karar ver.
- **Sunucuyu özel bir makine sanmak.** Sunucu bir roldür. Düzeltme: "Kim istiyor, kim yanıtlıyor?" diye sor.`,Özet:`- Ağ, veri alışverişi yapan bağlı cihazlardır. İnternet, ortak kurallarla konuşan ağların ağıdır.
- Web, internetin üzerinde çalışan hizmetlerden yalnız biridir.
- Veri numaralı paketlere bölünür; yönlendiriciler hedef adrese bakıp paketi iletir, alıcı sıraya dizer.
- IP iletir, TCP sırayı ve eksikleri denetler.
- İstemci ister, sunucu yanıtlar.
- Bant genişliği miktarı, gecikme süreyi ölçer.`},y={id:e,baslik:t,sure:25,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};