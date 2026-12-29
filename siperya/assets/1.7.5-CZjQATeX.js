var e=`1.7.5`,t=`Uzak depo ve inceleme akışı`,n=45,r=[`1.7.4`],i=["`clone`, `fetch`, `pull` ve `push` komutlarının hangi yönde ne taşıdığını söyleyebilirsin",`Reddedilen bir gönderimi başkasının işini ezmeden çözebilirsin`,`Dal, çekme isteği, inceleme ve birleştirme adımlarını sırasıyla açıklayabilirsin`,`Erişim belirtecine en az yetkiyi verebilir ve imzalı commit'in neyi kanıtladığını söyleyebilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-H`,l=`ajan-inceleyici-9`,u=`2026-12-23`,d={tur:`akis`,baslik:`Bir değişikliğin incelemeden geçişi`,adimlar:[{baslik:`Güncelle`,metin:`Ortak main dalının son hâlini al.`,kod:`git switch main && git pull`},{baslik:`Dalda çalış`,metin:`Tek konu, küçük commit'ler. main dalına dokunma.`,kod:`git switch -c form-duzelt`},{baslik:`Gönder`,metin:`Dalını ortak depoya koy. main henüz değişmedi.`,kod:`git push -u origin form-duzelt`},{baslik:`İncelet`,metin:`Çekme isteği aç. Başka biri farkı okur, otomatik testler çalışır.`,kod:`git diff main...form-duzelt`},{baslik:`Birleştir`,metin:`Onay ve testler tamamsa main güncellenir. Dal silinir.`,kod:`git push origin --delete form-duzelt`}]},f=[{yonerge:"`/srv/ortak.git` deposunu bütün geçmişiyle `proje` adlı dizine kopyalayan komutu yaz.",ipucu:`"Klonlamak" sözcüğünün İngilizcesi. Önce kaynak, sonra hedef.`,cevaplar:[`git clone /srv/ortak.git proje`,`git clone /srv/ortak.git proje/`,`git clone /srv/ortak.git ./proje`],aciklama:"Klon, kaynağı `origin` adıyla kaydeder. `git remote -v` bunu gösterir."},{yonerge:`Uzak depodaki yenilikleri indiren ama çalışma dizinine ve dallarına **dokunmayan** komutu yaz.`,ipucu:"`pull` indirir ve birleştirir. Yalnız indireni düşün.",cevaplar:[`git fetch`,`git fetch origin`,`git fetch --all`,`git remote update`],aciklama:"Yenilikler `origin/main` gibi uzak izleme dallarında görünür. Birleştirmeden önce bakabilirsin."},{yonerge:"Yeni açtığın `arama` dalını ilk kez gönderiyorsun. Sonraki `git push` komutları kısa yazılabilsin diye izlemeyi de kuran komutu yaz.",ipucu:'`-u`, "upstream" sözcüğünün kısaltmasıdır. Uzak depo adı `origin`.',cevaplar:[`git push -u origin arama`,`git push --set-upstream origin arama`,`git push origin -u arama`,`git push origin arama -u`,`git push origin --set-upstream arama`,`git push -u origin HEAD`],aciklama:"Bundan sonra o daldayken yalnız `git push` ve `git pull` yazman yeter."},{yonerge:"`arama` dalının, `main` dalından ayrıldığı noktadan beri yaptığı değişikliği gösteren `git diff` komutunu yaz.",ipucu:`İnceleyen kişi tam bunu görmek ister. İki değil üç nokta gerekir.`,cevaplar:[`git diff main...arama`,`git diff main...arama --`,`git diff --merge-base main arama`],aciklama:"İki nokta `main` üzerindeki yeni işleri de farka karıştırırdı. Üç nokta ortak atadan başlar."}],p={dil:`bash`,yonerge:"Ev dizinindeki `ortak.git` deposunu `calisma` adıyla klonla. İçinde `telefon` dalını aç, `iletisim.txt` dosyasına ikinci satır olarak `Telefon: 0000` ekle, commit et ve dalı uzak depoya gönder. Uzaktaki `main` dalı **değişmemeli**; onu inceleyen kişi birleştirecek.",kurulum:`git config --global user.name "Ada Kurgu"
git config --global user.email ada@kurgu.example
git init -q --bare -b main ortak.git
git clone ortak.git .kurulum
cd .kurulum
echo "Adres: Kurgu Cad. 9" > iletisim.txt
git add .
git commit -q -m "Adresi ekle"
git push -u origin main
cd ..
rm -rf .kurulum`,baslangic:`git clone ortak.git calisma
cd calisma
echo "Telefon: 0000" >> iletisim.txt
git commit -a -m "Telefonu ekle"
git push`,cozum:`git clone ortak.git calisma
cd calisma
git switch -c telefon
echo "Telefon: 0000" >> iletisim.txt
git commit -a -m "Telefon satırını ekle"
git diff main...telefon
git push -u origin telefon`,sinama:`cd ~/calisma 2>/dev/null || { echo "calisma dizini yok."; exit 1; }
git fetch 2>/dev/null
git branch -r | grep -q origin/telefon || { echo "telefon dalı uzak depoda yok."; exit 1; }
git show origin/telefon:iletisim.txt | grep -qx "Telefon: 0000" || { echo "Gönderilen dalda telefon satırı yok."; exit 1; }
git show origin/telefon:iletisim.txt | grep -q "^Adres:" || { echo "Adres satırı kaybolmuş. >> kullan."; exit 1; }
git show origin/main:iletisim.txt | grep -q Telefon && { echo "Uzaktaki main değişmiş. İnceleme atlandı."; exit 1; }
true`,ipuclari:[`Klonladıktan sonra, dosyaya dokunmadan önce dal aç.`,`İlk gönderimde uzak depo adı ve dal adı gerekir.`,"`git push -u origin telefon`"],aciklama:"Başlangıç kodu değişikliği doğrudan `main` dalına gönderiyordu. Dal göndermek ise yalnız bir öneridir; ortak çizgi, incelemeden sonra değişir."},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:"`git pull` ile `git fetch` arasındaki fark nedir?",secenekler:[{metin:"`fetch` indirir, `pull` indirir ve bulunduğun dala katar",dogru:!0,aciklama:"Önce `fetch`, sonra `git log main..origin/main` ile bakmak sürprizi azaltır."},{metin:"`pull` uzak depoya gönderir, `fetch` oradan alır",aciklama:"Göndermenin komutu `push` komutudur. İkisi de alma yönündedir."},{metin:"`fetch` yalnız ilk klonlamada kullanılır",aciklama:"İlk kopya için `clone` vardır. `fetch` her zaman çalıştırılabilir."}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:"`git clone`, kopyaladığı kaynağa varsayılan olarak hangi uzak depo adını verir?",cevaplar:[`origin`],aciklama:"`origin` özel bir sunucu değil, yalnız bir takma addır. `git remote -v` hangi adresi gösterdiğini yazar."},{id:`s3`,zorluk:`orta`,tur:`log`,soru:`Gönderim neden reddedildi ve ilk adım ne olmalı?`,metin:`$ git push
To /srv/ortak.git
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to '/srv/ortak.git'
hint: Updates were rejected because the remote contains work that you do not
hint: have locally.`,secenekler:[{metin:`Yazma yetkin yok; yöneticiden yetki iste`,aciklama:`Yetki sorununda ileti erişimin reddedildiğini söyler. Burada neden açıkça yazıyor: uzakta sende olmayan iş var.`},{metin:"Geçmiş bozulmuş; `git push --force` ile yenile",aciklama:`Bu, arkadaşının commit'ini uzak daldan düşürür. Reddetme tam bunu önlemek içindir.`},{metin:`Uzakta sende olmayan commit var; önce al, birleştir, sına, sonra gönder`,dogru:!0,aciklama:"`git fetch` ile bak veya `git pull` ile katıp testleri çalıştır. Ardından gönderim ileri sarma olur."}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:`Otomatik bir görev, tek bir deponun içeriğini yalnız okuyacak. Hangi erişim belirteci uygun?`,secenekler:[{metin:`Süresiz, bütün depolarına erişen bir belirteç; ileride yeniden uğraşmamak için`,aciklama:`Sızarsa bütün depoların, belirsiz süreyle, açılır.`},{metin:`Yalnız o depoya, yalnız okuma yetkili ve süresi sınırlı bir belirteç`,dogru:!0,aciklama:`En az yetki: sızsa bile tek depo okunabilir ve belirteç bir süre sonra geçersizleşir.`},{metin:`Kendi hesap parolan; belirteç üretmek ayrı bir risk`,aciklama:`Parola bütün yetkilerini taşır ve tek bir iş için ayrı ayrı iptal edilemez.`}]},{id:`s5`,zorluk:`orta`,tur:`kod`,soru:`Reddedilen gönderimi çöz.`,dil:`bash`,yonerge:"`ada` klonundasın, `main` dalında yerel bir commit'in var. Bu arada Deniz de gönderim yaptı. Deniz'in işini kaybetmeden kendi commit'ini uzak depoya ulaştır. Zorla gönderme.",kurulum:`git config --global user.name "Ada Kurgu"
git config --global user.email ada@kurgu.example
git init -q --bare -b main ortak.git
git clone ortak.git ada
cd ada
echo "surum 1" > oku.txt
git add .
git commit -q -m "İlk sürüm"
git push -u origin main
cd ..
git clone ortak.git deniz
cd deniz
echo "deniz" > deniz.txt
git add .
git commit -q -m "Deniz notu"
git push
cd ../ada
echo "ada" > ada.txt
git add .
git commit -q -m "Ada notu"`,baslangic:`git push`,cozum:`git pull --no-rebase
git push`,sinama:`cd ~/ada
git fetch 2>/dev/null
git log --oneline origin/main | grep -q "Ada notu" || { echo "Senin commit'in uzak depoda yok."; exit 1; }
git log --oneline origin/main | grep -q "Deniz notu" || { echo "Deniz'in commit'i kaybolmuş."; exit 1; }`,ipuclari:[`Önce uzaktaki işi al ve kendi dalına kat.`,"İki taraf da ilerlediği için Git yöntemi sorar. `git pull --no-rebase` birleştirme yapar. Ardından yeniden gönder."],aciklama:`Birleştirme commit'i iki işi de içerir. Bu yüzden gönderim artık uzak dal için ileri sarmadır ve kabul edilir.`},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`Bir commit'te geçerli imza var ve barındırma hizmeti onu "Verified" gösteriyor. Bu neyi kanıtlar?`,secenekler:[{metin:`Kodun incelendiğini ve hatasız olduğunu`,aciklama:`İmza kalite denetimi değildir. İmzalı commit de hatalı veya kötü niyetli olabilir.`},{metin:`Commit'in o hesaba bağlı bir anahtarla imzalandığını ve sonradan değişmediğini`,dogru:!0,aciklama:`İmza kaynağı ve bütünlüğü gösterir. İçeriği yine bir insanın incelemesi gerekir.`},{metin:`Depoda hiç sır bulunmadığını`,aciklama:`İmza içeriğin güvenli olup olmadığına bakmaz.`}]}],h=[{on:"`origin/main` nedir?",arka:"Uzak izleme dalı: uzaktaki `main` dalının, son `fetch` anında gördüğün hâli."},{on:"`[rejected] (fetch first)` görünce ne yaparsın?",arka:"`git fetch` veya `git pull` ile uzaktaki işi al, birleştir, sına, yeniden gönder."},{on:`Çekme isteği (pull request) nedir?`,arka:`Bir dalın hedef dala katılması önerisi. Git'in değil barındırma hizmetinin özelliğidir; tartışma, inceleme ve testler orada toplanır.`},{on:"`--force-with-lease`, `--force` yerine neden yeğlenir?",arka:"Uzak dal senin son gördüğün yerde değilse gönderimi reddeder. Arka planda `fetch` yapan araçlar bu korumayı zayıflatır."},{on:`Erişim belirtecinde üç sınır nedir?`,arka:`Hangi depo, hangi izin, ne kadar süre. Üçü de işin gerektirdiği en dar değerde olmalı.`}],g=[{terim:`Uzak depo`,en:`remote`,tanim:`Aynı projenin başka bir yerdeki, adla kayıtlı kopyası.`},{terim:`Çıplak depo`,en:`bare repository`,tanim:`Çalışma dizini olmayan, yalnız geçmişi tutan depo. Ortak gönderim noktası olarak kullanılır.`},{terim:`Çekme isteği`,en:`pull request`,tanim:`Bir dalın değişikliklerini hedef dala katma önerisi ve inceleme alanı.`},{terim:`Erişim belirteci`,en:`access token`,tanim:`Parola yerine kullanılan, yetkisi ve süresi sınırlanabilen gizli değer.`}],_=[{ad:`Pro Git: Working with Remotes`,url:`https://git-scm.com/book/en/v2/Git-Basics-Working-with-Remotes`},{ad:`Git belgeleri: git-push`,url:`https://git-scm.com/docs/git-push`},{ad:`GitHub Docs: Pull request reviews`,url:`https://docs.github.com/en/pull-requests/reference/pull-request-reviews`},{ad:`GitHub Docs: About protected branches`,url:`https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches`},{ad:`GitHub Docs: Managing your personal access tokens`,url:`https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens`},{ad:`GitHub Docs: About commit signature verification`,url:`https://docs.github.com/en/authentication/managing-commit-signature-verification/about-commit-signature-verification`}],v={Sezgi:`Bir okul gazetesi düşün. Herkes yazısını evde, kendi defterinde hazırlar. Yazı işleri odasında ortak bir dosya vardır. Yazını oraya getirirsin ama doğrudan basılacak sayfaya yapıştırmazsın. "İncelenecekler" gözüne koyarsın. Başka biri okur, bir cümleyi sorar, sen düzeltirsin. Sonra sayfaya girer.

Ortak dosya uzak depodur. "İncelenecekler" gözü, gönderdiğin dal ve onun için açılan çekme isteğidir. Okuyan kişi seni denetlemek için değil, senin göremediğini görmek için oradadır.

Benzetmenin sınırı: Yazı işlerindeki dosyadan sen yalnız kendi sayfanı alırsın. Git'te klonlayan herkes **bütün geçmişi** alır. Bu, sunucu bozulduğunda iyi haberdir. Geçmişe yanlışlıkla konmuş bir sır için ise kötü haberdir; bir sonraki derste buna döneceğiz.`,"Teknik anlatım":`### Uzak depo yalnız bir addır

Uzak depo (remote), aynı projenin başka bir yerdeki kopyasıdır. Bir sunucuda, bir barındırma hizmetinde veya aynı diskteki başka bir dizinde olabilir. \`git clone\` kaynağı \`origin\` adıyla kaydeder.

Bu uygulama ağa çıkmaz ve hesap istemez. Buradaki uzak depolar sanal diskteki **çıplak depolardır** (\`git init --bare\`): çalışma dizini olmayan, yalnız geçmişi tutan depolar. Komutlar gerçek bir sunucuyla kullanacaklarınla aynıdır, yalnız adresin yerini bir yol alır.

| Komut | Yön | Ne değişir |
|---|---|---|
| \`git clone\` | uzak → yerel | Yeni bir yerel depo kurulur |
| \`git fetch\` | uzak → yerel | Yalnız \`origin/...\` adları güncellenir |
| \`git pull\` | uzak → yerel | \`fetch\` ve ardından bulunduğun dala katma |
| \`git push\` | yerel → uzak | Uzaktaki dal ileri taşınır |

\`origin/main\` uzaktaki dalın kendisi değildir. Onun **son baktığın andaki** hâlidir. \`git status\` içindeki "up to date" sözü de buna dayanır; önce \`fetch\` yapmadıysan eski bilgiyi okursun.

### Reddedilen gönderim

\`git push\` uzaktaki dalı yalnız **ileri sarma** ile günceller. Arkadaşın sen çalışırken gönderim yaptıysa senin geçmişin onunkini içermez ve Git \`[rejected]\` yazar. Bu bir arıza değil, korumadır. Çözüm: uzaktaki işi al, birleştir, sına, yeniden gönder.

İki taraf da ilerlediyse \`git pull\`, yöntem ayarlı değilse birleştirmeden durur ve nasıl uzlaştıracağını belirtmeni ister. \`--no-rebase\` birleştirme yapar. Öteki yöntem olan \`--rebase\` commit'lerini yeni uca yeniden dizer ve kimliklerini değiştirir; bu eğitim kabuğunda yoktur.

\`git push --force\` reddi yok sayar ve uzaktaki commit'leri daldan düşürebilir. Yalnız sana ait bir dalda, geçmişi bilerek değiştirdiysen \`--force-with-lease\` kullan. O, uzak dal senin bildiğin yerde değilse durur. Ortak dalda ikisini de kullanma.

### İnceleme akışı

1. \`main\` dalını güncelle, tek konu için dal aç.
2. Küçük, anlaşılır commit'ler yap.
3. Dalı gönder: \`git push -u origin dal\`.
4. **Çekme isteği** (pull request) aç: ne değişti, neden, nasıl sınandı.
5. İnceleyen farkı okur ve yorum yapar. GitHub'da üç sonuç vardır: yorum (Comment), onay (Approve), değişiklik isteği (Request changes).
6. Düzeltmeleri aynı dala gönder. İstek kendiliğinden güncellenir.
7. Onay ve otomatik testler tamamsa birleştir, dalı sil.

Çekme isteği Git'in bir parçası değildir; GitHub gibi barındırma hizmetlerinin sunduğu bir özelliktir. GitLab aynı şeye "merge request" der.

Kuralı alışkanlığa bırakmamak için ana dal **korunur**. GitHub'da korumalı dal kuralı varsayılan olarak zorla göndermeyi ve dalın silinmesini engeller. Ek olarak onay sayısı, geçmesi gereken testler ve imzalı commit istenebilir. Yöneticiler başlangıçta bu kuralların dışında kalabilir; kuralı onlara da uygulamak ayrı bir ayardır.

### İyi inceleme neye bakar

- Değişiklik söylediği işi yapıyor mu, fazlasını da yapıyor mu?
- Hata durumları ve sınır değerleri düşünülmüş mü?
- Yetki, girdi doğrulama veya gizli bilgi içeren satır var mı?
- Test, düzeltilen hatayı gerçekten yakalıyor mu?

Yorumu kişiye değil koda yaz ve gerekçe ver. "Bu kötü" yerine "liste boşsa 12. satır hata verir" de. Küçük istek daha iyi incelenir.

### Kimlik: belirteç ve imza

**Erişim belirteci** (access token) parola yerine kullanılır. En az yetkiyi üç yerden daralt: yalnız gereken depo, yalnız gereken izin, sınırlı süre. GitHub, eski türdeki belirteçler yerine depo ve izin seçilebilen "fine-grained" türü öneriyor. Belirteci adresin içine veya depoya yazma, kimlik bilgisi yöneticisinde sakla.

**İmzalı commit** yazar satırının zayıflığını kapatır. O satır yalnız bir ayardır; herkes \`user.name\` değerine istediğini yazabilir. İmza ise GPG, SSH veya S/MIME anahtarıyla atılır ve commit'in o anahtarla imzalandığını ve sonradan değişmediğini gösterir. Kodun iyi olduğunu göstermez. Bu kabukta imza komutu yoktur.`,Örnekler:`Ada ve Deniz aynı ortak depoyu kullanıyor. Gönderim iletilerinin çoğu standart hataya yazılır; aşağıda standart çıktı görünüyor.

\`\`\`bash calistir
git config --global user.name "Ada Kurgu"
git config --global user.email ada@kurgu.example
git init -q --bare -b main ortak.git
git clone ortak.git ada
cd ada
echo "surum 1" > oku.txt
git add .
git commit -q -m "İlk sürüm"
git push -u origin main
cd ..
git clone ortak.git deniz
cd deniz
echo "deniz" > deniz.txt
git add .
git commit -q -m "Deniz notu"
git push
cd ../ada
echo "ada" > ada.txt
git add .
git commit -q -m "Ada notu"
git push || echo "== gönderim reddedildi"
git fetch
git log --oneline main..origin/main
git merge -m "Deniz'in işini al" origin/main
git push && echo "== gönderim kabul edildi"
git log --oneline --graph
\`\`\`
\`\`\`cikti
branch 'main' set up to track 'origin/main'.
== gönderim reddedildi
54e568e (origin/main) Deniz notu
Merge made by the 'ort' strategy.
 deniz.txt | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 deniz.txt
== gönderim kabul edildi
*   74096d1 (HEAD -> main, origin/main) Deniz'in işini al
|\\
| * 54e568e Deniz notu
* | c2e0e73 Ada notu
|/
* ae14b46 İlk sürüm
\`\`\`

**Satır satır**

- \`git clone\` iki ayrı çalışma kopyası kurar. İki "kişi" burada aynı ad ayarını kullanıyor, işleyiş değişmez.
- Ada'nın ilk \`push\` komutu reddedilir, çünkü Deniz araya girdi. \`||\` yalnız başarısızlıkta çalışır.
- \`git fetch\` yeniliği indirir ama Ada'nın dosyalarına dokunmaz. \`main..origin/main\` uzakta olup Ada'da olmayan commit'i listeler.
- \`git merge origin/main\` iki işi birleştirir. \`fetch\` ve \`merge\` ikilisi, \`git pull --no-rebase\` ile aynı işi iki görünür adımda yapar. Yalnız hazır ileti farklıdır: \`pull\`, uzak deponun adresini de yazar (\`Merge branch 'main' of ...\`). Burada iletiyi \`-m\` ile biz verdik.
- İkinci gönderim kabul edilir. \`origin/main\` adı da birleştirme commit'ine taşınmıştır.
- Çizgede birleştirilen taraf, yani \`Deniz notu\` önce yazılır. Ada'nın commit'i soldaki ana çizgidedir.

İkinci örnek, inceleyen kişinin hangi farkı görmesi gerektiğini gösterir.

\`\`\`bash calistir
git config --global user.name "Ada Kurgu"
git config --global user.email ada@kurgu.example
git init -q -b main site
cd site
echo "Ana sayfa" > index.txt
git add .
git commit -q -m "Ana sayfa"
git switch -c form
echo "Ad:" > form.txt
git add .
git commit -q -m "Formu ekle"
echo "Soyad:" >> form.txt
git commit -q -a -m "Forma soyadı ekle"
git switch main
echo "Duyuru" >> index.txt
git commit -q -a -m "Duyuruyu ekle"
echo "== dalın commit'leri"
git log --oneline main..form
echo "== üç nokta"
git diff --stat main...form
echo "== iki nokta"
git diff --stat main..form
\`\`\`
\`\`\`cikti
== dalın commit'leri
d4a842b (form) Forma soyadı ekle
b75ae42 Formu ekle
== üç nokta
 form.txt | 2 ++
 1 file changed, 2 insertions(+)
== iki nokta
 form.txt  | 2 ++
 index.txt | 1 -
 2 files changed, 2 insertions(+), 1 deletion(-)
\`\`\`

**Satır satır**

- \`main..form\` listelemede dalın iki commit'ini verir.
- \`git diff\` içinde üç nokta ortak atadan başlar ve yalnız \`form\` dalının işini gösterir.
- İki nokta iki ucu doğrudan karşılaştırır. \`index.txt\` satırı silinmiş gibi görünür. Oysa \`form\` onu silmedi, yalnız \`main\` üzerindeki duyuruyu henüz almadı.`,"Sık yapılan hatalar":'- **Reddedilince `--force` yazmak.** Başkasının commit\'i daldan düşer. Düzeltme: `git fetch`, bak, birleştir, sına, gönder.\n- **`main` üzerinde çalışıp doğrudan göndermek.** İnceleme atlanır. Düzeltme: Her iş için dal aç ve ana dalı koru.\n- **Bin satırlık çekme isteği açmak.** Kimse dikkatle okuyamaz. Düzeltme: Konuyu böl, önce hazırlık değişikliğini gönder.\n- **Belirteci adrese gömmek.** `https://kullanici:belirtec@...` biçimi ayar dosyasında ve kayıtlarda açık durur. Düzeltme: Kimlik bilgisi yöneticisi kullan.\n- **"Verified" görünce incelemeyi bırakmak.** İmza kaynağı gösterir, niteliği değil. Düzeltme: Farkı yine oku.',Özet:"- `fetch` indirir, `pull` indirir ve katar, `push` gönderir. `origin` yalnız bir addır.\n- Reddedilen gönderim başkasının işini korur: al, birleştir, sına, yeniden gönder.\n- Akış: dal, küçük commit, gönderim, çekme isteği, inceleme, birleştirme.\n- İnceleyen kişinin farkı üç noktalıdır: `git diff main...dal`.\n- Belirtece en dar depo, izin ve süreyi ver. İmza kaynağı kanıtlar, kodun iyiliğini değil."},y={id:e,baslik:t,sure:45,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};