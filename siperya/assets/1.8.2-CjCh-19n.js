var e=`1.8.2`,t=`CSS: kutu modeli ve düzen`,n=45,r=[`1.8.1`],i=[`Bir CSS kuralının seçici, özellik ve değer parçalarını ayırabilirsin`,`Kutunun ekranda kapladığı genişliği iki box-sizing değerine göre hesaplayabilirsin`,`Çakışan iki kuraldan hangisinin kazanacağını özgüllükle bulabilirsin`,`Tek boyutlu düzende flex, iki boyutlu düzende grid seçebilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-G`,l=`ajan-inceleyici-8`,u=`2026-12-23`,d={tur:`karsilastirma`,baslik:`width: 200px yazdın. Kutu kaç piksel yer kaplar?`,sol:{baslik:`content-box (varsayılan)`,metin:`Genişlik yalnız içeriği ölçer. İç boşluk ve kenarlık üstüne eklenir, kutu beklediğinden geniş olur.`,kod:`width: 200px; padding: 20px;
border: 5px solid;
200 + 40 + 10 = 250px`},sag:{baslik:`border-box`,metin:`Genişlik kenarlıktan kenarlığa ölçülür. İç boşluk içeriden yer alır, kutu yazdığın genişlikte kalır.`,kod:`box-sizing: border-box;
kutu 200px, içerik 150px`}},f=[{yonerge:"`p { color: navy; }` kuralında seçici hangisidir?",ipucu:`Süslü ayraçtan önce gelen bölüm.`,cevaplar:[`p`],aciklama:"Seçici hangi öğelere uygulanacağını söyler. `color` özellik, `navy` değerdir."},{yonerge:"Varsayılan kutu modelinde `width: 300px; padding: 10px; border: 1px solid` olan kutunun kenarlıklar dâhil genişliği kaç pikseldir?",ipucu:`İç boşluk ve kenarlık hem solda hem sağda vardır.`,cevaplar:[`322`,`322px`,`322 px`,`322 piksel`],aciklama:`300 + 2 × 10 + 2 × 1 = 322.`},{yonerge:"Aynı kutunun `300px` kalması için hangi bildirimi eklersin?",ipucu:`Ölçünün kenarlığa kadar olmasını istiyorsun.`,cevaplar:[`box-sizing: border-box`,`box-sizing:border-box`,`box-sizing: border-box;`],aciklama:`İçeriğe 278 piksel kalır, dış ölçü 300 olarak durur.`},{yonerge:"Menü bağlantılarını yan yana dizmek için kapsayıcıya hangi `display` değerini verirsin?",ipucu:`Tek boyutlu, esneyen düzen.`,cevaplar:[`flex`,`display: flex`,`display:flex`,`display: flex;`],aciklama:`Çocuk öğeler varsayılan olarak bir satırda yan yana dizilir.`}],p={dil:`python`,yonerge:'`dis_genislik(genislik, ic, kenar, model)` işlevini yaz. `ic` bir yandaki iç boşluk, `kenar` bir yandaki kenarlık kalınlığıdır. `model` `"content-box"` veya `"border-box"` olur. İşlev kutunun kenarlıklar dâhil genişliğini döndürsün. `border-box` modelinde iç boşluk ve kenarlık yazılan genişliğe sığmıyorsa kutu en az onların toplamı kadar olur.',baslangic:`def dis_genislik(genislik, ic, kenar, model):
    return genislik + ic + kenar

print(dis_genislik(200, 20, 5, "content-box"))
print(dis_genislik(200, 20, 5, "border-box"))`,cozum:`def dis_genislik(genislik, ic, kenar, model):
    ek = 2 * (ic + kenar)
    if model == "border-box":
        return max(genislik, ek)
    return genislik + ek

print(dis_genislik(200, 20, 5, "content-box"))
print(dis_genislik(200, 20, 5, "border-box"))`,sinama:`for girdi, beklenen in [((200, 20, 5, "content-box"), 250), ((200, 20, 5, "border-box"), 200), ((300, 10, 1, "content-box"), 322), ((30, 20, 5, "border-box"), 50), ((100, 0, 0, "content-box"), 100)]:
    gelen = dis_genislik(*girdi)
    assert gelen == beklenen, f"{girdi} için {beklenen} bekleniyordu, {gelen} geldi."`,ipuclari:[`İç boşluk ve kenarlık iki yanda da vardır; önce bu eki hesapla.`,"`content-box` için eki genişliğe ekle. `border-box` için genişlik zaten dış ölçüdür.","Sığmama durumu için `max(genislik, ek)` kullan."],aciklama:`İki modelin farkı yalnız ekin içeriden mi dışarıdan mı alındığıdır. İçerik genişliği sıfırın altına inemediği için border-box kutusunun da bir alt sınırı vardır.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Kutu modelinde kenarlığın **dışında** kalan boşluk hangisidir?`,secenekler:[{metin:`padding`,aciklama:`İç boşluktur; içerik ile kenarlık arasındadır ve arka plan rengini alır.`},{metin:`margin`,dogru:!0,aciklama:`Dış boşluk kutuyu komşularından ayırır ve saydamdır.`},{metin:`width`,aciklama:`Bir boşluk değil, ölçüdür.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:'HTML\'de `class="uyari"` olan öğeleri seçen CSS seçicisini yaz.',cevaplar:[`.uyari`],aciklama:"Sınıf seçicisi nokta ile başlar. Kimlik (id) seçicisi `#` ile başlar."},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:`İki sütun yan yana duracaktı ama ikincisi alta indi. Neden?`,metin:`.satir { display: flex; flex-wrap: wrap; width: 600px; }
.sutun { width: 50%; padding: 16px; border: 1px solid gray; }`,secenekler:[{metin:"`display: flex` öğeleri her zaman alt alta dizer",aciklama:`Varsayılan yön satırdır; öğeler yan yana gelir.`},{metin:"`%` birimi flex içinde geçersizdir",aciklama:`Yüzde, kapsayıcının genişliğine göre hesaplanır ve geçerlidir.`},{metin:`Her sütun 300 yerine 334 piksel kaplıyor`,dogru:!0,aciklama:"content-box modelinde 32 piksel iç boşluk ve 2 piksel kenarlık eklenir. İki sütun 668 eder ve 600'e sığmaz. `box-sizing: border-box` çözer."}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:"`.menu a { color: green; }` ve daha sonra yazılmış `a { color: red; }` var. Menüdeki bağlantı ne renk olur?",secenekler:[{metin:`Yeşil, çünkü seçicisi daha özgül`,dogru:!0,aciklama:`0-1-1, 0-0-1'den büyüktür. Sıraya yalnız özgüllük eşitse bakılır.`},{metin:`Kırmızı, çünkü dosyada daha sonra yazılmış`,aciklama:`Son yazılan kural ancak özgüllükler eşitse kazanır.`},{metin:`İkisinin karışımı`,aciklama:`Bir özellik için tek değer kazanır; renkler karışmaz.`}]},{id:`s5`,zorluk:`orta`,tur:`kod`,soru:`Özgüllükleri karşılaştır.`,dil:`python`,yonerge:"`kazanan(kurallar)` işlevi, çakışan kurallardan kazananın değerini döndürsün. Her kural `(ozgulluk, deger)` biçimindedir; özgüllük `(kimlik, sinif, oge)` üçlüsüdür. Kurallar yazılış sırasındadır. Özgüllük eşitse **sonra** yazılan kazanır.",baslangic:`def kazanan(kurallar):
    return kurallar[-1][1]

print(kazanan([((0, 1, 1), "green"), ((0, 0, 1), "red")]))`,cozum:`def kazanan(kurallar):
    en_iyi = kurallar[0]
    for kural in kurallar[1:]:
        if kural[0] >= en_iyi[0]:
            en_iyi = kural
    return en_iyi[1]

print(kazanan([((0, 1, 1), "green"), ((0, 0, 1), "red")]))`,sinama:`assert kazanan([((0, 1, 1), "green"), ((0, 0, 1), "red")]) == "green", "Özgül olan kural kazanmalı."
assert kazanan([((0, 1, 0), "a"), ((0, 1, 0), "b")]) == "b", "Eşitlikte sonra yazılan kazanmalı."
assert kazanan([((1, 0, 0), "kimlik"), ((0, 12, 4), "sinif")]) == "kimlik", "Bir kimlik, on iki sınıftan üstündür."
assert kazanan([((0, 0, 1), "tek")]) == "tek", "Tek kural varsa o kazanır."`,ipuclari:["Python demetleri soldan sağa karşılaştırır: `(1, 0, 0) > (0, 12, 4)` doğrudur. CSS de böyle karşılaştırır.","Eşitlikte sonrakinin kazanması için `>` yerine `>=` kullan."],aciklama:`Özgüllük tek bir sayı değildir. Sütunlar soldan başlayarak karşılaştırılır, bu yüzden sınıf sayısını artırmak kimliği geçmez.`},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:"`order` ile bir flex öğesini görsel olarak başa aldın. Klavyeyle Tab tuşuna basan kişi ne yaşar?",secenekler:[{metin:`Odak da yeni görsel sırayı izler, çünkü tarayıcı ekrana bakar`,aciklama:"`order` yalnız çizimi değiştirir, belge sırasını değiştirmez."},{metin:`Odak HTML'deki sırayla gezer ve ekranda atlıyormuş gibi görünür`,dogru:!0,aciklama:`Anlamlı bir sıra gerekiyorsa HTML'nin kendisini o sırada yaz.`},{metin:`Öğe odak alamaz`,aciklama:"`order` odaklanabilirliği kaldırmaz."}]}],h=[{on:`Kutu modelinin içten dışa dört katmanı?`,arka:`İçerik, iç boşluk (padding), kenarlık (border), dış boşluk (margin).`},{on:"`box-sizing: border-box` ne yapar?",arka:`Yazılan genişliği kenarlıktan kenarlığa ölçer; iç boşluk içeriden yer alır.`},{on:`Özgüllük hangi sırayla karşılaştırılır?`,arka:`Kimlik, sonra sınıf (nitelik ve sözde sınıf dâhil), sonra öğe. Eşitse son yazılan kazanır.`},{on:`Flex mi, grid mi?`,arka:`Tek yönde dizilecekse flex, satır ve sütun birlikte hizalanacaksa grid.`},{on:"`gap` neyi ayarlar?",arka:`Flex veya grid öğelerinin arasındaki boşluğu. Kenarlarda boşluk bırakmaz.`}],g=[{terim:`Seçici`,en:`selector`,tanim:`Bir kuralın hangi öğelere uygulanacağını belirleyen bölüm.`},{terim:`Kutu modeli`,en:`box model`,tanim:`Her öğenin içerik, iç boşluk, kenarlık ve dış boşluk katmanlarından oluşan yerleşimi.`},{terim:`Özgüllük`,en:`specificity`,tanim:`Çakışan kurallar arasında seçicinin ağırlığını belirten sıralama.`},{terim:`Basamaklama`,en:`cascade`,tanim:`Bir özellik için hangi kuralın geçerli olacağını seçen kurallar bütünü.`}],_=[{ad:`W3C: CSS Box Model Module Level 3`,url:`https://www.w3.org/TR/css-box-3/`},{ad:`W3C: CSS Flexible Box Layout`,url:`https://www.w3.org/TR/css-flexbox-1/`},{ad:`MDN: box-sizing`,url:`https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-sizing`},{ad:`MDN: Specificity`,url:`https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Specificity`}],v={Sezgi:`Bir tabloyu çerçeveletiyorsun. Ortada resim var. Resimle çerçeve arasında karton bir boşluk bırakılıyor. Sonra çerçevenin kendisi geliyor. Duvara asarken yandaki tabloyla arasında da bir mesafe bırakıyorsun.

CSS her öğeye böyle davranır. Resim **içerik**, karton **iç boşluk**, çerçeve **kenarlık**, duvardaki mesafe **dış boşluk** olur. Paragraf, düğme, menü: hepsi birer dikdörtgen kutudur.

"Yirmi santimlik tablo" dediğinde ne kastettiğin önemlidir. Resmin kendisi mi yirmi santim, yoksa çerçevenin dıştan dışa ölçüsü mü? CSS'te bu sorunun iki yanıtı vardır ve düzen bozulmalarının büyük bölümü yanlış yanıtı varsaymaktan çıkar.

Benzetmenin sınırı: Tablo duvarda sabit durur. Sayfadaki kutunun ölçüsü ise ekrana, yazı boyutuna ve içindeki metne göre her an değişebilir.`,"Teknik anlatım":'### Bir kuralın parçaları\n\n```\n.uyari {\n  color: #7a1f00;\n  padding: 12px;\n}\n```\n\n- `.uyari` **seçicidir**: `class="uyari"` olan öğeler.\n- `color` **özellik**, `#7a1f00` **değerdir**. İkisi birlikte bir bildirim eder.\n- Her bildirim noktalı virgülle biter. Tarayıcı anlamadığı bildirimi atlar ve hata göstermez. Yazım yanlışı bu yüzden sessiz kalır.\n\n| Seçici | Seçtiği |\n|---|---|\n| `p` | Bütün paragraflar |\n| `.uyari` | Sınıfı `uyari` olanlar |\n| `#sonuc` | Kimliği `sonuc` olan |\n| `nav a` | `nav` içindeki bütün bağlantılar |\n| `button:hover` | Üstünde imleç bulunan düğme |\n\n### Hangi kural kazanır\n\nAynı öğenin aynı özelliğine birden çok kural değer verebilir. Senin yazdığın olağan kurallar arasında önce **özgüllüğe** bakılır. Üç sütun sayılır: kimlik, sınıf, öğe.\n\n- `a` için 0-0-1\n- `.menu a` için 0-1-1\n- `#ust a` için 1-0-1\n\nSütunlar soldan karşılaştırılır. Bir kimlik, kaç tane olursa olsun sınıfları geçer. Üçü de eşitse sonra yazılan kural kazanır. `!important` bu sırayı bozar ve onu geçmek için bir `!important` daha gerekir. Kuralın neden kaybettiğini bulmak, zorla kazandırmaktan iyidir.\n\nRenk ve yazı tipi gibi bazı özellikler çocuk öğelere **miras** kalır. Kenarlık ve boşluk kalmaz.\n\n### Kutunun ölçüsü\n\nVarsayılan `content-box` modelinde `width` yalnız içeriği ölçer. `border-box` modelinde kenarlıktan kenarlığa ölçer. Birçok proje ikinciyi bütün öğelere uygular:\n\n```\n*, *::before, *::after { box-sizing: border-box; }\n```\n\n`*` bütün öğeleri seçer. `::before` ve `::after` CSS ile eklenen sözde öğelerdir. Böylece `width: 50%` gerçekten yarım olur.\n\nDış boşluk bu ölçülere girmez. Alt alta duran iki paragrafın dikey dış boşlukları toplanmaz, **büyük olan** kullanılır. Buna boşluk çökmesi denir. Flex ve grid öğeleri arasında çökme olmaz.\n\n### Akış, flex ve grid\n\nHiçbir şey yazmazsan sayfa **olağan akışta** dizilir. Paragraf gibi blok öğeler alt alta gelir ve satırı kaplar. Bağlantı gibi satır içi öğeler metinle birlikte akar.\n\n**Flex** öğeleri tek yönde dizer:\n\n```\n1  .menu {\n2    display: flex;\n3    flex-wrap: wrap;\n4    gap: 16px;\n5    justify-content: space-between;\n6    align-items: center;\n7  }\n```\n\n- **2:** Çocuklar yan yana gelir.\n- **3:** Sığmayan öğe alt satıra geçer. Yazmazsan öğeler sıkışır veya taşar.\n- **4:** Öğelerin arasında 16 piksel bırakır.\n- **5:** Ana yönde boşluğu öğelerin arasına dağıtır.\n- **6:** Çapraz yönde ortalar.\n\n**Grid** satır ve sütunu birlikte kurar:\n\n```\n.kartlar {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 16px;\n}\n```\n\n`minmax(220px, 1fr)` her sütuna "en az 220 piksel ol, kalan yeri paylaş" der. `auto-fit` kaç sütun sığarsa o kadar açar. Geniş ekranda birkaç, telefonda tek sütun çıkar.\n\n### Birimler\n\n`px` sabit ölçüdür. `rem` sayfanın temel yazı boyutuna, `%` kapsayıcıya bağlıdır. Yazı boyutunda `rem` kullan. Böylece tarayıcısında büyük yazı seçen kişinin tercihi geçerli olur.',Örnekler:`Tarayıcının yaptığı genişlik hesabını Python'da izle.

\`\`\`python calistir
kapsayici = 600
ic, kenar = 16, 1

for model in ("content-box", "border-box"):
    yazilan = kapsayici * 50 / 100
    ek = 2 * ic + 2 * kenar
    dis = yazilan + ek if model == "content-box" else yazilan
    toplam = 2 * dis
    print(f"{model}: sütun {dis:.0f}px, ikisi {toplam:.0f}px, sığar: {toplam <= kapsayici}")
\`\`\`
\`\`\`cikti
content-box: sütun 334px, ikisi 668px, sığar: False
border-box: sütun 300px, ikisi 600px, sığar: True
\`\`\`

**Satır satır**

- \`yazilan\` CSS'teki \`width: 50%\` değerinin karşılığıdır: 300 piksel.
- \`ek\` iki yandaki iç boşluk ve kenarlıktır: 34 piksel.
- \`content-box\` eki dışarıya ekler. İki sütun 600 piksele sığmaz ve ikincisi alta iner.
- \`border-box\` eki içeriden alır. Aynı HTML ve aynı \`width\` ile sorun kalmaz.

İkinci örnek, \`minmax(220px, 1fr)\` ile kaç sütun açılacağını hesaplar.

\`\`\`python calistir
en_az, bosluk = 220, 16

for ekran in (360, 768, 1200):
    sutun = max(1, (ekran + bosluk) // (en_az + bosluk))
    genislik = (ekran - (sutun - 1) * bosluk) / sutun
    print(f"{ekran}px: {sutun} sütun, her biri {genislik:.0f}px")
\`\`\`
\`\`\`cikti
360px: 1 sütun, her biri 360px
768px: 3 sütun, her biri 245px
1200px: 5 sütun, her biri 227px
\`\`\`

**Satır satır**

- Her sütun kendi genişliği kadar yer ve bir boşluk ister. Son sütunun ardında boşluk olmadığı için ekrana bir \`bosluk\` ekleyip bölüyoruz.
- \`max(1, ...)\` dar ekranda bile bir sütun bırakır.
- \`genislik\` boşluklar çıkınca kalan yerin eşit paylaşımıdır; \`1fr\` bunu yapar.
- Hesap, en az beş kart olduğunu varsayar. Hiçbir ekran boyutunu CSS'e yazmadık.`,"Sık yapılan hatalar":"- **`width: 100%` yanına iç boşluk eklemek.** Varsayılan modelde kutu taşar, yatay kaydırma çubuğu çıkar. Düzeltme: `box-sizing: border-box`.\n- **Her sorunu `!important` ile çözmek.** Bir sonraki değişiklik daha zor olur. Düzeltme: Hangi seçicinin kazandığını bul, daha yalın seçiciler yaz.\n- **Metin kutusuna sabit yükseklik vermek.** Yazı büyüyünce taşar ve kesilir. Düzeltme: `height` yerine `min-height` kullan veya yüksekliği içeriğe bırak.\n- **Odak çizgisini `outline: none` ile silmek.** Klavye kullanan kişi nerede olduğunu göremez. Düzeltme: Silme; beğenmiyorsan görünür başka bir çizgiyle değiştir.\n- **Gizlemeyi güvenlik sanmak.** `display: none` olan metin HTML'de durur. Düzeltme: Kişinin görmemesi gereken veriyi sunucudan hiç gönderme.",Özet:`- CSS kuralı seçici, özellik ve değerden oluşur; hatalı bildirim sessizce atlanır.
- Kutu içerik, iç boşluk, kenarlık ve dış boşluktan oluşur.
- \`border-box\` yazdığın genişliği korur.
- Çakışmada önce özgüllüğe, sonra yazılış sırasına bakılır.
- Tek yönde flex, iki yönde grid kullan; görsel sırayı değil HTML sırasını esas al.`},y={id:e,baslik:t,sure:45,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};