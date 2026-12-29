var e=`0.2.3`,t=`Bit, bayt ve veri boyutları`,n=30,r=[`0.2.1`],i=[`Bit ile baytı ayırt edip aralarında çevirme yapabilirsin`,`Onluk (kB, MB, GB) ve ikili (KiB, MiB, GiB) birimlerin farkını hesaplayabilirsin`,`Bir indirmenin yaklaşık ne kadar süreceğini tahmin edebilirsin`,`Diskin neden kutusunda yazandan küçük göründüğünü açıklayabilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-A`,l=`ajan-inceleyici-4`,u=`2026-12-22`,d={tur:`karsilastirma`,baslik:`Aynı disk, iki farklı birim`,sol:{baslik:`Kutunun üzerinde`,metin:`Üretici onluk birim kullanır. 1 GB bir milyar bayttır.`,kod:`500 GB
= 500 × 1.000.000.000
= 500.000.000.000 bayt`},sag:{baslik:`Bazı işletim sistemlerinde`,metin:`Aynı bayt sayısı ikili birime bölünür. Eksilen bir şey yoktur.`,kod:`500.000.000.000
÷ 1.073.741.824
≈ 465,7 GiB`}},f=[{yonerge:`3 bayt kaç bittir?`,ipucu:`Bir bayt sekiz bittir.`,cevaplar:[`24`,`24 bit`,`yirmi dört`],aciklama:`3 × 8 = 24.`},{yonerge:`İnternet paketin 80 Mb/s (megabit). Saniyede en fazla kaç megabayt indirebilirsin?`,ipucu:`Küçük b bit, büyük B bayttır. Bitten bayta geçerken 8'e bölersin.`,cevaplar:[`10`,`10 MB`,`10 MB/s`,`10 megabayt`],aciklama:`80 / 8 = 10 MB/s. Gerçekte kurallar için harcanan veri nedeniyle biraz daha düşük olur.`},{yonerge:`Bu hızla 600 MB büyüklüğünde bir dosya kaç saniyede iner?`,ipucu:`Boyutu hıza böl. İkisi de megabayt cinsinden olmalı.`,cevaplar:[`60`,`60 saniye`,`1 dakika`,`bir dakika`,`60 sn`,`altmış`],aciklama:`600 MB / 10 MB/s = 60 saniye.`},{yonerge:`2 KiB kaç bayttır?`,ipucu:`Ortadaki i harfi ikili birim olduğunu söyler: 1 KiB = 1024 bayt.`,cevaplar:[`2048`,`2.048`,`2048 bayt`],aciklama:`2 × 1024 = 2048. 2 kB olsaydı 2000 bayt olurdu.`}],p={dil:`python`,yonerge:"Bir indirmenin kaç saniye süreceğini hesaplayan küçük bir program var ama sonucu 8 kat **kısa** gösteriyor. Neden: dosya boyutu megabayt (MB), hız ise megabit (Mb) cinsinden. Program ikisini aynı birimmiş gibi bölüyor.\n\nİşlevin adı `sure_saniye`. Parantez içindeki `boyut_MB` ve `hiz_Mb` dışarıdan gelen bilgilerdir. Yalnız `megabit = boyut_MB` satırını düzelt: megabaytı megabite çevir. Çarpma işareti `*` karakteridir.",baslangic:`def sure_saniye(boyut_MB, hiz_Mb):
    megabit = boyut_MB          # bu satırı düzelt
    return megabit / hiz_Mb

print(sure_saniye(600, 80), "saniye")`,cozum:`def sure_saniye(boyut_MB, hiz_Mb):
    megabit = boyut_MB * 8
    return megabit / hiz_Mb

print(sure_saniye(600, 80), "saniye")`,sinama:`for b, h, s in [(600, 80, 60), (100, 100, 8), (50, 16, 25)]:
    gelen = sure_saniye(b, h)
    assert abs(gelen - s) < 0.001, f"{b} MB dosya {h} Mb/s hızla {s} saniye sürmeli, {gelen} geldi."`,ipuclari:[`Bir megabaytta kaç megabit var? Bir bayttaki bit sayısıyla aynı oran geçerlidir.`,`Bir bayt 8 bittir, bu yüzden megabit sayısı daha büyük çıkmalı. Bölme değil çarpma gerekir.`,"`megabit = boyut_MB * 8`"],aciklama:`600 MB = 4800 megabit. 4800 / 80 = 60 saniye. Hesaba başlamadan iki değeri aynı birime getirmek, bu dersin en önemli alışkanlığıdır.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Bir baytta kaç bit vardır?`,secenekler:[{metin:`4`,aciklama:`Dört bit yarım bayttır; tek bir onaltılık basamağa karşılık gelir.`},{metin:`8`,dogru:!0,aciklama:`Bir bayt sekiz bittir ve 256 farklı değer tutar.`},{metin:`10`,aciklama:`Onluk sistemin tabanı 10'dur, bayttaki bit sayısı değildir.`},{metin:`1024`,aciklama:`1024, bir KiB'deki bayt sayısıdır.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`1 KiB kaç bayttır?`,cevaplar:[`1024`,`1.024`,`1024 bayt`],aciklama:`Ki öneki 2¹⁰ yani 1024 demektir. k öneki ise 1000 demektir.`},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:`200 Mb/s internet aldın ama indirme programı en çok 24 MB/s gösteriyor. En doğru yorum hangisidir?`,secenekler:[{metin:`Sağlayıcı hızın sekizde birini veriyor, şikâyet etmelisin`,aciklama:`İki sayı farklı birimde. Çevirmeden karşılaştırmak yanlış sonuca götürür.`},{metin:`İndirme programı bozuk`,aciklama:`Gösterdiği değer beklenen aralıkta; program bozuk değil.`},{metin:`Bağlantı neredeyse tam hızda`,dogru:!0,aciklama:`200 / 8 = 25 MB/s üst sınırdır. 24 MB/s, taşıma kurallarının payı düşünülünce iyi bir değerdir.`},{metin:`Bilgisayarın RAM'i yetersiz`,aciklama:`Bu hızda indirme için bellek darboğaz değildir ve sayılar zaten birbirini tutuyor.`}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:`1 TB yazan yeni disk Windows'ta yaklaşık 931 GB görünüyor. Neden?`,secenekler:[{metin:`Windows bayt sayısını ikili birime böler ama GB diye yazar`,dogru:!0,aciklama:`1.000.000.000.000 / 1.073.741.824 ≈ 931. Doğru etiket GiB olurdu.`},{metin:`Diskin 69 GB'ı bozuk`,aciklama:`Bu fark her sağlam diskte aynı oranda görülür.`},{metin:`Windows'un kendisi 69 GB yer kaplıyor`,aciklama:`İşletim sistemi kullanılan alanı artırır, diskin toplam boyutunu küçültmez.`}]},{id:`s5`,zorluk:`orta`,tur:`log`,soru:`Aşağıdaki çıktıda her dosyanın boyutu bayt olarak yazıyor. En fazla 1 MB (1.000.000 bayt) kabul eden bir forma hangi dosya yüklenemez?`,metin:`-rw-r--r-- 1 ada ada   98304 ozgecmis.pdf
-rw-r--r-- 1 ada ada  845210 fotograf.jpg
-rw-r--r-- 1 ada ada 1048576 tarama.png`,secenekler:[{metin:`ozgecmis.pdf`,aciklama:`98.304 bayt, yaklaşık 0,1 MB; rahatça sığar.`},{metin:`fotograf.jpg`,aciklama:`845.210 bayt sınırın altında.`},{metin:`tarama.png`,dogru:!0,aciklama:`1.048.576 bayt tam 1 MiB'dir ve 1 MB sınırını aşar. Birim farkı burada gerçek bir sonuç doğuruyor.`}]},{id:`s6`,zorluk:`zor`,tur:`bosluk`,soru:`Saniyede 5 megabit kullanan bir video 1 saat izleniyor. Yaklaşık kaç megabayt veri harcanır? (Onluk birim, yalnız sayı)`,cevaplar:[`2250`,`2.250`,`2250 MB`,`2250 megabayt`],aciklama:`5 Mb/s × 3600 s = 18.000 megabit. 18.000 / 8 = 2250 MB, yani 2,25 GB.`}],h=[{on:`Mb ile MB arasındaki fark nedir?`,arka:`Mb megabit, MB megabayttır. 1 MB = 8 Mb.`},{on:`MB ile MiB arasındaki fark nedir?`,arka:`1 MB = 1.000.000 bayt, 1 MiB = 1.048.576 bayt.`},{on:`Mb/s hızı MB/s'ye nasıl çevrilir?`,arka:`8'e bölünür.`},{on:`Disk neden kutudakinden küçük görünür?`,arka:`Üretici onluk GB, bazı sistemler ikili GiB hesabı kullanır. Bayt sayısı aynıdır.`},{on:`İndirme süresi nasıl bulunur?`,arka:`Boyut ile hızı aynı birime getir, boyutu hıza böl.`}],g=[{terim:`Bayt`,en:`byte`,tanim:`Sekiz bitlik grup. Dosya boyutunun temel birimi.`},{terim:`Kibibayt`,en:`kibibyte (KiB)`,tanim:`1024 bayt.`},{terim:`Kilobayt`,en:`kilobyte (kB)`,tanim:`1000 bayt. Eski kaynaklarda 1024 bayt anlamında da kullanılmıştır.`},{terim:`Bant genişliği`,en:`bandwidth`,tanim:`Bir bağlantının saniyede taşıyabildiği en fazla veri. Genellikle bit/saniye ile yazılır.`}],_=[{ad:`NIST: İkili katlar için önekler`,url:`https://physics.nist.gov/cuu/Units/binary.html`},{ad:`Linux kılavuz sayfaları: units(7), onluk ve ikili önekler`,url:`https://man7.org/linux/man-pages/man7/units.7.html`},{ad:`Seagate: Disk neden etiketindekinden küçük görünür`,url:`https://www.seagate.com/support/kb/why-does-my-hard-drive-report-less-capacity-than-indicated-on-the-drives-label-172191en/`},{ad:`Linux kılavuz sayfaları: ls(1), boyut birimleri`,url:`https://man7.org/linux/man-pages/man1/ls.1.html`}],v={Sezgi:`Yumurta alırken tek tek saymazsın; "iki koli" dersin. Ama kolinin kaçlık olduğunda anlaşmak gerekir. Biri 30'luk, öteki 32'lik koliyi kastediyorsa ikisi de "on koli" der ve farklı sayıda yumurta alır. Kimse yalan söylemiyor, koli tanımları farklı.

Bilgisayarda da böyle iki koli var. Biri 1000'lik, öteki 1024'lük. İkisine yıllarca aynı ad verildiği için diskler "eksik" görünür. Bir de tek yumurta ile yarım düzineyi karıştıranlar var: **bit** ile **bayt**. İnternet hızını biriyle, dosya boyutunu ötekiyle ölçeriz.

Benzetmenin sınırı: Yumurta kolisi büyüdükçe farkı gözünle görürsün. Verinin boyutu görünmez, yalnız ekrandaki harfe güvenirsin. Bu yüzden küçük b ile büyük B arasındaki fark burada gerçekten önemlidir.`,"Teknik anlatım":`### Bit ve bayt

**Bit**, 0 veya 1 tutan en küçük birimdir. Kısaltması küçük \`b\`. **Bayt (byte)**, sekiz bitlik gruptur ve 256 farklı değer tutar. Kısaltması büyük \`B\`.

Bilgisayar belleği bayt bayt adreslenir. Bu yüzden dosya boyutu hep bayt olarak ölçülür. Bir baytın tuttuğu 256 değer İngilizce bir harfe, bir gri tonuna veya küçük bir sayıya yeter. Daha büyük değerler için birkaç bayt yan yana kullanılır: 4 bayt 32 bit eder ve dört milyardan fazla değer tutar.

Ağ hızında ise bit kullanılır, çünkü bağlantılar bitleri art arda taşır. Bu alışkanlık yüzünden aynı ekranda iki birimi birden görürsün.

> Kural: Hız ilanı **bit**, dosya boyutu **bayt**. Aralarında 8 var.

### İki tür önek

Büyük sayıları kısaltmak için önek kullanırız. Onluk önekler bin bin artar. İkili önekler 1024'er katlanır, çünkü 2¹⁰ = 1024 bine çok yakındır ve belleğin yapısına uyar.

| Onluk | Bayt | İkili | Bayt |
|---|---|---|---|
| 1 kB | 1.000 | 1 KiB | 1.024 |
| 1 MB | 1.000.000 | 1 MiB | 1.048.576 |
| 1 GB | 1.000.000.000 | 1 GiB | 1.073.741.824 |
| 1 TB | 1.000.000.000.000 | 1 TiB | 1.099.511.627.776 |

İkili adlar, onluk adın ilk hecesiyle "binary" sözcüğünden türetilir: kilo + binary = kibi, mega + binary = mebi. Ortadaki küçük \`i\` harfi ikili olduğunu gösterir.

Fark, boyut büyüdükçe açılır. Kilo düzeyinde yüzde 2,4, giga düzeyinde yüzde 7,4, tera düzeyinde yaklaşık yüzde 10'dur.

### Kim hangisini kullanır

- **Disk ve SSD üreticileri** onluk birim kullanır.
- **RAM** ikili katlar hâlinde üretilir. "16 GB RAM" yazsa da kastedilen 16 GiB'dir.
- **Windows** ikili hesaplar ama ekrana GB yazar. Kafa karışıklığının büyük kaynağı budur.
- **Linux araçları** kendi aralarında farklıdır. \`ls -lh\` ikili hesaplar ve \`K\`, \`M\` yazar; \`free -h\` ise \`Gi\` yazarak açıkça belirtir.

Yani 500 GB'lık diskin 465 GB görünmesi arıza veya aldatmaca değildir. Aynı bayt sayısı iki farklı koliye bölünmüştür.

### Büyüklük duygusu kazanmak

Bir sayının makul olup olmadığını anlamak için kabaca şu basamakları aklında tut. Bunlar örnek değerlerdir, gerçek dosyalar büyük ölçüde değişir:

- **Bir sayfa düz metin: birkaç kilobayt.** Sayfada 2000-3000 karakter varsa ve çoğu birer baytsa 2-3 kB eder.
- **Sıkıştırılmış bir şarkı: birkaç megabayt.** Saniyede 128 kilobit kullanan 4 dakikalık kayıt: 128 × 240 = 30.720 kilobit, 8'e bölünce yaklaşık 3,8 MB.
- **Telefonla çekilmiş bir fotoğraf: çoğunlukla birkaç megabayt.** Boyut sahneye, çözünürlüğe ve biçime göre çok değişir.
- **Bir saatlik yüksek çözünürlüklü video: gigabaytlar.** Saniyede 5 megabit bile saatte 2,25 GB eder.

Son iki hesabı ezberleme; saniyedeki veriyi süreyle çarpıp 8'e bölmek her kayıt için işe yarar.

Bu duygu güvenlikte de işe yarar. Birkaç kilobayt olması gereken bir metin belgesi 40 MB geliyorsa veya ağ kaydında gece yarısı bir bilgisayardan gigabaytlarca veri çıkıyorsa "neden" diye sorarsın.

### Süre hesabı

Süreyi bulmak için boyutu hıza bölersin. Tek koşul, ikisinin **aynı birimde** olmasıdır.

1. Boyutu bite çevir (8 ile çarp) veya hızı bayta çevir (8'e böl).
2. Öneklerin aynı olduğundan emin ol: mega ile mega.
3. Böl.

Örnek: 1,5 GB = 1500 MB dosya, 100 Mb/s bağlantı. Hız 100 / 8 = 12,5 MB/s. Süre 1500 / 12,5 = 120 saniye. Bu bir alt sınırdır; karşı sunucunun yavaşlığı, Wi-Fi ve taşıma kurallarının payı süreyi uzatır.

### Yükleme ve indirme aynı değildir

Ev bağlantılarının birçoğunda **indirme** hızı **yükleme** hızından yüksektir. İlanlardaki büyük sayı çoğunlukla indirme değeridir. 1000 MB'lık bir videoyu 100 Mb/s ile indirmek 80 saniye sürerken, 10 Mb/s yükleme hızıyla göndermek 800 saniye, yani 13 dakikadan fazla sürer. Buluta yedek alırken veya görüntülü konuşurken yükleme hızı belirleyicidir. Paket seçerken iki sayıyı da sor.

### Dosya boyutu ile diskte kapladığı alan

İşletim sistemi diski küçük bloklara böler ve dosyalara tam bloklar verir. Yaygın blok boyutu 4096 bayttır. 10 baytlık bir not bile bir blok kaplayabilir. Windows'taki "boyut" ve "diskteki boyut" satırlarının farklı olmasının başlıca nedeni budur. Çok sayıda küçük dosya, toplam boyutundan daha fazla yer tutar.

### Bir sayıyı okurken sorulacak üç soru

Veri miktarı içeren her cümlede şu denetimi yap:

1. **Bit mi, bayt mı?** Harf büyük mü küçük mü? Belirsizse bağlama bak: hız çoğunlukla bit, boyut çoğunlukla bayttır.
2. **Bin mi, 1024 mü?** Küçük farklar önemsizse geç, ama bir sınıra yaklaşıyorsan hesapla. 1.000.000 bayt kabul eden forma 1 MiB'lik dosya sığmaz.
3. **Toplam mı, saniyede mi?** "100 megabit" bir miktar, "100 Mb/s" bir hızdır. Kota miktarla, bağlantı hızla ölçülür.

Örneğin operatörün "aylık 20 GB" sözü bir miktardır. Bağlantın ne kadar hızlıysa bu kotayı o kadar çabuk bitirebilirsin; hız, kotayı artırmaz.`,Örnekler:`İlk örnek, 500 GB'lık diskin ikili birimde kaç göründüğünü hesaplar.

\`\`\`python calistir
bayt = 500 * 1000 * 1000 * 1000
gib = bayt / (1024 * 1024 * 1024)
print(bayt)
print(round(gib, 1), "GiB")
\`\`\`
\`\`\`cikti
500000000000
465.7 GiB
\`\`\`

**Satır satır**

- İlk satır üreticinin hesabıdır: üç kez 1000 ile çarpınca giga olur.
- İkinci satır aynı bayt sayısını 1024'lük kolilere böler.
- \`round(gib, 1)\` sonucu virgülden sonra bir basamağa yuvarlar. Python ondalık ayırıcı olarak nokta kullanır.
- Bayt sayısı hiç değişmedi. Yalnız kaçlı gruplara ayrıldığı değişti.

İkinci örnek, terminalde bir dosyanın bayt sayısını ölçer. Bu komutlar yalnız \`not.txt\` adlı küçük bir dosya oluşturur.

\`\`\`bash calistir
echo "merhaba" > not.txt
wc -c not.txt
echo "merhaba" >> not.txt
wc -c not.txt
echo $((16 * 1024))
\`\`\`
\`\`\`cikti
8 not.txt
16 not.txt
16384
\`\`\`

**Satır satır**

- \`echo "merhaba" > not.txt\` yazıyı dosyaya koyar.
- \`wc -c\` dosyadaki baytları sayar. "merhaba" 7 harftir ama sonuç 8 çıkar; \`echo\` sona görünmeyen bir satır sonu baytı ekler.
- \`>>\` aynı satırı bir kez daha ekler, boyut iki katına çıkar.
- \`$((...))\` kabuğun hesap makinesidir. 16 KiB = 16.384 bayt.`,"Sık yapılan hatalar":`- **Mb ile MB'yi aynı okumak.** Sonuç sekiz kat şaşar. Düzeltme: Hesaba başlamadan harfin büyük mü küçük mü olduğuna bak.
- **"Diskim eksik geldi" diye iade etmek.** Fark birimden gelir. Düzeltme: Bayt sayısına bak; kutudakiyle uyuşur.
- **Süre hesabında birimleri çevirmemek.** 600 MB'yi 80 Mb/s'ye bölüp 7,5 saniye bulmak yanlıştır. Düzeltme: Önce aynı birime getir.
- **İlan edilen hızı her an beklemek.** O değer üst sınırdır. Düzeltme: Kabloyla ve farklı saatlerde ölçüp ortalamaya bak.`,Özet:`- Bir bayt sekiz bittir; \`b\` bit, \`B\` bayttır.
- kB, MB, GB onluk (1000'er), KiB, MiB, GiB ikili (1024'er) büyür.
- Ağ hızı bitle, dosya boyutu baytla ölçülür; aralarında 8 kat vardır.
- Diskin küçük görünmesi birim farkıdır, kayıp değildir.
- Süre = boyut / hız, ama yalnız ikisi aynı birimdeyse.`},y={id:e,baslik:t,sure:30,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};