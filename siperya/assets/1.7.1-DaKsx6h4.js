var e=`1.7.1`,t=`Neden sürüm kontrolü`,n=35,r=[`1.1.2`,`1.1.3`],i=[`Dosya kopyalayarak sürüm tutmanın hangi soruları yanıtsız bıraktığını söyleyebilirsin`,`Çalışma dizini, sahne ve depo arasındaki farkı açıklayabilirsin`,`Kimliğini ayarlayıp bir depo kurabilir ve ilk iki commit'i oluşturabilirsin`,`Eski bir sürümü bugünkü dosyayı bozmadan okuyabilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-H`,l=`ajan-inceleyici-9`,u=`2026-12-23`,d={tur:`akis`,baslik:`Bir değişikliğin depoya yolculuğu`,adimlar:[{baslik:`Çalışma dizini`,metin:`Dosyayı olağan biçimde düzenlersin. Git henüz hiçbir şey saklamadı.`,kod:`echo "Toplam: 118" > sayim.txt`},{baslik:`Sahne`,metin:`Bir sonraki kayda neyin gireceğini seçersin.`,kod:`git add sayim.txt`},{baslik:`Depo`,metin:`Seçtiğin hâl; yazar, tarih ve açıklamayla birlikte kalıcı bir kayıt olur.`,kod:`git commit -m "Sayımı düzelt"`},{baslik:`Geçmiş`,metin:`Her kayıt bir öncekini gösterir. İstediğin sürüme dönüp bakabilirsin.`,kod:`git log --oneline`}]},f=[{yonerge:"Bulunduğun dizini, ilk dalı `main` olan bir Git deposuna dönüştüren komutu yaz.",ipucu:'Komut "başlat" sözcüğünün İngilizce kısaltmasıdır. Dal adı `-b` ile verilir.',cevaplar:[`git init -b main`,`git init --initial-branch=main`,`git init -b main .`,`git init --initial-branch main`],aciklama:"`git init` dizinde `.git` adlı bir alt dizin oluşturur. Geçmişin tamamı orada durur."},{yonerge:"`sayim.txt` dosyasını bir sonraki kayda girmek üzere seçen komutu yaz.",ipucu:`Sahneye "eklemek" sözcüğünü düşün.`,cevaplar:[`git add sayim.txt`,`git add ./sayim.txt`,`git add -- sayim.txt`],aciklama:`Dosya şimdi sahnededir. Commit oluşturana kadar geçmişe girmez.`},{yonerge:"Sahnedekini `Sayımı ekle` iletisiyle kaydeden komutu yaz.",ipucu:"İleti `-m` seçeneğinden sonra tırnak içinde yazılır.",cevaplar:[`git commit -m "Sayımı ekle"`,`git commit -m 'Sayımı ekle'`,`git commit --message "Sayımı ekle"`,`git commit --message="Sayımı ekle"`],aciklama:`Commit; içerik, yazar, tarih ve iletiyi bir arada saklar.`},{yonerge:"`sayim.txt` dosyasının bir önceki commit'teki içeriğini, bugünkü dosyaya dokunmadan ekrana yazan komutu yaz.",ipucu:"Son commit `HEAD`, bir önceki `HEAD~1`. Biçim: `commit:dosya`.",cevaplar:[`git show HEAD~1:sayim.txt`,`git show HEAD~:sayim.txt`,`git show HEAD^:sayim.txt`,`git show HEAD^1:sayim.txt`,`git show @~1:sayim.txt`],aciklama:"`git show` yalnız okur. Çalışma dizinindeki dosya olduğu gibi kalır."}],p={dil:`bash`,yonerge:"Ev dizininde `tarifler` adlı, ilk dalı `main` olan bir depo kur. İçinde `corba.txt` dosyasına `Su: 1 litre` yaz ve commit et. Sonra içeriği `Su: 2 litre` yap ve ikinci bir commit oluştur. Kimlik ayarı senin için yapıldı.",kurulum:`git config --global user.name "Ada Kurgu"
git config --global user.email ada@kurgu.example`,baslangic:`mkdir tarifler
cd tarifler
echo "Su: 1 litre" > corba.txt
echo "Su: 2 litre" > corba.txt`,cozum:`git init -b main tarifler
cd tarifler
echo "Su: 1 litre" > corba.txt
git add corba.txt
git commit -m "Çorba tarifini ekle"
echo "Su: 2 litre" > corba.txt
git add corba.txt
git commit -m "Suyu iki litreye çıkar"`,sinama:`cd ~/tarifler || { echo "~/tarifler dizini yok."; exit 1; }
[ -d .git ] || { echo "Dizin var ama depo değil. git init çalıştır."; exit 1; }
[ "$(git branch --show-current)" = main ] || { echo "Dalın adı main olmalı."; exit 1; }
[ "$(git log --oneline -- corba.txt | wc -l)" -ge 2 ] || { echo "corba.txt için iki commit bekleniyor."; exit 1; }
[ "$(git show HEAD~1:corba.txt)" = "Su: 1 litre" ] || { echo "Önceki sürümde 1 litre yazmalı."; exit 1; }
[ "$(git show HEAD:corba.txt)" = "Su: 2 litre" ] || { echo "Son sürümde 2 litre yazmalı."; exit 1; }`,ipuclari:["Önce depo, sonra dosya, sonra `add` ve `commit`. İkinci değişiklikte `add` ve `commit` yinelenir.","`git init -b main tarifler` dizini de kendisi oluşturur.","İki commit arasında dosyayı değiştir. İki `echo` komutunu arka arkaya yazarsan ilk hâl hiç kaydedilmez."],aciklama:"Başlangıç kodunda ikinci `echo` ilk içeriği ezdi ve geriye iz kalmadı. Araya commit koyunca iki hâl de okunabilir duruyor."},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:"`rapor_son_gercekson2.docx` gibi adlarla sürüm tutmanın asıl eksiği nedir?",secenekler:[{metin:`Neyin, kim tarafından, neden değiştiği kaydedilmez`,dogru:!0,aciklama:`Dosya adı içerik farkını, yazarı ve gerekçeyi taşımaz. Sürüm kontrolü bunları her kayıtta birlikte tutar.`},{metin:`Aynı dizinde benzer adlı dosyalar bulunamaz`,aciklama:`Adlar farklı olduğu sürece işletim sistemi buna izin verir.`},{metin:`Kopyalanan dosyanın içeriği zamanla bozulur`,aciklama:`Kopyalamak içeriği bozmaz. Sorun kopyalar arasındaki ilişkinin bilinmemesidir.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:"`git init` geçmişi hangi gizli alt dizinde saklar? (Adını yaz.)",cevaplar:[`.git`,`.git/`,`./.git`],aciklama:"`.git` silinirse dosyaların bugünkü hâli kalır ama bütün yerel geçmiş gider."},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:"Dosyayı düzenledin, `git add` ve `git commit` çalıştırmadın. Bilgisayar kapandı. Bu değişiklik Git geçmişinde var mı?",secenekler:[{metin:`Evet, Git dizindeki her kaydı kendiliğinden izler`,aciklama:`Git arka planda kayıt tutmaz. Neyin ne zaman kaydedileceğine sen karar verirsin.`},{metin:`Evet, ama yalnız son beş dakikası`,aciklama:`Git'te böyle bir otomatik kayıt süresi yoktur.`},{metin:`Hayır, değişiklik yalnız çalışma dizininde`,dogru:!0,aciklama:`Dosya diskte olabilir ama depoya girmedi. Önceki commit ile bu hâl arasında Git'in bildiği bir ara durum yok.`}]},{id:`s4`,zorluk:`orta`,tur:`hata`,soru:`Bu komut neden başarısız oldu?`,metin:`$ git commit -m "Ilk kayit"
Author identity unknown

*** Please tell me who you are.
...
fatal: unable to auto-detect email address`,secenekler:[{metin:`Sahnede dosya yok`,aciklama:"O durumda ileti `nothing to commit` veya `nothing added to commit` ile başlardı."},{metin:"`user.name` ve `user.email` ayarlı değil",dogru:!0,aciklama:"Her commit bir yazar taşır. `git config --global user.name` ve `user.email` ile bir kez ayarlarsın."},{metin:`Uzak sunucuda oturum açılmamış`,aciklama:"`git commit` yerel bir işlemdir. Ağ veya hesap gerektirmez."},{metin:`Bu dizin bir depo değil`,aciklama:"O zaman `fatal: not a git repository` yazardı."}]},{id:`s5`,zorluk:`orta`,tur:`kod`,soru:`Eski sürümden bilgi kurtar.`,dil:`bash`,yonerge:"`defter` deposundasın. `not.txt` dosyasının **bir önceki** commit'teki içeriğini `eski.txt` dosyasına yaz. `not.txt` değişmesin.",kurulum:`git config --global user.name "Ada Kurgu"
git config --global user.email ada@kurgu.example
git init -q -b main defter
cd defter
echo "Raf 7, kutu 3" > not.txt
git add not.txt
git commit -q -m "Yeri yaz"
echo "tasindi" > not.txt
git commit -q -a -m "Notu değiştir"`,baslangic:`cat not.txt > eski.txt`,cozum:`git show HEAD~1:not.txt > eski.txt`,sinama:`[ "$(cat ~/defter/eski.txt)" = "Raf 7, kutu 3" ] || { echo "eski.txt önceki sürümü içermiyor."; exit 1; }
[ "$(cat ~/defter/not.txt)" = "tasindi" ] || { echo "not.txt değişmemeliydi."; exit 1; }`,ipuclari:["Son commit'in bir öncesi `HEAD~1` diye yazılır.","`git show commit:dosya` içeriği ekrana yazar. `>` ile dosyaya yönlendir."],aciklama:`Okuma işlemi geçmişi de bugünkü dosyayı da değiştirmez.`},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`Depon yalnız dizüstü bilgisayarında ve 200 commit içeriyor. Disk bozuldu. Ne kaybedersin?`,secenekler:[{metin:`Yalnız son commit'ten sonraki değişiklikleri`,aciklama:"Commit'ler de aynı diskteki `.git` dizinindeydi."},{metin:`Her şeyi, çünkü geçmiş de aynı diskteydi`,dogru:!0,aciklama:`Sürüm kontrolü kendi başına yedek değildir. Geçmişin başka bir makinede de bulunması gerekir.`},{metin:`Hiçbir şeyi, Git her commit'i internete kopyalar`,aciklama:"Git, sen `push` yapmadıkça hiçbir yere veri göndermez."}]}],h=[{on:`Git'in üç yerel alanı nedir?`,arka:"Çalışma dizini, sahne (index) ve depo (`.git`)."},{on:`Commit neleri saklar?`,arka:`Dosyaların o anki tam görüntüsü, yazar, tarih, ileti ve bir önceki commit'in kimliği.`},{on:"`git show HEAD~1:dosya` ne yapar?",arka:`Dosyanın bir önceki commit'teki içeriğini ekrana yazar, hiçbir şeyi değiştirmez.`},{on:`Git deposu yedek sayılır mı?`,arka:"Tek diskteyse hayır. Geçmiş `.git` içindedir ve diskle birlikte kaybolur."},{on:`Bir commit'in içeriği sonradan gizlice değiştirilebilir mi?`,arka:`Kimliği değişmeden hayır. Kimlik, içeriğin ve önceki commit'in özetinden hesaplanır.`}],g=[{terim:`Sürüm kontrolü`,en:`version control`,tanim:`Dosyalardaki değişiklikleri zaman içinde kaydedip eski hâllere erişmeyi sağlayan sistem.`},{terim:`Depo`,en:`repository`,tanim:"Dosyaların bütün kayıtlı geçmişini içeren yapı. Yerelde `.git` dizininde durur."},{terim:`Commit`,en:`commit`,tanim:`Dosyaların seçilmiş bir hâlini yazar, tarih ve iletiyle birlikte saklayan kayıt.`},{terim:`Sahne`,en:`staging area / index`,tanim:`Bir sonraki commit'e girecek içeriğin hazırlandığı alan.`}],_=[{ad:`Pro Git: About Version Control`,url:`https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control`},{ad:`Pro Git: What is Git?`,url:`https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F`},{ad:`Git belgeleri: git-init`,url:`https://git-scm.com/docs/git-init`}],v={Sezgi:`Bir ödevi teslim etmeden önce dizinine bak: \`odev.docx\`, \`odev_son.docx\`, \`odev_son_duzeltilmis.docx\`. Hangisi en yeni? Üçüncüde silinen paragraf ikincide duruyor mu? Neden silinmişti? Dosya adları bu soruların hiçbirine yanıt vermez.

Şimdi bir gemi kaptanının seyir defterini düşün. Her kayıt tarihli, imzalı ve sıralıdır. Kaptan eski sayfayı koparmaz, yeni bir sayfa yazar. Üç hafta önce geminin nerede olduğunu öğrenmek için o sayfayı açmak yeterlidir.

Sürüm kontrolü dosyaların için böyle bir defterdir. Ne değişti, kim değiştirdi, ne zaman ve hangi gerekçeyle, hepsi tek yerde durur.

Benzetmenin sınırı: Seyir defteri olayı yalnız anlatır. Git ise o anın kendisini saklar; sayfayı açınca dosyaların o günkü tam hâlini geri getirebilirsin. Ayrıca defter kendiliğinden dolmaz. Kayıt anını sen seçersin.`,"Teknik anlatım":`**Sürüm kontrol sistemi** dosyalardaki değişiklikleri zaman içinde kaydeder ve belirli bir sürüme geri dönmeni sağlar. Bu derslerde en yaygın araçlardan biri olan **Git**'i kullanacağız.

### Kopyalamanın yanıtlayamadığı sorular

| Soru | Kopya dosyalar | Git |
|---|---|---|
| Tam olarak hangi satır değişti? | Elle karşılaştırırsın | \`git diff\` |
| Kim, ne zaman, neden değiştirdi? | Bilinmez | \`git log\` |
| Birlikte değişen beş dosyanın uyumlu hâli hangisi? | Tahmin edersin | Tek commit beşini de tutar |
| İki kişinin değişikliği nasıl birleşir? | Sonuncu öbürünü ezer | \`git merge\` |

Üçüncü satır çoğu zaman gözden kaçar. Bir program tek dosya değildir. Ayar dosyasının yeni, kodun eski hâlini bir araya getirirsen hiç var olmamış bir sürüm elde edersin. Commit bütün izlenen dosyaların **aynı ana ait** görüntüsüdür.

### Üç alan

Git ile çalışırken bir değişiklik üç yerden geçer:

1. **Çalışma dizini** (working tree): Düzenlediğin olağan dosyalar.
2. **Sahne** (staging area, index): Bir sonraki kayda girecek içerik. \`git add\` buraya koyar.
3. **Depo** (repository): Kalıcı kayıtlar. \`git commit\` sahnedekini buraya yazar. Yeri \`.git\` dizinidir.

Sahne neden var? Çünkü bir oturumda iki ayrı iş yapmış olabilirsin. Sahne, hangi değişikliğin hangi kayda gireceğini seçmeni sağlar. Bir sonraki derste bunu kullanacaksın.

### Commit görüntüdür, kimliği içerikten gelir

Git her commit'te dosyaların görüntüsünü (snapshot) saklar. Değişmeyen dosyayı yeniden kopyalamaz, eldekini gösterir. Her commit ayrıca bir önceki commit'i, yani **üstünü** (parent) gösterir. Geçmiş bu bağlardan oluşur.

Kayıtlara sıra numarası verilmez. Kimlik, içeriğin özetidir (hash): 40 onaltılık haneli bir SHA-1 değeri. Ekranda çoğu zaman ilk yedi hanesini görürsün. Yeni depolar SHA-256 biçimiyle de kurulabilir, o zaman kimlik daha uzundur. Özet üstün kimliğini de kapsadığı için eski bir kaydı değiştirmek ondan sonraki bütün kimlikleri değiştirir. Geçmiş sessizce düzeltilemez.

Bu bir **bütünlük** özelliğidir, gizlilik sağlamaz. Depoya erişen herkes geçmişin tamamını okuyabilir. Özet, commit'i gerçekten yazar satırındaki kişinin oluşturduğunu da kanıtlamaz: o satır senin yazdığın ayardan gelir.

### Dağıtık yapı

Merkezî sistemlerde geçmişin tamamı tek bir sunucudadır. Git **dağıtıktır**: depoyu kopyalayan herkes geçmişin tamamını da alır. \`commit\`, \`log\`, \`diff\` ağ istemez. Sunucu, geçmişi paylaşmak için gerekir, Git'i kullanmak için değil.

### Git neyi yapmaz

- Kendiliğinden kaydetmez. Commit etmediğin ara hâli geri getiremez.
- Tek kopyaysa yedek değildir. \`.git\` aynı diskte durur.
- Resim, video gibi ikili dosyaları saklar ama satır satır karşılaştıramaz ve anlamlı biçimde birleştiremez.

### Bu uygulamadaki git

Buradaki terminal, Git'in sık kullanılan komutlarını taklit eder. Commit kimlikleri aynı yöntemle hesaplanır, fakat saatler sabittir. Bu yüzden aynı komutlar her seferinde aynı kimliği verir. Kendi bilgisayarında saat farklı olacağı için kimlikler de farklı çıkar. Burada düzenleyici açılmaz, iletiyi hep \`-m\` ile yazarsın.`,Örnekler:`Kütüphane sayımını iki kez kaydedip eski hâline bakalım. İlk iki komut kimliğini ayarlar; kendi bilgisayarında bunu bir kez yaparsın.

\`\`\`bash calistir
git config --global user.name "Ada Kurgu"
git config --global user.email ada@kurgu.example
git init -b main rapor
cd rapor
echo "Toplam: 120 kitap" > sayim.txt
git add sayim.txt
git commit -m "İlk sayımı ekle"
echo "Toplam: 118 kitap" > sayim.txt
git add sayim.txt
git commit -m "İki kayıp kitabı düş"
git log --oneline
git show HEAD~1:sayim.txt
cat sayim.txt
\`\`\`
\`\`\`cikti
Initialized empty Git repository in /home/ogrenci/rapor/.git/
[main (root-commit) 76b7f94] İlk sayımı ekle
 1 file changed, 1 insertion(+)
 create mode 100644 sayim.txt
[main b10d162] İki kayıp kitabı düş
 1 file changed, 1 insertion(+), 1 deletion(-)
b10d162 (HEAD -> main) İki kayıp kitabı düş
76b7f94 İlk sayımı ekle
Toplam: 120 kitap
Toplam: 118 kitap
\`\`\`

**Satır satır**

- \`git init -b main rapor\` hem dizini hem içindeki \`.git\` alt dizinini kurar. \`-b\` ilk dalın adını verir. Yazmazsan ad, Git sürümüne ve ayarına göre değişebilir.
- \`git add\` içeriği sahneye koyar, \`git commit -m\` kaydı oluşturur. \`root-commit\` bunun üstü olmayan ilk kayıt olduğunu söyler.
- \`1 insertion(+), 1 deletion(-)\` bir satırın değiştiği anlamına gelir. Git değişen satırı "eskisi silindi, yenisi eklendi" diye sayar.
- \`git log --oneline\` en yeni kaydı üstte gösterir. \`HEAD\` bulunduğun yerdir.
- \`HEAD~1\` bir önceki commit'tir. \`git show HEAD~1:sayim.txt\` eski içeriği okur. Son satırdaki \`cat\` bugünkü dosyanın değişmediğini kanıtlar.

İkinci örnek, kimliğin addan değil içerikten geldiğini gösterir.

\`\`\`bash calistir
echo "Toplam: 120 kitap" > a.txt
cp a.txt b.txt
echo "Toplam: 121 kitap" > c.txt
git hash-object a.txt b.txt c.txt
\`\`\`
\`\`\`cikti
e7aba70ea00e3a72e44bbd1b25b2a425889adbf3
e7aba70ea00e3a72e44bbd1b25b2a425889adbf3
02bd7da30f7ad66483e710dd92f66f3968e29628
\`\`\`

**Satır satır**

- \`git hash-object\` Git'in bu içeriğe vereceği kimliği hesaplar. Depo gerekmez.
- \`a.txt\` ve \`b.txt\` aynı kimliği alır, çünkü içerikleri aynıdır. Git bu içeriği bir kez saklar.
- \`c.txt\` yalnız bir rakam farklıdır, kimliği ise bütünüyle değişir. Bu değerleri kendi bilgisayarında da aynen görürsün; burada saat işin içinde değildir.`,"Sık yapılan hatalar":'- **Kaydettim sanmak.** Düzenleyicide "kaydet" demek commit değildir. Düzeltme: `git status` ile bak, "nothing to commit, working tree clean" görmeden işi bitmiş sayma.\n- **`.git` dizinini "gereksiz" diye silmek.** Bütün yerel geçmiş gider. Düzeltme: Yer açmak için ona dokunma; önce geçmişin başka bir kopyası var mı bak.\n- **Ev dizininde `git init` çalıştırmak.** Özel dosyaların da depoya girmeye aday olur. Düzeltme: Her proje için ayrı dizin aç, komutu orada çalıştır.\n- **İleti olarak `düzeltme`, `son`, `asdf` yazmak.** Üç ay sonra hiçbir şey anlatmaz. Düzeltme: Neyi ve neden değiştirdiğini tek cümlede yaz.',Özet:`- Sürüm kontrolü neyin, kim tarafından, ne zaman ve neden değiştiğini tek yerde tutar.
- Değişiklik üç alandan geçer: çalışma dizini, sahne, depo.
- Commit bir görüntüdür. Kimliği içerikten ve önceki commit'ten hesaplanır.
- Geçmişi okumak bugünkü dosyayı bozmaz: \`git show HEAD~1:dosya\`.
- Git yalnız commit ettiğini hatırlar ve tek diskteyse yedek yerine geçmez.`},y={id:e,baslik:t,sure:35,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};