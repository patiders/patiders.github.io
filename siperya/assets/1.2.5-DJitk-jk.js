var e=`1.2.5`,t=`Düzenli ifadeler (regex)`,n=55,r=[`1.2.4`],i=[`Karakter sınıfı, niceleyici, çapa ve grup kullanarak desen yazabilirsin`,`BRE, ERE ve Python yazımı arasındaki farkları ayırabilirsin`,`Kullanıcı girdisini bütününe uyan bir desenle doğrulayabilirsin`,`Aşırı geri izlemeye yol açan bir deseni tanıyıp düzeltebilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-F`,l=`ajan-inceleyici-10`,u=`2026-12-23`,d={tur:`akis`,baslik:`Bir desen parça parça nasıl okunur`,adimlar:[{baslik:`Çapa`,metin:"`^` eşleşmenin satır başında başlamasını ister. Önünde başka metin varsa desen uymaz.",kod:`^[A-Z]{2}-[0-9]{4}$`},{baslik:`Sınıf ve sayı`,metin:"`[A-Z]` tek bir büyük harf demektir, `{2}` bundan tam iki tane ister.",kod:`AB-2041  →  AB`},{baslik:`Düz karakter`,metin:"`-` köşeli ayracın dışında kendisidir, yalnız tireye uyar.",kod:`AB-2041  →  -`},{baslik:`Rakamlar ve son`,metin:"`[0-9]{4}` tam dört rakam, `$` ardından satırın bitmesini ister. `AB-20417` bu yüzden uymaz.",kod:`AB-2041  →  2041, son`}]},f=[{yonerge:`Tek bir rakama uyan karakter sınıfını köşeli ayraçla yaz.`,ipucu:`Aralık tireyle gösterilir.`,cevaplar:[`[0-9]`,`[[:digit:]]`,`[0123456789]`],aciklama:"`[0-9]` tam bir karakter tüketir; kaç tane olacağını niceleyici söyler."},{yonerge:`Bunu tam dört rakam isteyecek biçimde genişlet (genişletilmiş yazım, ERE).`,ipucu:`Süslü ayraç içinde sayı.`,cevaplar:[`[0-9]{4}`,`[[:digit:]]{4}`,`[0-9][0-9][0-9][0-9]`],aciklama:"Bu desen tek başına `120456` içinde de eşleşir, çünkü içinde dört rakam vardır."},{yonerge:`Şimdi satırın **yalnız** dört rakamdan oluşmasını iste.`,ipucu:`Başına ve sonuna çapa koy.`,cevaplar:[`^[0-9]{4}$`,`^[[:digit:]]{4}$`,`^[0-9][0-9][0-9][0-9]$`],aciklama:`Doğrulamada iki çapa da gerekir. Biri eksikse fazlalık içeri girer.`},{yonerge:"`dosya.txt` metnindeki noktaya, yalnız noktaya uyacak biçimde deseni yaz.",ipucu:`Nokta tek başına her karaktere uyar. Önüne kaçış koy.`,cevaplar:[`dosya\\.txt`,`dosya[.]txt`,`^dosya\\.txt$`,`^dosya[.]txt$`],aciklama:"Kaçışsız `dosya.txt`, `dosyaXtxt` metnine de uyar."}],p={dil:`python`,yonerge:"`gecerli_ad(metin)` işlevi bir hesap adını denetlesin. Kurallar: 3 ile 16 karakter arası; yalnız küçük harf (a-z), rakam ve alt çizgi; ilk karakter harf. Uyuyorsa `True`, uymuyorsa `False` dönsün. Başlangıç deseni fazlalıkları içeri alıyor.",baslangic:`import re

def gecerli_ad(metin):
    return re.search(r"[a-z0-9_]{3,16}", metin) is not None

print(gecerli_ad("deniz_42"), gecerli_ad("deniz; rm"))`,cozum:`import re

def gecerli_ad(metin):
    return re.fullmatch(r"[a-z][a-z0-9_]{2,15}", metin) is not None

print(gecerli_ad("deniz_42"), gecerli_ad("deniz; rm"))`,sinama:`for ad in ["ece", "deniz_42", "a__", "abcdefghijklmnop"]:
    assert gecerli_ad(ad) is True, f"{ad!r} geçerli olmalıydı."
for ad in ["", "ab", "abcdefghijklmnopq", "4deniz", "_ece", "Deniz", "deniz; rm", "ece\\n", "çınar", "a b c"]:
    assert gecerli_ad(ad) is False, f"{ad!r} geçersiz olmalıydı."`,ipuclari:["`re.search` metnin içinde bir yerde eşleşme arar. Bütün metnin uymasını `re.fullmatch` ister.",`İlk karakterin kuralı farklı; onu ayrı bir sınıf olarak yaz.`,"İlk harf 1 karakter tükettiği için kalanlar 2 ile 15 arasında olmalı: `[a-z][a-z0-9_]{2,15}`."],aciklama:"Yasak karakterleri listelemek yerine izin verilenleri tanımladın. `fullmatch`, sonda satır sonu karakteri olan `ece\\n` girdisini de reddeder."},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:"`colou?r` deseni (ERE) hangilerine uyar?",secenekler:[{metin:`color ve colour`,dogru:!0,aciklama:"`?` önündeki `u` harfini isteğe bağlı yapar: sıfır veya bir kez."},{metin:`Yalnız colour`,aciklama:"`?` olmasaydı böyle olurdu."},{metin:`colouur ve colour`,aciklama:"İki `u` için `+` veya `{1,2}` gerekirdi."}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`"Bir veya daha çok kez" anlamına gelen niceleyici işareti hangisidir (ERE)?`,cevaplar:[`+`,`{1,}`],aciklama:"`*` sıfır veya daha çok, `+` bir veya daha çok, `?` sıfır veya bir demektir."},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:"`grep 'a+' dosya` neden `aaa` satırını bulmuyor?",secenekler:[{metin:"`grep` büyük harf bekler",aciklama:`Harf duyarlılığı vardır ama desen de dosya da küçük harfli.`},{metin:`Desende çapa eksik`,aciklama:`Çapa eşleşmeyi daraltır; eksikliği eşleşmeyi engellemez.`},{metin:"Temel yazımda `+` düz bir artı işaretidir",dogru:!0,aciklama:"`grep` olağan durumda BRE kullanır. `grep -E 'a+'` yazınca `+` niceleyici olur."}]},{id:`s4`,zorluk:`orta`,tur:`log`,soru:"`grep -E '(4|5)[0-9]{2}' erisim.log` yalnız hata kodlu istekleri bulmak için yazıldı. Hangi satır yanlışlıkla gelir?",metin:`A  192.0.2.10 "GET /" 200 1830
B  192.0.2.11 "GET /yok" 404 210
C  192.0.2.12 "GET /katalog" 200 4120
D  192.0.2.13 "GET /ara" 500 98`,secenekler:[{metin:`A`,aciklama:`Bu satırda 4 veya 5 ile başlayan üç ardışık rakam yok; desen uymaz.`},{metin:`B`,aciklama:`404 bir hata kodudur; bu satırın gelmesi istenen sonuçtur.`},{metin:`C`,dogru:!0,aciklama:'Yanıt boyutu 4120 içindeki `412` desene uyar. Deseni konumla sabitle: `" [45][0-9]{2} `, yani tırnak, boşluk, kod, boşluk.'},{metin:`D`,aciklama:`500 bir hata kodudur; bu satırın gelmesi istenen sonuçtur.`}]},{id:`s5`,zorluk:`orta`,tur:`kod`,soru:`Günlükten IP adreslerini çıkar.`,dil:`bash`,yonerge:"`giris.log` dosyasındaki IPv4 adreslerini yalnız adres olarak, yinelenmeden ve sıralı yaz. `grep -oE` kullan. Sürüm numarası (`2.14.1`) çıktıda olmamalı.",kurulum:`printf 'surum 2.14.1 basladi\\nhata 203.0.113.9 deniz\\nhata 198.51.100.7 mert\\nhata 203.0.113.9 ece\\n' > giris.log`,baslangic:`grep -oE '[0-9.]+' giris.log | sort -u`,cozum:`grep -oE '([0-9]{1,3}\\.){3}[0-9]{1,3}' giris.log | sort -u`,sinama:`printf '198.51.100.7\\n203.0.113.9\\n' > beklenen.txt
echo "$CIKTI" > gelen.txt
diff beklenen.txt gelen.txt > /dev/null || { echo "Yalnız iki adres bekleniyordu."; exit 1; }
printf 'surum 3.0.2 basladi\\nhata 192.0.2.144 can\\nhata 192.0.2.144 can\\n' > giris.log
[ "$(bash -c "$KOD")" = "192.0.2.144" ] || { echo "Desen başka bir günlükte de yalnız adresi bulmalı."; exit 1; }`,ipuclari:[`Adres dört sayı ve aralarında üç noktadan oluşur.`,'`([0-9]{1,3}\\.){3}` üç kez "sayı ve nokta" ister. Ardına son sayıyı ekle.'],aciklama:"Desen biçimi denetler, değer aralığını değil: `999.1.1.1` de uyar. Bir adresin geçerliliğini ayrıştırıcıyla (Python'da `ipaddress`) sına."},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`Hangi desen, geri izlemeli bir motorda uzun ve uymayan girdide patlayan bir iş yükü yaratır?`,secenekler:[{metin:"`^[a-z]{1,64}$`",aciklama:`Tek niceleyici ve üst sınır var. Uymayan girdide hızla vazgeçer.`},{metin:"`^([a-z]+)+$`",dogru:!0,aciklama:"İç içe iki niceleyici aynı harfleri paylaşmanın üstel sayıda yolunu dener. `^[a-z]+$` aynı metinleri kabul eder ve bu sorunu taşımaz."},{metin:"`^[a-z]+-[0-9]+$`",aciklama:`İki niceleyici ayrı karakter kümelerine bakar ve arada sabit bir tire vardır; paylaşım belirsizliği yoktur.`}]}],h=[{on:"`*`, `+`, `?` ne demektir?",arka:`Sıfır veya çok, bir veya çok, sıfır veya bir.`},{on:"`^` işareti köşeli ayracın içinde ve dışında ne yapar?",arka:'Dışında satır başı. `[^0-9]` içinde ise "bunların dışında".'},{on:`BRE ile ERE arasındaki en görünür fark nedir?`,arka:"BRE'de `+ ? | ( ) { }` düz karakterdir. ERE'de (`grep -E`, `sed -E`) özeldir."},{on:`Python'da girdi doğrulamak için hangi işlev?`,arka:"`re.fullmatch`. Bütün metnin desene uymasını ister."},{on:`Üstel geri izlemenin tipik işareti nedir?`,arka:"İç içe niceleyici: `(a+)+`, `(a*)*` veya aynı metne uyan seçenekler: `(a|a)+`."}],g=[{terim:`Düzenli ifade`,en:`regular expression`,tanim:`Metin kümesini tarif eden desen dili.`},{terim:`Niceleyici`,en:`quantifier`,tanim:`Önündeki parçanın kaç kez yineleneceğini söyleyen işaret.`},{terim:`Çapa`,en:`anchor`,tanim:"Karakter tüketmeden konum isteyen işaret: `^` ve `$`."},{terim:`Geri izleme`,en:`backtracking`,tanim:`Motorun başarısız olunca önceki seçimlerini değiştirip yeniden denemesi.`},{terim:`İzin listesi`,en:`allowlist`,tanim:`Yalnız açıkça izin verilen değerlerin kabul edilmesi.`}],_=[{ad:`POSIX.1-2024: Düzenli ifadeler, bölüm 9`,url:`https://pubs.opengroup.org/onlinepubs/9799919799/basedefs/V1_chap09.html`},{ad:`Linux kılavuz sayfaları: grep(1)`,url:`https://man7.org/linux/man-pages/man1/grep.1.html`},{ad:`Python belgeleri: re modülü`,url:`https://docs.python.org/3/library/re.html`},{ad:`OWASP: Düzenli ifadeyle hizmet engelleme (ReDoS)`,url:`https://community.owasp.org/attacks/Regular_expression_Denial_of_Service_-_ReDoS`},{ad:`CWE-1333: Verimsiz düzenli ifade karmaşıklığı`,url:`https://cwe.mitre.org/data/definitions/1333.html`}],v={Sezgi:`Otoparkta plaka arıyorsun. Tam plakayı bilmiyorsun ama tarif edebiliyorsun: "34 ile başlıyor, sonra üç harf var, en sonda iki rakam." Görevli bu tarifi alıp her arabaya bakar: uyuyor mu, uymuyor mu?

Düzenli ifade bu tarifin yazıya dökülmüş hâlidir. Belirli bir metni değil, bir **metin ailesini** anlatır. "Üç harf" demek yerine \`[A-Z]{3}\`, "ile başlar" demek yerine \`^\` yazarsın.

Tarif gevşekse yanlış arabalar da uyar. "34 var mı?" dersen 06 DNZ 34 de listeye girer. Bu dersin yarısı desen yazmak, öbür yarısı deseni yeterince sıkı yazmaktır.

Benzetmenin sınırı: Görevli anlamı bilir, "bu plaka gerçek olamaz" diyebilir. Desen yalnız biçimi görür. \`99.99.2026\` tarih desenine uyar ama öyle bir gün yoktur.`,"Teknik anlatım":'### Yapı taşları\n\n| Yazım | Anlamı |\n|---|---|\n| `a` | Harfin kendisi |\n| `.` | Herhangi bir tek karakter |\n| `[abc]`, `[a-z]` | Kümeden bir karakter |\n| `[^0-9]` | Kümenin **dışından** bir karakter |\n| `*`, `+`, `?` | Sıfır-çok, bir-çok, sıfır-bir |\n| `{4}`, `{2,5}` | Tam 4, 2 ile 5 arası |\n| `^`, `$` | Satır başı, satır sonu |\n| `(ab)+` | Grup, bir bütün olarak yinelenir |\n| `web\\|posta` | Biri veya öbürü |\n| `\\.` | Noktanın kendisi |\n\nNiceleyici yalnız **önündeki tek parçaya** uygulanır. `ab+` bir `a` ve bir veya çok `b` demektir; `ab` çiftini yinelemek için `(ab)+` yazarsın.\n\nKabuktaki dosya adı kalıbıyla karıştırma. Orada `*.log` "ne olursa olsun, sonra .log" demektir. Düzenli ifadede aynı anlam `.*\\.log$` ile yazılır, çünkü `*` tek başına bir şey değil, önündekinin yinelenmesidir.\n\n### Üç lehçe\n\n| Lehçe | Nerede | Fark |\n|---|---|---|\n| BRE | `grep`, `sed` | `+ ? { } ( )` ve dikey çizgi düz karakterdir |\n| ERE | `grep -E`, `sed -E`, `awk` | Bunlar özel anlam taşır |\n| Perl ailesi | Python, JavaScript, `grep -P` | Ek olarak `\\d`, `\\w`, `\\s`, ileri bakış |\n\n`\\d` POSIX yazımında yoktur. Kabukta `[0-9]` veya `[[:digit:]]` yaz; her yerde çalışır. Python 3\'te metin üzerinde çalışan `\\d` yalnız 0-9 değil, başka yazıların rakamlarını da kabul eder. Doğrulamada `[0-9]` daha kesindir.\n\n### Açgözlülük\n\nNiceleyiciler alabildiği kadar çok karakter alır. `"a" ve "b"` metninde `".*"` ilk tırnaktan **son** tırnağa kadar uzanır. Çözüm, durulacak karakteri dışlamaktır: `"[^"]*"` ilk kapanışta durur. Python ve JavaScript\'te `.*?` de vardır, ama dışlayan sınıf hem daha açık hem her lehçede geçerlidir.\n\n### Aramak ve doğrulamak farklı işlerdir\n\nGünlükte arama yaparken metnin **bir yerinde** eşleşme yeter. Girdi doğrularken metnin **tamamı** uymalıdır. İkisini karıştırmak sık görülen bir açıktır: `[a-z]+` deseni `ece; rm -rf` metninde de eşleşir, çünkü içinde `ece` vardır.\n\nDoğrulamada iki çapayı da koy veya dilin bütün-metin işlevini kullan. Python\'da ince bir tuzak daha vardır: `$` metnin sonundaki satır sonu karakterinin hemen önüne de uyar. `re.fullmatch` bu boşluğu bırakmaz.\n\n### Desen de iş yükü üretir\n\nPython ve JavaScript\'in olağan motorları **geri izler**: bir yol tutmazsa önceki seçimi değiştirip yeniden dener. `^(a+)+$` deseninde 30 tane `a` ve ardından bir `!` verildiğini düşün. Motor uymadığını kesinleştirmek için `a` harflerini gruplara bölmenin her yolunu deneyebilir. 30 harfi ardışık öbeklere bölmenin 2²⁹, yani 536.870.912 yolu vardır. Kısa bir girdi sunucuyu uzun süre meşgul eder. Buna **ReDoS** denir.',Örnekler:`Kabukta arama ve parça çıkarma.

\`\`\`bash calistir
printf 'AB-2041 rafta\\nAB-20417 hatali\\nab-1000 kucuk\\nkod: CD-7788\\n' > kod.txt
echo "--- çapasız"
grep -E '[A-Z]{2}-[0-9]{4}' kod.txt
echo "--- sıkı"
grep -E '^[A-Z]{2}-[0-9]{4} ' kod.txt
echo "--- yalnız eşleşen parça"
grep -oE '[A-Z]{2}-[0-9]+' kod.txt
\`\`\`
\`\`\`cikti
--- çapasız
AB-2041 rafta
AB-20417 hatali
kod: CD-7788
--- sıkı
AB-2041 rafta
--- yalnız eşleşen parça
AB-2041
AB-20417
CD-7788
\`\`\`

**Satır satır**

- İlk desen metnin herhangi bir yerinde eşleşir. \`AB-20417\` içinde dört rakam bulunduğu için o da gelir.
- İkinci desen satır başını ve dört rakamdan sonra boşluğu ister. Fazla rakamlı satır elenir.
- \`ab-1000\` hiçbirine uymaz; \`[A-Z]\` büyük harf ister.
- \`-o\` satırın tamamını değil, yalnız eşleşen parçayı yazar. Günlükten alan çıkarmanın hızlı yoludur.

Şimdi Python'da doğrulama ile aramanın farkını görelim.

\`\`\`python calistir
import re

desen = r"[a-z]{3,10}"
for girdi in ["ece", "ece; rm", "ece\\n"]:
    ara = bool(re.search(desen, girdi))
    capa = bool(re.search("^" + desen + "$", girdi))
    tam = bool(re.fullmatch(desen, girdi))
    print(repr(girdi), ara, capa, tam)

metin = 'ad="ece" rol="okur"'
print(re.findall(r'".*"', metin))
print(re.findall(r'"([^"]*)"', metin))
\`\`\`
\`\`\`cikti
'ece' True True True
'ece; rm' True False False
'ece\\n' True True False
['"ece" rol="okur"']
['ece', 'okur']
\`\`\`

**Satır satır**

- \`r"..."\` ham metindir; ters eğik çizgiler Python tarafından yorumlanmaz.
- \`re.search\` tek başına üç girdiyi de kabul eder. Doğrulama için kullanılamaz.
- Çapalı arama noktalı virgüllü girdiyi reddeder ama sonu satır sonu olan metni kaçırır.
- \`re.fullmatch\` yalnız ilk girdiyi kabul eder.
- \`".*"\` açgözlüdür ve iki değeri tek parça sanır. \`[^"]*\` ilk tırnakta durur; ayraç içindeki bölüm sonuç olarak döner.`,"Sık yapılan hatalar":"- **Noktayı kaçışsız yazmak.** `10.5` deseni `1045` ile de uyar. Düzeltme: `10\\.5`.\n- **Aralığı `[A-z]` yazmak.** Bu aralık harflerin arasındaki `[`, `_`, `^` gibi işaretleri de içerir. Düzeltme: `[A-Za-z]`.\n- **`grep` ile `+` kullanıp sonuç alamamak.** Düzeltme: `grep -E`.\n- **Deseni tırnaksız vermek.** Kabuk `*` ve `$` işaretlerini önce kendisi yorumlar. Düzeltme: Tek tırnak.\n- **HTML, JSON veya e-posta adresini tek desenle çözmeye çalışmak.** Düzeltme: Ayrıştırıcı kullan; adres için doğrulama iletisi gönder.","Güvenlik döngüsü":`### Neden

Desen, çoğu uygulamada güvenilmeyen girdinin ilk kapısıdır. Kapı gevşekse zararlı parça geçer ve sonraki katmanda komut, sorgu veya yol olarak yorumlanır. Kapı kötü tasarlanmışsa saldırgan hiç içeri girmeden kapıyı meşgul eder: CWE-1333, tek bir isteğin işlemciyi tüketmesini anlatır.

### Tespit

Kod incelemesinde üç işareti ara: çapasız doğrulama, yasak karakter listesi (\`[;&]\` varsa reddet) ve iç içe niceleyici. Çalışan sistemde bir isteğin süresini ve girdinin uzunluğunu birlikte kaydet. Kısa girdide saniyeler süren istek, geri izlemenin tipik izidir.

### Düzeltme

Yasak listesini izin listesine çevir. \`fullmatch\` veya iki çapa kullan. \`(a+)+\` biçimini \`a+\` olarak sadeleştir. Desenden **önce** girdinin uzunluğunu sınırla; 64 karakterlik bir ad alanına 50.000 karakter gelmemelidir. Düzeltmeyi hem geçerli hem sınırdaki geçersiz örneklerle sına.

### Önleme

Desenleri adlandırılmış sabitler olarak tek yerde tut ve yanlarına uyan, uymayan örnekleri test olarak yaz. Dışarıdan gelen metni desen olarak **çalıştırma**. Doğrulama tek savunma değildir: veritabanında parametreli sorgu, kabukta tırnak ve argüman ayrımı yine gerekir. Yüksek hacimli işlerde geri izlemeyen bir motor (örneğin RE2) seçmeyi değerlendir.`,Özet:"- Desen bir metin ailesini tarif eder: sınıf, niceleyici, çapa ve grup temel taşlardır.\n- `grep` ve `sed` olağan durumda BRE kullanır; `-E` ile `+ ? { } ( )` özel anlam kazanır.\n- Aramada parça eşleşmesi yeter, doğrulamada bütün metin uymalıdır: `re.fullmatch`.\n- Yasakları değil izin verilenleri yaz, girdinin uzunluğunu sınırla.\n- İç içe niceleyici kısa girdiyle büyük iş yükü üretebilir; deseni sadeleştir."},y={id:e,baslik:t,sure:55,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};