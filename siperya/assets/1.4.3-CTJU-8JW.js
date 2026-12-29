var e=`1.4.3`,t=`Depolama izinleri ve Android dosya düzeni`,n=35,r=[`1.4.2`,`1.1.6`],i=[`Termux'un özel alanı ile paylaşılan depolamayı ayırt edebilirsin`,"`termux-setup-storage` komutunun neyi açtığını ve gizlilik sonucunu anlatabilirsin",`Bir dosyayı nerede tutacağına gizlilik ve kalıcılığa göre karar verebilirsin`,`Verdiğin depolama iznini geri alabilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-D`,l=`ajan-inceleyici-5`,u=`2026-12-22`,d={tur:`karsilastirma`,baslik:`İki ayrı alan`,sol:{baslik:`Özel alan`,metin:`Yalnız Termux erişir. Unix izinleri çalışır. Uygulama kaldırılınca silinir.`,kod:`/data/data/com.termux/files/home`},sag:{baslik:`Paylaşılan depolama`,metin:`Fotoğraflar, indirilenler. İzin verilen uygulamalar görür. Uygulama kaldırılınca kalır.`,kod:`~/storage/shared`}},f=[{yonerge:"SSH özel anahtarını nerede tutarsın: `~/.ssh` mi, `~/storage/downloads` mı?",ipucu:`Hangisini yalnız Termux okuyabilir?`,cevaplar:[`~/.ssh`,`.ssh`,`~/.ssh/`,`ev dizini`],aciklama:`Özel alana başka uygulama erişemez ve orada 600 izni gerçekten uygulanır.`},{yonerge:`Paylaşılan depolamaya erişim isteyen Termux komutunu yaz.`,ipucu:`termux-setup- ile başlar.`,cevaplar:[`termux-setup-storage`],aciklama:"Android izin penceresini açar ve `~/storage` altında kısayollar oluşturur."},{yonerge:"`~/storage/dcim` kısayolunun gösterdiği klasörde genellikle ne bulunur?",ipucu:`DCIM, digital camera images sözcüklerinden gelir.`,cevaplar:[`fotoğraflar`,`fotoğraf`,`kamera fotoğrafları`,`kamera`,`fotoğraf ve videolar`,`fotograflar`],aciklama:`Bu izin verildiğinde Termux'ta çalışan her betik fotoğraflarını okuyabilir.`}],p={dil:`bash`,yonerge:"`indirilen` dizini paylaşılan depolamayı temsil ediyor. İçindeki `gizli-anahtar.pem` yanlışlıkla oraya konmuş. Onu ev dizinindeki `.anahtarlar` dizinine **taşı**. Dizin yalnız sana açık (700), dosya yalnız sana okunur ve yazılır (600) olsun. `poster.txt` yerinde kalsın.",kurulum:`mkdir indirilen
echo "ORNEK-ANAHTAR-GERCEK-DEGIL" > indirilen/gizli-anahtar.pem
echo "afis" > indirilen/poster.txt`,baslangic:`mkdir .anahtarlar
cp indirilen/gizli-anahtar.pem .anahtarlar/`,cozum:`mkdir -p .anahtarlar
chmod 700 .anahtarlar
mv indirilen/gizli-anahtar.pem .anahtarlar/
chmod 600 .anahtarlar/gizli-anahtar.pem
stat -c '%a %n' .anahtarlar .anahtarlar/gizli-anahtar.pem`,sinama:`[ -f .anahtarlar/gizli-anahtar.pem ] || { echo "Anahtar .anahtarlar içinde değil."; exit 1; }
[ ! -e indirilen/gizli-anahtar.pem ] || { echo "Paylaşılan dizinde hâlâ bir kopya var."; exit 1; }
[ "$(stat -c %a .anahtarlar)" = 700 ] || { echo "Dizin izni $(stat -c %a .anahtarlar), 700 olmalı."; exit 1; }
[ "$(stat -c %a .anahtarlar/gizli-anahtar.pem)" = 600 ] || { echo "Dosya izni 600 olmalı."; exit 1; }
[ -f indirilen/poster.txt ] || { echo "poster.txt yerinde kalmalıydı."; exit 1; }`,ipuclari:[`Kopyalarsan açık yerdeki dosya kalır; taşı.`,`Önce dizini 700 yap, sonra dosyayı içine koy. Böylece dosya hiçbir an açıkta kalmaz.`,"`mv indirilen/gizli-anahtar.pem .anahtarlar/` ve `chmod 600 .anahtarlar/gizli-anahtar.pem`"],aciklama:`Paylaşılan alanda duran bir anahtarı başka uygulamalar okumuş olabilir. Gerçek hayatta taşımak yetmez; o anahtarı iptal edip yenisini üretirsin.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:"`termux-setup-storage` çalıştırmadan önce Termux hangi dosyalara erişir?",secenekler:[{metin:`Bütün fotoğraflara`,aciklama:`Bunun için depolama izni gerekir.`},{metin:`Kendi özel alanındaki dosyalara`,dogru:!0,aciklama:`Android her uygulamaya ayrı bir alan verir; ek izin gerekmez.`},{metin:`Öbür uygulamaların veritabanlarına`,aciklama:`Uygulama kum havuzu bunu engeller; depolama izni de bunu açmaz.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Termux kısayolları ev dizininde hangi klasörün altında oluşturur?`,cevaplar:[`storage`,`~/storage`,`~/storage/`],aciklama:"Altında `shared`, `downloads`, `dcim`, `pictures`, `music`, `movies` gibi bağlantılar bulunur."},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:`Betik neden çalışmadı?`,metin:`$ cd ~/storage/downloads
$ chmod +x selam.sh
$ ./selam.sh
bash: ./selam.sh: Permission denied`,secenekler:[{metin:`Betikte yazım hatası var`,aciklama:`Yazım hatasında betik başlar ve satır numarası verirdi.`},{metin:`Termux'un depolama izni yok`,aciklama:`İzin olmasaydı dizine hiç girilemezdi.`},{metin:`Paylaşılan depolama çalıştırma iznini uygulamıyor`,dogru:!0,aciklama:"Bu alan Unix izinlerini tam desteklemez. Betiği ev dizinine kopyala ya da `bash selam.sh` ile okut."}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:`Termux'u kaldırdın. Hangi dosya telefonda kalır?`,secenekler:[{metin:"`~/storage/shared/notlar/ders.txt`",dogru:!0,aciklama:`Bu yol paylaşılan depolamayı gösterir. Uygulama kaldırılınca silinmez.`},{metin:"`~/notlar/ders.txt`",aciklama:`Ev dizini uygulamanın özel alanındadır ve onunla birlikte silinir.`},{metin:"`$PREFIX/etc/bash.bashrc`",aciklama:`Bu da özel alandadır.`}]},{id:`s5`,zorluk:`orta`,tur:`kod`,soru:`Komutla çöz.`,dil:`bash`,yonerge:"`paylasilan` dizininde, adında `parola` veya `anahtar` geçen (büyük küçük harf fark etmez) dosyaların yollarını listele.",kurulum:`mkdir -p paylasilan/alt; echo 1 > paylasilan/Parola-listesi.txt; echo 2 > paylasilan/alt/eski-anahtar.pem; echo 3 > paylasilan/tatil.jpg`,baslangic:`find paylasilan -name "*parola*"`,cozum:`find paylasilan -type f | grep -iE 'parola|anahtar'`,sinama:`[ "$(echo "$CIKTI" | wc -l)" -eq 2 ] || { echo "İki dosya bekleniyordu."; exit 1; }
echo "$CIKTI" | grep -q "Parola-listesi.txt" || { echo "Parola-listesi.txt eksik; harf farkına dikkat."; exit 1; }
echo "$CIKTI" | grep -q "eski-anahtar.pem" || { echo "Alt dizindeki anahtar dosyası eksik."; exit 1; }`,ipuclari:["`-name` harf ayırır. Listeyi alıp `grep -i` ile süzebilirsin.","`grep -iE 'parola|anahtar'` iki desenden birine uyar."],aciklama:`Böyle bir tarama, açık alanda unutulmuş hassas dosyaları bulmanın ilk adımıdır.`},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`Depolama izni verdikten sonra internetten bulduğun bir betiği Termux'ta çalıştırıyorsun. Riskin doğru tanımı hangisi?`,secenekler:[{metin:`Betik yalnız kendi klasörünü okuyabilir`,aciklama:`Android izni klasöre değil uygulamaya verir. Termux içindeki her program aynı yetkiyi kullanır.`},{metin:`Android her dosya okumada yeniden onay ister`,aciklama:`İzin bir kez verilir; sonraki okumalar sorulmaz.`},{metin:`Betik kök yetkisi kazanır`,aciklama:`Depolama izni root vermez, ama kişisel dosyaların için bu yetki zaten yeterlidir.`},{metin:`Betik, Termux'un görebildiği bütün paylaşılan dosyaları okuyup gönderebilir`,dogru:!0,aciklama:`Termux'un internet izni de vardır. İki izin birleşince dosyalar dışarı çıkabilir.`}]}],h=[{on:`Termux ev dizininin tam yolu nedir?`,arka:`/data/data/com.termux/files/home`},{on:"`termux-setup-storage` ne yapar?",arka:"Depolama izni ister ve `~/storage` altında sembolik bağlantılar oluşturur."},{on:"`~/storage` içindeki bir dosyayı silersen?",arka:`Bağlantı gerçek klasörü gösterdiği için telefondaki dosya gerçekten silinir.`},{on:`İzni nasıl geri alırsın?`,arka:`Android Ayarları, Uygulamalar, Termux, İzinler. Gerektiğinde yeniden verebilirsin.`}],g=[{terim:`Özel uygulama alanı`,en:`app-specific storage`,tanim:`Android'in bir uygulamaya ayırdığı, öbürlerine kapalı dizin.`},{terim:`Paylaşılan depolama`,en:`shared storage`,tanim:`Fotoğraf, indirme ve belge gibi uygulamalar arasında ortak alan.`},{terim:`Sembolik bağlantı`,en:`symbolic link`,tanim:`Başka bir yolu gösteren küçük dosya. Üzerinden yapılan işlem hedefe uygulanır.`}],_=[{ad:`Android belgeleri: Veri ve dosya depolamaya bakış`,url:`https://developer.android.com/training/data-storage`},{ad:`Termux araçları: termux-setup-storage kaynağı`,url:`https://github.com/termux/termux-tools`},{ad:`Termux paketleri: dosya sistemi düzeni`,url:`https://github.com/termux/termux-packages/wiki/Termux-file-system-layout`},{ad:`Android belgeleri: Kapsamlı depolama (scoped storage)`,url:`https://source.android.com/docs/core/storage/scoped`}],v={Sezgi:`Bir öğrenci yurdunda kaldığını düşün. Odanda kilitli bir dolabın var; yalnız sen açarsın. Koridorda ise ortak bir masa duruyor. Oraya bıraktığın kitabı, izni olan herkes alıp okuyabilir. Yurttan ayrılırsan dolabın boşaltılır, masadakiler kalır.

Termux'un ev dizini kilitli dolaptır. Fotoğrafların ve indirdiklerin ise ortak masadadır. Termux başta masaya uzanamaz. \`termux-setup-storage\` komutuyla görevliye "masaya erişebilir miyim?" diye sorar ve kararı sen verirsin.

Benzetmenin sınırı: Yurtta izin bir kişiye verilir. Android'de izin **uygulamaya** verilir. Termux içinde çalıştırdığın her betik, sen yazmamış olsan bile, aynı izni kullanır.`,"Teknik anlatım":"Bu ders Android'in dosya düzenini anlatır. iPhone veya iPad'de Termux ve bu dizinler yoktur; alıştırmaları uygulama içi terminalde yap.\n\n### Android'in iki alanı\n\n| Özellik | Özel alan | Paylaşılan depolama |\n|---|---|---|\n| Yol | `/data/data/com.termux/files/home` | `/storage/emulated/0` |\n| Kim erişir? | Yalnız Termux | İzin verilen uygulamalar ve sen |\n| Unix izinleri | Uygulanır | Tam uygulanmaz |\n| Kaldırınca | Silinir | Kalır |\n| Uygun içerik | Anahtar, betik, proje | Paylaşacağın dosya, dışa aktarma |\n\nTermux tek kullanıcılı bir ortamdır. Bütün dosyaların sahibi, Android'in Termux'a verdiği kullanıcı kimliğidir; `whoami` bunu `u0_a217` gibi yazar. Öbür uygulamaların kimliği farklı olduğu için özel alanına kendiliğinden giremezler. Tek kapı Android'in dosya seçicisidir: Termux orada bir kaynak olarak görünür ve bir uygulama, yalnız senin seçtiğin dosyayı açabilir. Başka bir uygulamanın penceresinde Termux klasörünü seçerken buna dikkat et.\n\n### Dizin haritası\n\nTermux'ta `/usr` veya `/etc` dizinlerini kullanmazsın. Karşılıkları şunlardır:\n\n| Olağan Linux | Termux |\n|---|---|\n| `/home/ad` | `$HOME` = `/data/data/com.termux/files/home` |\n| `/usr/bin` | `$PREFIX/bin` |\n| `/etc` | `$PREFIX/etc` |\n| `/tmp` | `$PREFIX/tmp` |\n| `/var/log` | `$PREFIX/var/log` |\n\n### termux-setup-storage\n\nBu komutu telefonunda yalnız gerçekten paylaşılan dosyayla çalışacaksan kullan. Kendiliğinden çalışmaz; sen yapıştırıp izin penceresini de sen onaylarsın.\n\n```termux\ntermux-setup-storage\n```\n\n- **Ne yapar:** Android'den depolama erişimi ister. İzin verirsen `~/storage` klasörünü oluşturur ve içine sembolik bağlantılar koyar: `shared`, `downloads`, `dcim`, `pictures`, `music`, `movies`. SD kart varsa `external-1` gibi bir bağlantı daha eklenir; yeni sürümler `documents` gibi başka adlar da koyabilir.\n- **Parametreler:** Yoktur. Argüman verirsen yalnız kullanım bilgisini yazar.\n- **Beklenen çıktı:** İzin penceresi açılır; bazı Android sürümlerinde \"tüm dosyalara erişim\" ayar sayfasına gidersin. Sonra `ls ~/storage` bağlantıları gösterir. `~/storage` zaten varsa komut önce sorar, sonra klasörü boşaltıp bağlantıları yeniden kurar. Bağlantıların gösterdiği fotoğraf ve belgeler silinmez.\n- **Risk:** Termux içindeki her program fotoğraflarını, indirdiklerini ve belgelerini okuyup değiştirebilir. Bağlantı üzerinden silme de gerçektir: `rm ~/storage/dcim/*` fotoğraflarını siler. Bir bağlantının içine değil, doğrudan `~/storage` klasörüne koyduğun dosya ise komut yeniden çalışınca kaybolur.\n\n### Gizlilik açısından ne değişir?\n\nİzin vermeden önce Termux'taki hatalı bir betik en çok Termux'un kendi dosyalarına zarar verir. İzinden sonra etki alanı bütün paylaşılan depolamaya genişler. Termux'un internet izni de bulunduğu için okunan dosya dışarı gönderilebilir.\n\nBu yüzden kendine üç soru sor. Bu iş için gerçekten gerekli mi? Tek dosya için paylaşım menüsü yetmez mi? İş bitince izni geri alacak mıyım?\n\nİzni geri almak için Android **Ayarlar**, **Uygulamalar**, **Termux**, **İzinler** yolunu izle. Menü adları üreticiye göre değişebilir. İzni kapatınca `~/storage` bağlantıları kalır ama açıldığında \"Permission denied\" verir.\n\n### Çalışma alışkanlığı\n\nProjeni ev dizininde yap, yalnız sonucu paylaşılan alana kopyala. Bunun iki nedeni daha var. Paylaşılan alan sembolik bağlantı ve çalıştırma iznini desteklemediği için Git depoları ile Python sanal ortamları orada sorun çıkarır. Ayrıca uygulama kaldırılırsa ev dizinin silineceği için, sonucu dışarı kopyalamak aynı zamanda yedektir.",Örnekler:`Simülasyonda iki alanı iki dizinle temsil edip güvenli dışa aktarmayı deneyelim.

\`\`\`bash calistir
mkdir -p proje paylasilan
echo "sonuc: 42" > proje/rapor.txt
echo "API_ANAHTARI=ornek" > proje/.env
chmod 600 proje/.env
cp proje/rapor.txt paylasilan/
ls -A proje
ls -A paylasilan
stat -c '%a %n' proje/.env
\`\`\`
\`\`\`cikti
.env  rapor.txt
rapor.txt
600 proje/.env
\`\`\`

**Satır satır**

- \`proje\` özel alanı, \`paylasilan\` ortak masayı temsil eder.
- \`.env\` gizli bilgi taşır. \`chmod 600\` onu yalnız sahibine açar; gerçek Termux'ta bu izin ancak özel alanda anlamlıdır.
- \`cp\` yalnız **tek dosyayı** dışarı aktarır. \`cp -r proje paylasilan/\` yazsaydık \`.env\` de giderdi.
- \`ls -A\` gizli adları da gösterir. Paylaşılan tarafta yalnız \`rapor.txt\` olduğunu doğruladık.

İkinci örnek bir yolun hangi alana ait olduğunu söyler.

\`\`\`bash calistir
alan() {
  if echo "$1" | grep -qE '^/(storage|sdcard)/'; then
    echo "paylaşılan: $1"
  elif echo "$1" | grep -q '^/data/data/com.termux/'; then
    echo "özel: $1"
  else
    echo "bilinmiyor: $1"
  fi
}
alan /storage/emulated/0/DCIM/tatil.jpg
alan /data/data/com.termux/files/home/.ssh/id_ed25519
alan /system/bin/ls
\`\`\`
\`\`\`cikti
paylaşılan: /storage/emulated/0/DCIM/tatil.jpg
özel: /data/data/com.termux/files/home/.ssh/id_ed25519
bilinmiyor: /system/bin/ls
\`\`\`

**Satır satır**

- \`^\` yolun başını arar. \`(storage|sdcard)\` iki addan birine uyar; bu yazım için \`-E\` gerekir.
- Fotoğraf paylaşılan, anahtar özel alandadır.
- \`/system\` ikisi de değildir; Android'in salt okunur sistem alanıdır.`,"Sık yapılan hatalar":"- **Kurulumdan hemen sonra gereksiz yere depolama izni vermek.** Düzeltme: İhtiyaç doğunca ver, bitince kapat.\n- **`~/storage` içeriğini kopya sanıp silmek.** Bunlar bağlantıdır; gerçek dosya gider. Düzeltme: Silmeden önce `ls -l ~/storage` ile okların hedefine bak.\n- **Projeyi `downloads` içinde geliştirmek.** Çalıştırma izni ve bağlantılar bozulur. Düzeltme: Ev dizininde çalış.\n- **`/home` veya `/etc` aramak.** Termux'ta bunların karşılığı `$HOME` ve `$PREFIX/etc` olur.\n- **Tek kopyayı ev dizininde tutmak.** Uygulama kaldırılınca silinir. Düzeltme: Düzenli olarak dışarı yedekle; anahtarları şifresiz yedekleme.","Güvenlik döngüsü":`### Neden

Paylaşılan depolama telefonun en kişisel bölümüdür: fotoğraf, kimlik taraması, sohbetten kaydedilen belgeler. Tek bir izin, Termux'ta çalışan bütün kodlara kapıyı açar. Tersi yönde de sorun olur: Termux'tan ortak alana bıraktığın anahtarı, dosya izni olan başka uygulamalar okuyabilir.

### Tespit

Android'in izin yöneticisinde dosya erişimi olan uygulamaları gözden geçir. Termux tarafında \`ls ~/storage\` bağlantı olup olmadığını gösterir. Ortak alanda unutulmuş hassas dosyayı adına göre ara: \`find ~/storage/shared -iname "*.pem"\` veya \`*parola*\`. Bu komut yalnız listeler.

### Düzeltme

İzni kapat. Ortak alandaki anahtarı taşı ve **yenile**; kimin okuduğunu bilemezsin. Şüpheli bir betik çalıştırdıysan Termux'taki anahtarları, belirteçleri ve kayıtlı parolaları da değiştir.

### Önleme

Varsayılanın "izin yok" olsun. Gizli dosyaları \`~/.ssh\` gibi 700 izinli bir dizinde 600 izniyle tut. Dışarı aktarırken dizin değil, adını yazdığın tek dosyayı kopyala. Tanımadığın betiği depolama izni açıkken çalıştırma.`,Özet:`- Termux'un özel alanına yalnız Termux erişir; uygulama kaldırılınca silinir.
- Paylaşılan depolamaya erişim ayrı bir Android iznidir.
- \`termux-setup-storage\` izni ister ve \`~/storage\` altında bağlantılar kurar.
- İzin uygulamaya verilir; Termux'taki her betik onu kullanır.
- Projeyi ve anahtarı özel alanda tut, yalnız sonucu dışarı aktar.`},y={id:e,baslik:t,sure:35,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};