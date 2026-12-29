var e=`1.2.2`,t=`Koşullar ve çıkış kodları`,n=45,r=[`1.2.1`],i=[`Bir komutun başarılı olup olmadığını çıkış kodundan okuyabilirsin`,"`if`, `elif`, `else` ve `case` ile betiğe karar verdirebilirsin",`Dosya, metin ve sayı sınamalarında doğru işleci seçebilirsin`,`Kendi betiğinden anlamlı bir çıkış kodu ve hata iletisi döndürebilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-F`,l=`ajan-inceleyici-10`,u=`2026-12-23`,d={tur:`akis`,baslik:`Bir if kararı nasıl verilir`,adimlar:[{baslik:`Komut çalışır`,metin:"`if` bir doğru veya yanlış değeri değil, bir komut bekler ve onu çalıştırır.",kod:`if grep -q ERROR sunucu.log; then`},{baslik:`Çıkış kodu oluşur`,metin:`Komut biterken 0 ile 255 arasında bir sayı bırakır. 0 başarı, diğerleri başarısızlıktır.`,kod:`grep bulduysa 0, bulamadıysa 1, hata olduysa 2`},{baslik:`Dal seçilir`,metin:"Kod 0 ise `then` bölümü, değilse varsa `else` bölümü çalışır.",kod:`then echo "hata var"
else echo "temiz"`},{baslik:`Betik kendi kodunu bırakır`,metin:"`exit` ile verdiğin sayı, betiği çağıran programın kararını belirler.",kod:`exit 1`}]},f=[{yonerge:`Son çalışan komutun çıkış kodunu tutan özel değişkeni yaz.`,ipucu:`Dolar işareti ve bir noktalama işareti.`,cevaplar:[`$?`,`echo $?`,`echo "$?"`],aciklama:"`$?` her komuttan sonra değişir. Lazımsa hemen bir değişkene al."},{yonerge:"`ayar.conf` adlı olağan bir dosyanın var olduğunu sınayan `[ ]` ifadesini yaz.",ipucu:"Olağan dosya için `f` harfi. Köşeli ayraçların içinde boşluk bırak.",cevaplar:[`[ -f ayar.conf ]`,`[ -f "ayar.conf" ]`,`[ -f 'ayar.conf' ]`,`[[ -f ayar.conf ]]`],aciklama:"`-e` her tür için, `-f` olağan dosya, `-d` dizin içindir."},{yonerge:"`sayi` değişkeninin 10'dan **büyük** olduğunu sınayan ifadeyi `[ ]` ile yaz.",ipucu:`Sayılarda harfli işleç kullanılır: greater than.`,cevaplar:[`[ "$sayi" -gt 10 ]`,`[ $sayi -gt 10 ]`,'[ "${sayi}" -gt 10 ]'],aciklama:"`>` yazsaydın kabuk bunu dosyaya yönlendirme sayıp `10` adlı bir dosya oluştururdu."},{yonerge:`Betiğin başarısız bittiğini bildirmek istiyorsun. Çıkış kodu 1 ile bitiren komutu yaz.`,ipucu:`Betikten çıkma komutu ve bir sayı.`,cevaplar:[`exit 1`],aciklama:`Çağıran betik veya zamanlanmış görev bu sayıya bakarak karar verir.`}],p={dil:`bash`,yonerge:"`disk.txt` tek bir sayı içeriyor: dolu yüzde. Betik 90 ve üstünde `KRITIK`, 75 ile 89 arasında `UYARI`, altında `NORMAL` yazmalı. Dosya yoksa `VERI YOK` yazmalı. Şu an dosyayı denetlemiyor ve sınırları yanlış uyguluyor. Karar bölümünü `degerlendir` işlevinin içinde düzelt; işlev dosya adını `$1` olarak alır.",kurulum:`echo 92 > disk.txt`,baslangic:`degerlendir() {
  yuzde=$(cat "$1")
  if [ "$yuzde" -gt 75 ]; then
    echo "UYARI"
  elif [ "$yuzde" -gt 90 ]; then
    echo "KRITIK"
  else
    echo "NORMAL"
  fi
}
degerlendir disk.txt`,cozum:`degerlendir() {
  if [ ! -f "$1" ]; then
    echo "VERI YOK"
    return 1
  fi
  yuzde=$(cat "$1")
  if [ "$yuzde" -ge 90 ]; then
    echo "KRITIK"
  elif [ "$yuzde" -ge 75 ]; then
    echo "UYARI"
  else
    echo "NORMAL"
  fi
}
degerlendir disk.txt`,sinama:`for cift in 92:KRITIK 90:KRITIK 89:UYARI 75:UYARI 74:NORMAL 0:NORMAL; do
  echo "\${cift%:*}" > sina.txt
  gelen=$(degerlendir sina.txt)
  [ "$gelen" = "\${cift#*:}" ] || { echo "%\${cift%:*} için \${cift#*:} bekleniyordu, $gelen geldi."; exit 1; }
done
gelen=$(degerlendir olmayan.txt 2>/dev/null)
[ "$gelen" = "VERI YOK" ] || { echo "Dosya yokken VERI YOK yazmalı, gelen: $gelen"; exit 1; }`,ipuclari:["`if` ve `elif` yukarıdan aşağı sınanır, ilk doğru dal çalışır. 92 sayısı ilk koşula takılıyor.",'Önce en dar koşulu yaz. "Ve üstü" için `-ge` kullan.','İşlevin en başına `if [ ! -f "$1" ]; then echo "VERI YOK"; return 1; fi` ekle.'],aciklama:`Sıra önemlidir. Geniş koşul üstte olursa dar koşula hiç sıra gelmez. Sınır değerlerini (90, 89, 75, 74) tek tek denemek bu hatayı hemen gösterir.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Bash'te hangi çıkış kodu başarı anlamına gelir?`,secenekler:[{metin:`0`,dogru:!0,aciklama:`Tek bir başarı durumu, ama birçok başarısızlık nedeni vardır; bu yüzden diğer sayılar nedenlere ayrılır.`},{metin:`1`,aciklama:`1 genel başarısızlık kodudur. Birçok programlama dilinde 1 doğru sayılır, kabukta tersidir.`},{metin:`255`,aciklama:`255 en büyük koddur ve başarısızlık bildirir.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:"Kabuk bir komutu bulamadığında (`command not found`) çıkış kodu kaç olur?",cevaplar:[`127`],aciklama:`127 bulunamadı, 126 bulundu ama çalıştırılamadı (örneğin izin yok) demektir.`},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:`Betik her zaman "tamam" yazıyor. Neden?`,metin:`cp rapor.txt /yedek/
echo "kopyalama bitti"
if [ $? -eq 0 ]; then
  echo "tamam"
fi`,secenekler:[{metin:"`-eq` metin karşılaştırır",aciklama:"`-eq` sayı karşılaştırır ve burada doğru işleçtir."},{metin:"`$?` artık `echo` komutunun kodudur",dogru:!0,aciklama:"Araya giren her komut `$?` değerini değiştirir, `cp` komutunun kodu kaybolur. Doğrusu `if cp rapor.txt /yedek/; then` yazmaktır."},{metin:"`cp` hiçbir zaman hata kodu döndürmez",aciklama:"`cp` hedef yoksa veya izin yoksa sıfırdan farklı kod döndürür."}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:'`[ "$a" = "$b" ]` ile `[ "$a" -eq "$b" ]` arasındaki fark nedir?',secenekler:[{metin:`İlki yalnız sayılar için geçerlidir`,aciklama:"`=` metinleri karakter karakter karşılaştırır."},{metin:`Fark yoktur, ikisi de aynı sonucu verir`,aciklama:"`a=5`, `b=05` için ilki yanlış, ikincisi doğrudur."},{metin:`İlki metni, ikincisi tamsayıyı karşılaştırır`,dogru:!0,aciklama:"`-eq` tarafında sayı olmayan bir değer varsa hata iletisi ve 2 koduyla karşılaşırsın."}]},{id:`s5`,zorluk:`orta`,tur:`kod`,soru:"`case` ile uzantıya göre karar ver.",dil:`bash`,yonerge:"`tur` işlevi bir dosya adı alıyor. `.log` ile bitenlere `gunluk`, `.csv` veya `.tsv` ile bitenlere `tablo`, kalanlara `diger` yaz.",baslangic:`tur() {
  case "$1" in
    *.log) echo "gunluk" ;;
  esac
}
tur sunucu.log
tur satis.tsv`,cozum:`tur() {
  case "$1" in
    *.log) echo "gunluk" ;;
    *.csv | *.tsv) echo "tablo" ;;
    *) echo "diger" ;;
  esac
}
tur sunucu.log
tur satis.tsv`,sinama:`[ "$(tur a.log)" = gunluk ] || { echo "a.log için gunluk bekleniyordu."; exit 1; }
[ "$(tur b.csv)" = tablo ] || { echo "b.csv için tablo bekleniyordu."; exit 1; }
[ "$(tur 'yaz satisi.tsv')" = tablo ] || { echo "yaz satisi.tsv için tablo bekleniyordu."; exit 1; }
[ "$(tur okubeni)" = diger ] || { echo "okubeni için diger bekleniyordu."; exit 1; }`,ipuclari:["Bir dalda birden çok kalıbı `|` ile ayırabilirsin.","`*)` kalıbı her şeye uyar; bu yüzden en sona yazılır."],aciklama:"`case` ilk uyan dalı çalıştırır. Her dal `;;` ile biter."},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:"`dosya` değişkeni boşken `if [ -n $dosya ]` hangi sonucu verir?",secenekler:[{metin:"Doğru çıkar, çünkü geriye yalnız `[ -n ]` kalır",dogru:!0,aciklama:"Tek argümanlı sınama, o argüman boş değilse doğrudur ve `-n` yazısı boş değildir. Tırnak bu tuzağı kaldırır."},{metin:`Yanlış çıkar, değer boş olduğu için`,aciklama:'Beklenen buydu ve `"$dosya"` yazılsaydı böyle olurdu.'},{metin:`Söz dizimi hatasıyla betik durur`,aciklama:`Hata iletisi çıkmaz. Tehlikeli olan da budur: yanlış dal sessizce çalışır.`}]}],h=[{on:"`if` neye bakarak karar verir?",arka:"Kendisine verilen komutun çıkış koduna. 0 ise `then` dalı çalışır."},{on:`Çıkış kodu 126 ve 127 ne demektir?`,arka:`126: bulundu ama çalıştırılamadı. 127: komut bulunamadı.`},{on:`Metin ve sayı eşitliği nasıl sınanır?`,arka:'Metin: `[ "$a" = "$b" ]`. Sayı: `[ "$a" -eq "$b" ]`.'},{on:"`a && b` ve `a || b` ne yapar?",arka:"`&&`: a başarılıysa b çalışır. `||`: a başarısızsa b çalışır."},{on:"Hata iletisi neden `>&2` ile yazılır?",arka:`Standart hata akışına gitsin diye. Böylece olağan çıktıyı kullanan borular bozulmaz.`}],g=[{terim:`Çıkış kodu`,en:`exit status`,tanim:`Bir komutun biterken bıraktığı 0-255 arası sayı; 0 başarıdır.`},{terim:`Sınama`,en:`test`,tanim:"`[ ]` veya `test` ile yapılan, sonucu çıkış kodu olan denetim."},{terim:`Dallanma`,en:`branching`,tanim:`Koşula göre farklı komutların çalışması.`}],_=[{ad:`Linux kılavuz sayfaları: bash(1), EXIT STATUS ve CONDITIONAL EXPRESSIONS`,url:`https://man7.org/linux/man-pages/man1/bash.1.html`},{ad:`POSIX.1-2024: test yardımcı programı`,url:`https://pubs.opengroup.org/onlinepubs/9799919799/utilities/test.html`}],v={Sezgi:`Bir kurye düşün. Paketi bırakınca sana tek bir kart uzatır: "0: teslim edildi", "1: evde kimse yok", "2: adres bulunamadı". Uzun bir öykü anlatmaz. Sen karta bakıp ne yapacağına karar verirsin: 0 ise iş bitti, değilse yeniden dene veya telefon aç.

