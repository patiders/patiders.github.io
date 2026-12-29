var e=`1.7.2`,t=`Commit, geçmiş ve fark`,n=40,r=[`1.7.1`],i=["`git status` çıktısından bir dosyanın hangi alanda olduğunu okuyabilirsin","`git diff` ile `git diff --staged` arasındaki farkı söyleyebilirsin",`Fark çıktısındaki işaretleri ve satır numaralarını çözebilirsin`,`Tek konulu, açıklaması anlamlı commit'ler oluşturabilirsin`,`Geçmişte bir dosyaya veya sözcüğe dokunan commit'i bulabilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-H`,l=`ajan-inceleyici-9`,u=`2026-12-23`,d={tur:`karsilastirma`,baslik:`Hangi fark, hangi iki alan arasında?`,sol:{baslik:`git diff`,metin:`Çalışma dizinini sahneyle karşılaştırır. Yanıtladığı soru: henüz neyi seçmedim?`,kod:`git diff`},sag:{baslik:`git diff --staged`,metin:`Sahneyi son commit ile karşılaştırır. Yanıtladığı soru: şimdi commit edersem ne kaydedilir?`,kod:`git diff --staged`}},f=[{yonerge:"`git status -s` çıktısında `?? not.txt` satırı var. Bu dosyayı sahneye almak için hangi komutu yazarsın?",ipucu:"`??` Git'in bu dosyayı henüz izlemediğini gösterir.",cevaplar:[`git add not.txt`,`git add ./not.txt`,`git add -- not.txt`],aciklama:"Artık durum `A  not.txt` olur: sahneye eklendi (added)."},{yonerge:`Şimdi commit etsen tam olarak neyin kaydedileceğini satır satır gösteren komutu yaz.`,ipucu:`Karşılaştırılan iki alan: sahne ve son commit.`,cevaplar:[`git diff --staged`,`git diff --cached`],aciklama:"`--cached` aynı işi yapan eski addır. Commit'ten önce bakılacak son yer burasıdır."},{yonerge:"Dosyayı yanlışlıkla sahneye aldın. Düzenlemeni kaybetmeden `not.txt` dosyasını sahneden çıkaran komutu yaz.",ipucu:'`git status` bu komutu parantez içinde önerir: "to unstage".',cevaplar:[`git restore --staged not.txt`,`git reset not.txt`,`git reset HEAD not.txt`,`git restore -S not.txt`,`git reset -- not.txt`,`git reset HEAD -- not.txt`,`git restore --staged -- not.txt`,`git restore --staged ./not.txt`],aciklama:"`--staged` yalnız sahneye dokunur. Seçeneksiz `git restore not.txt` ise çalışma dizinindeki düzenlemeni siler."},{yonerge:"Yalnız `not.txt` dosyasına dokunan commit'leri tek satırlık biçimde listeleyen komutu yaz.",ipucu:"`git log` komutuna kısa biçim seçeneğini ve dosya adını ver.",cevaplar:[`git log --oneline -- not.txt`,`git log --oneline not.txt`,`git log --oneline --follow not.txt`,`git log --oneline --follow -- not.txt`],aciklama:"`--` işaretinden sonrası yoldur. Silinmiş bir dosyanın geçmişine bakarken bu işaret gerekir."}],p={dil:`bash`,yonerge:"`okul` deposunda iki dosya değişti: `fiyat.txt` ve `adres.txt`. İkisi ayrı konular. Önce yalnız `fiyat.txt`, sonra yalnız `adres.txt` değişikliğini içeren **iki ayrı commit** oluştur. İletilerde sırasıyla `fiyat` ve `adres` sözcükleri geçsin.",kurulum:`git config --global user.name "Ada Kurgu"
git config --global user.email ada@kurgu.example
git init -q -b main okul
cd okul
echo "Kayıt: 100" > fiyat.txt
echo "Kurgu Cad. 1" > adres.txt
git add .
git commit -q -m "İlk bilgiler"
echo "Kayıt: 120" > fiyat.txt
echo "Kurgu Cad. 9" > adres.txt`,baslangic:`git status -s
git commit -a -m "güncelleme"`,cozum:`git add fiyat.txt
git diff --staged
git commit -m "Kayıt fiyatını 120 yap"
git add adres.txt
git commit -m "Yeni adres bilgisini yaz"`,sinama:`cd ~/okul
[ "$(git log --oneline | wc -l)" = 3 ] || { echo "İlk commit'in üstünde iki yeni commit bekleniyor."; exit 1; }
[ "$(git show --name-only --oneline HEAD~1 | tail -n +2)" = fiyat.txt ] || { echo "Birinci yeni commit yalnız fiyat.txt içermeli."; exit 1; }
[ "$(git show --name-only --oneline HEAD | tail -n +2)" = adres.txt ] || { echo "Son commit yalnız adres.txt içermeli."; exit 1; }
git log --oneline HEAD~1 | head -n 1 | grep -qi fiyat || { echo "Birinci iletide fiyat sözcüğü yok."; exit 1; }
git log --oneline | head -n 1 | grep -qi adres || { echo "İkinci iletide adres sözcüğü yok."; exit 1; }`,ipuclari:["`commit -a` izlenen bütün değişiklikleri tek kayda koyar. Burada tam tersi isteniyor.",'`git add fiyat.txt`, ardından `git commit -m "..."`. `adres.txt` bu sırada sahnenin dışında bekler.',"Her commit'ten önce `git diff --staged` ile yalnız istediğin dosyanın göründüğünü doğrula."],aciklama:`Ayrı commit'ler ayrı okunur ve ayrı geri alınır. Adres yanlış çıkarsa fiyat değişikliğine dokunmadan geri dönebilirsin.`},m=[{id:`s1`,zorluk:`kolay`,tur:`log`,soru:`Aşağıdaki kısa durum çıktısında hangi dosya bir sonraki commit'e girecek?`,metin:`$ git status -s
M  ayar.txt
 M oku.txt
?? gecici.log`,secenekler:[{metin:`Yalnız oku.txt`,aciklama:"`M` ikinci sütunda: değişiklik çalışma dizininde, sahnede değil."},{metin:`Üçü de`,aciklama:"Commit yalnız sahnedekini alır. `??` izlenmeyen dosyayı gösterir."},{metin:`Yalnız ayar.txt`,dogru:!0,aciklama:"Birinci sütun sahneyi, ikinci sütun çalışma dizinini anlatır. `M` birinci sütunda."}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Fark çıktısında eklenen satırların başında hangi işaret bulunur?`,cevaplar:[`+`,`artı`,`arti`,`artı işareti`,`+ işareti`],aciklama:"`+` yeni hâldeki, `-` eski hâldeki satırdır. İşaretsiz satırlar çevreyi gösterir ve değişmemiştir."},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:"`git diff` hiçbir şey yazmadı ama dosyayı az önce değiştirmiştin. En olası neden nedir?",metin:`$ echo "sure=30" > ayar.txt
$ git add ayar.txt
$ git diff
$`,secenekler:[{metin:`Değişiklik sahnede, çalışma dizini ile sahne aynı`,dogru:!0,aciklama:"`git diff` seçilmemiş değişikliği gösterir. Sahnedekini görmek için `git diff --staged` gerekir."},{metin:"`git add` değişikliği commit etti",aciklama:"`add` yalnız sahneye koyar. Commit ayrı bir komuttur."},{metin:`Tek satırlık dosyalarda fark hesaplanmaz`,aciklama:`Satır sayısının önemi yoktur. Tek satır da karşılaştırılır.`}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:'Dosyayı sahneye aldın, sonra bir satır daha ekledin ve doğrudan `git commit -m "..."` çalıştırdın. Ne kaydedilir?',secenekler:[{metin:`Dosyanın son hâli, iki değişiklik birlikte`,aciklama:"Sonradan eklenen satır sahneye alınmadı. Bunun için yeniden `git add` gerekir."},{metin:"Dosyanın `git add` anındaki hâli",dogru:!0,aciklama:"Sahne, dosyanın adını değil o andaki içeriğini tutar. Son satır ` M` olarak çalışma dizininde bekler."},{metin:`Hiçbiri, Git çelişki bulup durur`,aciklama:`Bu olağan bir durumdur. Git uyarmadan sahnedekini kaydeder.`}]},{id:`s5`,zorluk:`orta`,tur:`kod`,soru:`Suçlu commit'i bul.`,dil:`bash`,yonerge:"`ayarlar` deposundasın. `sinir=500` metnini geçmişe **ilk ekleyen** commit'in `--oneline` satırını `bulunan.txt` dosyasına yaz. Dosyada yalnız o satır olsun.",kurulum:`git config --global user.name "Ada Kurgu"
git config --global user.email ada@kurgu.example
git init -q -b main ayarlar
cd ayarlar
echo "sinir=50" > a.txt
git add a.txt
git commit -q -m "Sınırı koy"
echo "sinir=500" > a.txt
git commit -q -a -m "Gece bakımı"
echo "tema=koyu" >> a.txt
git commit -q -a -m "Temayı ekle"`,baslangic:`git log --oneline > bulunan.txt`,cozum:`git log --oneline -S sinir=500 > bulunan.txt`,sinama:`cd ~/ayarlar
[ "$(wc -l < bulunan.txt)" = 1 ] || { echo "Dosyada tek satır olmalı."; exit 1; }
grep -q "Gece bakımı" bulunan.txt || { echo "Bu commit o metni eklememiş."; exit 1; }`,ipuclari:["`git log` komutunun `-S` seçeneği, verilen metnin sayısını değiştiren commit'leri seçer.","`git log --oneline -S sinir=500` çıktısını `>` ile dosyaya yönlendir. Bu kabukta `-S` ile metin arasında boşluk bırak."],aciklama:'"Gece bakımı" iletisi değişikliği anlatmıyordu. `-S` iletiye değil içeriğe baktığı için yine de buldu.'},{id:`s6`,zorluk:`zor`,tur:`log`,soru:`Bu fark çıktısı ne söylüyor?`,metin:`@@ -10,3 +10,4 @@
 bekleme=5
-deneme=3
+deneme=10
+kilit=kapali
 kayit=acik`,secenekler:[{metin:`10. satır silinmiş, yerine üç satır gelmiş`,aciklama:'`-10,3` "eski dosyada 10. satırdan başlayan 3 satır" demektir. Silinen satır sayısı değildir.'},{metin:`Bir satır değişmiş, bir satır eklenmiş; bölüm 3 satırdan 4 satıra çıkmış`,dogru:!0,aciklama:"`-10,3` eski, `+10,4` yeni konum ve uzunluktur. `deneme` satırı bir silme ve bir ekleme olarak görünür."},{metin:"`bekleme` ve `kayit` satırları da değişmiş",aciklama:`Başında yalnız boşluk olan satırlar çevredir. İki sürümde de aynıdır.`},{metin:`Dosyaya toplam on satır eklenmiş`,aciklama:"10 satır numarasıdır ve `deneme=10` değeriyle de ilgisi yoktur."}]}],h=[{on:"`git diff` hangi iki alanı karşılaştırır?",arka:`Çalışma dizini ile sahneyi.`},{on:"`git diff --staged` hangi iki alanı karşılaştırır?",arka:`Sahne ile son commit'i. Commit'e gireceklerin önizlemesidir.`},{on:"`git status -s` çıktısındaki iki sütun nedir?",arka:"Birinci sütun sahne, ikinci sütun çalışma dizini. `??` izlenmeyen dosyadır."},{on:`Bir metni geçmişe kimin eklediğini nasıl bulursun?`,arka:"`git log -S metin`. Metnin geçiş sayısını değiştiren commit'leri listeler."},{on:"`git restore dosya` ile `git restore --staged dosya` farkı?",arka:`Birincisi düzenlemeni siler. İkincisi yalnız sahneden çıkarır, düzenleme kalır.`}],g=[{terim:`Fark`,en:`diff`,tanim:`İki sürüm arasında silinen ve eklenen satırların gösterimi.`},{terim:`Parça`,en:`hunk`,tanim:"Fark çıktısında `@@` satırıyla başlayan, birbirine yakın değişiklikler bölümü."},{terim:`HEAD`,en:`HEAD`,tanim:`Şu an bulunduğun commit'i, çoğu zaman bir dal üzerinden gösteren ad.`},{terim:`İzlenmeyen dosya`,en:`untracked file`,tanim:`Çalışma dizininde bulunan ama Git'e hiç eklenmemiş dosya.`}],_=[{ad:`Pro Git: Recording Changes to the Repository`,url:`https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository`},{ad:`Pro Git: Viewing the Commit History`,url:`https://git-scm.com/book/en/v2/Git-Basics-Viewing-the-Commit-History`},{ad:`Git belgeleri: git-diff`,url:`https://git-scm.com/docs/git-diff`},{ad:`Git belgeleri: git-log`,url:`https://git-scm.com/docs/git-log`}],v={Sezgi:`Taşınırken eşyaları kolilediğini düşün. Salonda dağınık duran eşya çalışma dizinindir. Açık koli sahnedir: içine koyar, fikrini değiştirirsen çıkarırsın. Koliyi bantlayıp üzerine "mutfak, tabaklar" yazdığın an commit'tir.

İyi bir kolinin iki özelliği vardır. İçinde tek konu bulunur ve etiketi doğrudur. "Çeşitli" yazan on koliyle taşınırsan tabakları bulmak için hepsini açarsın. "Güncelleme" yazan yüz commit'te hatayı aramak da böyledir.

Bantlamadan önce koliye son bir kez bakarsın: içine yanlışlıkla ev anahtarını koymuş olabilirsin. Git'te bu bakışın adı \`git diff --staged\`.

Benzetmenin sınırı: Koliye koyduğun tabak salondan kalkar. Sahneye aldığın dosya ise çalışma dizininde durmaya devam eder. Sahnede dosyanın kendisi değil, **o anki içeriğinin bir kopyası** vardır. Bu fark ilerideki şaşırtıcı durumların çoğunu açıklar.`,"Teknik anlatım":'### Durumu okumak\n\n`git status` uzun ve açıklamalıdır, bir sonraki adımı da önerir. `git status -s` aynı bilgiyi iki sütunda verir:\n\n| Çıktı | Anlamı |\n|---|---|\n| `?? a.txt` | Git bu dosyayı izlemiyor |\n| `A  a.txt` | Yeni dosya sahnede |\n| `M  a.txt` | Değişiklik sahnede |\n| ` M a.txt` | Değişiklik yalnız çalışma dizininde |\n| `MM a.txt` | Bir kısmı sahnede, sonradan yapılan bir kısmı değil |\n| ` D a.txt` | Dosya diskten silinmiş, silme sahneye alınmamış |\n\nBirinci sütun sahneyi, ikinci sütun çalışma dizinini anlatır.\n\n### İki farklı fark\n\n- `git diff`: sahne ile çalışma dizini arası. "Henüz neyi seçmedim?"\n- `git diff --staged`: son commit ile sahne arası. "Şimdi commit edersem ne girer?"\n- `git diff A B`: iki commit veya dal arası.\n\nÇıktı şöyle okunur:\n\n```\n@@ -1,2 +1,3 @@\n acilis=09.00\n-kapanis=18.00\n+kapanis=19.00\n+gun=cumartesi\n```\n\n`-1,2` eski dosyada 1. satırdan başlayan 2 satırı, `+1,3` yeni dosyada 1. satırdan başlayan 3 satırı gösterir. `-` eskide olan, `+` yenide olan satırdır. Boşlukla başlayan satır iki tarafta da aynıdır ve yalnız yer bulmana yardım eder. `git diff` satırla çalışır: bir satırda tek harf değişse bile o satır bir silme ve bir ekleme olarak görünür.\n\n### İyi bir commit\n\n**Tek konu.** Bir commit bir soruya yanıt vermeli. Hata düzeltmesi ile yeni özellik ayrı kayıtlarda durursa birini geri alırken öbürü yerinde kalır.\n\n**Anlamlı ileti.** İlk satır kısa bir özettir; `git log --oneline` yalnız onu gösterir. Yaygın öneri yaklaşık 50 karakterdir. Ayrıntı gerekiyorsa boş bir satır bırakıp nedeni yaz. Ne değiştiği farktan zaten okunur. **Neden** değiştiği ise yalnız iletide bulunur. `-m` seçeneğini iki kez yazarsan ikincisi ayrı bir paragraf olur.\n\n`git commit -a` izlenen bütün değişiklikleri sahneye alıp kaydeder. Hızlıdır, ama seçme adımını atlatır. Yeni dosyaları da almaz.\n\n### Son commit\'i düzeltmek\n\nBir dosyayı unuttuysan `git add` ile sahneye al ve `git commit --amend --no-edit` çalıştır. İletiyi değiştirmek için `git commit --amend -m "Yeni ileti"` yazılır. Amend eski commit\'i düzeltmez, yerine **yeni kimlikli** bir commit koyar. Bu yüzden yalnız henüz paylaşmadığın commit\'te kullan. Başkaları eskisini almışsa iki farklı geçmiş oluşur.\n\n### Geçmişte aramak\n\n| Komut | Ne bulur |\n|---|---|\n| `git log --oneline -n 5` | Son beş commit |\n| `git log -p -- dosya` | Dosyanın değişikliklerini farklarıyla |\n| `git log --grep=sözcük` | İletisinde sözcük geçenler |\n| `git log -S metin` | Metnin geçiş sayısını değiştirenler |\n| `git show kimlik` | Tek commit\'in ayrıntısı ve farkı |\n\n`-S` güçlü bir araçtır. İleti yanıltıcı olsa da içeriğe bakar. Bir ayarın ne zaman geldiğini bulurken işe yarar; silinmiş bir sırrı ararken de aynı seçeneği kullanacaksın.',Örnekler:`Önce bir dosyanın alanlar arasındaki yolculuğunu izle. \`-q\` seçeneği "sessiz" demektir ve başarı iletisini gizler.

\`\`\`bash calistir
git config --global user.name "Ada Kurgu"
git config --global user.email ada@kurgu.example
git init -q -b main defter
cd defter
echo "acilis=09.00" > ayar.txt
git status -s
git add ayar.txt
git status -s
git commit -q -m "Açılış saatini ekle"
echo "kapanis=18.00" >> ayar.txt
git add ayar.txt
echo "gun=cumartesi" >> ayar.txt
git status -s
\`\`\`
\`\`\`cikti
?? ayar.txt
A  ayar.txt
MM ayar.txt
\`\`\`

**Satır satır**

- İlk durum \`??\`: dosya var ama izlenmiyor.
- \`git add\` sonrası \`A\`: yeni dosya sahnede.
- Commit'ten sonra dosyaya bir satır ekleyip sahneye aldık. Ardından bir satır daha ekledik ve onu almadık.
- \`MM\` tam bunu söyler: sahnedeki hâl son commit'ten, çalışma dizinindeki hâl de sahneden farklı.

Şimdi iki fark komutunun aynı dosyada nasıl ayrı şeyler gösterdiğine bak.

\`\`\`bash calistir
git config --global user.name "Ada Kurgu"
git config --global user.email ada@kurgu.example
git init -q -b main defter
cd defter
printf 'acilis=09.00\\nkapanis=18.00\\n' > ayar.txt
git add ayar.txt
git commit -q -m "Çalışma saatlerini ekle"
sed -i 's/18.00/19.00/' ayar.txt
git add ayar.txt
echo "gun=cumartesi" >> ayar.txt
echo "== sahne ile çalışma dizini"
git diff
echo "== son commit ile sahne"
git diff --staged
\`\`\`
\`\`\`cikti
== sahne ile çalışma dizini
diff --git a/ayar.txt b/ayar.txt
index 105be34..e2e06fd 100644
--- a/ayar.txt
+++ b/ayar.txt
@@ -1,2 +1,3 @@
 acilis=09.00
 kapanis=19.00
+gun=cumartesi
== son commit ile sahne
diff --git a/ayar.txt b/ayar.txt
index 6f8b2d0..105be34 100644
--- a/ayar.txt
+++ b/ayar.txt
@@ -1,2 +1,2 @@
 acilis=09.00
-kapanis=18.00
+kapanis=19.00
\`\`\`

**Satır satır**

- İlk farkta yalnız \`gun=cumartesi\` eklenmiş görünür, çünkü saat değişikliği zaten sahnede.
- İkinci farkta yalnız saat değişir. Şimdi commit etsen kayda bu girer, cumartesi satırı girmez.
- \`index\` satırındaki kısa değerler dosya içeriğinin kimlikleridir. \`100644\` olağan dosya kipidir.
- \`@@ -1,2 +1,3 @@\` dosyanın iki satırdan üç satıra çıktığını söyler.

Son örnek geçmişte arama yapar.

\`\`\`bash calistir
git config --global user.name "Ada Kurgu"
git config --global user.email ada@kurgu.example
git init -q -b main defter
cd defter
echo "acilis=09.00" > ayar.txt
echo "Kütüphane notları" > oku.txt
git add .
git commit -q -m "İlk dosyalar"
echo "acilis=08.30" > ayar.txt
git commit -q -a -m "Açılışı yarım saat öne al" -m "Sabah servisi 08.25'te geliyor."
echo "Sorumlu: Deniz" >> oku.txt
git commit -q -a -m "Sorumluyu yaz"
git log --oneline -- ayar.txt
git log -n 1 -S 08.30
git show --stat --oneline HEAD
\`\`\`
\`\`\`cikti
222b964 Açılışı yarım saat öne al
303a461 İlk dosyalar
commit 222b9648571c3010eced0cdeaf46b0cf4b518b64
Author: Ada Kurgu <ada@kurgu.example>
Date:   Thu Jan 15 12:32:00 2026 +0300

    Açılışı yarım saat öne al

    Sabah servisi 08.25'te geliyor.
bf9da3d (HEAD -> main) Sorumluyu yaz
 oku.txt | 1 +
 1 file changed, 1 insertion(+)
\`\`\`

**Satır satır**

- \`git log --oneline -- ayar.txt\` üç commit'ten yalnız bu dosyaya dokunan ikisini listeler.
- \`-S 08.30\` bu metni ekleyen commit'i bulur. İkinci \`-m\` ayrı paragraf olmuş ve değişikliğin nedenini anlatıyor.
- \`git show --stat\` satırları değil, dosya başına değişiklik sayısını verir.`,"Sık yapılan hatalar":"- **Düşünmeden `git add .` yazmak.** Geçici dosyalar ve gizli ayarlar da sahneye girer. Düzeltme: Önce `git status -s`, sonra dosyaları adıyla ekle, en son `git diff --staged` ile bak.\n- **`git add` sonrası düzenlemeyi unutmak.** Sahnede eski içerik kalır. Düzeltme: Commit'ten önce durumda `MM` var mı bak, varsa yeniden ekle.\n- **`git restore dosya` komutunu zararsız sanmak.** Commit edilmemiş düzenlemeyi siler ve Git onu geri getiremez. Düzeltme: Yalnız sahneden çıkarmak istiyorsan `--staged` yaz.\n- **Bir günün bütün işini tek commit yapmak.** Hata çıkınca hangi satırın suçlu olduğu bulunmaz ve parça parça geri alınamaz. Düzeltme: Her konu bitince kaydet.",Özet:"- Kısa durumda birinci sütun sahne, ikinci sütun çalışma dizinidir.\n- `git diff` seçilmeyeni, `git diff --staged` kaydedilecek olanı gösterir.\n- Sahne dosyanın adını değil, `git add` anındaki içeriğini tutar.\n- Bir commit tek konu taşır, iletisi nedeni anlatır.\n- `git log -- dosya`, `--grep` ve `-S` geçmişi yola, iletiye ve içeriğe göre süzer."},y={id:e,baslik:t,sure:40,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};