var e=`1.7.3`,t=`Dallar ve birleştirme`,n=40,r=[`1.7.2`],i=[`Dalın dosya kopyası değil, bir commit'i gösteren hareketli bir ad olduğunu açıklayabilirsin`,`Dal açıp üzerinde çalışabilir ve ana dala dönebilirsin`,`İleri sarma ile birleştirme commit'ini çizgede ayırt edebilirsin`,`Birleştirmeden önce dalın ne getireceğini görebilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-H`,l=`ajan-inceleyici-9`,u=`2026-12-23`,d={tur:`akis`,baslik:`Bir dalın yaşamı`,adimlar:[{baslik:`Aç`,metin:`Yeni ad, bulunduğun commit'i gösterir. Hiçbir dosya kopyalanmaz.`,kod:`git switch -c iletisim`},{baslik:`Çalış`,metin:`Her commit'te yalnız bulunduğun dalın adı ilerler. main yerinde kalır.`,kod:`git commit -m "İletişim sayfasını ekle"`},{baslik:`Bak`,metin:`Dalın getireceği commit'leri birleştirmeden önce listele.`,kod:`git log --oneline main..iletisim`},{baslik:`Birleştir`,metin:`Hedef dala geç, sonra öbür dalı içeri al.`,kod:`git switch main && git merge iletisim`},{baslik:`Temizle`,metin:`Birleşen dalın adı silinir. Commit'leri main içinde kalır.`,kod:`git branch -d iletisim`}]},f=[{yonerge:"`arama` adlı yeni bir dal açıp hemen ona geçen tek komutu yaz.",ipucu:'`switch` komutunun "oluştur" (create) seçeneği var.',cevaplar:[`git switch -c arama`,`git checkout -b arama`,`git switch --create arama`],aciklama:"`git checkout -b` aynı işi yapan eski yazımdır. `switch` yalnız dal değiştirdiği için daha açıktır."},{yonerge:"`arama` dalında iki commit yaptın. Bu dalda olup `main` içinde olmayan commit'leri tek satırlık biçimde listeleyen komutu yaz.",ipucu:`\`A..B\`, "B'de olup A'da olmayanlar" demektir.`,cevaplar:[`git log --oneline main..arama`,`git log --oneline main..`,`git log --oneline main..HEAD`,`git log main..arama --oneline`,`git log main.. --oneline`,`git log --oneline arama ^main`,`git log --oneline arama --not main`],aciklama:`Birleştirmenin getireceği commit'ler tam olarak bunlardır.`},{yonerge:"`arama` dalını `main` içine alacaksın. `git merge` yazmadan önce hangi komutla doğru dala geçersin?",ipucu:`Birleştirme her zaman bulunduğun dalı değiştirir.`,cevaplar:[`git switch main`,`git checkout main`],aciklama:'Yönü "öbürünü bana getir" diye düşün. `main` değişecekse `main` üzerinde olmalısın.'},{yonerge:"Birleştirme bitti ve `main` üzerindesin. Hangi dalların bütünüyle `main` içine girdiğini, yani güvenle silinebileceğini listeleyen komutu yaz.",ipucu:'`git branch` komutuna "birleşmiş" sözcüğünün İngilizcesini seçenek olarak ver.',cevaplar:[`git branch --merged`,`git branch --merged main`,`git branch --merged HEAD`,`git branch --list --merged`],aciklama:"Listede `arama` varsa `git branch -d arama` onu siler. Küçük harfli `-d` birleşmemiş dalı silmeyi reddeder, büyük harfli `-D` ise onu da siler. `-d` reddediyorsa önce nedenini bul."}],p={dil:`bash`,yonerge:"`site` deposunda `main` dalındasın. `duyuru` adlı bir dal aç, orada `duyuru.txt` dosyasını `Cuma kapalıyız` içeriğiyle oluşturup commit et. `main` dalına dön ve `duyuru` dalını, ileri sarma mümkün olsa bile **bir birleştirme commit'i oluşturarak** birleştir. Sonra dalı güvenli biçimde sil.",kurulum:`git config --global user.name "Ada Kurgu"
git config --global user.email ada@kurgu.example
git init -q -b main site
cd site
echo "Ana sayfa" > index.txt
git add .
git commit -q -m "Ana sayfa"`,baslangic:`echo "Cuma kapalıyız" > duyuru.txt
git add duyuru.txt
git commit -m "Duyuruyu ekle"`,cozum:`git switch -c duyuru
echo "Cuma kapalıyız" > duyuru.txt
git add duyuru.txt
git commit -m "Cuma duyurusunu ekle"
git switch main
git log --oneline main..duyuru
git merge --no-ff -m "duyuru dalını birleştir" duyuru
git branch -d duyuru`,sinama:`cd ~/site
[ "$(git branch --show-current)" = main ] || { echo "Sonunda main dalında olmalısın."; exit 1; }
[ "$(git show main:duyuru.txt)" = "Cuma kapalıyız" ] || { echo "duyuru.txt main içinde yok veya içeriği farklı."; exit 1; }
git log | grep -q '^Merge: ' || { echo "Geçmişte birleştirme commit'i yok. --no-ff gerekli."; exit 1; }
git branch | grep -q duyuru && { echo "duyuru dalı hâlâ duruyor."; exit 1; }
true`,ipuclari:["Sıra: dal aç, commit et, `main` dalına dön, birleştir, sil.","`main` hiç ilerlemediği için `git merge duyuru` ileri sarar ve birleştirme commit'i oluşturmaz.",'`git merge --no-ff -m "ileti" duyuru` ileri sarmayı (fast-forward) kapatır.'],aciklama:"`--no-ff`, dalın bir bütün olarak ne zaman geldiğini geçmişte görünür bırakır. Ekipler bunu isteyebilir de istemeyebilir de; önemli olan aynı yolu izlemektir."},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Git'te bir dal (branch) nedir?`,secenekler:[{metin:`Proje dizininin ayrı bir yerdeki tam kopyası`,aciklama:`Dal açmak dosya kopyalamaz, bu yüzden büyük depolarda da çok hızlıdır.`},{metin:`Bir commit'i gösteren hareketli bir ad`,dogru:!0,aciklama:`Yeni commit yapınca bulunduğun dalın adı o commit'e ilerler.`},{metin:`Sunucuda açılan ayrı bir depo`,aciklama:`Dal deponun içindedir ve yereldir. Sunucu gerekmez.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Şu an hangi commit'te ve dalda bulunduğunu gösteren özel ad nedir? (Büyük harflerle.)`,cevaplar:[`HEAD`],aciklama:"`HEAD` olağan durumda bir dal adını, dal da bir commit'i gösterir."},{id:`s3`,zorluk:`orta`,tur:`log`,soru:"Bu birleştirmede `main` üzerinde yeni bir birleştirme commit'i oluştu mu?",metin:`$ git merge iletisim
Updating 48a9977..c99b38d
Fast-forward
 iletisim.txt | 1 +`,secenekler:[{metin:`Evet, her birleştirme yeni bir commit oluşturur`,aciklama:"Yalnız iki tarafta da farklı commit'ler varsa veya `--no-ff` yazılmışsa oluşur."},{metin:"Hayır, `main` adı var olan c99b38d commit'ine taşındı",dogru:!0,aciklama:"`Fast-forward` ileri sarma demektir. Birleştirilecek ayrı bir çizgi yoktu."},{metin:`Hayır, çünkü birleştirme başarısız oldu`,aciklama:"Başarısızlıkta `CONFLICT` veya `fatal` görürdün. Burada dosya eklenmiş."}]},{id:`s4`,zorluk:`orta`,tur:`hata`,soru:"Ada, `arama` dalını `main` içine almak istiyordu. `main` neden değişmedi?",metin:`$ git branch --show-current
arama
$ git merge main
Already up to date.`,secenekler:[{metin:"Yönü ters: `arama` üzerindeyken `main` dalını getirmeye çalıştı",dogru:!0,aciklama:"Birleştirme bulunduğun dalı değiştirir. Önce `git switch main`, sonra `git merge arama` gerekir."},{metin:"`arama` dalında commit edilmemiş değişiklik var",aciklama:`Çıktıda buna işaret eden bir uyarı yok. İleti, getirilecek commit olmadığını söylüyor.`},{metin:"`main` korunan bir dal",aciklama:`Yerel Git'te dallar kendiliğinden korunmaz. Bu, barındırma hizmetlerinin ayrı bir özelliğidir.`}]},{id:`s5`,zorluk:`orta`,tur:`kod`,soru:`Unutulmuş dalı bul.`,dil:`bash`,yonerge:"`depo` içinde üç dal var. `main` içine **birleşmiş** olan dalı güvenli komutla sil. Birleşmemiş olana dokunma.",kurulum:`git config --global user.name "Ada Kurgu"
git config --global user.email ada@kurgu.example
git init -q -b main depo
cd depo
echo a > a.txt
git add .
git commit -q -m "A"
git switch -c kirmizi
echo b > b.txt
git add .
git commit -q -m "B"
git switch main
git switch -c mavi
echo c > c.txt
git add .
git commit -q -m "C"
git switch main
git merge mavi`,baslangic:`git branch`,cozum:`git branch --merged
git branch -d mavi`,sinama:`cd ~/depo
git branch | grep -q kirmizi || { echo "kirmizi birleşmemişti, silinmemeliydi."; exit 1; }
git branch | grep -q mavi && { echo "Birleşmiş dal hâlâ duruyor."; exit 1; }
true`,ipuclari:["`git branch --merged` bulunduğun dalın içinde kalan dalları listeler.","Listede `main` dışında kalan adı `git branch -d` ile sil."],aciklama:"Dal adını silmek commit'leri silmez. `mavi` dalının işi `main` geçmişinde duruyor."},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:"`git merge` hiçbir çakışma bildirmedi. Aşağıdakilerden hangisi kesinleşmiş olur?",secenekler:[{metin:`Programın birleşmiş hâli doğru çalışır`,aciklama:`Bir dal işlevin adını değiştirmiş, öbürü eski adla yeni bir çağrı eklemiş olabilir. Satırlar çakışmaz, program bozulur.`},{metin:`İki dal hiçbir ortak dosyayı değiştirmemiştir`,aciklama:`Aynı dosyanın birbirinden uzak bölümleri de çakışmadan birleşir.`},{metin:`Git, aynı satır bölgesinde uyuşmayan değişiklik bulmamıştır`,dogru:!0,aciklama:`Git metne bakar, anlama bakmaz. Bu yüzden birleştirmeden sonra testleri çalıştırırsın.`}]}],h=[{on:`Dal açınca kaç dosya kopyalanır?`,arka:`Hiç. Yalnız commit'i gösteren yeni bir ad oluşur.`},{on:`İleri sarma (fast-forward) ne zaman olur?`,arka:`Hedef dal ayrılma noktasından beri hiç ilerlememişse. Ad ileri taşınır, yeni commit oluşmaz.`},{on:`Birleştirme commit'ini olağan commit'ten ayıran nedir?`,arka:"Birden çok üstü vardır. `git log` çıktısında `Merge:` satırı görünür."},{on:"`git merge X` hangi dalı değiştirir?",arka:`Bulunduğun dalı. X yerinde kalır.`},{on:"`git log A..B` ne listeler?",arka:`B'de olup A'da olmayan commit'leri.`}],g=[{terim:`Dal`,en:`branch`,tanim:`Bir commit'i gösteren ve yeni commit'lerle ilerleyen ad.`},{terim:`Birleştirme`,en:`merge`,tanim:`Başka bir dalın değişikliklerini bulunduğun dala alma.`},{terim:`İleri sarma`,en:`fast-forward`,tanim:`Ayrı bir çizgi yoksa dal adını yeni commit oluşturmadan ileri taşıma.`},{terim:`Ortak ata`,en:`merge base`,tanim:`İki dalın ayrıldığı son ortak commit. Birleştirmede karşılaştırma noktasıdır.`}],_=[{ad:`Pro Git: Branches in a Nutshell`,url:`https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell`},{ad:`Pro Git: Basic Branching and Merging`,url:`https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging`},{ad:`Git belgeleri: git-merge`,url:`https://git-scm.com/docs/git-merge`},{ad:`Git belgeleri: git-switch`,url:`https://git-scm.com/docs/git-switch`}],v={Sezgi:`Bir yemek kitabı yazıyorsun. Çalışan bir çorba tarifin var ve baharatını değiştirmeyi denemek istiyorsun. Asıl sayfayı karalamak yerine sayfaya bir ayraç koyar, denemeni ayrı kâğıtlarda sürdürürsün. Tat güzel olursa yeni kâğıtları kitaba eklersin. Olmazsa ayracı çıkarırsın ve kitap hiç bozulmamış olur.

Dal böyle bir ayraçtır. Asıl çizgi çalışır durumda kalırken sen yan çizgide denersin. Aynı anda başka biri kendi ayracıyla başka bir tarif üzerinde çalışabilir.

Benzetmenin sınırı: Ayrı kâğıtlara yazarken tarifi yeniden kopyalaman gerekir. Git'te dal açmak hiçbir şeyi kopyalamaz; yalnız bir ad ekler. Ayrıca dalı değiştirdiğinde masandaki dosyalar o dalın hâline **dönüşür**. İki dalı yan yana değil, sırayla görürsün.`,"Teknik anlatım":"### Dal bir addır\n\nHer commit bir öncekini gösterir. Dal, bu zincirin ucundaki commit'i gösteren hareketli bir addır. `HEAD` ise senin nerede olduğunu söyler: olağan durumda bir dalı gösterir.\n\n```\nA---B---C          main\n         \\\n          D---E    iletisim  <- HEAD\n```\n\n`iletisim` üzerinde commit yapınca yalnız `iletisim` adı ilerler. `main` hâlâ C'yi gösterir.\n\n| İş | Komut |\n|---|---|\n| Dalları listele | `git branch` veya `git branch -v` |\n| Dal aç ve geç | `git switch -c ad` |\n| Var olan dala geç | `git switch ad` |\n| Bulunduğun dalı yaz | `git branch --show-current` |\n| Birleşmiş dalı sil | `git branch -d ad` |\n\nEski belgelerde `git checkout ad` ve `git checkout -b ad` görürsün. Aynı işi yaparlar. `checkout` dosya geri getirmek için de kullanıldığından karıştırılabiliyordu; `switch` ve `restore` bu iki işi ayırır.\n\n### Dal değiştirince ne olur\n\nGit, çalışma dizinindeki izlenen dosyaları hedef dalın commit'ine göre yeniler. Commit etmediğin bir değişiklik bu sırada ezilecekse Git durur: `Your local changes to the following files would be overwritten by checkout`. Bu bir korumadır. İki seçeneğin vardır: commit et ya da `git stash` ile geçici olarak kaldır, dönünce `git stash pop` ile geri al.\n\n`git switch` yerine `git checkout kimlik` ile doğrudan bir commit'e gidersen `detached HEAD` durumuna düşersin. Bakmak için sorun değildir. Orada commit yaparsan onu gösteren bir dal olmaz ve dal değiştirince gözden kaybolur. Saklamak istiyorsan `git switch -c ad` ile ona ad ver.\n\n### İki tür birleştirme\n\n`git merge X` \"X'i bulunduğum dala getir\" demektir.\n\n**İleri sarma.** `main` ayrılma noktasından beri hiç ilerlemediyse birleştirilecek iki ayrı çizgi yoktur. Git `main` adını öbür ucun üzerine taşır ve `Fast-forward` yazar. Yeni commit oluşmaz.\n\n**Üç yönlü birleştirme.** İki tarafta da yeni commit varsa Git üç görüntüye bakar: senin ucun, öbür uç ve **ortak ata**. Ortak ataya göre yalnız bir tarafın değiştirdiği bölümü o taraftan alır. İki taraf aynı bölgeyi farklı değiştirdiyse çakışma olur; bir sonraki dersin konusu budur. Sonuç, iki üstü olan bir **birleştirme commit'idir**:\n\n```\nA---B---C-------F---M    main\n         \\         /\n          D-------E      iletisim\n```\n\nOrtak ata neden gerekli? Yalnız iki uca bakan biri \"bu satır bir tarafta var, öbüründe yok\" der ama eklendi mi silindi mi bilemez. Ortak ata bunu söyler.\n\n`--no-ff` ileri sarma mümkünken de birleştirme commit'i oluşturur. `--ff-only` ise tam tersini ister: ileri saramıyorsa hiçbir şey yapmadan durur.\n\n### Birleştirmeden önce bak\n\n- `git log --oneline main..iletisim`: dalın getireceği commit'ler.\n- `git diff main...iletisim`: ayrılma noktasından beri o dalın yaptığı değişiklik (üç nokta).\n\nGit satırlara bakar, anlama bakmaz. Bir dal işlevin adını değiştirir, öbürü eski adla yeni bir çağrı eklerse çakışma çıkmaz ama program bozulur. Çakışmasız birleştirme \"doğru\" demek değildir; ardından testleri çalıştır.\n\n### Kısa ömürlü dal\n\nDal ne kadar uzun yaşarsa `main` ile arası o kadar açılır ve birleştirmek zorlaşır. Dalı tek iş için aç, sık birleştir, bitince sil. Dal adını silmek, birleşmiş commit'leri silmez.",Örnekler:`İlk örnekte \`main\` hiç ilerlemez ve ileri sarma olur. \`git switch\` iletileri standart hataya yazılır; aşağıda yalnız standart çıktı var.

\`\`\`bash calistir
git config --global user.name "Ada Kurgu"
git config --global user.email ada@kurgu.example
git init -q -b main site
cd site
echo "Ana sayfa" > index.txt
git add .
git commit -q -m "Ana sayfa"
git switch -c iletisim
echo "Telefon: 0000" > iletisim.txt
git add .
git commit -q -m "İletişim sayfası"
git branch -v
git switch main
ls
git merge iletisim
git branch -d iletisim
\`\`\`
\`\`\`cikti
* iletisim 32267c6 İletişim sayfası
  main     48a9977 Ana sayfa
index.txt
Updating 48a9977..32267c6
Fast-forward
 iletisim.txt | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 iletisim.txt
Deleted branch iletisim (was 32267c6).
\`\`\`

**Satır satır**

- \`git switch -c iletisim\` adı oluşturur ve ona geçer.
- \`git branch -v\` iki dalın farklı commit'leri gösterdiğini yazar. \`*\` bulunduğun daldır.
- \`main\` dalına dönünce \`ls\` yalnız \`index.txt\` gösterir. \`iletisim.txt\` silinmedi, öbür dalın commit'inde duruyor.
- \`Fast-forward\`: \`main\` adı ileri taşındı. \`Updating\` satırındaki ikinci kimlik, dalın ucundaki commit'in aynısıdır.
- \`-d\` silmeyi kabul etti, çünkü dal bütünüyle \`main\` içinde.

İkinci örnekte iki taraf da ilerler.

\`\`\`bash calistir
git config --global user.name "Ada Kurgu"
git config --global user.email ada@kurgu.example
git init -q -b main site
cd site
echo "Ana sayfa" > index.txt
git add .
git commit -q -m "Ana sayfa"
git switch -c iletisim
echo "Telefon: 0000" > iletisim.txt
git add .
git commit -q -m "İletişim sayfası"
git switch main
echo "Hoş geldin" >> index.txt
git commit -q -a -m "Karşılama yazısı"
git log --oneline main..iletisim
echo "== birleştirme"
git merge -m "iletisim dalını birleştir" iletisim
git log --oneline --graph
\`\`\`
\`\`\`cikti
32267c6 (iletisim) İletişim sayfası
== birleştirme
Merge made by the 'ort' strategy.
 iletisim.txt | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 iletisim.txt
*   cdefb7d (HEAD -> main) iletisim dalını birleştir
|\\
| * 32267c6 (iletisim) İletişim sayfası
* | 4ae187f Karşılama yazısı
|/
* 48a9977 Ana sayfa
\`\`\`

**Satır satır**

- \`main..iletisim\` birleştirmenin getireceği tek commit'i listeler.
- \`Merge made by the 'ort' strategy.\` üç yönlü birleştirme yapıldığını söyler. \`ort\`, Git'in kullandığı yöntemin adıdır.
- \`-m\` iletiyi verir. Kendi bilgisayarında yazmazsan Git hazır iletiyle bir düzenleyici açar.
- Çizgede ayrılan ve yeniden birleşen iki çizgi görünür. En üstteki commit'in iki üstü vardır.
- Çizge önce birleşen dalın commit'ini yazar. \`Karşılama yazısı\` daha yeni olduğu hâlde altta kalır: çizgede satır sırasına değil, çizgilere bak.`,"Sık yapılan hatalar":"- **Yanlış daldayken birleştirmek.** `git merge` bulunduğun dalı değiştirir. Düzeltme: Önce `git branch --show-current` ile bak.\n- **Doğrudan `main` üzerinde deneme yapmak.** Yarım iş ana çizgiye girer. Düzeltme: Başlamadan dal aç. Unuttuysan ve henüz commit etmediysen `git switch -c ad` değişiklikleri yeni dala taşır.\n- **`-d` reddedince `-D` yazmak.** Birleşmemiş işin adını silersin. Düzeltme: `git log --oneline main..ad` ile ne kaybedeceğine bak.\n- **Çakışma yok diye denememek.** Metin birleşir, davranış bozulabilir. Düzeltme: Birleştirmeden sonra programı veya testleri çalıştır.",Özet:"- Dal, bir commit'i gösteren hareketli addır. `HEAD` nerede olduğunu gösterir.\n- `git switch -c` açar, `git merge X` X'i bulunduğun dala getirir.\n- Karşı taraf ilerlemediyse ileri sarma, ilerlediyse iki üstlü bir birleştirme commit'i olur.\n- `main..dal` ile önce bak, sonra birleştir, ardından sına.\n- Dalları kısa ömürlü tut. Birleşmiş dalın adını silmek işi silmez."},y={id:e,baslik:t,sure:40,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};