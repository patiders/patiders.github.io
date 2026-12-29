var e=`0.6.4`,t=`Telif, lisans ve açık kaynak`,n=35,r=[`0.6.1`],i=[`Bilgisayar programının neden eser sayıldığını ve hakların kime ait olduğunu açıklayabilirsin`,`Lisansı olmayan bir kodu neden serbestçe kullanamayacağını söyleyebilirsin`,`İzin veren lisans ile aynı lisansı koruyan (copyleft) lisans arasındaki farkı ayırt edebilirsin`,`Projene lisans dosyası ve SPDX kimliği ekleyebilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-C`,l=`ajan-inceleyici-2`,u=`2026-12-22`,d={tur:`karsilastirma`,baslik:`İki lisans ailesi`,sol:{baslik:`İzin veren (MIT)`,metin:`Kullan, değiştir, dağıt, sat. Koşul: telif bildirimini ve izin metnini kopyaların içinde koru.`,kod:`SPDX-License-Identifier: MIT`},sag:{baslik:`Copyleft (GPL)`,metin:`Kullan, değiştir, dağıt, sat. Ek koşul: değiştirip dağıttığın eserin tamamını aynı lisansla ver, kaynak kodunu sun.`,kod:`SPDX-License-Identifier: GPL-3.0-or-later`}},f=[{yonerge:`Bir depoda işine yarayan kod buldun. Lisans dosyası yok, README'de de bir izin yazmıyor. Kodu projene kopyalayıp yayımlayabilir misin? (evet/hayır)`,ipucu:`Sessizlik izin midir?`,cevaplar:[`hayır`,`hayir`],aciklama:`Çoğaltma, işleme ve yayma hakkı eser sahibine aittir. İzin yoksa sahibinden lisans eklemesini isteyebilir veya lisanslı başka bir kod arayabilirsin.`},{yonerge:"Bir dosyanın başında `SPDX-License-Identifier: MIT` yazıyor. Bu dosya hangi lisansla dağıtılıyor?",ipucu:`İki noktanın sağına bak.`,cevaplar:[`MIT`,`MIT lisansı`,`MIT License`],aciklama:`SPDX kimliği, lisansın kısa ve makinece okunabilen adıdır. Uzun metni her dosyaya kopyalama ihtiyacını azaltır.`},{yonerge:`GPL ile lisanslı bir programı değiştirdin ve değiştirilmiş hâlini başkalarına dağıttın. Eserinin tamamını hangi lisansla vermelisin?`,ipucu:`Copyleft, lisansın devam etmesini ister.`,cevaplar:[`GPL`,`aynı lisans`,`GPL-3.0`,`GPLv3`,`aynı lisansla`,`aynı lisans ile`,`GPL ile`,`GPL lisansı`,`GPL-3.0-or-later`,`GPL 3`,`GPL 3.0`],aciklama:`GPL'nin 5. bölümü, değiştirilmiş eserin bütün olarak aynı lisansla lisanslanmasını koşul yapar. Yalnız kendi bilgisayarında kullanıp dağıtmıyorsan bu koşul doğmaz.`},{yonerge:`Ödevinde bir makaleden üç cümle aldın. FSEK m.35'e göre alıntının yanında neyi mutlaka belirtmelisin?`,ipucu:`Okuyan kişi cümlenin nereden geldiğini görebilmeli.`,cevaplar:[`kaynak`,`kaynağı`,`kaynağını`,`kaynak ve yazar`,`eserin ve sahibinin adını`,`eser ve eser sahibi`,`kaynak gösteririm`],aciklama:`Alıntı belli olacak biçimde yapılır; ilim eserlerinde eserin, sahibinin adı ve alındığı yer belirtilir.`}],p={dil:`bash`,yonerge:'Kendi yazdığın küçük programı MIT lisansıyla paylaşmaya hazırla. `selam.py` adında bir dosya oluştur. İlk satırı `# SPDX-License-Identifier: MIT`, ikinci satırı `print("selam")` olsun. `>` dosyayı baştan yazar, `>>` sonuna satır ekler. İkinci satırın içinde çift tırnak olduğu için metnin tamamını tek tırnak içine al.',baslangic:`echo "print" > selam.py
cat selam.py`,cozum:`echo '# SPDX-License-Identifier: MIT' > selam.py
echo 'print("selam")' >> selam.py
cat selam.py`,sinama:`[ -f selam.py ] || { echo "selam.py dosyası yok."; exit 1; }
[ "$(head -n 1 selam.py)" = "# SPDX-License-Identifier: MIT" ] || { echo "İlk satır tam olarak '# SPDX-License-Identifier: MIT' olmalı."; exit 1; }
grep -q '^print("selam")' selam.py || { echo "print satırı eksik. İkinci satırı >> ile ekle."; exit 1; }`,ipuclari:["İki `echo` komutu gerekir. Birincisi dosyayı başlatır, ikincisi sonuna ekler. Hangisinde `>`, hangisinde `>>` olmalı?","İlk komut: `echo '# SPDX-License-Identifier: MIT' > selam.py`. İkinci satırda `>>` kullan; tek `>` yazarsan ilk satır silinir.",`İkinci komut: \`echo 'print("selam")' >> selam.py\``],aciklama:"`#` işareti Python'da açıklama satırı başlatır; program bu satırı çalıştırmaz. Gerçek bir projede ayrıca MIT metninin tamamını, yıl ve adınla birlikte LICENSE dosyasına koyarsın."},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Bir programı yazdın ve hiçbir yere kaydettirmedin. FSEK'e göre eserin sahibi kimdir?`,secenekler:[{metin:`Programı ilk indiren kişi`,aciklama:`İndirmek sahiplik kazandırmaz.`},{metin:`Programı yazan kişi`,dogru:!0,aciklama:`m.8: Bir eserin sahibi onu meydana getirendir. İşini görürken yazan çalışan için hakların kullanımı m.18'de ayrıca düzenlenir.`},{metin:`Kayıt yapılana kadar kimse`,aciklama:`m.8 sahipliği eseri meydana getirmeye bağlar; orada kayıt koşulu yazmaz.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:"Lisansları kısa ve standart bir adla göstermek için kullanılan kimlik sistemi hangisidir? Dört harfle yaz: `____-License-Identifier: MIT`",cevaplar:[`SPDX`],aciklama:`SPDX lisans listesi her yaygın lisansa kısa bir kimlik verir.`},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:`Kod internette herkesin görebileceği bir yerde duruyor. Bu ne anlama gelir?`,secenekler:[{metin:`Kod kamu malıdır`,aciklama:`Koruma süresi eser sahibinin yaşamı boyunca ve ölümünden sonra 70 yıl sürer (m.27). Yayımlamak bu süreyi bitirmez.`},{metin:`Kaynağını ve yazarını açıkça belirtirsem istediğim gibi satabilirim`,aciklama:`Kaynak göstermek iyi bir davranıştır ama lisansın yerine geçmez.`},{metin:`Kodu okuyabilirim; başka kullanım için lisansa bakmam gerekir`,dogru:!0,aciklama:`Görmek ile çoğaltma ve yayma izni ayrı şeylerdir.`}]},{id:`s4`,zorluk:`orta`,tur:`hata`,soru:`Bir arkadaşın MIT lisanslı bir kütüphaneyi uygulamasına koydu ve aşağıdakini yaptı. Hangi adım lisansa aykırı?`,metin:`1) Kütüphaneyi indirdi
2) Uygulamasını ücretli yaptı
3) Dosyaların başındaki telif bildirimini ve lisans metnini sildi
4) Kütüphanede iki satırı değiştirdi`,secenekler:[{metin:`2. adım`,aciklama:`MIT metni kopyaları satmaya açıkça izin verir.`},{metin:`3. adım`,dogru:!0,aciklama:`MIT'nin temel koşulu, telif bildiriminin ve izin metninin bütün kopyalarda yer almasıdır.`},{metin:`4. adım`,aciklama:`Değiştirmek MIT'nin saydığı haklardan biridir.`},{metin:`Hepsi`,aciklama:`Üç adıma lisans izin veriyor; sorun yalnız bildirimin silinmesinde.`}]},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:`Bir lisans "Bu yazılım yalnız ticari olmayan amaçlarla kullanılabilir" diyor ve kaynak kodu açık. OSI tanımına göre bu açık kaynak lisansı mıdır?`,secenekler:[{metin:`Hayır, kullanım alanı kısıtlanıyor`,dogru:!0,aciklama:`Tanımın 6. ölçütü, belirli bir alanda, örneğin iş hayatında kullanımı yasaklamamayı ister.`},{metin:`Evet, kaynak kodu görülebiliyor`,aciklama:`Kodun görünmesi tek ölçüt değildir; tanımda on ölçüt vardır.`},{metin:`Evet, ücretsiz olan her yazılım açık kaynaktır`,aciklama:`Ücretsiz olmak ile açık kaynak olmak farklıdır. Kapalı kaynaklı ücretsiz programlar da vardır.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`GPL-3.0 lisanslı bir programı değiştirip yalnız kendi bilgisayarında kullanıyorsun, kimseye vermiyorsun. Kaynak kodunu yayımlamak zorunda mısın?`,secenekler:[{metin:`Evet, değiştirdiğin an yayımlamalısın`,aciklama:`Koşul değiştirmekle değil, eseri başkasına ulaştırmakla (convey) başlar.`},{metin:`Evet, ama yalnız ücretli bir programsa`,aciklama:`GPL'de kaynak kodu koşulu ücrete göre değişmez.`},{metin:`Hayır, kodun GPL olması artık bitmiştir`,aciklama:`Lisans sürer. Programı ileride dağıtırsan koşullar uygulanır.`},{metin:`Hayır, dağıtmadığın sürece bu koşul doğmaz`,dogru:!0,aciklama:`GPL-3.0 değişiklik yapıp özel olarak çalıştırmaya izin verir; kaynak kodu yükümlülüğü eseri başkalarına ulaştırınca başlar.`}]}],h=[{on:`Lisansı olmayan bir kodu ne yapabilirsin?`,arka:`Okuyabilirsin. Kanundaki dar istisnalar dışında kopyalama, değiştirme ve yayma için sahibinden izin gerekir.`},{on:`MIT lisansının temel koşulu nedir?`,arka:`Telif bildirimi ve izin metni bütün kopyalarda veya önemli bölümlerinde yer almalı.`},{on:`Copyleft ne demektir?`,arka:`Değiştirip dağıttığın eserin de aynı lisansla verilmesini isteyen yaklaşım. GPL örnektir.`},{on:`FSEK'e göre program fikri de korunur mu?`,arka:`Hayır. m.2, programın bir ögesine temel oluşturan düşünce ve ilkelerin eser sayılmayacağını söyler. Korunan, ifade ediliş biçimidir.`},{on:`Koruma süresi ne kadardır?`,arka:`Eser sahibi yaşadığı sürece ve ölümünden itibaren 70 yıl (FSEK m.27).`}],g=[{terim:`Telif hakkı`,en:`copyright`,tanim:`Eser sahibinin eseri çoğaltma, işleme, yayma gibi hakları ile adının belirtilmesi gibi manevi hakları.`},{terim:`Lisans`,en:`license`,tanim:`Hak sahibinin, eserin hangi koşullarla kullanılabileceğini yazdığı izin.`},{terim:`Açık kaynak`,en:`open source`,tanim:`Kaynak kodu sunulan ve lisansı kullanma, değiştirme ve dağıtma hakkı veren yazılım.`},{terim:`Copyleft`,en:`copyleft`,tanim:`Değiştirilip dağıtılan eserin aynı lisansı taşımasını isteyen lisans yaklaşımı.`},{terim:`Alıntı (iktibas)`,en:`quotation`,tanim:`Bir eserden belirli bir bölümü, kaynağını göstererek başka bir esere alma.`}],_=[{ad:`5846 sayılı Fikir ve Sanat Eserleri Kanunu, resmî metin`,url:`https://www.mevzuat.gov.tr/mevzuatmetin/1.3.5846.pdf`},{ad:`Open Source Initiative: Açık kaynak tanımı`,url:`https://opensource.org/osd`},{ad:`Open Source Initiative: MIT lisansı`,url:`https://opensource.org/license/mit`},{ad:`Open Source Initiative: GPL sürüm 3`,url:`https://opensource.org/license/gpl-3.0`},{ad:`SPDX lisans listesi`,url:`https://spdx.org/licenses/`}],v={Sezgi:`Komşun sana nefis bir kek ikram etti ve tarif defterini masada açık bıraktı. Tarifi okuyabilirsin. Peki defteri fotokopi çekip üstüne kendi adını yazarak satabilir misin? Defterin masada durması buna izin vermez. Komşun "İstediğin gibi kullan, yalnız adımı yaz" derse durum değişir. Bu cümle bir **lisanstır**.

Kod da böyledir. İnternette görünen her program birinin emeğidir ve bir sahibi vardır. Lisans, sahibin "Şu koşullarla kullanabilirsin" dediği yazıdır. Yoksa izin de yoktur.

Benzetmenin sınırı: Kek yapma fikri kimseye ait değildir ve aynı fikirden kendi tarifini yazabilirsin. Yazılımda da korunan düşünce değil, onun yazılmış hâlidir. Ayrıca yazılım lisansları bir cümleden uzundur ve koşulları birbirinden farklıdır.`,"Teknik anlatım":`> Bu ders genel bilgidir, hukuki danışmanlık değildir. Kanun metni 22.12.2026 tarihinde mevzuat.gov.tr üzerinden okundu. Kanun değişebilir; ticari bir proje için uzmana danış.

### Kanun programı nasıl görüyor

5846 sayılı Fikir ve Sanat Eserleri Kanunu (FSEK) m.2, her biçim altında ifade edilen bilgisayar programlarını ilim ve edebiyat eserleri arasında sayar. Yani yazdığın program, hukuk açısından bir kitap gibi eserdir. Aynı madde önemli bir sınır çizer: Programın bir ögesine temel oluşturan **düşünce ve ilkeler eser sayılmaz**. "Yapılacaklar listesi uygulaması" fikri herkese açıktır; senin yazdığın kod ise korunur.

Eserin sahibi onu meydana getirendir (m.8). Çalışanlar için ayrı bir kural vardır: Aksi sözleşmeden veya işin mahiyetinden anlaşılmadıkça, işini görürken meydana getirdiğin eser üzerindeki hakları seni çalıştıran kullanır (m.18).

Sahibin iki tür hakkı vardır:

- **Mali haklar:** işleme (m.21), çoğaltma (m.22), yayma (m.23), temsil (m.24) ve dijital iletim dahil umuma iletim (m.25).
- **Manevi haklar:** eserin sunulup sunulmayacağına karar verme (m.14), adının belirtilmesi (m.15), eserde değişiklik yapılmasını engelleme (m.16).

Programlarda çoğaltma geniş anlaşılır. m.22, geçici çoğaltmayı gerektirdiği ölçüde yükleme, çalıştırma ve depolamayı da kapsar. Koruma, eser sahibi yaşadığı sürece ve ölümünden itibaren 70 yıl sürer (m.27).

### İzinsiz neler yapılabilir

Kanun bazı serbest alanlar da bırakır.

- **Alıntı (m.35).** Alenileşmiş bir eserin bazı cümle ve fıkralarını bağımsız bir ilim ve edebiyat eserine alabilirsin. Alıntı belli olmalı ve kaynağı gösterilmelidir.
- **Kişisel kullanım (m.38).** Kâr amacı gütmeden, şahsen kullanmaya mahsus çoğaltma mümkündür. Bu, hak sahibinin meşru menfaatlerine haklı bir sebep olmadan zarar veremez.
- **Yasal kullanıcının hakları (m.38).** Programı yasal yoldan edinen kişinin onu yüklemesi, çalıştırması, hatalarını düzeltmesi ve kullanım için gerekliyse bir adet yedek alması sözleşmeyle engellenemez.

İhlalin karşılığı ağır olabilir. m.71, yazılı izin olmadan bir eseri işleyen, çoğaltan, dağıtan veya umuma iletenler için bir yıldan beş yıla kadar hapis veya adlî para cezası yazar. Başkasının eserine kendi eseri olarak ad koymak ve kaynak göstermeden alıntı yapmak da aynı maddede ayrıca düzenlenir; bu iki fiilin temel cezası altı aydan iki yıla kadar hapis veya adlî para cezasıdır. Başkasının eserini kendi adınla **dağıtır veya yayımlarsan** hapis cezasının üst sınırı beş yıla çıkar ve adlî para cezası seçeneği kalkar. m.75 bu suçların soruşturulmasını şikâyete bağlar.

### Açık kaynak ne demek

Open Source Initiative (OSI) açık kaynağı on ölçütle tanımlar. Özeti şudur: Yazılım serbestçe yeniden dağıtılabilmeli, kaynak kodu sunulmalı, değiştirilmiş hâlinin dağıtılmasına izin verilmeli ve hiçbir kişi, grup veya kullanım alanı dışlanmamalıdır. "Kodu görebiliyorum" veya "ücretsiz" demek açık kaynak demek değildir.

| Lisans | SPDX kimliği | Dağıtırken temel koşul |
|---|---|---|
| MIT | \`MIT\` | Telif bildirimini ve izin metnini koru |
| Apache 2.0 | \`Apache-2.0\` | Lisans ve bildirimleri koru, değiştirdiğin dosyaları belirt; açık patent izni içerir |
| GPL 3.0 | \`GPL-3.0-or-later\` | Değiştirdiğin eserin tamamını GPL ile ver, kaynak kodunu sun |

MIT ve Apache **izin veren** lisanslardır. GPL ise **copyleft** ailesindendir: Özgürlüğün, kodu senden alan kişiye de geçmesini ister. Birinin diğerinden iyi olduğu söylenemez; amaç farklıdır.

Üçü de yazılımın garanti verilmeden sunulduğunu söyler. Kod bozulursa yazarından zararını isteyebileceğini varsayma.

### Lisans nasıl eklenir

Projenin ana klasörüne lisans metnini \`LICENSE\` adıyla koyarsın. Her dosyanın başına da kısa kimliği yazarsın: \`SPDX-License-Identifier: MIT\`. SPDX, lisansların kısa adlarını standartlaştıran listedir. Böylece hem insan hem program dosyanın lisansını tek satırda görür.`,Örnekler:`Bu örnekte küçük bir projede hangi dosyanın lisans bilgisi taşıdığını ararız.

\`\`\`bash calistir
echo '# SPDX-License-Identifier: MIT' > hesap.py
echo 'print(2 + 2)' >> hesap.py
echo 'print("eski kod")' > bulunan.py
grep SPDX hesap.py
grep SPDX bulunan.py || echo "bulunan.py: lisans bilgisi yok, sahibini araştır"
\`\`\`
\`\`\`cikti
# SPDX-License-Identifier: MIT
bulunan.py: lisans bilgisi yok, sahibini araştır
\`\`\`

**Satır satır**

- İlk iki \`echo\` satırı \`hesap.py\` dosyasını oluşturur. \`>\` baştan yazar, \`>>\` sonuna ekler.
- Üçüncü satır, lisans bilgisi olmayan ikinci bir dosya oluşturur.
- \`grep SPDX hesap.py\` lisans satırını buldu ve gösterdi.
- Son satırda \`grep\` bir şey bulamadı. \`||\` işareti böyle durumda sağdaki uyarıyı yazdırır.

İkinci örnek, lisansın dağıtım koşulunu hatırlatan küçük bir sözlüktür.

\`\`\`python calistir
kosul = {
    "MIT": "bildirimi koru",
    "GPL-3.0-or-later": "bildirimi koru, aynı lisansla ver, kaynağı sun",
}

for lisans in ["MIT", "GPL-3.0-or-later", "yok"]:
    print(lisans, ":", kosul.get(lisans, "izin iste"))
\`\`\`
\`\`\`cikti
MIT : bildirimi koru
GPL-3.0-or-later : bildirimi koru, aynı lisansla ver, kaynağı sun
yok : izin iste
\`\`\`

**Satır satır**

- \`kosul\` sözlüğünde solda lisansın adı, sağda dağıtırken yapılacak iş durur.
- \`for\` döngüsü üç adı sırayla dener.
- \`kosul.get(lisans, "izin iste")\` sözlükte karşılık arar; bulamazsa ikinci değeri verir.
- "yok" sözlükte olmadığı için sonuç "izin iste" oldu. Lisanssız kodda doğru tutum da budur.`,"Sık yapılan hatalar":`- **"İnternette vardı, serbesttir" demek.** Erişebilmek izin değildir. Düzeltme: Önce LICENSE dosyasını ve README'yi ara.
- **MIT bildirimini silmek.** Tek temel koşulu bozmuş olursun. Düzeltme: Kullandığın kütüphanelerin bildirimlerini tek bir dosyada topla.
- **Kaynak göstermenin her şeyi çözdüğünü sanmak.** Kaynak göstermek alıntı için gereklidir, bir programın tamamını kopyalama hakkı vermez. Düzeltme: Lisansa bak.
- **Kendi projeni lisanssız bırakıp "herkes kullanabilir" sanmak.** Başkaları emin olamaz ve kullanmaz. Düzeltme: Ne istediğine karar ver ve bir lisans ekle.
- **İki lisansı okumadan karıştırmak.** Bazı koşullar birlikte sağlanamaz. Düzeltme: Bağımlılıklarının lisanslarını proje başında listele.`,Özet:`- Bilgisayar programı FSEK'e göre eserdir; sahibi onu meydana getirendir.
- Fikir korunmaz, fikrin yazılmış hâli korunur.
- Lisans yoksa çoğaltma, değiştirme ve yayma için izin gerekir.
- MIT bildirimi korumanı, GPL ayrıca aynı lisansı ve kaynak kodunu ister.
- Projene LICENSE dosyası ve SPDX kimliği ekle.`},y={id:e,baslik:t,sure:35,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};