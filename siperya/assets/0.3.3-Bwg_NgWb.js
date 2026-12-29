var e=`0.3.3`,t=`Dosya uzantıları ve gerçek dosya türü`,n=30,r=[`0.3.2`,`0.2.5`],i=[`Uzantının ne işe yaradığını ve neyi kanıtlamadığını açıklayabilirsin`,`Dosya imzasına bakarak bir dosyanın gerçek türünü söyleyebilirsin`,"Çift uzantılı bir adı (`fatura.pdf.exe` gibi) tanıyıp gerçek uzantıyı bulabilirsin",`İşletim sisteminde uzantıların gösterilmesini neden açman gerektiğini anlatabilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-A`,l=`ajan-inceleyici-4`,u=`2026-12-22`,d={tur:`karsilastirma`,baslik:`Aynı dosya, iki farklı ayar`,sol:{baslik:`Uzantılar gizliyken`,metin:`Sistem bilinen son uzantıyı saklar. Kalan ad bir belgeye benzer.`,kod:`fatura.pdf`},sag:{baslik:`Uzantılar görünürken`,metin:`Son noktadan sonrası türü belirler. Bu bir belge değil, programdır.`,kod:`fatura.pdf.exe`}},f=[{yonerge:"`rapor.son.docx` dosyasının uzantısı nedir?",ipucu:`Uzantı, son noktadan sonra gelen bölümdür.`,cevaplar:[`docx`,`.docx`],aciklama:`Adda birden çok nokta olabilir. Yalnız sonuncusu uzantıyı belirler.`},{yonerge:"`tatil.jpg.exe` dosyasını Windows hangi tür olarak açar? Uzantıyı yaz.",ipucu:`Yine son noktadan sonrasına bak.`,cevaplar:[`exe`,`.exe`],aciklama:`Dosya bir programdır. Ortadaki .jpg yalnız adın parçasıdır.`},{yonerge:"Bir dosyanın ilk baytları `25 50 44 46`. Gerçek türü nedir?",ipucu:"Bu baytlar yazı olarak `%PDF` diye okunur.",cevaplar:[`PDF`,`pdf belgesi`,`.pdf`],aciklama:`İmza PDF'i gösterir. Dosyanın adı ne olursa olsun içerik budur.`},{yonerge:`Linux'ta bir dosyanın türünü içeriğine bakarak söyleyen dört harfli komut hangisidir?`,ipucu:`İngilizce "dosya" demek.`,cevaplar:[`file`],aciklama:"`file` dosyanın baytlarını inceler, uzantıya güvenmez."}],p={dil:`python`,yonerge:'Aşağıdaki program bir dosyanın ilk baytlarına bakıp gerçek türünü söylüyor. Tanıdığı imzalar `imzalar` tablosunda duruyor ama şimdilik yalnız PNG var. Bu yüzden PDF ve ZIP dosyaları "bilinmiyor" çıkıyor.\n\nTabloya iki satır ekle. PDF dosyaları `%PDF`, ZIP dosyaları `PK` ile başlar. Her satır `b"BAŞLANGIÇ": "TÜR",` biçimindedir; baştaki `b` harfi "bu bir bayt dizisi" demektir. PNG satırını ve alttaki işlevi değiştirme.',baslangic:`imzalar = {
    b"\\x89PNG": "PNG",
    # PDF ve ZIP satırlarını buraya ekle

}

def gercek_tur(baytlar):
    for imza, tur in imzalar.items():
        if baytlar.startswith(imza):
            return tur
    return "bilinmiyor"

print(gercek_tur(b"\\x89PNG\\r\\n\\x1a\\n"))
print(gercek_tur(b"%PDF-1.7"))
print(gercek_tur(b"PK\\x03\\x04"))`,cozum:`imzalar = {
    b"\\x89PNG": "PNG",
    # PDF ve ZIP satırlarını buraya ekle
    b"%PDF": "PDF",
    b"PK": "ZIP",
}

def gercek_tur(baytlar):
    for imza, tur in imzalar.items():
        if baytlar.startswith(imza):
            return tur
    return "bilinmiyor"

print(gercek_tur(b"\\x89PNG\\r\\n\\x1a\\n"))
print(gercek_tur(b"%PDF-1.7"))
print(gercek_tur(b"PK\\x03\\x04"))`,sinama:`for veri, beklenen in [(b"\\x89PNG\\r\\n\\x1a\\n", "PNG"), (b"%PDF-1.4 deneme", "PDF"), (b"PK\\x03\\x04icerik", "ZIP"), (b"merhaba", "bilinmiyor")]:
    gelen = gercek_tur(veri)
    assert gelen.upper() == beklenen.upper(), f"{veri[:8]} ile başlayan dosya {beklenen} olmalı, {gelen} çıktı."`,ipuclari:[`PNG satırını örnek al: önce imza, sonra iki nokta, sonra tırnak içinde türün adı, en sonda virgül.`,'PDF satırı: `b"%PDF": "PDF",`','ZIP satırı: `b"PK": "ZIP",`'],aciklama:"Program dosyanın adını hiç sormuyor. Gerçek `file` komutu da böyle bir imza tablosu kullanır, yalnız tablosu çok daha büyüktür. Bu denetim türü söyler, dosyanın zararsız olduğunu kanıtlamaz."},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Dosya uzantısının başlıca görevi nedir?`,secenekler:[{metin:`Dosyanın içeriğini şifrelemek`,aciklama:`Uzantı adın bir parçasıdır, içeriğe dokunmaz.`},{metin:`Dosyanın boyutunu belirlemek`,aciklama:`Boyutu içerideki bayt sayısı belirler.`},{metin:`Hangi programla açılacağı konusunda ipucu vermek`,dogru:!0,aciklama:`Özellikle Windows, çift tıklanınca açılacak programı uzantıya göre seçer.`},{metin:`Dosyanın denetlendiğini ve güvenli olduğunu göstermek`,aciklama:`Uzantıyı herkes istediği gibi yazabilir; güvence vermez.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:"`ozet.tar.gz` dosyasının son uzantısı nedir?",cevaplar:[`gz`,`.gz`],aciklama:`Bu, meşru bir çift uzantıdır: dosyalar tar ile birleştirilmiş, sonra gzip ile sıkıştırılmıştır. Her çift uzantı kötü niyetli değildir.`},{id:`s3`,zorluk:`orta`,tur:`log`,soru:"İndirilenler klasöründe `file *` komutunun çıktısı aşağıda. Hangi dosyaya dokunmadan önce soru sormalısın?",metin:`afis.png:       PNG image data
odev.docx:      Zip archive data
fatura.pdf:     PE32 executable (GUI) Intel 80386, for MS Windows
notlar.txt:     Unicode text, UTF-8 text`,secenekler:[{metin:`afis.png`,aciklama:`Uzantı ile içerik uyumlu.`},{metin:`fatura.pdf`,dogru:!0,aciklama:`Adı PDF ama içeriği bir Windows programı. Yanlış etiket bilerek konmuş olabilir; açma ve bildir.`},{metin:`odev.docx`,aciklama:`DOCX dosyaları ZIP tabanlıdır. Bu çıktı beklenen bir sonuçtur.`},{metin:`notlar.txt`,aciklama:`Metin dosyası ve içeriği de metin.`}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:"`resim.png` dosyasının adını `resim.txt` yaparsan ne olur?",secenekler:[{metin:`Görüntü silinir ve yerine aynı görüntüyü anlatan bir metin gelir`,aciklama:`Ad değişikliği tek bir baytı bile değiştirmez.`},{metin:`Dosya metne dönüştürülür`,aciklama:`Dönüştürme, içeriğin bir programla yeniden yazılmasını gerektirir.`},{metin:`İçerik aynı kalır; metin düzenleyici anlamsız karakterler gösterir`,dogru:!0,aciklama:`Düzenleyici PNG baytlarını harf gibi okumaya çalışır. Adı geri alınca görüntü yine açılır.`}]},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:`Windows'ta uzantıların gizlenmesi neden risk oluşturur?`,secenekler:[{metin:"`fatura.pdf.exe` ekranda `fatura.pdf` gibi görünebilir",dogru:!0,aciklama:`Son uzantı saklanınca program bir belge gibi algılanır. MITRE ATT&CK bunu T1036.007 koduyla tanımlar.`},{metin:`Uzantısı gizlenen dosyalar zamanla bozulur ve açılamaz`,aciklama:`Ayar yalnız görüntüyü etkiler, dosya aynı kalır.`},{metin:`Dosyalar internetten görünür hâle gelir`,aciklama:`Bu ayarın ağ erişimiyle ilgisi yoktur.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:"Bir web sitesi yalnız resim yüklenmesine izin vermek istiyor ve dosya adının `.jpg` ile bitmesini yeterli sayıyor. En doğru değerlendirme hangisidir?",secenekler:[{metin:`Yeterlidir, çünkü uzantı türü belirler`,aciklama:`Uzantıyı yükleyen kişi yazar. Belirleyici değil, yalnız bir iddiadır.`},{metin:`Yetersizdir; içerik de denetlenmeli ve dosya çalıştırılamayacak bir yerde saklanmalıdır`,dogru:!0,aciklama:`Birden çok katman gerekir. İmza da taklit edilebildiği için tek başına hiçbir denetim yetmez.`},{metin:`Yetersizdir; uzantı yerine yalnız dosya boyutuna bakmak daha güvenlidir, çünkü boyut taklit edilemez`,aciklama:`Boyut sınırı yararlıdır ama türü söylemez; istenen boyutta dosya hazırlamak da kolaydır.`},{metin:`Yeterlidir, ama uzantı büyük harfle yazılmalıdır`,aciklama:`Harf büyüklüğü dosyanın içeriği hakkında bilgi vermez.`}]}],h=[{on:`Uzantı dosyanın türünü kanıtlar mı?`,arka:`Hayır. Adın bir parçasıdır ve herkes değiştirebilir. Türü içerik belirler.`},{on:`Bir dosyanın gerçek uzantısı hangisidir?`,arka:`Son noktadan sonra gelen bölüm.`},{on:`Linux'ta gerçek tür nasıl denetlenir?`,arka:"`file dosya` komutuyla."},{on:`Çift uzantı aldatmacası nedir?`,arka:"Programa `fatura.pdf.exe` gibi ad verip son uzantının gizlenmesinden yararlanmak."},{on:`DOCX dosyası neden ZIP olarak görünebilir?`,arka:`Çünkü DOCX biçimi ZIP arşivi üzerine kuruludur.`}],g=[{terim:`Uzantı`,en:`file extension`,tanim:`Dosya adının son noktasından sonraki bölüm; tür hakkında ipucu verir.`},{terim:`Çift uzantı`,en:`double extension`,tanim:`Adda art arda iki uzantı bulunması. Meşru olabilir veya gerçek türü gizlemek için kullanılabilir.`},{terim:`Medya türü`,en:`media type (MIME type)`,tanim:`Web'de içeriğin türünü bildiren etiket: image/png, text/html gibi.`}],_=[{ad:`MITRE ATT&CK T1036.007: Çift dosya uzantısı`,url:`https://attack.mitre.org/techniques/T1036/007/`},{ad:`Linux kılavuz sayfaları: file(1)`,url:`https://man7.org/linux/man-pages/man1/file.1.html`},{ad:`MDN: Medya türleri (MIME)`,url:`https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/MIME_types`},{ad:`W3C: PNG belirtimi, imza bölümü`,url:`https://www.w3.org/TR/png-3/`},{ad:`Microsoft Destek: Windows'ta yaygın dosya adı uzantıları ve gösterilmesi`,url:`https://support.microsoft.com/en-us/windows/da4a4430-8e76-89c5-59f7-1cdbbc75cb01`},{ad:`WHATWG: MIME Sniffing (imza tablosu)`,url:`https://mimesniff.spec.whatwg.org/`}],v={Sezgi:`Mutfakta üzerinde "şeker" yazan bir kavanoz var. İçine biri tuz koymuş. Etiket çayının tadını değiştirmez; kavanozun içinde ne varsa onu içersin. Emin olmak için etiketi okumak yetmez, bir parça tatmak gerekir.

**Dosya uzantısı** bu etikettir. \`foto.jpg\` adındaki \`.jpg\`, "içimde bir JPEG görüntüsü var" iddiasıdır. İddia çoğu zaman doğrudur ve işi kolaylaştırır. Ama etiketi yazan kişi yanılmış veya seni yanıltmak istemiş olabilir. İçeriği tatmanın karşılığı, dosyanın ilk baytlarına bakmaktır.

Benzetmenin sınırı: Yanlış kavanozdan bir tutam tatmak zararsızdır. Şüpheli bir dosyayı "bakmak için" **açmak** ise zararsız olmayabilir. Bu yüzden dosyayı çalıştırmadan inceleyen araçlar kullanılır.`,"Teknik anlatım":'### Uzantı ne yapar\n\n**Uzantı**, dosya adının son noktasından sonra gelen bölümdür. Adın bir parçasıdır, dosyanın içinde ayrıca yazmaz. İşletim sistemi onu ipucu olarak kullanır: `.pdf` dosyasına çift tıklarsan belge görüntüleyici, `.mp3` dosyasına tıklarsan müzik çalar açılır.\n\nSistemler uzantıya aynı ağırlığı vermez:\n\n- **Windows** çift tıklanan dosyayla ne yapacağına büyük ölçüde uzantıya bakarak karar verir. `.exe` uzantılı dosyayı program olarak çalıştırır.\n- **Linux** terminalinde bir dosyanın çalıştırılabilmesi uzantıya değil **çalıştırma iznine** bağlıdır. Masaüstü programları ise uzantıya ve içeriğe birlikte bakabilir.\n- **Tarayıcı** web\'den gelen içerikte öncelikle dosya adına değil, sunucunun bildirdiği **medya türüne** (MIME type) bakar: `image/png` gibi.\n\nYaygın uzantıları gruplar hâlinde tanımak işine yarar:\n\n| Grup | Örnek uzantılar | Dikkat |\n|---|---|---|\n| Belge | `.txt` `.pdf` `.docx` | Bazı belgeler içinde betik taşıyabilir |\n| Görüntü, ses | `.jpg` `.png` `.mp3` | Genellikle düşük risk |\n| Arşiv | `.zip` `.7z` `.tar.gz` | İçindekileri ayrıca denetle |\n| Çalıştırılabilir | `.exe` `.msi` `.bat` `.ps1` `.sh` `.apk` `.lnk` | Açmak, kod çalıştırmaktır |\n\n### Gerçek tür nereden anlaşılır\n\nBirçok dosya biçimi sabit baytlarla başlar. [Dosya biçimleri dersinde](ders:0.2.5) gördüğün bu **imza**, içeriğin ne olduğunu adından bağımsız olarak gösterir. PNG `89 50 4E 47`, PDF `25 50 44 46`, ZIP `50 4B` ile başlar.\n\nLinux\'taki `file` komutu üç aşamada bakar: önce dosya sistemi bilgisine (boş mu, klasör mü), sonra imza tablosuna, en son metin olup olmadığına. İlk başarılı sonuçta durur. Dosyayı çalıştırmaz.\n\n`file` çıktısı bazen şaşırtır. `.docx` için "Microsoft Word 2007+" yerine "Zip archive" görmek de olağandır, çünkü DOCX içinde birkaç dosya bulunan bir ZIP arşividir. `file` arşivin içindeki adları tanıyamazsa yalnız dıştaki türü söyler. `.apk` ve `.jar` da böyledir. Uyumsuzluk gördüğünde hemen alarm verme, önce o biçimin ne üzerine kurulu olduğunu düşün.\n\nİmza da kesin kanıt değildir. Birisi dosyanın başına bilerek başka bir türün baytlarını koyabilir. Düz metin gibi bazı türlerin ise imzası yoktur. Yani imza uzantıdan güçlü bir ipucudur, ama tek başına "güvenlidir" dedirtmez.\n\n### Çift uzantı\n\n`fatura.pdf.exe` adında iki uzantı var gibi görünür, geçerli olan **sondakidir**: `.exe`. Windows "bilinen dosya türlerinin uzantılarını gizle" ayarı açıkken son uzantıyı saklar ve ekranda yalnız `fatura.pdf` kalır. Program kendi simgesini de belirleyebildiği için PDF simgesi taşıyabilir. Görünen ad ve simge birlikte yanıltır. Aynı aldatmaca kısayol dosyalarıyla da yapılır: MITRE, `.pdf.lnk` ile biten adların kullanıldığı saldırıları kaydetmiştir. `.lnk` bir Windows kısayoludur ve tıklanınca başka bir programı başlatabilir.\n\nHer çift uzantı kötü değildir. `yedek.tar.gz` iki işlemi anlatır ve çok yaygındır. Sorulacak soru şudur: Son uzantı, çalıştırılabilir bir tür mü ve ad bunu saklamaya mı çalışıyor?\n\n### Bir dosya açılmıyorsa\n\nYanlış uzantı her zaman saldırı değildir. Bir fotoğraf `.dat` adıyla kaydedilmiş, bir indirme yarıda kalmış olabilir. Sırayla git: `file` ile türe bak, `ls -l` ile boyutun sıfır olup olmadığını denetle, sonra bir **kopyanın** adını düzelt. Özgün dosyayı değiştirmeden bırak.',Örnekler:`İlk örnek, üç dosyanın adını ve gerçek türünü karşılaştırır. Dosyalar zararsız, birkaç baytlık denemelerdir.

\`\`\`bash calistir
echo "alisveris listesi" > foto.jpg
echo "%PDF-1.7 deneme" > belge.txt
echo "merhaba" > not.txt
file foto.jpg belge.txt not.txt
mv foto.jpg liste.txt
file liste.txt
\`\`\`
\`\`\`cikti
foto.jpg: ASCII text
belge.txt: PDF document
not.txt: ASCII text
liste.txt: ASCII text
\`\`\`

**Satır satır**

- İlk satır adı \`.jpg\` olan bir metin dosyası oluşturur. Ad yalan söylüyor.
- İkinci satır \`%PDF\` ile başlayan ama adı \`.txt\` olan bir dosya üretir.
- \`file\` üç dosyanın da içeriğine bakar ve adlara aldırmaz. \`belge.txt\` yalnız imza taşıdığı için PDF olarak tanındı; geçerli bir belge değildir. İmzanın neden tek başına yetmediği burada görülür.
- \`mv\` adı düzeltir. Son satırda tür değişmedi, çünkü içerik zaten metindi. Gerçek \`file\` komutunun çıktısı daha ayrıntılı olabilir.

İkinci örnek, bir ad listesinde dikkat edilmesi gerekenleri işaretler.

\`\`\`python calistir
calisan = ["exe", "msi", "bat", "ps1", "apk", "sh"]
belge = ["pdf", "docx", "jpg", "png", "txt"]

for ad in ["rapor.pdf", "fatura.pdf.exe", "yedek.tar.gz", "kurulum.msi"]:
    parcalar = ad.lower().split(".")
    son = parcalar[-1]
    onceki = parcalar[-2]
    if son in calisan and onceki in belge:
        print(ad, "-> DİKKAT: belge gibi görünen program")
    elif son in calisan:
        print(ad, "-> program")
    else:
        print(ad, "-> son uzantı:", son)
\`\`\`
\`\`\`cikti
rapor.pdf -> son uzantı: pdf
fatura.pdf.exe -> DİKKAT: belge gibi görünen program
yedek.tar.gz -> son uzantı: gz
kurulum.msi -> program
\`\`\`

**Satır satır**

- İlk iki satır iki listedir: çalıştırılabilen türler ve belge ya da görüntü türleri.
- \`ad.lower()\` harfleri küçültür, yoksa \`.EXE\` gözden kaçardı. \`split(".")\` adı noktalardan böler.
- \`parcalar[-1]\` son parçayı, \`parcalar[-2]\` ondan öncekini verir.
- \`if ... and ...\` yalnız iki koşul birlikte sağlanınca uyarır: son parça program ve önceki parça belge.
- \`yedek.tar.gz\` çift uzantılıdır ama uyarı almaz. \`kurulum.msi\` program olduğunu saklamaz; yine de kaynağına güvenmen gerekir.`,"Sık yapılan hatalar":`- **Simgeye bakıp tür söylemek.** Program kendi simgesini seçebilir. Düzeltme: Uzantıların görünmesini aç ve son uzantıyı oku.
- **Uzantıyı değiştirip dönüştürdüğünü sanmak.** Baytlar aynı kalır. Düzeltme: Dosyayı uygun programda açıp öteki biçimde kaydet.
- **"Antivirüs bir şey demedi, güvenli" demek.** Hiçbir araç her şeyi yakalamaz. Düzeltme: Kaynağı doğrula; beklemediğin eki gönderene başka bir yoldan sor.
- **Şüpheli dosyayı merak edip açmak.** İnceleme ile çalıştırma farklıdır. Düzeltme: Açmadan \`file\` veya onaltılık dökümle bak ya da uzmanına ilet.`,"Güvenlik döngüsü":`### Neden

İnsanlar tanıdık bir ad ve simge görünce belge açtığını düşünür, oysa bir programa kendi hesabının yetkisini verir. Saldırgan için teknik bir açık bulmaktan kolaydır. MITRE ATT&CK bu yöntemi "Masquerading: Double File Extension" (T1036.007) adıyla kayda geçirmiştir.

### Tespit

Uzantıların görünmesini aç: Windows 11 Dosya Gezgini'nde Görünüm, Göster, Dosya adı uzantıları. Ekin adını sonuna kadar oku; araya çok sayıda boşluk konup asıl uzantı ekranın dışına itilmiş olabilir. Kurumda, son uzantısı çalıştırılabilir olup öncesinde belge uzantısı bulunan adlar için e-posta ve uç nokta kayıtlarında kural yaz. \`file\` sonucu ile uzantı uyuşmuyorsa incelemeye al.

### Düzeltme

Böyle bir dosyayı yalnız indirdiysen çalıştırma, sil ve gönderimi bildir. Çalıştırdıysan ağ bağlantısını kes, bilgisayarı kullanmayı bırak ve bilgi işlem birimine haber ver. Parolalarını **başka ve temiz** bir cihazdan değiştir. Kanıt gerekebileceği için kurum bilgisayarında dosyayı kendin silme.

### Önleme

Uzantı gizleme ayarını bütün bilgisayarlarda kapat. E-posta sunucusunda çalıştırılabilir ekleri engelle. Günlük işlerde yönetici hesabı kullanma. Dosya yükleme kabul eden bir uygulama yazıyorsan yalnız uzantıya güvenme: izin listesi kullan, içeriği denetle, dosyayı yeniden adlandır ve çalıştırılamayacak bir yerde sakla.`,Özet:`- Uzantı bir etikettir; açılacak programı seçmeye yardım eder ama türü kanıtlamaz.
- Geçerli uzantı son noktadan sonra gelendir. \`fatura.pdf.exe\` bir programdır.
- İmza ve \`file\` komutu içeriğe bakar; uzantıdan güçlü ama kusursuz olmayan bir kanıttır.
- Uzantıların görünmesini aç, beklemediğin eki çalıştırma, kaynağını doğrula.
- Adı değiştirmek dosyayı dönüştürmez.`},y={id:e,baslik:t,sure:30,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};