var e=`1.2.3`,t=`Döngüler ve işlevler`,n=50,r=[`1.2.2`],i=["`for` ile dosya ve argüman listelerini güvenle gezebilirsin","`while read` ile bir dosyayı satır satır işleyebilirsin",`Yinelenen işi argüman alan bir işleve ayırabilirsin`,`Döngüdeki sayacın neden sıfır kaldığını (alt kabuk) açıklayıp düzeltebilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-F`,l=`ajan-inceleyici-10`,u=`2026-12-23`,d={tur:`akis`,baslik:`while read döngüsü bir dosyayı nasıl tüketir`,adimlar:[{baslik:`Dosya döngüye bağlanır`,metin:"`done < liste.txt` dosyayı döngünün tamamının girdisi yapar. Dosya bir kez açılır.",kod:`while IFS= read -r satir; do ... done < liste.txt`},{baslik:`read bir satır alır`,metin:`Kaldığı yerden sonraki satırı okur ve değişkene koyar. Başarılıysa çıkış kodu 0'dır.`,kod:`satir="pazartesi 14"`},{baslik:`Gövde çalışır`,metin:`Komutlar eldeki satırla işini yapar.`,kod:`toplam=$((toplam + sayi))`},{baslik:`Dosya biter`,metin:"`read` okuyacak satır bulamaz ve 1 döndürür. `while` bu kodu görüp durur.",kod:`read → 1, döngü biter`}]},f=[{yonerge:"Bulunduğun dizindeki bütün `.log` dosyalarını gezen döngünün ilk satırı `for f in ___; do` biçiminde. Boşluğa ne yazarsın?",ipucu:"`ls` çağırma. Kalıbı kabuk kendisi açar.",cevaplar:[`*.log`,`./*.log`],aciklama:"Kabuk kalıbı ada göre açar; boşluklu adlar da tek parça kalır. `$(ls *.log)` ise onları bölerdi."},{yonerge:`Döngünün gövdesinde bu dosyanın satırlarını sayan komutu yaz. Değişkeni doğru tırnakla.`,ipucu:"`wc` komutunun `-l` seçeneği.",cevaplar:[`wc -l "$f"`,`wc -l < "$f"`,'wc -l "${f}"'],aciklama:`Döngü değişkeni de her değişken gibi çift tırnak ister.`},{yonerge:"Dosyanın adı `yedek` olduğunda kalan adımları atlayıp sonraki dosyaya geçmek istiyorsun. Hangi komutu yazarsın?",ipucu:`Döngüyü bitirmez, yalnız bu turu keser.`,cevaplar:[`continue`],aciklama:"`break` döngüyü tamamen bitirir, `continue` sonraki tura geçer."},{yonerge:`Bir işlevin içindeki ilk argüman hangi değişkendedir?`,ipucu:`Betikteki yazımla aynı.`,cevaplar:[`$1`,`"$1"`,"${1}"],aciklama:"İşlev kendi `$1`, `$2`, `$#` değerlerini alır. Betiğinkiler o sırada görünmez, işlev bitince geri gelir."}],p={dil:`bash`,yonerge:"`gelen` dizinindeki her `.txt` dosyası için `AD: N satır` yaz (yalnız dosya adı, dizin olmadan). Boş dosyaları atla. En sonda işlenen dosya sayısını `Toplam: N dosya` olarak yaz. Başlangıç kodu boşluklu adlarda bozuluyor ve boş dosyayı da sayıyor.",kurulum:`mkdir gelen
printf 'a\\nb\\nc\\n' > gelen/kayit.txt
printf 'x\\ny\\n' > "gelen/yaz notu.txt"
: > gelen/bos.txt
echo z > gelen/resim.png`,baslangic:`toplam=0
for f in $(ls gelen); do
  echo "$f: $(wc -l < gelen/$f) satır"
  toplam=$((toplam + 1))
done
echo "Toplam: $toplam dosya"`,cozum:`toplam=0
for f in gelen/*.txt; do
  [ -s "$f" ] || continue
  echo "$(basename "$f"): $(wc -l < "$f") satır"
  toplam=$((toplam + 1))
done
echo "Toplam: $toplam dosya"`,sinama:`echo "$CIKTI" | grep -qx "kayit.txt: 3 satır" || { echo "kayit.txt satırı eksik veya yanlış."; exit 1; }
echo "$CIKTI" | grep -qx "yaz notu.txt: 2 satır" || { echo "yaz notu.txt tek dosya olarak işlenmedi."; exit 1; }
if echo "$CIKTI" | grep -q "bos.txt"; then echo "Boş dosya atlanmalıydı."; exit 1; fi
if echo "$CIKTI" | grep -q "resim"; then echo "Yalnız .txt dosyaları işlenmeliydi."; exit 1; fi
echo "$CIKTI" | grep -qx "Toplam: 2 dosya" || { echo "Toplam 2 olmalı."; exit 1; }
mkdir -p /tmp/sina/gelen && cd /tmp/sina
echo q > "gelen/ek not.txt"
bash -c "$KOD" | grep -qx "Toplam: 1 dosya" || { echo "Kod başka bir gelen dizininde de doğru saymalı. Dosyaları kalıpla gez."; exit 1; }`,ipuclari:["`$(ls gelen)` yerine doğrudan kalıp kullan: `gelen/*.txt`.",'Dosyanın boş olmadığını `[ -s "$f" ]` sınar. Değilse `continue`.','`basename "$f"` yolun son parçasını verir.'],aciklama:`Kalıp açılımı boşluklu adları bütün tutar ve uzantı süzmesini de yapar. Sayaç, atlama satırından sonra geldiği için boş dosya sayılmaz.`},m=[{id:`s1`,zorluk:`kolay`,tur:`bosluk`,soru:'`for i in {1..4}; do echo "$i"; done` kaç satır yazar?',cevaplar:[`4`,`dört`],aciklama:"`{1..4}` açılımı 1 2 3 4 üretir, gövde her biri için bir kez çalışır."},{id:`s2`,zorluk:`kolay`,tur:`secmeli`,soru:"`until` döngüsü ne zaman durur?",secenekler:[{metin:`Koşul komutu 0 döndürünce`,dogru:!0,aciklama:"`until`, `while` döngüsünün tersidir: koşul başarısız olduğu sürece sürer."},{metin:`Koşul komutu sıfırdan farklı döndürünce`,aciklama:"Bu `while` davranışıdır."},{metin:`Her zaman tam on tur sonra`,aciklama:`Yerleşik bir tur sınırı yoktur; koşul hiç sağlanmazsa döngü sonsuza dek sürer.`}]},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:`Dosyada üç satır var ama sonuç 0 çıkıyor. Neden?`,metin:`n=0
cat liste.txt | while read -r s; do
  n=$((n + 1))
done
echo "$n"`,secenekler:[{metin:"`n` değişkeni döngüden önce `local` ile tanımlanmamış",aciklama:"`local` yalnız işlev içinde anlamlıdır ve burada sonucu değiştirmez."},{metin:"`read -r` satırları saymaz, atlar",aciklama:"`-r` yalnız ters eğik çizgiyi olduğu gibi bırakır; satır atlamaz."},{metin:"Döngü alt kabukta çalışır, artan `n` orada kalır",dogru:!0,aciklama:"Borunun parçaları alt kabukta çalışır; alt kabuk değişkenin kopyasını artırır. `done < liste.txt` yazınca döngü ana kabukta çalışır."}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:"`for f in $(ls)` yazımının asıl sorunu nedir?",secenekler:[{metin:"`ls` çok yavaş bir komuttur",aciklama:`Fazladan bir süreç açılır ama sorun hız değildir.`},{metin:`Çıktı boşluklardan bölünür, ad parçalanır`,dogru:!0,aciklama:"`yaz notu.txt` iki ayrı tur olur. `for f in *` adları bozmadan verir."},{metin:`Döngü içinde komut yerleştirme yasaktır`,aciklama:`Söz dizimi geçerlidir; bu yüzden hata iletisi de almazsın.`}]},{id:`s5`,zorluk:`orta`,tur:`kod`,soru:`Satırları alanlara ayırarak topla.`,dil:`bash`,yonerge:"`satis.txt` her satırda bir gün ve bir sayı içeriyor. `while read` ile sayıları topla ve `Toplam: 42` biçiminde yaz.",kurulum:`printf 'pazartesi 14\\nsali 20\\ncarsamba 8\\n' > satis.txt`,baslangic:`toplam=0
cat satis.txt | while read -r gun adet; do
  toplam=$((toplam + adet))
done
echo "Toplam: $toplam"`,cozum:`toplam=0
while read -r gun adet; do
  toplam=$((toplam + adet))
done < satis.txt
echo "Toplam: $toplam"`,sinama:`[ "$CIKTI" = "Toplam: 42" ] || { echo "Beklenen: Toplam: 42. Gelen: $CIKTI"; exit 1; }
printf 'pazar 5\\ncuma 6\\n' > satis.txt
[ "$(bash -c "$KOD")" = "Toplam: 11" ] || { echo "Dosya değişince toplam da değişmeli. Sayıları dosyadan oku."; exit 1; }`,ipuclari:[`Döngünün hesabı doğru, ama sonuç ana kabuğa ulaşmıyor.`,"`cat ... |` kısmını kaldır, dosyayı `done < satis.txt` ile ver."],aciklama:"`read -r gun adet` ilk sözcüğü `gun`, kalanı `adet` değişkenine koyar. Yönlendirme alt kabuk açmadığı için toplam korunur."},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:'Dizinde hiç `.csv` yokken `for f in *.csv; do echo "$f"; done` ne yazar (Bash\'in olağan ayarında)?',secenekler:[{metin:`Hiçbir şey yazmaz`,aciklama:"Bunun için `shopt -s nullglob` açılmalıdır."},{metin:"`No such file or directory`",aciklama:`Kalıp açılımı hata üretmez; o ileti ancak bir komut dosyayı açmaya çalışınca gelir.`},{metin:"`*.csv`",dogru:!0,aciklama:'Eşleşme olmazsa kalıp olduğu gibi kalır ve gövde bir kez çalışır. Gövdenin başına `[ -e "$f" ] || continue` koy.'}]}],h=[{on:`Dizindeki dosyaları gezmenin güvenli yazımı nedir?`,arka:'`for f in *.txt; do [ -e "$f" ] || continue; ...; done`'},{on:`Dosyayı satır satır okumanın kalıbı nedir?`,arka:"`while IFS= read -r satir; do ...; done < dosya`"},{on:"`break` ve `continue` farkı nedir?",arka:"`break` döngüyü bitirir, `continue` yalnız bu turu atlar."},{on:`İşlev değer döndürmek için ne kullanır?`,arka:"Metin için `echo` ve `$(islev)`, başarı durumu için `return` kodu."},{on:"`komut | while ...` içinde artırılan sayaç neden kaybolur?",arka:`Borunun parçası alt kabukta çalışır; değişiklik ana kabuğa dönmez.`}],g=[{terim:`Döngü`,en:`loop`,tanim:`Bir komut öbeğinin liste veya koşul bitene kadar yinelenmesi.`},{terim:`İşlev`,en:`function`,tanim:`Ad verilmiş, argüman alabilen komut öbeği.`},{terim:`Alt kabuk`,en:`subshell`,tanim:`Ana kabuğun kopyası olan, değişiklikleri geri dönmeyen kabuk süreci.`},{terim:`Yerel değişken`,en:`local variable`,tanim:"`local` ile tanımlanan ve işlev bitince eski değerine dönen değişken."}],_=[{ad:`Linux kılavuz sayfaları: bash(1), Compound Commands ve FUNCTIONS`,url:`https://man7.org/linux/man-pages/man1/bash.1.html`},{ad:`POSIX.1-2024: Kabuk komut dili, 2.9.4 Bileşik komutlar`,url:`https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html`}],v={Sezgi:`Bir kütüphanede iade edilen kitapları rafa koyuyorsun. Her kitap için aynı işi yaparsın: etiketi oku, rafı bul, yerleştir. Kitap sayısı üç de olsa üç yüz de olsa talimat değişmez; yalnız elindeki kitap değişir. Döngü budur: sabit talimat, değişen nesne.

Sonra yeni bir görevli gelir. Ona her seferinde bütün adımları anlatmak yerine "şu kitabı yerleştir" dersin ve o ne yapacağını bilir. İşlev de budur: bir iş öbeğine ad verirsin, elindeki nesneyi argüman olarak uzatırsın.

Benzetmenin sınırı: Görevli yırtık bir etiketi fark edip sana sorar. Döngü sormaz, yanlış adla da aynı işi üç yüz kez yapar. Bu yüzden silme veya taşıma yapan bir döngüyü önce \`echo\` ile denersin.`,"Teknik anlatım":'### for: bilinen bir liste\n\n`for` bir sözcük listesini gezer. Liste birkaç yerden gelebilir:\n\n| Yazım | Neyi gezer |\n|---|---|\n| `for g in pzt sal car` | Elle yazılmış değerler |\n| `for f in *.log` | Kalıba uyan dosyalar |\n| `for i in {1..5}` | 1\'den 5\'e sayılar |\n| `for a in "$@"` | Betiğe verilen argümanlar |\n\nDosyalar için her zaman kalıp kullan, `$(ls)` değil. Kabuk kalıbı kendisi açtığında her ad tek parça kalır. `ls` çıktısı ise düz metindir ve boşluklardan bölünür.\n\nBir ayrıntı: hiçbir dosya uymazsa kalıp açılmadan kalır ve gövde `*.log` metniyle bir kez çalışır. Gövdenin ilk satırına `[ -e "$f" ] || continue` koyarsan bu tur atlanır.\n\n### while ve until: koşul sürdükçe\n\n`while komut` komut 0 döndürdüğü sürece, `until komut` 0 döndürene kadar yineler. `until` bir hizmetin hazır olmasını beklemek için kullanışlıdır. Böyle bir beklemeye her zaman üst sınır koy; koşul hiç sağlanmazsa döngü bitmez.\n\n### Dosyayı satır satır okumak\n\nKalıp şudur ve parçalarının her biri bir hatayı önler:\n\n```\nwhile IFS= read -r satir; do\n  echo "$satir"\ndone < liste.txt\n```\n\n- `IFS=` satır başı ve sonundaki boşlukların silinmesini engeller.\n- `-r` ters eğik çizgiyi olduğu gibi bırakır.\n- `< liste.txt` döngünün tamamına bağlanır.\n\nBir tuzak: dosyanın son satırı satır sonu karakteriyle bitmiyorsa `read` değişkeni doldurur ama 1 döndürür ve gövde o satır için çalışmaz. Dosyayı kendin üretmiyorsan koşulu `while IFS= read -r satir || [ -n "$satir" ]; do` biçiminde yaz.\n\nBirden çok değişken verirsen satır sözcüklere ayrılır: `read -r gun adet` ilk sözcüğü `gun`, kalanın tümünü `adet` içine koyar.\n\nAynı döngüyü `cat liste.txt | while ...` biçiminde de görürsün. Çalışır, ama borunun her parçası **alt kabukta** yürür. Döngü içinde artırdığın sayaç, döngü bitince ana kabukta eski değerindedir. `done < dosya` bu sorunu yaratmaz.\n\n### Döngüyü yönlendirmek\n\n`break` döngüyü bitirir, `continue` sonraki tura geçer. Koşulu iç içe `if` ile sarmak yerine "bu bana göre değil, atla" satırını en üste koymak gövdeyi düz tutar.\n\nUzun işlem yapan veya veri değiştiren döngüde önce kuru çalıştırma yap: `mv "$f" "$yeni"` yerine `echo mv "$f" "$yeni"` yaz, çıktıyı oku, sonra `echo` sözcüğünü kaldır.\n\n### İşlevler\n\n```\nsatir_say() {\n  local dosya="$1"\n  [ -f "$dosya" ] || return 1\n  wc -l < "$dosya"\n}\n```\n\nİşlev çağrılırken ayraç yazılmaz: `satir_say notlar.txt`. İçeride `$1`, `$#` ve `"$@"` işlevin kendi argümanlarıdır.\n\nİki tür sonuç verebilirsin. **Metin** sonucu `echo` ile yazılır ve çağıran `n=$(satir_say notlar.txt)` ile alır. **Başarı durumu** `return` ile verilir ve `if satir_say ...` ile sınanır. `return` yalnız 0-255 arası sayı taşır, metin veya büyük sayı taşımaz.\n\nDeğişkenler olağan durumda bütün betikte ortaktır. `local` bir değişkeni işleve özgü kılar; yoksa işlevin `i` değişkeni, onu çağıran döngünün `i` değişkenini bozabilir. İşlev bitince dışarıdaki aynı adlı değişken eski değeriyle durur. `local` yalnız işlevin içinde kullanılabilir.\n\nİşlevi kullanmadan önce tanımlaman gerekir. Betikte alışılmış sıra: ayarlar, işlevler, en altta ana akış.',Örnekler:`Dosyaları gezelim, birini atlayalım.

\`\`\`bash calistir
printf 'a\\nb\\n' > "ocak raporu.txt"
printf 'c\\n' > subat.txt
: > mart.txt
for f in *.txt; do
  if [ ! -s "$f" ]; then
    echo "atlandı: $f"
    continue
  fi
  echo "$f -> $(wc -l < "$f") satır"
done
for f in *.csv; do
  [ -e "$f" ] || continue
  echo "bu satır görünmez"
done
echo "bitti"
\`\`\`
\`\`\`cikti
atlandı: mart.txt
ocak raporu.txt -> 2 satır
subat.txt -> 1 satır
bitti
\`\`\`

**Satır satır**

- \`: > mart.txt\` boş bir dosya oluşturur. \`:\` hiçbir şey yapmayan komuttur.
- \`*.txt\` ada göre sıralı üç dosyaya açılır. \`ocak raporu.txt\` tek parçadır.
- \`[ ! -s "$f" ]\` dosya boşsa doğrudur; \`continue\` kalan satırları atlar.
- İkinci döngüde uyan dosya yoktur. \`f\` değeri \`*.csv\` metni olur, \`-e\` sınaması bunu yakalar.

İkinci örnek, işlev ile \`while read\` yapısını birleştirir ve alt kabuk farkını gösterir.

\`\`\`bash calistir
seviye() {
  if [ "$1" -ge 80 ]; then
    echo "yüksek"
  else
    echo "olağan"
  fi
}
printf 'web 91\\nposta 40\\nyedek 85\\n' > yuk.txt
yuksek=0
while read -r ad yuzde; do
  sonuc=$(seviye "$yuzde")
  echo "$ad: $sonuc"
  if [ "$sonuc" = "yüksek" ]; then yuksek=$((yuksek + 1)); fi
done < yuk.txt
echo "yüksek olan: $yuksek"
n=0
cat yuk.txt | while read -r x; do n=$((n + 1)); done
echo "borudan sonra n: $n"
\`\`\`
\`\`\`cikti
web: yüksek
posta: olağan
yedek: yüksek
yüksek olan: 2
borudan sonra n: 0
\`\`\`

**Satır satır**

- \`seviye\` tek argüman alır ve sonucu metin olarak yazar.
- \`read -r ad yuzde\` her satırı iki alana ayırır.
- \`$(seviye "$yuzde")\` işlevin yazdığı metni değişkene koyar.
- \`done < yuk.txt\` sayesinde \`yuksek\` ana kabukta artar ve 2 kalır.
- Son döngü borunun sağındadır. Üç tur atar ama artış alt kabukta kalır, sonuç 0 görünür.

Üçüncü örnek iki ince noktayı sınar: \`local\` ne yapar ve satır sonu olmayan son satıra ne olur?

\`\`\`bash calistir
genel() { i=99; }
yerel() { local i=99; }
i=1
yerel; echo "yerel sonrası i: $i"
genel; echo "genel sonrası i: $i"
printf 'pzt\\nsal' > gunler.txt
while IFS= read -r g; do echo "eksik: $g"; done < gunler.txt
while IFS= read -r g || [ -n "$g" ]; do echo "tam: $g"; done < gunler.txt
\`\`\`
\`\`\`cikti
yerel sonrası i: 1
genel sonrası i: 99
eksik: pzt
tam: pzt
tam: sal
\`\`\`

**Satır satır**

- \`yerel\` kendi \`i\` değişkenini değiştirir; dışarıdaki 1 olarak kalır.
- \`genel\` içinde \`local\` yoktur, bu yüzden betiğin \`i\` değişkeni 99 olur.
- \`printf\` son satıra \`\\n\` koymadı. İlk döngüde \`read\` \`sal\` değerini okur ama 1 döndürür ve gövde çalışmaz.
- \`|| [ -n "$g" ]\` okunmuş ama işlenmemiş bu son parçayı yakalar.`,"Sık yapılan hatalar":'- **`$(ls)` üzerinde dönmek.** Boşluklu adlar parçalanır. Düzeltme: `for f in *`.\n- **Döngü değişkenini tırnaksız kullanmak.** Kalıp adı korudu, `rm $f` yeniden böler. Düzeltme: `"$f"`.\n- **`read` komutunu `-r` olmadan yazmak.** `C:\\yeni` gibi değerlerde ters eğik çizgi yok olur. Düzeltme: `read -r`.\n- **`return "metin"` denemek.** `return` yalnız sayı alır. Düzeltme: `echo` ile yaz, `$( )` ile al.\n- **Silen döngüyü doğrudan çalıştırmak.** Düzeltme: Önce `echo rm "$f"` ile listeyi gör.',Özet:"- `for` listeyi, `while` koşulu izler; dosya listesi için kalıp kullan.\n- Dosya okumanın kalıbı `while IFS= read -r satir; do ... done < dosya` yazımıdır.\n- Borunun parçaları alt kabukta çalışır, orada değişen değişken geri dönmez.\n- İşlev kendi argümanlarını alır; metni `echo` ile, durumu `return` ile verir, iç değişkenini `local` ile saklar."},y={id:e,baslik:t,sure:50,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};