Her komut da biterken böyle bir kart bırakır. Adı **çıkış kodu**dur. Ekrana yazdıklarından ayrıdır; bir komut hiçbir şey yazmadan başarısız olabilir, çok şey yazıp başarılı da olabilir.

Betiğin akıllı görünmesi, bu kartı okumasına bağlıdır. Kartı okumayan betik, yedek alınamadığı hâlde eskisini silen betiktir.

Benzetmenin sınırı: Kuryenin kartındaki sayıların anlamı herkes için aynıdır. Komutlarda ise yalnız 0'ın anlamı ortaktır. Diğer sayıların anlamını her programın kılavuzu belirler.`,"Teknik anlatım":'### Çıkış kodu\n\nSon komutun kodu `$?` içindedir. 0 başarı, 1-255 başarısızlıktır. Kabuğun kendisinin ürettiği bazı kodlar sabittir:\n\n| Kod | Anlamı |\n|---|---|\n| 126 | Komut bulundu ama çalıştırılamadı |\n| 127 | Komut bulunamadı |\n| 128 + n | Komut n numaralı sinyalle durduruldu (130: Ctrl+C) |\n\n`$?` tek kullanımlıktır. Araya giren her komut, `echo` bile, onu değiştirir. Birden çok kez bakacaksan hemen sakla: `kod=$?`.\n\n### if bir komut çalıştırır\n\n`if` sözcüğünden sonra gelen şey bir komuttur ve karar onun koduna göre verilir. Bu yüzden şunu doğrudan yazabilirsin:\n\n```\nif cp rapor.txt /yedek/; then\n  echo "kopyalandı"\nelse\n  echo "kopyalanamadı" >&2\nfi\n```\n\n`! komut` sonucu tersine çevirir. Kısa kararlar için `komut && echo tamam` ve `komut || echo hata` yazımları vardır. İkisini tek satırda zincirlemek (`a && b || c`) `if` yerine geçmez: `b` başarısız olursa `c` de çalışır.\n\n### Köşeli ayraçlar\n\n`[` aslında bir komuttur; `test` ile aynı işi yapar ve son argümanının `]` olmasını ister. Bu yüzden her parçanın arasında boşluk gerekir.\n\n| Tür | İfade | Doğru olduğu durum |\n|---|---|---|\n| Dosya | `-e f`, `-f f`, `-d f` | Var, olağan dosya, dizin |\n| Dosya | `-r f`, `-w f`, `-x f` | Okunabilir, yazılabilir, çalıştırılabilir |\n| Dosya | `-s f` | Var ve boş değil |\n| Metin | `-z "$a"`, `-n "$a"` | Boş, boş değil |\n| Metin | `"$a" = "$b"`, `!=` | Aynı, farklı |\n| Sayı | `-eq -ne -lt -le -gt -ge` | =, ≠, <, ≤, >, ≥ |\n\nBash ayrıca `[[ ]]` yazımını tanır. İçinde sözcük bölme yapılmaz, `==` sağ tarafta kalıp kabul eder, `=~` düzenli ifadeyle eşleştirir. Yalnız Bash ve birkaç kabukta vardır; `sh` ile çalışacak betikte kullanılmaz. Bu uygulamanın eğitim kabuğu `[ ]` yazımını destekler, `[[ ]]` örneklerini gerçek bir Bash\'te denersin.\n\n### Çok seçenek: case\n\nTek bir değeri birçok kalıpla karşılaştıracaksan `case` daha okunaklıdır. Kalıplar dosya adı kalıplarıyla aynıdır (`*`, `?`, `[a-z]`). İlk uyan dal çalışır, dal `;;` ile kapanır ve en sona her şeye uyan `*)` konur.\n\n### Betiğin kendi kodu\n\n`exit 3` betiği o anda bitirir ve kodu 3 yapar. `exit` yazmazsan betiğin kodu, son komutun kodudur. Son satır `echo "bitti"` ise kod her zaman 0 olur ve gerçek hata gizlenir. Zamanlanmış görevler, `&&` zincirleri ve dağıtım araçları yalnız bu sayıya bakar.\n\nAlışılmış düzen şöyledir: yanlış kullanımda 2, iş başarısız olduğunda 1, her şey yolundaysa 0. İletiler `>&2` ile standart hataya gider.',Örnekler:`Komutun koduna doğrudan bakalım.

