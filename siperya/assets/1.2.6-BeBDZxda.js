var e=`1.2.6`,t=`Güvenli betik yazma ve hata yönetimi`,n=65,r=[`1.2.3`,`1.2.5`],i=["`set -e`, `-u` ve `pipefail` ayarlarının neyi durdurduğunu ve neyi kaçırdığını söyleyebilirsin","`trap` ile yarım kalan işi temizleyebilirsin",`Dışarıdan gelen değerin komuta dönüşmesini önleyebilirsin`,`Sonucunu kendisi doğrulayan bir yedekleme betiği yazabilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-F`,l=`ajan-inceleyici-10`,u=`2026-12-23`,d={tur:`akis`,baslik:`Yarım yedek bırakmayan betiğin adımları`,adimlar:[{baslik:`Denetle`,metin:`Argüman sayısı, kaynak dizin ve hedefin durumu iş başlamadan sınanır. Sorun varsa hiçbir şeye dokunulmaz.`,kod:`[ -d "$kaynak" ] || { echo "Kaynak yok" >&2; exit 1; }`},{baslik:`Geçici yere yaz`,metin:`Kopya önce geçici bir ada alınır. Bu sırada hata olursa trap geçici dizini siler.`,kod:`trap 'rm -rf -- "$gecici"' EXIT
cp -r -- "$kaynak"/. "$gecici"/`},{baslik:`Doğrula`,metin:`Kopyanın özeti kaynakla karşılaştırılır. Komutun hata vermemesi kanıt sayılmaz.`,kod:`sha256sum -c OZET.sha256`},{baslik:`Adını koy`,metin:`Yalnız doğrulanan kopya son adını alır. Hedefte ya tam yedek vardır ya da hiç yoktur.`,kod:`mv -- "$gecici" "$hedef"`}]},f=[{yonerge:"Tanımsız değişken kullanıldığında betiği durduran `set` seçeneğini yaz.",ipucu:`Unset sözcüğünün ilk harfi.`,cevaplar:[`set -u`,`-u`,`set -o nounset`],aciklama:'`rm -rf "$DIZIN/"*` satırında `DIZIN` yazım hatasıyla boş kalırsa kabuk `/*` kalıbını açar ve kök dizinin içindeki her şey hedef olurdu. `-u` böyle bir satırı çalışmadan durdurur.'},{yonerge:`Buna, başarısız komutta durmayı da ekle. İki seçeneği tek komutta yaz.`,ipucu:`Harfleri birleştir.`,cevaplar:[`set -eu`,`set -ue`,`set -e -u`,`set -u -e`],aciklama:"Buna `pipefail` da eklenince yaygın tam biçim çıkar: `set -euo pipefail`."},{yonerge:'`$ad` değişkeni kullanıcıdan geliyor ve `-rf` olabilir. `rm` komutuna "seçenekler bitti" dedirten işaret nedir?',ipucu:`İki tire.`,cevaplar:[`--`,`rm -- "$ad"`],aciklama:'`rm -- "$ad"` yazınca tireyle başlayan ad seçenek değil dosya adı sayılır.'},{yonerge:"Betik nasıl biterse bitsin çalışacak temizlik için `trap 'komut' ___` boşluğuna ne yazarsın?",ipucu:`Çıkış anlamına gelen büyük harfli sözcük.`,cevaplar:[`EXIT`,`0`],aciklama:"`EXIT` tuzağı olağan bitişte, `exit` çağrısında ve `set -e` durdurduğunda çalışır."}],p={lab:`yedek-betigi`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:"`set -e` ne yapar?",secenekler:[{metin:`Çalışan her komutu ekrana yazar`,aciklama:"Bunu `set -x` yapar ve hata ayıklamada kullanılır."},{metin:`Denetlenmeyen bir komut başarısız olunca betiği bitirir`,dogru:!0,aciklama:"`if`, `&&`, `||` içinde sınanan komutlar bunun dışındadır."},{metin:`Hataları görmezden gelir`,aciklama:"Betiğin olağan davranışı zaten sürmektir; `-e` bunun tersini ister."}]},{id:`s2`,zorluk:`orta`,tur:`secmeli`,soru:"`set -e` açıkken hangi satır betiği **durdurmaz**?",secenekler:[{metin:"`cp yok.txt hedef/ 2>/dev/null`",aciklama:`İletiyi gizlemek kodu değiştirmez; komut 1 döndürür ve betik burada biter.`},{metin:"`grep -q x dosya || echo yok`",dogru:!0,aciklama:"`||` solundaki komutun başarısızlığı ele alınmış sayılır."},{metin:"`cd /olmayan/dizin`",aciklama:"`cd` başarısız olur ve betik biter. İstenen davranış da budur."}]},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:`Bu temizlik betiğinin en tehlikeli kusuru nedir?`,metin:`#!/bin/bash
GECICI_DIZIN="/srv/uygulama/gecici"
cd "$GECICI_DIZN"
rm -rf ./*`,secenekler:[{metin:"`rm` komutunda `--` olmadığı için adlar seçenek sayılabilir",aciklama:"`./` ile başlayan adlar tireyle başlayamaz; bu satırda `--` gerekmez."},{metin:`Değişken adı büyük harfle yazılmış`,aciklama:`Bu bir üslup konusudur, zarar vermez.`},{metin:`Yazım hatası yüzünden silme yanlış dizinde yapılır`,dogru:!0,aciklama:"`$GECICI_DIZN` boştur, `cd` yer değiştirmez ve `rm` bulunulan dizini boşaltır. `set -u` betiği `cd` satırında durdurur. `cd ... || exit 1` dizin yoksa durdurur, ama boş adı her Bash sürümü hata saymaz."}]},{id:`s4`,zorluk:`orta`,tur:`bosluk`,soru:"`mysqldump ... | gzip > y.gz` satırında döküm başarısız olsa da kod 0 çıkıyor. Borudaki herhangi bir hatayı sonuca taşıyan `set -o` seçeneğinin adı nedir?",cevaplar:[`pipefail`,`set -o pipefail`,`-o pipefail`],aciklama:"Onsuz borunun kodu son komutunkidir; `gzip` boş girdiyi de başarıyla sıkıştırır."},{id:`s5`,zorluk:`orta`,tur:`kod`,soru:`Kod çalıştıran girdiyi kapat.`,dil:`bash`,yonerge:"`ara` işlevi kullanıcıdan gelen sözcüğü `kisiler.txt` içinde arıyor. `eval` yüzünden sözcüğün içindeki komut da çalışıyor. İşlevi, girdi yalnız **veri** olacak biçimde yeniden yaz. Tireyle başlayan sözcük de aranabilmeli; sözcük düz metin sayılsın.",kurulum:`printf 'deniz 101\\nmert 102\\n-v 103\\n' > kisiler.txt`,baslangic:`ara() {
  eval "grep $1 kisiler.txt"
}
ara deniz`,cozum:`ara() {
  grep -F -- "$1" kisiler.txt
}
ara deniz`,sinama:`[ "$(ara mert)" = "mert 102" ] || { echo "Olağan arama çalışmıyor."; exit 1; }
ara 'x kisiler.txt; touch sizdi; echo' > /dev/null 2>&1
[ ! -e sizdi ] || { echo "Girdinin içindeki komut hâlâ çalışıyor."; exit 1; }
[ "$(ara -v 2>/dev/null)" = "-v 103" ] || { echo "-v sözcüğü seçenek sayılıyor. -- ekle."; exit 1; }
[ -z "$(ara 'd.niz' 2>/dev/null)" ] || { echo "Nokta desen karakteri sayılıyor. Düz metin araması için -F kullan."; exit 1; }`,ipuclari:["`eval` metni yeniden komut olarak okur. Buna ihtiyaç yok, `grep` doğrudan çağrılabilir.","Değeri çift tırnağa al, önüne `--` koy. Düz metin araması için `-F`."],aciklama:"Değer tek bir argüman olarak gider; noktalı virgül artık yalnız bir karakterdir. `--` seçenek enjeksiyonunu, `-F` desen karakterlerinin yorumlanmasını önler."},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:"Yedek neden doğrudan `$hedef` dizinine değil, geçici ada yazılıp sonra taşınır?",secenekler:[{metin:"`mv` kopyalamadan daha hızlı sıkıştırır",aciklama:"`mv` sıkıştırma yapmaz."},{metin:`Geçici dizindeki dosyalar otomatik olarak şifrelendiği için`,aciklama:`Böyle bir özellik yoktur; geçici dizinin izinlerini de sen belirlersin.`},{metin:`Yarım kalan kopya tam yedek sanılmasın diye`,dogru:!0,aciklama:`Aynı dosya sistemi içinde yeniden adlandırma tek adımdır. Son adı taşıyan dizin her zaman tamamlanmış ve doğrulanmıştır.`},{metin:"`cp` hedefin üzerine yazamadığı için",aciklama:"`cp` yazabilir; sorun da budur, iyi bir yedeği yarım bir kopyayla bozabilir."}]}],h=[{on:"`set -euo pipefail` harfleri ne demektir?",arka:`e: hatada dur. u: tanımsız değişkende dur. o pipefail: borudaki hatayı sonuca taşı.`},{on:"`set -e` hangi durumda sessiz kalır?",arka:"Komut `if`, `while`, `&&`, `||` veya `!` içinde sınanıyorsa; `local x=$(komut)` yazımında da kod kaybolur."},{on:"`eval` neden tehlikelidir?",arka:`Metni yeniden komut olarak yorumlar; dışarıdan gelen değer koda dönüşür.`},{on:`Tireyle başlayan dosya adı nasıl güvenle verilir?`,arka:'`komut -- "$ad"` veya `./` önekiyle.'},{on:`Yedeğin çalıştığının kanıtı nedir?`,arka:`Özet karşılaştırması ve düzenli olarak denenen geri yükleme.`}],g=[{terim:`Tuzak`,en:`trap`,tanim:`Kabuğun belirli bir olayda (çıkış, sinyal) çalıştırdığı komut.`},{terim:`Komut enjeksiyonu`,en:`command injection`,tanim:`Veri sanılan girdinin kabuk tarafından komut olarak çalıştırılması.`},{terim:`Argüman enjeksiyonu`,en:`argument injection`,tanim:`Girdinin komuta fazladan seçenek olarak girmesi.`},{terim:`Atomik işlem`,en:`atomic operation`,tanim:`Ya tamamen olan ya hiç olmayan, yarım hâli görünmeyen işlem.`}],_=[{ad:`Linux kılavuz sayfaları: bash(1), set ve trap yerleşikleri`,url:`https://man7.org/linux/man-pages/man1/bash.1.html`},{ad:`Linux kılavuz sayfaları: mktemp(1)`,url:`https://man7.org/linux/man-pages/man1/mktemp.1.html`},{ad:`CWE-78: İşletim sistemi komut enjeksiyonu`,url:`https://cwe.mitre.org/data/definitions/78.html`},{ad:`CWE-88: Argüman enjeksiyonu`,url:`https://cwe.mitre.org/data/definitions/88.html`}],v={Sezgi:`Ameliyathanede ekip işe başlamadan önce bir liste okur: doğru hasta mı, malzeme tamam mı? İş bitince gereçler sayılır. Sayı tutmazsa kimse "herhâlde tamamdır" demez.

Dikkatsiz bir betik ise şöyle davranır: ilk adım başarısız olur, betik aldırmaz, ikinci adım eski yedeği siler ve en sonda "Yedek tamam" yazar. Sabah kimse sorun görmez. Sorun, yedeğe ihtiyaç duyulan gün ortaya çıkar.

Güvenli betik üç alışkanlıktan oluşur: başlamadan denetle, hatada dur, bitince say.

Benzetmenin sınırı: Ameliyathanede insanlar beklenmeyeni fark eder. Betik yalnız senin yazdığın denetimi yapar. Düşünmediğin durum denetlenmemiş durumdur; bu yüzden betiği bozuk girdiyle de denersin.`,"Teknik anlatım":'### Hatada durmak\n\nBash olağan durumda başarısız komuttan sonra devam eder. Üç ayar bunu değiştirir:\n\n| Ayar | Etkisi | Kaçırdığı |\n|---|---|---|\n| `set -e` | Başarısız komutta betiği bitirir | Koşul içinde sınanan komutlar |\n| `set -u` | Tanımsız değişkende bitirir | Tanımlı ama boş değişken |\n| `set -o pipefail` | Borudaki herhangi bir hatayı sonuç yapar | Hatanın hangi komutta olduğu |\n\nYaygın yazım, dosyanın başında `set -euo pipefail` satırıdır. `pipefail` POSIX\'e 2024 sürümünde girdi; eski `sh` kabuklarında bulunmayabilir.\n\n`pipefail` açıkken borunun kodu, başarısız olan **en sağdaki** komutun kodudur; hepsi başarılıysa 0\'dır. Bunun bir yan etkisi vardır: `grep` eşleşme bulamayınca 1 döndürür, `set -e` ile birlikte betik orada durur. Eşleşmemesi olağansa bunu `if` içinde veya `|| true` ile açıkça yaz.\n\n`set -e` bir güvenlik ağıdır, denetimin yerine geçmez. Koşul içindeki komutları bilerek atlar: `if yedekle; then` yazarsan `yedekle` işlevinin **içindeki** hatalar da betiği durdurmaz. `local x=$(komut)` satırında ise sonuç `local` komutununkidir, asıl hata kaybolur; önce `local x`, sonra `x=$(komut)` yaz. Kritik adımda hatayı kendin ele al: `cp ... || { echo "kopyalanamadı" >&2; exit 1; }`.\n\n### Temizlik: trap ve geçici dosya\n\n`trap \'komut\' EXIT` betik biterken çalışır; olağan sonda, `exit` ile ve `set -e` durdurduğunda. Yarım dosyaları silmenin yeri burasıdır.\n\nGeçici adları kendin uydurma. `/tmp/yedek.tmp` gibi tahmin edilebilir bir adı başka bir kullanıcı önceden oluşturabilir. `mktemp` bu işi güvenle yapar. Bu uygulamanın eğitim kabuğunda bulunmaz, gerçek sistemde şöyle yazılır:\n\n```\ngecici=$(mktemp -d "$hedef.XXXXXX")\ntrap \'rm -rf -- "$gecici"\' EXIT\n```\n\n`mktemp -d` benzersiz adlı, yalnız sahibine açık bir dizin oluşturur; `XXXXXX` yerine rastgele karakterler koyar. Kalıp verilmezse dizin olağan durumda `/tmp` altında açılır. Hedefin yanında açmak, son adımdaki `mv` işleminin aynı dosya sisteminde kalmasını sağlar. Tuzağın tek tırnakla yazılması önemlidir: `$gecici` değeri tuzak kurulurken değil, çalışırken açılır.\n\n### Veri komuta dönüşmesin\n\nDışarıdan gelen her değer (argüman, dosya adı, dosya içeriği) düşmanca olabilir. Dört kural:\n\n1. **`eval` kullanma.** Metni yeniden komut olarak okur. `sh -c "... $deger"` yazımı da aynı sonucu verir.\n2. **Çift tırnağa al.** Değer tek argüman kalır.\n3. **`--` koy.** `-rf` adlı bir dosya, `rm *` satırında seçenek olur. `rm -- *` veya `rm ./*` bunu önler.\n4. **Biçimi denetle.** Ad bekliyorsan 1.2.5\'teki gibi izin listesi uygula.\n\nParolayı betiğe veya komut satırına yazma. Betik okunabilir, komut satırı ise süreç listesinde görünebilir.\n\n### Sonucu doğrula\n\nKomutun hata vermemesi, istediğin sonucun oluştuğunu kanıtlamaz. Yedekte kanıt, kopyanın özetinin (`sha256sum`) kaynakla aynı olmasıdır. Daha güçlü kanıt, yedekten geri yüklemeyi gerçekten denemektir.\n\nYazmadan önce iki araç yardım eder: `bash -n betik.sh` betiği çalıştırmadan söz dizimini denetler, ShellCheck ise eksik tırnak gibi yaygın hataları bulur. `bash -n` burada da çalışır; ShellCheck gerçek sisteme ayrıca kurulur.',Örnekler:`Aynı iş, korumasız ve korumalı.

\`\`\`bash calistir
mkdir hedef; echo "eski yedek" > hedef/veri.txt
cat > gevsek.sh << 'SON'
rm -f hedef/veri.txt
cp yeni.txt hedef/veri.txt
echo "Yedek tamam"
SON
cat > siki.sh << 'SON'
set -euo pipefail
cp yeni.txt hedef/veri.txt.gecici
mv hedef/veri.txt.gecici hedef/veri.txt
echo "Yedek tamam"
SON
bash siki.sh 2>/dev/null
echo "siki durdu, kod $?"
ls hedef
bash gevsek.sh 2>/dev/null; echo "gevsek bitti, kod $?"
ls hedef | wc -l
\`\`\`
\`\`\`cikti
siki durdu, kod 1
veri.txt
Yedek tamam
gevsek bitti, kod 0
0
\`\`\`

**Satır satır**

- \`yeni.txt\` diye bir dosya yoktur; iki betik de aynı sorunla karşılaşır.
- \`siki.sh\` ilk \`cp\` satırında durur. Eski yedek yerindedir ve kod 1, çağırana sorunu bildirir.
- \`gevsek.sh\` önce eskisini siler, sonra kopyalayamaz, yine de "Yedek tamam" yazar ve 0 döndürür.
- Son satır hedefte hiç dosya kalmadığını gösterir. Zarar veren şey hata değil, hatanın gizlenmesidir.

İkinci örnek borudaki gizli hatayı gösterir. Aynı iki satır, önce korumasız, sonra tam ayarla çalışır.

\`\`\`bash calistir
cat > boru.sh << 'SON'
cat yok.txt 2>/dev/null | wc -l
echo "devam"
SON
{ echo "set -euo pipefail"; cat boru.sh; } > boru-siki.sh
bash boru.sh; echo "gevsek kod: $?"
bash boru-siki.sh; echo "siki kod: $?"
bash -n boru-siki.sh && echo "söz dizimi temiz"
\`\`\`
\`\`\`cikti
0
devam
gevsek kod: 0
0
siki kod: 1
söz dizimi temiz
\`\`\`

**Satır satır**

- \`cat\` dosyayı bulamaz, ama \`wc\` boş girdiyi başarıyla sayıp 0 yazar. Borunun kodu \`wc\` komutununkidir.
- Korumasız betik bu yüzden sürer ve 0 döndürür. Okuyan kişi "sıfır satır" ile "dosya yok" durumunu ayıramaz.
- \`pipefail\` ile borunun kodu 1 olur, \`set -e\` betiği durdurur ve \`devam\` yazılmaz.
- \`bash -n\` yalnız söz dizimini denetler. Betiği çalıştırmaz, bu yüzden eksik dosyayı bilemez.

Üçüncü örnek tuzağı, doğrulamayı ve son adımda ad vermeyi birleştirir.

\`\`\`bash calistir
cat > yedekle.sh << 'SON'
#!/bin/bash
set -euo pipefail
[ $# -eq 2 ] || { echo "Kullanım: yedekle.sh DOSYA HEDEF" >&2; exit 2; }
gecici="$2.gecici"
trap 'rm -f -- "$gecici"; echo "temizlik yapıldı"' EXIT
cp -- "$1" "$gecici"
if [ "$(sha256sum < "$1")" != "$(sha256sum < "$gecici")" ]; then
  echo "Özet tutmuyor" >&2
  exit 1
fi
mv -- "$gecici" "$2"
echo "doğrulandı: $2"
SON
echo "plan" > "yaz plani.txt"
bash yedekle.sh "yaz plani.txt" "yaz plani.yedek"
bash yedekle.sh yok.txt b.yedek 2>/dev/null
echo "ikinci çağrının kodu: $?"
ls -1
\`\`\`
\`\`\`cikti
doğrulandı: yaz plani.yedek
temizlik yapıldı
temizlik yapıldı
ikinci çağrının kodu: 1
yaz plani.txt
yaz plani.yedek
yedekle.sh
\`\`\`

**Satır satır**

- \`[ $# -eq 2 ] || { ...; exit 2; }\` yanlış kullanımda hiçbir şeye dokunmadan çıkar.
- \`trap\` geçici dosyayı her çıkışta siler. Başarılı durumda dosya zaten taşınmıştır, \`-f\` bu yüzden hata vermez.
- \`sha256sum < dosya\` ad yazmadan yalnız özeti verir; iki özet metin olarak karşılaştırılır.
- \`mv\` doğrulanmış kopyaya son adını verir.
- İkinci çağrıda \`cp\` başarısız olur, \`set -e\` durdurur, tuzak yine çalışır. \`ls\` çıktısında ne \`b.yedek\` ne de geçici dosya vardır.`,"Sık yapılan hatalar":"- **`set -e` yazıp her şeyi çözdüm sanmak.** Koşul içindeki hataları görmez. Düzeltme: Kritik adımda `|| exit 1` yaz ve sonucu doğrula.\n- **`cd dizin` sonrasını denetlememek.** Ardından gelen `rm` yanlış yerde çalışır. Düzeltme: `cd dizin || exit 1`, daha iyisi tam yol kullanmak.\n- **Tuzağı çift tırnakla yazmak.** Değişken kurulum anında açılır, o sırada boş olabilir. Düzeltme: Tek tırnak.\n- **Hataları `2>/dev/null` ile susturmak.** Nedeni bir daha göremezsin. Düzeltme: Günlük dosyasına yönlendir.\n- **Yedeği aynı diske almak.** Disk bozulunca ikisi birden gider. Düzeltme: Bir kopyayı başka bir ortamda tut.","Güvenlik döngüsü":"### Neden\n\nBetikler çoğu zaman zamanlanmış görevle ve yüksek yetkiyle çalışır, kimse çıktısını izlemez. Bu yüzden iki sorun büyür. Girdi komuta dönüşürse saldırgan o yetkiyle komut çalıştırır (CWE-78). Hata sessiz kalırsa kurum, olmayan bir yedeğe güvenir.\n\n### Tespit\n\nBetiklerde `eval`, `sh -c`, tırnaksız `$` ve denetimsiz `cd` ara: `grep -nE 'eval|sh -c' *.sh` iyi bir başlangıçtır. ShellCheck kalanları gösterir. Çalışma tarafında çıkış kodunu, süreyi ve yedeğin boyutunu kaydet. Bir gecede yarıya inen yedek boyutu, hata iletisinden daha dürüst bir uyarıdır.\n\n### Düzeltme\n\nÖnce betiği durdur, sonra en son sağlam yedeği doğrula ve koru. `eval` satırlarını doğrudan çağrıya çevir, tırnakları ve `--` işaretini ekle. Düzeltilen betiği dört girdiyle sına: olağan, boşluklu ad, eksik kaynak, tireyle başlayan ad.\n\n### Önleme\n\nYeni betiklere hazır bir başlangıç kalıbı koy: `set` satırı, kullanım denetimi, tuzak. Betiği işin gerektirdiği en dar yetkiyle çalıştır ve yalnız sahibine yazılabilir tut. ShellCheck'i sürüm denetimine bağla. Takvime düzenli geri yükleme denemesi yaz; denenmemiş yedek, yedek sayılmaz.",Özet:"- `set -euo pipefail` hatada durdurur ama koşul içindeki hataları görmez; kritik adımı ayrıca denetle.\n- `trap '...' EXIT` temizliği her çıkışta yapar, `mktemp` güvenli geçici ad verir.\n- `eval` yok, çift tırnak ve `--` var: girdi veri olarak kalır.\n- Önce geçici ada yaz, doğrula, sonra taşı.\n- Başarının kanıtı ileti değil, özet karşılaştırması ve denenmiş geri yüklemedir."},y={id:e,baslik:t,sure:65,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};