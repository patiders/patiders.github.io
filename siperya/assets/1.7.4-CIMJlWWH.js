var e=`1.7.4`,t=`Çakışma çözme ve geri alma`,n=50,r=[`1.7.3`],i=[`Çakışma işaretlerini okuyup hangi bölümün hangi daldan geldiğini söyleyebilirsin`,`Çakışmayı iki tarafın amacını koruyarak çözebilir ve sonucu doğrulayabilirsin`,`Gerektiğinde birleştirmeyi yarıda bırakıp başa dönebilirsin`,"`restore`, `revert` ve `reset` arasından duruma uygun olanı seçebilirsin","`git reflog` ile kaybolmuş görünen bir commit'i bulabilirsin"],a=!1,o=`onayli`,s=1,c=`ajan-yazar-H`,l=`ajan-inceleyici-9`,u=`2026-12-23`,d={tur:`akis`,baslik:`Çakışmayı çözmenin sırası`,adimlar:[{baslik:`Dur ve oku`,metin:`Hangi dosyalar çözülmemiş? Git birleştirmeyi yarıda bekletiyor.`,kod:`git status`},{baslik:`İki amacı anla`,metin:`Her tarafın commit iletisini ve farkını oku. Neyi, neden istemişler?`,kod:`git log --oneline main..dal`},{baslik:`Sonucu yaz`,metin:`Dosyayı olması gereken son hâle getir. Üç işaret satırı da gitmeli.`,kod:`cat ayar.txt`},{baslik:`Sına`,metin:`Programı çalıştır. İşaretsiz dosya doğru dosya demek değildir.`,kod:`bash gecikme.sh 5`},{baslik:`Bildir ve kaydet`,metin:`add çakışmanın çözüldüğünü bildirir, commit birleştirmeyi bitirir.`,kod:`git add ayar.txt && git commit -m "..."`}]},f=[{yonerge:"Birleştirme `CONFLICT` ile durdu. Hangi dosyaların çözülmediğini görmek için hangi komutu yazarsın?",ipucu:`Git'te kaybolduğunda her zaman ilk bakılacak komut.`,cevaplar:[`git status`,`git status -s`,`git status --short`],aciklama:"Uzun çıktıda `Unmerged paths`, kısa çıktıda `UU` görürsün. Komut sonraki adımı da önerir."},{yonerge:"`main` üzerindesin ve `git merge tema` çakıştı. `<<<<<<< HEAD` ile `=======` arasındaki satırlar hangi dala ait? Adını yaz.",ipucu:"`HEAD` bulunduğun yerdir.",cevaplar:[`main`,`main dalı`,`main dalına`],aciklama:"`=======` ile `>>>>>>> tema` arası ise gelen daldır."},{yonerge:`Hazır değilsin ve birleştirmeden önceki hâle dönmek istiyorsun. Komutu yaz.`,ipucu:'`merge` komutunun "vazgeç" seçeneği.',cevaplar:[`git merge --abort`,`git reset --merge`],aciklama:`Vazgeçmek güvenli bir seçenektir. Birleştirmeye temiz bir çalışma diziniyle başlarsan geri dönüş de temiz olur.`},{yonerge:"`main` dalına gönderilmiş `a1b2c3d` commit'i hatalı. Geçmişi değiştirmeden, düzenleyici açmadan etkisini geri alan komutu yaz.",ipucu:`Tersini yapan **yeni** bir commit gerekir.`,cevaplar:[`git revert --no-edit a1b2c3d`,`git revert a1b2c3d --no-edit`],aciklama:`Eski commit geçmişte kalır, üstüne onu tersine çeviren bir kayıt eklenir. Herkes bunu olağan biçimde çeker.`}],p={lab:`catisan-dallar`},m=[{id:`s1`,zorluk:`kolay`,tur:`bosluk`,soru:`Çakışan bölümde iki tarafı birbirinden ayıran yedi karakterlik satır hangi karakterden oluşur? (Tek karakter yaz.)`,cevaplar:[`=`,`=======`,`eşittir`,`eşittir işareti`,`= işareti`,`eşit`],aciklama:"Üst sınır `<<<<<<<`, ayırıcı `=======`, alt sınır `>>>>>>>`. Üçü de commit'ten önce silinmelidir."},{id:`s2`,zorluk:`kolay`,tur:`secmeli`,soru:`Çakışma ne zaman oluşur?`,secenekler:[{metin:`İki dal aynı dosyayı değiştirdiğinde, her zaman`,aciklama:`Aynı dosyanın uzak bölümleri kendiliğinden birleşir.`},{metin:`Bir dal öbüründen daha eski olduğunda`,aciklama:`Yaş farkı çakışma nedeni değildir. O durumda çoğu zaman ileri sarma olur.`},{metin:`Ortak atadan sonra iki dal aynı bölgeyi farklı değiştirdiğinde`,dogru:!0,aciklama:`Git hangisinin istendiğini metinden bilemez ve kararı sana bırakır.`}]},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:`Birleştirme commit edildi ve program artık hata veriyor. Neden?`,metin:`$ git add ayar.txt
$ git commit -m "Dali birlestir"
[main 54e862d] Dali birlestir
$ cat ayar.txt
dil=tr
<<<<<<< HEAD
sure=20
=======
sure=30
>>>>>>> uzun-sure`,secenekler:[{metin:`İşaret satırları silinmeden dosya sahneye alınmış`,dogru:!0,aciklama:'`git add` çözümü denetlemez, senin "çözdüm" demen yeterlidir. Commit\'ten önce `git diff --staged` ile bakılmalıydı.'},{metin:"`git commit` işaretleri yeniden eklemiş",aciklama:`Commit yalnız sahnedekini kaydeder, içerik eklemez.`},{metin:"`git merge --continue` yazılmadığı için birleştirme yarım kaldı",aciklama:"`git commit` da birleştirmeyi bitirir. Burada kayıt oluşmuş, içeriği yanlış."}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:"Hatalı commit'i üç gün önce ortak `main` dalına gönderdin ve herkes çekti. En uygun geri alma yolu hangisi?",secenekler:[{metin:"`git reset --hard` ile geri gidip zorla göndermek",aciklama:`Üç günlük ortak geçmişi değiştirir. Başkalarının işi kaybolabilir ya da hatalı commit onların kopyasından geri gelir.`},{metin:"`git revert` ile tersini yapan bir commit eklemek",dogru:!0,aciklama:"Geçmiş yalnız uzar. Herkes olağan `git pull` ile düzeltmeyi alır."},{metin:"`git restore` ile dosyayı geri getirmek",aciklama:"Seçeneksiz `restore` çalışma dizinini sahneden yeniler. Kaydedilmiş bir hatayı geri almaz."},{metin:"`git commit --amend` ile commit'i düzeltmek",aciklama:`Amend yalnız son commit'in yerine yenisini koyar ve o da paylaşılmış geçmişi değiştirir.`}]},{id:`s5`,zorluk:`orta`,tur:`kod`,soru:`Kaybolan commit'i kurtar.`,dil:`bash`,yonerge:'`proje` deposunda biri `git reset --hard HEAD~1` çalıştırdı ve "Raporu bitir" commit\'i kayboldu. Onu bul ve `main` dalını yeniden ona getir.',kurulum:`git config --global user.name "Ada Kurgu"
git config --global user.email ada@kurgu.example
git init -q -b main proje
cd proje
echo "taslak" > rapor.txt
git add .
git commit -q -m "Taslak"
echo "bitti" > rapor.txt
git commit -q -a -m "Raporu bitir"
git reset --hard HEAD~1`,baslangic:`git log --oneline`,cozum:`git reflog
git reset --hard HEAD@{1}`,sinama:`cd ~/proje
[ "$(git branch --show-current)" = main ] || { echo "main dalında olmalısın."; exit 1; }
git log --oneline | grep -q "Raporu bitir" || { echo "Commit hâlâ main içinde değil."; exit 1; }
[ "$(cat rapor.txt)" = bitti ] || { echo "Dosya son hâlinde değil."; exit 1; }`,ipuclari:["`git log` yalnız ulaşılabilen commit'leri gösterir. `git reflog` ise `HEAD` adının gezdiği yerleri.","Bir önceki konum `HEAD@{1}` diye yazılır.","`git reset --hard HEAD@{1}`"],aciklama:`Reset dal adını geri taşımıştı, commit nesnesi hemen silinmedi. Reflog yalnız senin kopyanda bulunur ve kayıtları süresiz saklanmaz.`},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:"`git reset --hard HEAD~1` çalıştırdın. Hangisi `git reflog` ile **geri getirilemez**?",secenekler:[{metin:`Geri gidilen son commit'in içeriği`,aciklama:`Commit edilmişti. Reflog'daki kimliğiyle bulunur.`},{metin:"Hiç `git add` yapılmamış düzenlemeler",dogru:!0,aciklama:"Git bu içeriği hiç görmedi. `--hard` çalışma dizinini ezdiği için geri dönüş yoktur."},{metin:`Geri gidilen commit'in iletisi ve yazarı`,aciklama:`Bunlar commit nesnesinin parçasıdır ve onunla birlikte bulunur.`}]}],h=[{on:"`<<<<<<< HEAD` ile `=======` arası neyi gösterir?",arka:"Bulunduğun daldaki hâli. `=======` ile `>>>>>>> ad` arası gelen daldır."},{on:"Çakışma sırasında `git add` ne anlama gelir?",arka:`"Bu dosyayı çözdüm." Git içeriğin doğru olup olmadığını denetlemez.`},{on:`Paylaşılmış bir commit nasıl geri alınır?`,arka:"`git revert kimlik` ile. Tersini yapan yeni bir commit eklenir, geçmiş değişmez."},{on:"`git reset --soft`, `--mixed` ve `--hard` farkı?",arka:`Üçü de dal adını taşır. Soft yalnız bunu yapar, mixed sahneyi de yeniler, hard çalışma dizinini de ezer.`},{on:"`git reflog` ne işe yarar?",arka:"`HEAD` adının yerel geçmişini gösterir. Reset sonrası kaybolmuş görünen commit'in kimliğini verir."}],g=[{terim:`Çakışma`,en:`merge conflict`,tanim:`İki dalın aynı bölgeyi farklı değiştirmesi nedeniyle Git'in karar verememesi.`},{terim:`Tersine çevirme`,en:`revert`,tanim:`Bir commit'in etkisini kaldıran yeni bir commit ekleme.`},{terim:`Sıfırlama`,en:`reset`,tanim:`Dal adını başka bir commit'e taşıma. Seçeneğe göre sahneyi ve çalışma dizinini de değiştirir.`},{terim:`Başvuru günlüğü`,en:`reflog`,tanim:`Dal uçlarının ve HEAD'in yerel depoda gezdiği konumların kaydı.`}],_=[{ad:`Pro Git: Basic Branching and Merging`,url:`https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging`},{ad:`Pro Git: Reset Demystified`,url:`https://git-scm.com/book/en/v2/Git-Tools-Reset-Demystified`},{ad:`Git belgeleri: git-revert`,url:`https://git-scm.com/docs/git-revert`},{ad:`Git belgeleri: git-reflog`,url:`https://git-scm.com/docs/git-reflog`}],v={Sezgi:`İki arkadaş aynı buluşma duyurusunu ayrı ayrı düzenliyor. Biri saati 14.00'ten 15.00'e alıyor, öbürü 16.00'ya. Üçüncü bir kişi iki kâğıdı birleştirecek. Biri saati, öbürü adresi değiştirmiş olsaydı ikisini de uygulardı. Şimdi ise tahmin edemez, "Hangisi?" diye sormak zorundadır.

Çakışma budur. Git'in bozulduğu değil, dürüst davrandığı andır. Yanıtı metinde değil, iki kişinin niyetindedir. Bazen 15.00, bazen 16.00, bazen de bambaşka bir saattir.

Geri alma için de bir muhasebe defteri düşün. Yanlış bir kaydı silmezsin; altına onu sıfırlayan ters bir kayıt yazarsın. Böylece başkasının elindeki kopyayla defterin uyumlu kalır.

Benzetmenin sınırı: Muhasebede silmek yasaktır. Git'te silmeye benzeyen \`reset\` vardır ve henüz kimseyle paylaşmadığın işte kullanışlıdır. Ölçüt şudur: bu commit'i başkası gördü mü?`,"Teknik anlatım":"### Çakışmanın görünüşü\n\nGit üç hâle bakar: ortak ata, senin ucun, öbür uç. Aynı bölge iki tarafta da farklı değiştiyse birleştirmeyi **yarıda bekletir** ve dosyaya işaret koyar:\n\n```\ndil=tr\n<<<<<<< HEAD\nsure=20\n=======\nsure=30\n>>>>>>> uzun-sure\ntema=acik\n```\n\n- `<<<<<<< HEAD` ile `=======` arası: bulunduğun daldaki hâl.\n- `=======` ile `>>>>>>> uzun-sure` arası: gelen daldaki hâl.\n- İşaretlerin dışı: sorunsuz birleşen bölüm.\n\nBitişik satırlar da çakışabilir. Bir taraf 2. satırı, öbür taraf 3. satırı değiştirdiyse Git bunları tek bölge sayar. Böyle durumlarda doğru sonuç çoğu zaman bir tarafı seçmek değil, **ikisini birlikte** almaktır.\n\nBir taraf dosyayı silmiş, öbürü değiştirmişse `CONFLICT (modify/delete)` görürsün. İşaret olmaz. Dosya kalsın diyorsan `git add`, gitsin diyorsan `git rm` ile kararını bildirirsin.\n\n### Çözme sırası\n\n1. `git status` ile çözülmemiş dosyaları listele. Kısa biçimde `UU` görünür.\n2. İki tarafın commit iletilerini ve farkını oku. Neyi neden istediklerini anla. Emin değilsen değişikliği yapan kişiye sor.\n3. Dosyayı olması gereken son hâle getir ve üç işaret satırını da kaldır.\n4. Programı veya testi çalıştır.\n5. `git add dosya` ile çözüldüğünü bildir, `git commit` ile birleştirmeyi bitir.\n\n`git add` çözümünü denetlemez. İşaretler dosyada dururken de kabul eder. Bu yüzden 5. adımdan önce `git diff --staged` ile bak.\n\nYanlış yola girdiysen `git merge --abort` birleştirme öncesine döndürür. Commit edilmemiş değişikliklerle başlanan birleştirmede Git bunları her zaman geri kuramayabilir. Bu yüzden temiz bir çalışma diziniyle başla.\n\n### Doğru geri alma aracını seç\n\n| Durum | Araç | Geçmişe etkisi |\n|---|---|---|\n| Düzenleme commit edilmedi, vazgeçtin | `git restore dosya` | Yok, düzenleme kaybolur |\n| Yanlış dosya sahnede | `git restore --staged dosya` | Yok, düzenleme kalır |\n| Son commit yanlış, **paylaşılmadı** | `git reset --soft HEAD~1` | Commit geçmişten çıkar, değişiklik sahnede kalır |\n| Commit **paylaşıldı** | `git revert kimlik` | Ters commit eklenir |\n\n`git reset` dal adını başka bir commit'e taşır. Üç derecesi vardır:\n\n| Seçenek | Dal adı | Sahne | Çalışma dizini |\n|---|---|---|---|\n| `--soft` | Taşınır | Kalır | Kalır |\n| `--mixed` (varsayılan) | Taşınır | Yenilenir | Kalır |\n| `--hard` | Taşınır | Yenilenir | **Ezilir** |\n\n`git revert` seçilen commit'in farkını tersine çevirip yeni bir commit yapar. Aradaki commit'lere dokunmaz. Sonraki commit'ler aynı satırları değiştirdiyse revert de çakışabilir; aynı yöntemle çözülür ve `git revert --continue` ile biter. Birleştirme commit'ini geri almak ayrıca `-m` ile hangi üstün ana çizgi sayılacağını ister; bu eğitim kabuğu onu desteklemez.\n\n### Güvenlik ağı: reflog\n\n`git reflog`, `HEAD` adının **senin deponda** gezdiği yerleri yazar. Reset ile gözden kaybolan commit'in kimliği orada durur. Kayıtlar paylaşılmaz ve süresiz değildir: varsayılan olarak ulaşılabilen kayıtlar 90 gün, ulaşılamayanlar 30 gün sonra temizlenmeye aday olur. Hiç commit edilmemiş düzenleme ise orada bulunmaz.",Örnekler:`Önce bir çakışma çıkarıp çözelim. Kurul kararı 30 dakika olsun.

\`\`\`bash calistir
git config --global user.name "Ada Kurgu"
git config --global user.email ada@kurgu.example
git init -q -b main ayarlar
cd ayarlar
printf 'dil=tr\\nsure=15\\ntema=acik\\n' > ayar.txt
git add .
git commit -q -m "İlk ayarlar"
git switch -c uzun-sure
sed -i 's/sure=15/sure=30/' ayar.txt
git commit -q -a -m "Süreyi 30 yap"
git switch main
sed -i 's/sure=15/sure=20/' ayar.txt
git commit -q -a -m "Süreyi 20 yap"
git merge uzun-sure
echo "== dosyanın hâli"
cat ayar.txt
git status -s
echo "== çözüm"
printf 'dil=tr\\nsure=30\\ntema=acik\\n' > ayar.txt
grep -cE '^(<<<<<<<|=======|>>>>>>>)' ayar.txt
git add ayar.txt
git commit -m "uzun-sure dalını birleştir, süre 30"
\`\`\`
\`\`\`cikti
Auto-merging ayar.txt
CONFLICT (content): Merge conflict in ayar.txt
Automatic merge failed; fix conflicts and then commit the result.
== dosyanın hâli
dil=tr
<<<<<<< HEAD
sure=20
=======
sure=30
>>>>>>> uzun-sure
tema=acik
UU ayar.txt
== çözüm
0
[main aea26df] uzun-sure dalını birleştir, süre 30
\`\`\`

**Satır satır**

- \`CONFLICT (content)\` hangi dosyada karar gerektiğini söyler. Son satır yapılacak işi de yazar.
- \`UU\` iki tarafın da değiştirdiği, çözülmemiş dosyadır.
- Dosyayı işaretleri tek tek silerek değil, olması gereken hâliyle baştan yazarak düzelttik. Düzenleyicide de sonuç aynı olmalıdır.
- \`grep -c\` kalan işaret satırlarını sayar. \`0\` beklenen sonuçtur.
- \`git add\` çözümü bildirir, \`git commit\` iki üstlü birleştirme commit'ini oluşturur.

İkinci örnek, aradaki hatalı bir commit'i geçmişi bozmadan geri alır.

\`\`\`bash calistir
git config --global user.name "Ada Kurgu"
git config --global user.email ada@kurgu.example
git init -q -b main ayarlar
cd ayarlar
echo "sure=15" > ayar.txt
git add .
git commit -q -m "İlk ayarlar"
echo "sure=1500" > ayar.txt
git commit -q -a -m "Süreyi değiştir"
echo "Notlar" > oku.txt
git add .
git commit -q -m "Not dosyası"
git revert --no-edit HEAD~1
cat ayar.txt
ls
git log --oneline
\`\`\`
\`\`\`cikti
[main efff433] Revert "Süreyi değiştir"
 Date: Thu Jan 15 12:34:00 2026 +0300
 1 file changed, 1 insertion(+), 1 deletion(-)
sure=15
ayar.txt  oku.txt
efff433 (HEAD -> main) Revert "Süreyi değiştir"
ceb4697 Not dosyası
867d8e3 Süreyi değiştir
6520752 İlk ayarlar
\`\`\`

**Satır satır**

- \`HEAD~1\` hatalı commit'tir. Ondan sonra gelen "Not dosyası" yerinde kalır.
- \`--no-edit\` hazır iletiyi kabul eder ve düzenleyici açtırmaz.
- Dosya 15'e döndü, \`oku.txt\` duruyor. Geçmişte hem hata hem düzeltmesi okunuyor.

Son örnek reset ve reflog ilişkisini gösterir.

\`\`\`bash calistir
git config --global user.name "Ada Kurgu"
git config --global user.email ada@kurgu.example
git init -q -b main deneme
cd deneme
echo bir > a.txt
git add .
git commit -q -m "Bir"
echo iki > a.txt
git commit -q -a -m "İki"
git reset --hard HEAD~1
git log --oneline
echo "== reflog"
git reflog | head -n 2
git reset --hard HEAD@{1}
cat a.txt
\`\`\`
\`\`\`cikti
HEAD is now at 7c93c73 Bir
7c93c73 (HEAD -> main) Bir
== reflog
7c93c73 HEAD@{0}: reset: moving to HEAD~1
0bc6dc4 HEAD@{1}: commit: İki
HEAD is now at 0bc6dc4 İki
iki
\`\`\`

**Satır satır**

- Reset'ten sonra \`git log\` ikinci commit'i göstermez.
- \`git reflog\` onu \`HEAD@{1}\` olarak hatırlar. En üstteki satır son hareketindir.
- İkinci reset dal adını yeniden oraya taşır ve dosya geri gelir.`,"Sık yapılan hatalar":"- **Düşünmeden hep kendi tarafını seçmek.** Öbür kişinin işi hata iletisi vermeden kaybolur. Düzeltme: İki commit'in nedenini oku, gerekiyorsa ikisini birleştir.\n- **İşaretleri dosyada bırakmak.** `git add` bunu engellemez. Düzeltme: `git diff --staged` ile bak ve programı çalıştır.\n- **Paylaşılmış dalda `reset` kullanmak.** Senin geçmişin başkalarınınkinden ayrılır. Düzeltme: Ortak dalda `git revert`.\n- **`--hard` yazmadan önce duruma bakmamak.** Commit edilmemiş iş geri gelmez. Düzeltme: Önce `git status`; emin değilsen `git stash`.\n- **Çakışmadan korkup günlerce birleştirmemek.** Fark büyüdükçe çakışma da büyür. Düzeltme: Küçük dallar aç, `main` dalını sık al.",Özet:"- Çakışma, iki dalın aynı bölgeyi farklı değiştirmesidir. Kararı metin değil niyet verir.\n- Sıra: oku, anla, son hâli yaz, sına, `git add`, `git commit`. Vazgeçmek için `git merge --abort`.\n- Paylaşılmışsa `git revert`, paylaşılmamışsa `git reset`.\n- `--hard` commit edilmemiş işi geri dönüşsüz siler.\n- `git reflog` kaybolmuş görünen commit'i bulur, ama yereldir ve süreyle sınırlıdır."},y={id:e,baslik:t,sure:50,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};