\`\`\`bash calistir
printf '10:01 INFO acildi\\n10:07 ERROR disk dolu\\n' > sunucu.log
grep -q ERROR sunucu.log
echo "ERROR araması: $?"
grep -q FATAL sunucu.log
echo "FATAL araması: $?"
if grep -q ERROR sunucu.log; then
  echo "günlükte hata var"
else
  echo "günlük temiz"
fi
boyle_komut_yok 2>/dev/null || echo "kod: $?"
\`\`\`
\`\`\`cikti
ERROR araması: 0
FATAL araması: 1
günlükte hata var
kod: 127
\`\`\`

**Satır satır**

- \`grep -q\` ekrana yazmaz, yalnız çıkış koduyla konuşur: bulduysa 0, bulamadıysa 1.
- \`echo "...$?"\` kodu hemen ardından okur. Araya başka komut girseydi kod kaybolurdu.
- \`if grep -q ...; then\` aynı kararı \`$?\` kullanmadan verir. Önerilen yazım budur.
- Son satırda olmayan bir komut çağrılır. \`||\` yalnız başarısızlıkta sağ tarafı çalıştırır ve o sırada \`$?\` 127'dir.

İkinci örnek, girdisini denetleyen küçük bir betiktir.

\`\`\`bash calistir
cat > oku.sh << 'SON'
#!/bin/bash
if [ $# -ne 1 ]; then
  echo "Kullanım: oku.sh DOSYA" >&2
  exit 2
fi
if [ ! -f "$1" ]; then
  echo "Dosya bulunamadı: $1" >&2
  exit 1
fi
echo "$1: $(wc -l < "$1") satır"
SON
printf 'bir\\niki\\n' > notlar.txt
bash oku.sh 2>/dev/null; echo "kod $?"
bash oku.sh yok.txt 2>&1; echo "kod $?"
bash oku.sh notlar.txt; echo "kod $?"
\`\`\`
\`\`\`cikti
kod 2
Dosya bulunamadı: yok.txt
kod 1
notlar.txt: 2 satır
kod 0
\`\`\`

**Satır satır**

- \`$# -ne 1\` argüman sayısını denetler. Yanlış kullanım 2 ile biter.
- \`[ ! -f "$1" ]\` dosya yoksa doğrudur. İleti hangi adın arandığını da söyler.
- \`>&2\` iletiyi standart hataya gönderir. İlk çağrıda \`2>/dev/null\` onu gizledi ama kod yine de okundu.
- İkinci çağrıda \`2>&1\` iletiyi görünür yaptı.
- Betik sonuna gelince kod, son komutun kodu olan 0'dır.`,"Sık yapılan hatalar":'- **`[$a = 1]` yazmak.** Kabuk `[deger` adlı bir komut arar. Düzeltme: Ayraçların içine boşluk koy: `[ "$a" = 1 ]`.\n- **Sayıları `>` ile karşılaştırmak.** `[ $a > 10 ]` karşılaştırmaz, `10` adlı dosya oluşturur ve doğru döner. Düzeltme: `-gt` kullan.\n- **Koşulları genişten dara sıralamak.** 92 değeri `-ge 75` dalına takılır, `-ge 90` hiç denenmez. Düzeltme: En dar koşul üstte.\n- **Betiği `echo bitti` ile kapatıp hatayı gizlemek.** Düzeltme: Başarısızlıkta `exit 1`, başarıda sona ulaş.\n- **Hata iletisini standart çıktıya yazmak.** Betik boruya bağlandığında ileti veri sanılır. Düzeltme: `>&2`.',Özet:"- Her komut bir çıkış kodu bırakır; 0 başarı, diğerleri başarısızlıktır ve `$?` yalnız son komutu gösterir.\n- `if` bir komut çalıştırır ve koduna bakar. `[ ]` de bir komuttur, boşluk ister.\n- Metin için `=`, sayı için `-eq` ailesi, dosya için `-f`, `-d`, `-s` kullanılır.\n- Koşulları dardan genişe sırala, sınır değerlerini dene.\n- Kendi betiğin de anlamlı kod döndürsün; iletileri `>&2` ile yaz."},y={id:e,baslik:t,sure:45,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};