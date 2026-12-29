var e=`0.7.4`,t=`Teknik belge ve İngilizce kaynak okuma`,n=35,r=[`0.7.2`,`0.7.3`],i=[`Bir belgenin türünü tanıyıp aradığın bilgiye baştan sona okumadan ulaşabilirsin`,`Kılavuz sayfasındaki kullanım satırını ([], ..., |) çözebilirsin`,`MUST, SHOULD ve MAY sözcüklerinin standartlardaki anlamını ayırt edebilirsin`,`Bir kaynağın güncelliğini ve birincil olup olmadığını değerlendirebilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-C`,l=`ajan-inceleyici-2`,u=`2026-12-22`,d={tur:`akis`,baslik:`Uzun bir belgede yol bulmak`,adimlar:[{baslik:`Soru`,metin:`Aradığını tek cümleyle yaz: "grep büyük küçük harfi nasıl yok sayar?"`},{baslik:`Harita`,metin:`Başlıklara ve içindekilere bak. Metni henüz okuma.`},{baslik:`Ara`,metin:`Sayfada anahtar sözcük ara.`,kod:`ignore-case`},{baslik:`Örnek`,metin:`Önce örneği oku, sonra açıklamayı.`},{baslik:`Sına`,metin:`Küçük bir denemeyle anladığını doğrula ve not et.`}]},f=[{yonerge:"Kullanım satırı: `mkdir [OPTION]... DIRECTORY...` Bu komutta yazmak zorunda olduğun parça hangisi: OPTION mı, DIRECTORY mi?",ipucu:`Köşeli ayraç içindeki parça isteğe bağlıdır.`,cevaplar:[`DIRECTORY`,`DIRECTORY...`,`dizin`,`dizin adı`,`klasör`,`klasör adı`],aciklama:"`DIRECTORY` köşeli ayraç içinde değil, yani zorunlu. OPTION yazmasan da komut çalışır."},{yonerge:"Aynı satırda `DIRECTORY` sözcüğünün ardındaki üç nokta (`...`) ne anlama gelir? Tek komutla birden çok klasör oluşturabilir misin? (evet/hayır)",ipucu:`Üç nokta, önündeki parçanın yinelenebileceğini gösterir.`,cevaplar:[`evet`],aciklama:"`mkdir notlar plan` iki klasör birden oluşturur."},{yonerge:`Bir standartta "The password MUST be stored hashed" yazıyor. Buradaki MUST bir öneri midir, zorunluluk mudur?`,ipucu:`RFC 2119, bu sözcüğü "mutlak gereklilik" diye tanımlar.`,cevaplar:[`zorunluluk`,`zorunlu`,`zorunluluktur`,`zorunludur`,`gereklilik`,`mutlak gereklilik`],aciklama:`MUST yapılmazsa standarda uyulmamış olur. SHOULD ise geçerli bir nedenle ve sonucu düşünülerek yapılmayabilir.`},{yonerge:"Belgede `deprecated` sözcüğünü gördün. Yeni projende bu özelliği kullanmaya başlamalı mısın? (evet/hayır)",ipucu:`Deprecated, "hâlâ çalışıyor ama artık önerilmiyor" demektir.`,cevaplar:[`hayır`,`hayir`],aciklama:`Böyle bir özellik ileride kaldırılabilir. Belgede genellikle yerine ne kullanılacağı da yazar.`}],p={dil:`js`,yonerge:"Belge okurken işine yarayacak küçük bir sözlük hazırla. Aşağıda beş İngilizce sözcük var ve ilki dolu. Boş tırnakların içine şu karşılıklardan doğru olanı yaz: `önerilir`, `isteğe bağlı`, `artık önerilmiyor`, `varsayılan`. Tırnakları ve virgülleri olduğu gibi bırak.",baslangic:`const sozluk = {
  must: "zorunlu",
  should: "",
  optional: "",
  deprecated: "",
  default: "",
};

for (const sozcuk in sozluk) {
  console.log(sozcuk + " = " + sozluk[sozcuk]);
}`,cozum:`const sozluk = {
  must: "zorunlu",
  should: "önerilir",
  optional: "isteğe bağlı",
  deprecated: "artık önerilmiyor",
  default: "varsayılan",
};

for (const sozcuk in sozluk) {
  console.log(sozcuk + " = " + sozluk[sozcuk]);
}`,sinama:'const dogru = { must: "zorunlu", should: "önerilir", optional: "isteğe bağlı", deprecated: "artık önerilmiyor", default: "varsayılan" };\nfor (const s in dogru) {\n  bekle(sozluk[s] !== undefined, `${s} satırı eksik.`);\n  bekle(sozluk[s].trim() !== "", `${s} için karşılık yazmadın.`);\n  bekle(sozluk[s].trim() === dogru[s], `${s} için "${sozluk[s]}" yazdın. Teknik anlatımdaki tabloya bak.`);\n}',ipuclari:[`"Teknik anlatım" bölümündeki sözcük tablosunda dördünün de karşılığı var.`,'`optional` sözcüğü "option", yani seçenek sözcüğünden gelir.',`Sırayla: önerilir, isteğe bağlı, artık önerilmiyor, varsayılan.`],aciklama:`Sık geçen yirmi otuz sözcüğü bilmek, teknik bir sayfada yolunu bulmayı çok kolaylaştırır. Bu sözlüğü kendi not dosyanda büyütebilirsin.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`40 sayfalık bir belgede tek bir seçeneğin ne yaptığını arıyorsun. En verimli başlangıç hangisi?`,secenekler:[{metin:`Birinci sayfadan başlayıp sırayla okumak`,aciklama:`Baştan sona okumak öğretici metinlerde işe yarar. Tek bilgi aradığında zaman kaybettirir.`},{metin:`Başlıklara bakıp sayfa içinde arama yapmak`,dogru:!0,aciklama:`Başvuru belgeleri aranmak için yazılır. Doğru bölüme gidip yalnız orayı okursun.`},{metin:`Belgeyi kapatıp ilk gördüğün videoyu izlemek`,aciklama:`Videodaki sürüm senin kullandığından farklı olabilir ve cevap belgede hazır duruyor.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Kılavuz sayfalarında isteğe bağlı parçalar hangi ayraçlar içinde yazılır? İki karakteri yan yana yaz.`,cevaplar:[`[]`,`[ ]`,`[ve]`,`[ ve ]`,`köşeli`,`köşeli ayraç`,`köşeli parantez`],aciklama:`man-pages(7) sayfası, köşeli ayraçların isteğe bağlı parçaları çevrelediğini söyler.`},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:`RFC 2119'a göre SHOULD ne demektir?`,secenekler:[{metin:`Her durumda uyulması gerekir`,aciklama:`Bu MUST sözcüğünün tanımıdır.`},{metin:`Tamamen keyfe bağlıdır`,aciklama:`Bu MAY sözcüğüne yakındır.`},{metin:`Yapılmaması gerekir`,aciklama:`Bu SHOULD NOT veya MUST NOT ile anlatılır.`},{metin:`Geçerli bir neden yoksa yapılmalıdır`,dogru:!0,aciklama:`Belirli durumlarda uymamak için geçerli neden olabilir, ama önce sonuçları anlaşılıp tartılmalıdır.`}]},{id:`s4`,zorluk:`orta`,tur:`hata`,soru:`Deniz bu cümleyi "Dosya zaten varsa hata vermez" diye çevirdi. Yanlış nerede?`,metin:`The command fails if the file already exists,
unless the --force option is given.`,secenekler:[{metin:`"already" sözcüğünü "zaten" diye çevirmesi`,aciklama:`Bu çeviri doğrudur.`},{metin:`"fails" ve "unless" sözcüklerini atlaması`,dogru:!0,aciklama:'Doğrusu: Dosya zaten varsa komut başarısız olur; `--force` verilirse olmaz. "unless" koşulu tersine çevirir.'},{metin:`"option" sözcüğünü çevirmemesi`,aciklama:`Eksik olan bu değil. Asıl sorun cümlenin anlamının ters dönmesi.`}]},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:`Bir komutun davranışı hakkında dört kaynak buldun. Hangisi birincil kaynaktır?`,secenekler:[{metin:`Komutun resmî kılavuz sayfası`,dogru:!0,aciklama:`Yazılımı geliştirenlerin veya sürdürenlerin yazdığı metindir.`},{metin:`2015'ten kalma, çok okunmuş bir blog yazısı`,aciklama:`Yararlı olabilir ama başka kaynağı aktarır ve eskimiş olabilir.`},{metin:`Bir forumda en çok oy alan cevap`,aciklama:`Oy sayısı doğruluğu garanti etmez; kılavuzla karşılaştırılmalı.`},{metin:`Bir yapay zekâ aracının özeti`,aciklama:`Özet hata içerebilir. Dayandığı belgeyi açıp doğrulaman gerekir.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:"Belgede `cp [-r] KAYNAK... HEDEF` yazıyor. Hangi komut bu satıra **uymaz**?",secenekler:[{metin:"`cp a.txt b.txt`",aciklama:"Bir kaynak ve bir hedef var; `-r` isteğe bağlı olduğu için yazılmamış."},{metin:"`cp -r notlar yedek`",aciklama:`Seçenek, bir kaynak ve hedef var.`},{metin:"`cp a.txt`",dogru:!0,aciklama:`KAYNAK ve HEDEF ikisi de zorunlu; burada yalnız biri var.`},{metin:"`cp a.txt b.txt yedek`",aciklama:`KAYNAK'ın ardındaki üç nokta birden çok kaynağa izin verir; sonuncusu hedeftir.`}]}],h=[{on:"Kullanım satırında `[ ]` ne demektir?",arka:`İçindeki parça isteğe bağlıdır.`},{on:"Kullanım satırında `...` ne demektir?",arka:`Önündeki parça yinelenebilir; birden çok yazabilirsin.`},{on:`MUST, SHOULD ve MAY farkı nedir?`,arka:`MUST zorunlu, SHOULD geçerli neden yoksa yapılmalı, MAY isteğe bağlı (RFC 2119).`},{on:`"unless" cümleyi nasıl etkiler?`,arka:`"...olmadıkça" anlamı katar ve koşulu tersine çevirir. Atlanırsa cümle ters anlaşılabilir.`},{on:`Birincil kaynak nedir?`,arka:`Bilgiyi üreten veya sürdürenin kendi metni: resmî belge, standart, kanun metni, araştırmanın kendisi.`}],g=[{terim:`Başvuru belgesi`,en:`reference documentation`,tanim:`Sırayla okunmak için değil, aranıp bulunmak için yazılmış ayrıntılı belge.`},{terim:`Kullanım satırı`,en:`synopsis`,tanim:`Bir komutun hangi parçalarla yazılacağını gösteren kısa kalıp.`},{terim:`Birincil kaynak`,en:`primary source`,tanim:`Bilginin ilk ağızdan verildiği metin.`},{terim:`Kullanımdan kalkıyor`,en:`deprecated`,tanim:`Hâlâ çalışan ama yeni işlerde artık önerilmeyen özellik.`}],_=[{ad:`Linux kılavuz sayfaları: man-pages(7), yazım kuralları`,url:`https://man7.org/linux/man-pages/man7/man-pages.7.html`},{ad:`Linux kılavuz sayfaları: grep(1)`,url:`https://man7.org/linux/man-pages/man1/grep.1.html`},{ad:`RFC 2119: Gereklilik düzeyini gösteren sözcükler`,url:`https://www.rfc-editor.org/rfc/rfc2119.html`},{ad:`RFC 8174: RFC 2119 sözcüklerinde büyük harf`,url:`https://www.rfc-editor.org/rfc/rfc8174.html`},{ad:`MDN: Web terimleri sözlüğü`,url:`https://developer.mozilla.org/en-US/docs/Glossary`}],v={Sezgi:`Bir telefon rehberini kimse baştan sona okumaz. Aradığın adı bilir, ilgili harfe gider, numarayı alır ve kapatırsın. Bir roman ise tam tersidir; ortasından açarsan hikâyeyi anlamazsın.

Teknik belgelerin bir kısmı roman, büyük kısmı rehberdir. Zorlanan kişilerin çoğu rehberi roman gibi okumaya çalışır, onuncu sayfada yorulur ve "Ben anlamıyorum" der. Oysa anlamadığı için değil, yanlış yöntemle okuduğu için yorulmuştur.

Belge İngilizceyse durum değişmez. Rehberde aradığın numarayı bulmak için bütün adları tanıman gerekmez. Birkaç kalıbı tanımak yol bulmaya yeter.

Benzetmenin sınırı: Rehberde yanlış satırı okursan yanlış kişiyi ararsın. Belgede yanlış anladığın bir seçenek ise dosyalarını silebilir. Bu yüzden bulduğunu önce zararsız bir örnekte dene.`,"Teknik anlatım":`### Önce belgenin türünü tanı

| Tür | Ne için | Nasıl okunur |
|---|---|---|
| Öğretici (tutorial) | İlk kez öğrenmek | Baştan sona, yaparak |
| Nasıl yapılır (how-to) | Belirli bir işi bitirmek | Adım adım, yalnız o işi |
| Başvuru (reference) | Ayrıntıya bakmak | Arayarak, ilgili bölümü |
| Standart (RFC gibi) | Kesin kuralı öğrenmek | Tanımları ve büyük harfli sözcükleri izleyerek |

Yeni bir konuda öğreticiyle başla. Komutun bir seçeneğini unuttuysan doğrudan başvuruya git.

### Kullanım satırını çözmek

Linux'ta komutların **kılavuz sayfası** vardır. \`man grep\` yazınca açılır. Sayfanın başındaki SYNOPSIS bölümü kullanım satırıdır:

\`\`\`
grep [OPTION]... PATTERNS [FILE]...
\`\`\`

man-pages(7) sayfası bu işaretlerin anlamını tanımlar:

- **Köşeli ayraç \`[ ]\`:** Bu parça isteğe bağlı. Yazmasan da olur.
- **Üç nokta \`...\`:** Önündeki parça yinelenebilir.
- **Dikey çizgi \`|\`:** Seçeneklerden birini yaz.
- Ayraçsız parça zorunludur. Büyük harfli veya eğik yazılan parçanın yerine kendi değerini koyarsın.

Yani satır şunu diyor: "\`grep\` yaz, istersen seçenek ekle, aranacak kalıbı **mutlaka** yaz, istersen bir veya daha çok dosya adı ver." Köşeli ayraçları komutla birlikte yazmazsın; onlar yalnız anlatım işaretidir.

### Standartlardaki büyük harfli sözcükler

İnternet standartları olan RFC belgelerinde bazı sözcükler büyük harfle yazılır. RFC 2119 bunların anlamını sabitler, RFC 8174 de özel anlamın yalnız **büyük harfli** yazımda geçerli olduğunu açıklar.

- **MUST:** Mutlak gereklilik. Yapmazsan standarda uymuş olmazsın.
- **MUST NOT:** Mutlak yasak.
- **SHOULD:** Geçerli bir neden yoksa yap. Yapmayacaksan sonucunu düşün.
- **MAY:** İsteğe bağlı.

Güvenlikte bu fark önemlidir. "SHOULD" yazan bir önlemi atlayan yazılım standarda uygun kalabilir, ama riski bilerek üstlenmiş olur.

### İngilizce okurken

Her sözcüğü çevirmen gerekmez. Önce cümlenin iskeletini kuran sözcükleri tanı:

| Sözcük | Karşılığı | Neden önemli |
|---|---|---|
| must, required | zorunlu | Atlayamazsın |
| should, recommended | önerilir | Atlarken düşünürsün |
| optional | isteğe bağlı | Yazmayabilirsin |
| default | varsayılan | Bir şey yazmazsan geçerli olan |
| deprecated | artık önerilmiyor | Yeni işte kullanma |
| unless | olmadıkça | Koşulu tersine çevirir |
| returns | geri verir | İşlevin sonucu |
| raises, throws | hata verir | Hangi durumda başarısız olur |

Zor bir cümlede şu sırayı izle: Özneyi bul (komut mu, dosya mı, kullanıcı mı?), eylemi bul (yazar, siler, başarısız olur), sonra koşulu ekle (if, unless, when). Terimi Türkçeye çevirsen bile İngilizcesini notuna yaz, çünkü hata iletilerinde ve aramalarda onu göreceksin.

Çeviri araçlarını kullanabilirsin. Yalnız kod, komut ve seçenek adlarının çevrilmediğinden emin ol. Çeviri bir seçeneğin anlamını ters gösteriyorsa özgün cümleye dön. Belgeye parola veya özel bilgi içeren bir metin katıp çeviri sitesine yapıştırma.

### Kaynağa güvenmeden önce

Dört soru sor:

1. **Kim yazmış?** Yazılımı geliştirenin veya standardı yayımlayanın metni birincil kaynaktır.
2. **Ne zaman?** Son güncelleme tarihine bak.
3. **Hangi sürüm?** Python 2 için yazılmış bir örnek Python 3'te çalışmayabilir.
4. **Doğrulanabilir mi?** Kaynak gösteriyor mu, küçük bir denemeyle sınayabiliyor musun?

Blog, video ve yapay zekâ cevabı başlangıç için iyidir. Son söz birincil kaynağın ve kendi denemenindir.`,Örnekler:`Kılavuzdaki \`-i, --ignore-case\` satırını okudun ve "büyük küçük harf farkını yok sayar" diye anladın. Şimdi anladığını sına.

\`\`\`bash calistir
echo "Uyari: disk dolu" > kayit.txt
echo "UYARI: bellek az" >> kayit.txt
echo "bilgi: tamam" >> kayit.txt
grep Uyari kayit.txt
echo "---"
grep -i Uyari kayit.txt
\`\`\`
\`\`\`cikti
Uyari: disk dolu
---
Uyari: disk dolu
UYARI: bellek az
\`\`\`

**Satır satır**

- İlk üç satır denemek için küçük bir dosya hazırlar. Gerçek dosyalarına dokunmadan sınamanın kolay yolu budur.
- \`grep Uyari\` yalnız harfleri aynı olan satırı buldu.
- \`echo "---"\` iki sonucu birbirinden ayıran bir çizgi yazar.
- \`grep -i Uyari\` iki satırı da buldu. Belgeden anladığın doğruymuş.

İkinci örnek, bir standart cümlesindeki gereklilik sözcüğünü bulur.

\`\`\`python calistir
cumleler = [
    "The file MUST be served over HTTPS.",
    "The date SHOULD be less than a year ahead.",
    "The list MAY be empty.",
]
anlam = {"MUST": "zorunlu", "SHOULD": "önerilir", "MAY": "isteğe bağlı"}

for cumle in cumleler:
    for sozcuk in cumle.split():
        if sozcuk in anlam:
            print(sozcuk, "->", anlam[sozcuk])
\`\`\`
\`\`\`cikti
MUST -> zorunlu
SHOULD -> önerilir
MAY -> isteğe bağlı
\`\`\`

**Satır satır**

- \`cumleler\` listesinde alıştırma için yazılmış üç kısa cümle var.
- \`anlam\` sözlüğü her sözcüğün gereklilik düzeyini tutar.
- \`cumle.split()\` cümleyi sözcüklere böler, iç döngü her birine bakar.
- \`if sozcuk in anlam:\` yalnız sözlükte bulunan büyük harfli sözcükleri seçer. Küçük harfli "must" yazsaydık eşleşmezdi; RFC 8174'ün kuralı da buna benzer.`,"Sık yapılan hatalar":`- **Başvuru belgesini baştan sona okumaya çalışmak.** Düzeltme: Önce sorunu yaz, sonra sayfada ara.
- **Köşeli ayraçları komuta yazmak.** \`grep [-i] uyari\` beklediğin gibi çalışmaz. Düzeltme: Ayraçları at, yalnız içini yaz.
- **"unless" ve "not" sözcüklerini atlamak.** Cümle ters anlaşılır. Düzeltme: Koşul sözcüklerinin altını çiz.
- **Tarihe bakmadan örnek kopyalamak.** Eski sürüm için yazılmış olabilir. Düzeltme: Sürümü ve güncelleme tarihini kontrol et.
- **Anlamadığın sözcükte durup kalmak.** Düzeltme: İşaretle, bölümü bitir, sonra yalnız cümleyi engelleyen sözcüğe bak.`,Özet:"- Önce belgenin türünü tanı: öğretici okunur, başvuru aranır.\n- `[ ]` isteğe bağlı, `...` yinelenebilir, `|` birini seç demektir.\n- MUST zorunlu, SHOULD güçlü öneri, MAY isteğe bağlıdır.\n- İngilizcede koşul ve gereklilik sözcüklerini kaçırma, terimin özgün adını notuna yaz.\n- Bulduğun bilgiyi birincil kaynaktan kontrol et ve küçük bir denemeyle sına."},y={id:e,baslik:t,sure:35,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};