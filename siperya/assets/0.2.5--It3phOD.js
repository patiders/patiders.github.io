var e=`0.2.5`,t=`Görüntü, ses ve dosya biçimleri`,n=35,r=[`0.2.3`,`0.2.4`],i=[`Bir görüntünün sıkıştırılmamış boyutunu hesaplayabilirsin`,`Örnekleme hızı ve bit derinliğinin ses kalitesine etkisini açıklayabilirsin`,`Kayıplı ve kayıpsız sıkıştırma arasında duruma göre seçim yapabilirsin`,`Bir dosyanın imzasını ve üst bilgisini tanıyıp ne işe yaradığını söyleyebilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-A`,l=`ajan-inceleyici-4`,u=`2026-12-22`,d={tur:`akis`,baslik:`Bir PNG dosyasının içi`,adimlar:[{baslik:`İmza`,metin:`İlk sekiz bayt her PNG dosyasında aynıdır. Programlar türü buradan tanır.`,kod:`89 50 4E 47 0D 0A 1A 0A`},{baslik:`Üst bilgi`,metin:`IHDR parçası genişliği, yüksekliği ve bit derinliğini yazar. Bu bilgi olmadan noktaların nasıl dizileceği bilinmez.`,kod:`IHDR: 800 × 600, 8 bit, RGB`},{baslik:`Veri`,metin:`IDAT parçalarında noktaların renkleri kayıpsız sıkıştırılmış olarak durur.`,kod:`IDAT: ...`},{baslik:`Bitiş`,metin:`IEND parçası görüntünün bittiğini bildirir.`,kod:`IEND`}]},f=[{yonerge:`10 × 10 noktalık bir görüntüde kaç nokta (piksel) vardır?`,ipucu:`Genişlik ile yüksekliği çarp.`,cevaplar:[`100`,`yüz`,`100 piksel`],aciklama:`10 × 10 = 100 nokta.`},{yonerge:`Her nokta kırmızı, yeşil ve mavi için birer bayt tutuyor. Bu 100 noktalık görüntü sıkıştırılmadan kaç bayttır?`,ipucu:`Nokta başına üç bayt.`,cevaplar:[`300`,`300 bayt`],aciklama:`100 × 3 = 300 bayt.`},{yonerge:`Şimdi gerçek bir boyut: 1000 × 1000 nokta, nokta başına 3 bayt. Kaç MB eder? (1 MB = 1.000.000 bayt)`,ipucu:`Önce nokta sayısını bul, sonra 3 ile çarp.`,cevaplar:[`3`,`3 MB`,`üç`],aciklama:`1.000.000 nokta × 3 bayt = 3 MB. Aynı fotoğrafın JPEG dosyası bunun çok altında olabilir.`},{yonerge:`Saniyede 8000 ölçüm yapan, her ölçümü 1 bayt tutan tek kanallı bir ses kaydı 10 saniyede kaç bayt olur?`,ipucu:`Ölçüm sayısı × bayt × saniye.`,cevaplar:[`80000`,`80.000`,`80000 bayt`],aciklama:`8000 × 1 × 10 = 80.000 bayt.`}],p={dil:`js`,yonerge:"Bu programın dili JavaScript. `hamBoyut` adlı işlev bir görüntünün sıkıştırılmamış boyutunu bayt olarak hesaplamalı. Şu anda yalnız nokta sayısını veriyor; her noktanın kaç bayt tuttuğunu hesaba katmıyor.\n\n`return` ile başlayan satırı değiştir: sonucu `noktaBasinaBayt` ile de çarp. Çarpma işareti `*` karakteridir. `//` ile başlayan yazılar açıklamadır, çalışmaz.",baslangic:`function hamBoyut(genislik, yukseklik, noktaBasinaBayt) {
  // Yalnız alttaki satırı değiştir
  return genislik * yukseklik;
}

console.log(hamBoyut(1920, 1080, 3), "bayt");`,cozum:`function hamBoyut(genislik, yukseklik, noktaBasinaBayt) {
  // Yalnız alttaki satırı değiştir
  return genislik * yukseklik * noktaBasinaBayt;
}

console.log(hamBoyut(1920, 1080, 3), "bayt");`,sinama:`for (const [g, y, b, beklenen] of [[1920, 1080, 3, 6220800], [10, 10, 3, 300], [100, 50, 4, 20000]]) {
  const gelen = hamBoyut(g, y, b);
  bekle(gelen === beklenen, g + " × " + y + ", nokta başına " + b + " bayt için " + beklenen + " bekleniyordu, " + gelen + " geldi.");
}`,ipuclari:[`Satırda zaten bir çarpma var. Noktalı virgülden önce bir çarpma daha ekle.`,"Adı tam olarak kopyala: `noktaBasinaBayt`. JavaScript büyük ve küçük harfi ayırır.","`return genislik * yukseklik * noktaBasinaBayt;`"],aciklama:`1920 × 1080 × 3 = 6.220.800 bayt, yaklaşık 6,2 MB. Tek bir ekran görüntüsü bu kadar yer tutar; saniyede 30 kare video için sıkıştırmanın neden zorunlu olduğunu buradan hesaplayabilirsin.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Piksel nedir?`,secenekler:[{metin:`Görüntünün dosyadaki adı`,aciklama:`Dosya adı görüntünün içeriğinin parçası değildir.`},{metin:`Görüntüyü oluşturan, tek renk değeri taşıyan en küçük nokta`,dogru:!0,aciklama:`Görüntü, satır ve sütunlara dizilmiş piksellerden oluşur.`},{metin:`Ekranın parlaklık birimi`,aciklama:`Parlaklık ayrı bir ölçüdür; piksel bir noktadır.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:"PNG dosyalarının ilk baytları `89 50 4E 47`. Bir dosyanın türünü ele veren bu tür sabit baş baytlara ne ad verilir?",cevaplar:[`imza`,`dosya imzası`,`sihirli sayı`,`magic number`,`magic bytes`,`sihirli baytlar`],aciklama:`Programlar türü anlamak için imzaya bakabilir. Dosya adı ise kolayca değiştirilir.`},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:`Küçük yazılar içeren bir ekran görüntüsünü rapora koyacaksın ve yazılar net kalmalı. Hangisi daha uygundur?`,secenekler:[{metin:`Kalitesi düşürülmüş JPEG, çünkü dosya daha küçüktür`,aciklama:`Kayıplı sıkıştırma keskin kenarların çevresinde leke bırakır, küçük yazı okunmaz olabilir.`},{metin:`Görüntüyü ses dosyasına çevirmek`,aciklama:`Ses biçimi görüntü taşımak için uygun değildir.`},{metin:`Görüntüyü önce küçültüp sonra büyütmek`,aciklama:`Küçültmek ayrıntıyı atar; büyütünce geri gelmez.`},{metin:`PNG, çünkü noktaları olduğu gibi korur`,dogru:!0,aciklama:`PNG kayıpsızdır. Düz renkli ve keskin kenarlı görüntüleri de verimli sıkıştırır.`}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:`Bir JPEG fotoğrafı PNG'ye çevirirsen ne olur?`,secenekler:[{metin:`Daha önce atılmış ayrıntılar geri gelmez, dosya büyük olasılıkla büyür`,dogru:!0,aciklama:`PNG elindeki noktaları kayıpsız saklar ama JPEG'in çoktan attığını bilemez.`},{metin:`PNG kayıpsız olduğu için fotoğraf ilk çekildiği andaki kaliteye geri döner`,aciklama:`Atılan bilgi dosyada yoktur. Hiçbir çevirme onu kesin olarak geri getiremez.`},{metin:`Fotoğraf ikinci kez kayıp yaşar`,aciklama:`PNG kayıpsızdır, bu adımda yeni kayıp olmaz.`}]},{id:`s5`,zorluk:`orta`,tur:`log`,soru:"`tatil.jpg` adlı bir dosyanın onaltılık dökümü aşağıda. Dosya gerçekte ne olabilir?",metin:`00000000: 504b 0304 1400 0000 0800 5d5a 7359 2f1c  PK........]ZsY/.`,secenekler:[{metin:`Bozulmuş bir JPEG`,aciklama:"JPEG dosyaları `ff d8 ff` ile başlar. Buradaki baytlar rastgele bozulma değil, bilinen başka bir imzadır."},{metin:`Düz metin`,aciklama:`Baytların çoğu yazılabilir karakter değil; sağ sütunda nokta olarak görünüyor.`},{metin:`ZIP tabanlı bir dosya`,dogru:!0,aciklama:"`50 4b 03 04`, yani `PK`, ZIP imzasıdır. Office belgeleri ve bazı uygulama paketleri de ZIP tabanlıdır."},{metin:`PNG görüntüsü`,aciklama:"PNG `89 50 4e 47` ile başlar."}]},{id:`s6`,zorluk:`zor`,tur:`bosluk`,soru:`Saniyede 44.100 ölçüm, ölçüm başına 2 bayt, 2 kanal (stereo). Sıkıştırılmamış ses saniyede kaç bayt tutar?`,cevaplar:[`176400`,`176.400`,`176400 bayt`],aciklama:`44.100 × 2 × 2 = 176.400 bayt. Üç dakikası yaklaşık 31,8 MB eder.`}],h=[{on:`Ham görüntü boyutu nasıl hesaplanır?`,arka:`Genişlik × yükseklik × nokta başına bayt.`},{on:`Örnekleme hızı nedir?`,arka:`Sesin saniyede kaç kez ölçüldüğü. Birimi hertz.`},{on:`Kayıplı ile kayıpsız sıkıştırmanın farkı nedir?`,arka:`Kayıpsızda veri birebir geri gelir. Kayıplıda az fark edilen ayrıntı atılır ve geri gelmez.`},{on:`PNG imzası hangi baytlarla başlar?`,arka:`89 50 4E 47 (onaltılık). Ortadaki 50 4E 47, PNG harfleridir.`},{on:`Üst veri (metadata) nedir?`,arka:`Dosyanın asıl içeriği hakkındaki bilgi: tarih, cihaz, konum, boyut gibi.`}],g=[{terim:`Piksel`,en:`pixel`,tanim:`Dijital görüntüdeki en küçük nokta.`},{terim:`Örnekleme hızı`,en:`sample rate`,tanim:`Sesin saniyede ölçülme sayısı.`},{terim:`Kayıplı sıkıştırma`,en:`lossy compression`,tanim:`Az fark edilen ayrıntıyı atarak dosyayı küçültme.`},{terim:`Dosya imzası`,en:`file signature, magic number`,tanim:`Dosyanın başında bulunan ve türünü belli eden sabit baytlar.`}],_=[{ad:`W3C: PNG belirtimi (3. sürüm)`,url:`https://www.w3.org/TR/png-3/`},{ad:`MDN: Görüntü dosyası türleri ve biçimleri`,url:`https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types`},{ad:`Python belgeleri: wave, WAV dosyalarını okuma ve yazma`,url:`https://docs.python.org/3/library/wave.html`},{ad:`WHATWG: MIME Sniffing (JPEG, PNG, PDF ve ZIP imzaları)`,url:`https://mimesniff.spec.whatwg.org/`}],v={Sezgi:`Kareli bir deftere resim yaptığını düşün. Her kareyi tek renge boyuyorsun. Arkadaşına telefonda tarif etmek için soldan sağa, yukarıdan aşağıya her karenin renk numarasını okursun. Arkadaşın aynı büyüklükte bir kareli deftere aynı numaraları boyarsa aynı resim çıkar. Ne kadar küçük kare kullanırsan resim o kadar ayrıntılı, tarif de o kadar uzun olur.

Uzun tarifi kısaltmak için "yirmi kare boyunca mavi" dersin. Hiçbir şey kaybolmaz: bu **kayıpsız** sıkıştırmadır. Ya da "şu köşedeki iki mavi birbirine çok benziyor, aynı say" dersin. Tarif daha da kısalır ama ilk hâline tam dönemezsin: bu **kayıplı** sıkıştırmadır.

Benzetmenin sınırı: Gerçek yöntemler "yirmi kare mavi" demekten çok daha karmaşıktır. JPEG tek tek karelerle değil, küçük blokların genel desenleriyle çalışır. Ama temel seçim aynıdır: hepsini korumak veya küçük farklardan vazgeçmek.`,"Teknik anlatım":`### Görüntü

Dijital görüntü, satır ve sütunlara dizilmiş **piksel**lerden oluşur. Her piksel bir renk taşır. Yaygın yöntemde renk; kırmızı, yeşil ve mavi (RGB) paylarıyla yazılır ve her pay bir bayt tutar. Üç baytla 256 × 256 × 256 = 16.777.216 farklı renk yazılabilir. Saydamlık bilgisi varsa dördüncü bir bayt eklenir.

Sıkıştırılmamış boyut basit bir çarpımdır:

> genişlik × yükseklik × piksel başına bayt

12 megapiksellik bir fotoğraf (4000 × 3000) 36.000.000 bayt, yani 36 MB eder. Telefonundaki dosyanın birkaç megabayt olması sıkıştırma sayesindedir.

**Çözünürlük** piksel sayısıdır, ekrandaki santimetre değil. Aynı fotoğraf telefonda küçük, duvarda büyük görünür; piksel sayısı değişmez. Bu yüzden küçük bir görüntüyü büyütünce ayrıntı artmaz, yalnız kareler büyür.

### Ses

Ses, hava basıncının zamanla değişmesidir. Mikrofon bu değişimi elektriğe çevirir, bilgisayar da belirli aralıklarla ölçüp sayı olarak yazar. Üç değer önemlidir:

- **Örnekleme hızı:** saniyede kaç ölçüm. 44.100 Hz müzikte yaygındır.
- **Bit derinliği:** her ölçüm kaç bit. 16 bit, 65.536 farklı düzey demektir.
- **Kanal sayısı:** tek (mono) veya çift (stereo).

Üçünün çarpımı saniyedeki veri miktarıdır. Örnekleme hızı düşükse ince sesler kaybolur, bit derinliği düşükse sessiz bölümlerde hışırtı artar.

**Video**, art arda gösterilen görüntüler ve onlara eşlik eden sestir. Saniyede 30 kare, 1920 × 1080 ham video saniyede yaklaşık 187 MB eder. Bu yüzden video biçimleri art arda gelen karelerin yalnız değişen bölümlerini saklamaya çalışır.

### İki tür sıkıştırma

| | Kayıpsız | Kayıplı |
|---|---|---|
| Geri açınca | Birebir aynı | Benzer ama aynı değil |
| Örnek | PNG, ZIP, FLAC | JPEG, MP3 |
| Uygun olduğu yer | Ekran görüntüsü, belge, arşiv, program | Fotoğraf, dinlemelik müzik, video |

Kayıplı sıkıştırma her kaydetmede yeniden uygulanır. Bir JPEG'i on kez açıp düzenleyip kaydedersen kayıplar birikir. Üzerinde çalıştığın aslı kayıpsız tut, paylaşacağın kopyayı kayıplı üret.

Bir program dosyasını veya metni kayıplı sıkıştıramazsın. Fotoğrafta bir noktanın tonu biraz değişse fark etmezsin, ama bir komutun tek biti değişirse program bozulur.

### Dosya biçimi: baytların düzeni

Dosya baytlardan oluşur, **dosya biçimi** o baytların hangi sırayla ne anlama geldiğini söyler. Çoğu biçimde üç bölüm bulunur:

1. **İmza (magic number).** Türü belli eden ilk baytlar.
2. **Üst bilgi (header).** Boyut, renk türü, örnekleme hızı gibi bilgiler. Bunlar olmadan veri yorumlanamaz.
3. **Asıl veri.** Pikseller, ses ölçümleri veya metin.

| Biçim | İlk baytlar (onaltılık) | Yazı karşılığı |
|---|---|---|
| PNG | \`89 50 4E 47 0D 0A 1A 0A\` | \`.PNG....\` |
| JPEG | \`FF D8 FF\` | yok |
| PDF | \`25 50 44 46\` | \`%PDF\` |
| ZIP | \`50 4B 03 04\` | \`PK..\` |

Uzantıyı değiştirmek dosyayı dönüştürmez. \`resim.png\` dosyasının adını \`resim.jpg\` yapınca baytlar PNG olarak kalır. Gerçek dönüştürme, bir programın dosyayı açıp öteki biçimde yeniden yazmasıdır. Uzantının neden yanıltıcı olabildiğini [0.3.3 dersinde](ders:0.3.3) göreceksin.

### Hangi biçimi seçmeli

Biçim seçerken üç soru yeter. Dosyayı sonra yeniden düzenleyecek misin? Evetse kayıpsız sakla. İçinde yazı veya keskin çizgi var mı? Varsa PNG uygundur. Fotoğraf mı ve yalnız paylaşılacak mı? O zaman JPEG gibi kayıplı bir biçim, gözle fark edilmeyen bir kayıpla dosyayı çok küçültür. Karşı tarafın programının o biçimi açabildiğini de düşün; en verimli biçim, açılamıyorsa işe yaramaz.

### Dosyanın söylediği fazladan şeyler

Fotoğraf dosyaları çoğu zaman **üst veri (metadata)** taşır: çekim tarihi, telefon modeli, bazen GPS konumu. Fotoğrafta görünmez ama dosyayı alan kişi okuyabilir. Evinin konumunu paylaşmak istemiyorsan kamera ayarlarından konumu kapat veya paylaşmadan önce üst veriyi kaldır.`,Örnekler:`İlk örnek, 5 × 5 noktalık bir görüntüyü yalnız sayılarla saklar ve çizer.

\`\`\`python calistir
genislik = 5
pikseller = [0,1,0,1,0,
             1,1,1,1,1,
             1,1,1,1,1,
             0,1,1,1,0,
             0,0,1,0,0]
for i in range(0, len(pikseller), genislik):
    satir = pikseller[i:i + genislik]
    print("".join("#" if p == 1 else "." for p in satir))
\`\`\`
\`\`\`cikti
.#.#.
#####
#####
.###.
..#..
\`\`\`

**Satır satır**

- \`pikseller\` yalnız 0 ve 1'lerden oluşan düz bir listedir. İçinde "kalp" sözcüğü geçmez.
- \`genislik = 5\` üst bilgidir. Onu 4 yapıp çalıştırırsan aynı veriden anlamsız bir şekil çıkar. Üst bilginin neden gerekli olduğu burada görülür.
- \`range(0, len(pikseller), genislik)\` 0, 5, 10, 15, 20 diye ilerler; her satırın başladığı yer.
- Son satır 1 olan noktayı \`#\`, 0 olanı \`.\` olarak çizer.

İkinci örnek, en basit kayıpsız sıkıştırmayı yapar: art arda aynı olan karakterleri sayar.

\`\`\`python calistir
def sikistir(yazi):
    sonuc = []
    i = 0
    while i < len(yazi):
        adet = 1
        while i + adet < len(yazi) and yazi[i + adet] == yazi[i]:
            adet = adet + 1
        sonuc.append(str(adet) + yazi[i])
        i = i + adet
    return "".join(sonuc)

for satir in ["MMMMMMMMMMMMKKKK", "MKSMKS"]:
    k = sikistir(satir)
    print(len(satir), "->", len(k), k)
\`\`\`
\`\`\`cikti
16 -> 5 12M4K
6 -> 12 1M1K1S1M1K1S
\`\`\`

**Satır satır**

- İçteki \`while\` aynı karakter sürdükçe sayar.
- \`sonuc.append(...)\` "kaç tane" ve "hangisi" bilgisini listeye ekler.
- İlk satırda tekrar çok olduğu için 16 karakter 5'e indi ve geri açılınca birebir aynı yazı elde edilir.
- İkinci satırda tekrar yok, sonuç **büyüdü**. Hiçbir kayıpsız yöntem her veriyi küçültemez. Zaten sıkıştırılmış bir JPEG'i ZIP'lemenin neredeyse hiç kazandırmaması bundandır.`,"Sık yapılan hatalar":`- **Uzantıyı değiştirip dosyayı dönüştürdüğünü sanmak.** Yalnız etiket değişir. Düzeltme: Bir görüntü programında "farklı kaydet" ile dönüştür.
- **Aslı silip yalnız sıkıştırılmış kopyayı saklamak.** Atılan ayrıntı geri gelmez. Düzeltme: Aslı ayrı bir klasörde tut.
- **Küçük görüntüyü büyütünce netleşeceğini beklemek.** Olmayan bilgi üretilemez; yapay zekâ araçları da ayrıntıyı tahmin eder, geri getirmez. Düzeltme: Baştan yeterli çözünürlükte kaydet.
- **Fotoğrafı üst verisiyle paylaşmak.** Konumun da gidebilir. Düzeltme: Paylaşmadan önce konum bilgisini kaldır.`,Özet:`- Görüntü piksellerden, ses ölçümlerden oluşur; ikisi de sayı dizisidir.
- Ham boyut çarpmayla bulunur ve büyüktür, bu yüzden sıkıştırma gerekir.
- Kayıpsız sıkıştırma birebir geri döner, kayıplı olan ayrıntı atar.
- Dosya biçimi imza, üst bilgi ve veriden oluşur; türü uzantı değil içerik belirler.
- Dosyalar görünmeyen üst veri taşıyabilir.`},y={id:e,baslik:t,sure:35,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};