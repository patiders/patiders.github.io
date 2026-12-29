var e=`1.4.7`,t=`Yalnızca kendi cihazında yerel sunucu`,n=40,r=[`1.4.5`,`1.1.9`],i=[`Python ile yalnız kendi cihazına açık bir web sunucusu başlatmayı anlatabilirsin`,`127.0.0.1 ile 0.0.0.0 arasındaki farkı riskiyle açıklayabilirsin`,`Sunucunun hangi adreste dinlediğini kanıtlayabilirsin`,`Yayımlanan dizini gizli dosya açısından denetleyebilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-D`,l=`ajan-inceleyici-5`,u=`2026-12-22`,d={tur:`karsilastirma`,baslik:`Tek sözcük, iki ayrı sonuç`,sol:{baslik:`127.0.0.1`,metin:`Bağlantı cihazdan çıkmaz. Ağdaki başka cihaz ulaşamaz.`,kod:`--bind 127.0.0.1`},sag:{baslik:`0.0.0.0`,metin:`Bütün arayüzler. Aynı Wi-Fi ağındaki herkes deneyebilir.`,kod:`--bind 0.0.0.0`}},f=[{yonerge:"Sunucunun yalnız kendi cihazında dinlemesi için `--bind` seçeneğine hangi adresi yazarsın?",ipucu:`Geri döngü adresi.`,cevaplar:[`127.0.0.1`,`localhost`,`--bind 127.0.0.1`],aciklama:`Bu adrese gelen bağlantı cihazın dışına çıkmaz.`},{yonerge:"`--bind` yazılmazsa `python -m http.server` hangi arayüzleri dinler? (tek sözcük: hepsini veya yereli)",ipucu:`Python belgeleri varsayılanın geniş olduğunu söyler.`,cevaplar:[`hepsini`,`hepsi`,`tümünü`,`bütün`,`bütün arayüzleri`],aciklama:`Varsayılan bütün arayüzlerdir; bu yüzden adresi her zaman açıkça yaz.`},{yonerge:"8080 portundaki yerel sunucunun yalnız yanıt başlıklarını isteyen `curl` komutunu yaz.",ipucu:`Başlık seçeneği büyük I harfidir.`,cevaplar:[`curl -I http://127.0.0.1:8080/`,`curl -I http://127.0.0.1:8080`,`curl -I 127.0.0.1:8080`,`curl -I http://localhost:8080/`,`curl -I http://localhost:8080`,`curl -I localhost:8080`],aciklama:"`HTTP/1.0 200 OK` görürsen sunucu çalışıyordur."},{yonerge:`Ön planda çalışan sunucuyu hangi tuşlarla durdurursun?`,ipucu:`Programı kesen kısayol.`,cevaplar:[`Ctrl+C`,`ctrl c`,`ctrl-c`,`control c`],aciklama:`Termux'ta ekrandaki CTRL tuşuna, sonra c'ye basarsın.`}],p={dil:`bash`,yonerge:"Bir başlatma betiği yaz: `baslat.sh`. Betik, bağlanacağı adresi ilk argümandan alsın; argüman yoksa `127.0.0.1` kullansın. Adres `127.0.0.1` değilse `reddedildi: ADRES` yazıp 1 koduyla çıksın. Doğruysa sunucuyu başlatmak yerine çalıştırılacak komutu yazdırsın: `python -m http.server 8080 --bind 127.0.0.1 --directory site`",baslangic:`cat > baslat.sh << 'SON'
adres=\${1:-0.0.0.0}
echo "python -m http.server 8080 --bind $adres --directory site"
SON
bash baslat.sh`,cozum:`cat > baslat.sh << 'SON'
#!/data/data/com.termux/files/usr/bin/bash
adres=\${1:-127.0.0.1}
if [ "$adres" != "127.0.0.1" ]; then
  echo "reddedildi: $adres"
  exit 1
fi
echo "python -m http.server 8080 --bind $adres --directory site"
SON
bash baslat.sh`,sinama:`[ "$(bash baslat.sh)" = "python -m http.server 8080 --bind 127.0.0.1 --directory site" ] || { echo "Argümansız çağrıda 127.0.0.1 kullanılmalı."; exit 1; }
c=$(bash baslat.sh 0.0.0.0); k=$?
[ "$c" = "reddedildi: 0.0.0.0" ] || { echo "0.0.0.0 reddedilmeli; gelen: $c"; exit 1; }
bash baslat.sh 192.0.2.5 > /dev/null && { echo "Yerel olmayan her adres reddedilmeli ve kod 1 olmalı."; exit 1; }
true`,ipuclari:["`${1:-127.0.0.1}` argüman yoksa varsayılanı kullanır.",'`if [ "$adres" != "127.0.0.1" ]; then ... exit 1; fi`',"Reddetme iletisini `echo` ile yaz, ardından `exit 1`."],aciklama:`Yasaklı adresleri tek tek saymak yerine izinli olanı tanımladık. Listeye yazmayı unuttuğun bir adres böylece kendiliğinden reddedilir.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:"`python -m http.server 8080 --bind 127.0.0.1 --directory site` komutunda `site` nedir?",secenekler:[{metin:`Alan adı`,aciklama:"Bu sunucu alan adı ayarlamaz; `--directory` bir dizin bekler."},{metin:`İçeriği yayımlanan dizin`,dogru:!0,aciklama:`Tarayıcı yalnız bu dizinden dosya ister. Vermezsen bulunduğun dizin yayımlanır.`},{metin:`Python modülünün adı`,aciklama:"Modül `http.server`."}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`8080 portundaki yerel sayfayı telefonun tarayıcısında açmak için yazılacak adres nedir?`,cevaplar:[`http://127.0.0.1:8080`,`http://127.0.0.1:8080/`,`127.0.0.1:8080`,`http://localhost:8080`,`http://localhost:8080/`,`localhost:8080`],aciklama:`Tarayıcı aynı cihazda olduğu için geri döngü adresine ulaşır.`},{id:`s3`,zorluk:`orta`,tur:`log`,soru:`Sunucu günlüğünde endişe veren satır hangisidir?`,metin:`Serving HTTP on 0.0.0.0 port 8080 (http://0.0.0.0:8080/) ...
127.0.0.1 - - [14/Jan/2026 10:02:11] "GET / HTTP/1.1" 200 -
127.0.0.1 - - [14/Jan/2026 10:02:11] "GET /stil.css HTTP/1.1" 200 -
192.0.2.77 - - [14/Jan/2026 10:05:40] "GET /.env HTTP/1.1" 200 -`,secenekler:[{metin:`2. satır, çünkü ana sayfa istenmiş`,aciklama:`Kendi cihazından gelen olağan bir istek.`},{metin:`3. satır, çünkü CSS dosyası açık`,aciklama:`Sayfa stilini istemek beklenen davranıştır.`},{metin:`4. satır, çünkü başka bir cihaz gizli dosyayı almış`,dogru:!0,aciklama:"Adres kendi cihazın değil, dosya `.env`, durum 200. İçindeki anahtarlar sızmıştır; yenilenmelidir."}]},{id:`s4`,zorluk:`orta`,tur:`hata`,soru:`Sunucu neden başlamadı?`,metin:`$ python -m http.server 8080 --bind 127.0.0.1
OSError: [Errno 98] Address already in use`,secenekler:[{metin:`127.0.0.1 geçersiz bir adres`,aciklama:`Geçerlidir; hata adresin değil portun dolu olduğunu söyler.`},{metin:`8080 portunda çalışan başka bir süreç var`,dogru:!0,aciklama:"Çoğu zaman unutulmuş eski sunucudur. `pgrep -af http.server` ile bul ve durdur ya da başka port seç."},{metin:`İnternet bağlantısı kapalı`,aciklama:`Geri döngü için internet gerekmez.`}]},{id:`s5`,zorluk:`orta`,tur:`kod`,soru:`Komutla çöz.`,dil:`bash`,yonerge:"Yayımlamadan önce `site` dizinini denetle: adı noktayla başlayan ya da `.key` veya `.bak` ile biten **dosyaların** yollarını listele.",kurulum:`mkdir -p site/resim; echo a > site/index.html; echo b > site/.env; echo c > site/eski.bak; echo d > site/resim/sunucu.key; echo e > site/resim/logo.svg`,baslangic:`ls site`,cozum:`find site -type f | grep -E '/\\.[^/]*$|\\.(key|bak)$'`,sinama:`for f in site/.env site/eski.bak site/resim/sunucu.key; do echo "$CIKTI" | grep -qF "$f" || { echo "$f listede yok."; exit 1; }; done
echo "$CIKTI" | grep -qE 'index.html|logo.svg' && { echo "Zararsız dosyalar listede olmamalı."; exit 1; }
true`,ipuclari:["`find site -type f` bütün yolları verir. Sonra `grep -E` ile süz.","`\\.(key|bak)$` uzantıları, `/\\.[^/]*$` noktayla başlayan adı yakalar.","Üç ayrı `find ... -name` komutu da doğru sonuç verir."],aciklama:`Dizin listesi gizli dosyayı göstermese bile adını tahmin eden biri onu isteyebilir. Yayımlanan dizinde hiç bulunmaması gerekir.`},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`Sunucun 127.0.0.1 üzerinde dinliyor. Hangi risk yine de sürer?`,secenekler:[{metin:`Aynı kafedeki biri IP adresini tahmin edip sayfayı açar`,aciklama:`Geri döngü adresine dışarıdan paket ulaşmaz.`},{metin:`Telefonundaki başka bir uygulama sunucuya bağlanır`,dogru:!0,aciklama:`Geri döngü cihaz içindir, uygulamalar arasında ortaktır. Bu yüzden yerel sunucuda da gizli dosya bulundurma.`},{metin:`Arama motorları sayfayı dizine ekler`,aciklama:`Dışarıdan erişim olmadığı için sayfayı göremezler.`}]}],h=[{on:"`python -m http.server` varsayılan olarak nereye bağlanır?",arka:"Bütün arayüzlere. `--bind 127.0.0.1` ile daralt."},{on:"`--directory` neden önemlidir?",arka:`Vermezsen bulunduğun dizinin tamamı yayımlanır; bu ev dizinin olabilir.`},{on:`http.server gerçek site için uygun mu?`,arka:`Hayır. Python belgeleri yalnız temel güvenlik denetimi yaptığını ve üretimde önerilmediğini söyler.`},{on:`127.0.0.1 kime karşı korumaz?`,arka:`Aynı cihazdaki öbür uygulamalara.`}],g=[{terim:`Bağlanma adresi`,en:`bind address`,tanim:`Sunucunun gelen bağlantıları beklediği yerel adres.`},{terim:`Belge kökü`,en:`document root`,tanim:`Sunucunun yayımladığı en üst dizin.`},{terim:`Geliştirme sunucusu`,en:`development server`,tanim:`Yalnız deneme için tasarlanmış, güvenlik ve başarım güvencesi vermeyen sunucu.`}],_=[{ad:`Python belgeleri: http.server`,url:`https://docs.python.org/3/library/http.server.html`},{ad:`CWE-1327: Sınırsız IP adresine bağlanma`,url:`https://cwe.mitre.org/data/definitions/1327.html`},{ad:`RFC 6890: Özel amaçlı IP adresleri`,url:`https://www.rfc-editor.org/info/rfc6890/`}],v={Sezgi:`Evinde küçük bir oyun sahnelediğini düşün. Provayı kapalı odada, aynanın karşısında yaparsan yalnız kendin görürsün. Aynı provayı pencere açıkken ve balkonda yaparsan sokaktan geçen herkes izler. Oyun aynıdır, değişen yalnız durduğun yerdir.

Yerel sunucu bu provadır. \`127.0.0.1\` kapalı odadır: bağlantı telefondan çıkmaz. \`0.0.0.0\` ise bütün pencereleri ve balkonu açmaktır. Tek bir sözcük, sayfanı kimin görebileceğini belirler.

Benzetmenin sınırı: Kapalı odada gerçekten yalnızsındır. Telefonda ise aynı "odada" başka uygulamalar da vardır. Onlar da geri döngü adresine bağlanabilir. Yani yerel sunucu dışarıya kapalıdır ama gizli dosya saklama yeri değildir.`,"Teknik anlatım":"Cihaz adımları yalnız Android içindir. iPhone veya iPad'de Termux yoktur; bütün akışı modülün laboratuvarında, uygulama içi terminalde yaparsın.\n\n### Neden yerel sunucu?\n\nHTML dosyasını doğrudan açmak yerine bir sunucudan istemek, gerçek web davranışını gösterir: istek, yanıt, durum kodu, günlük. Telefonunda yaptığın sayfayı internete çıkarmadan denersin.\n\n### Komut\n\nÖnce sayfanı ayrı bir dizine koy. Sonra, denemek istersen kendi Termux'unda şu satırı **sen** çalıştır:\n\n```termux\npython -m http.server 8080 --bind 127.0.0.1 --directory ~/site\n```\n\n- **Ne yapar:** Python'un içindeki küçük web sunucusunu başlatır ve `~/site` içeriğini yayımlar.\n- **`-m http.server`:** Python ile gelen modülü program olarak çalıştırır; ek kurulum gerekmez.\n- **`8080`:** Port. Android'de sıradan uygulamalar 1024'ten küçük portları açamaz.\n- **`--bind 127.0.0.1`:** Yalnız geri döngü adresini dinler.\n- **`--directory ~/site`:** Yayımlanacak dizin.\n- **Beklenen çıktı:** `Serving HTTP on 127.0.0.1 port 8080 (http://127.0.0.1:8080/) ...`. Komut terminali tutar ve her isteği bir satır olarak yazar.\n- **Risk:** `--bind` yazılmazsa Python belgelerine göre bütün arayüzler dinlenir. `--directory` yazılmazsa bulunduğun dizin yayımlanır; o ev dizininse `.ssh` klasörün de istenebilir.\n\nTarayıcıda `http://127.0.0.1:8080` adresini aç. Durdurmak için Termux'a dönüp Ctrl+C kullan.\n\n### Neden 0.0.0.0 değil?\n\n`0.0.0.0` bir hedef değil, \"bu cihazdaki bütün IPv4 adresleri\" anlamına gelen özel yazımdır. Telefonun ev Wi-Fi ağında `192.168...` ile başlayan, mobil ağda başka bir adresi olabilir. Sunucu hepsinde dinler.\n\nBirçok eğitim yazısı \"başka cihazdan da görmek için\" bunu önerir. Sonuçlarını düşün:\n\n- Aynı ağdaki herkes dosyalarını isteyebilir. Ağdaki cihazları listelemek kolaydır.\n- Telefonun başka bir ağa geçtiğinde sunucu çalışmayı sürdürür. Evde güvenli olan şey kafede güvenli değildir.\n- `http.server` parola sormaz ve trafiği şifrelemez.\n- Python belgeleri bu sunucunun yalnız temel denetim yaptığını, üretimde kullanılmamasını söyler.\n- Sunucu sembolik bağlantıları izler. Dizindeki bir bağlantı `~/storage` klasörünü gösteriyorsa fotoğrafların da yayımlanır.\n\nBu modülde her sunucu `127.0.0.1` ile çalışır. Başka cihazla paylaşman gereken bir dosya varsa sunucu açmak yerine dosyayı gönder.\n\n### Doğru dinlediğini kanıtla\n\nNiyet yetmez, kanıt gerekir. Üç bağımsız kontrol yap:\n\n1. **Başlangıç satırı:** `Serving HTTP on 127.0.0.1` yazmalı. `0.0.0.0` veya `::` görürsen sunucu bütün arayüzlere açıktır.\n2. **Süreç:** Aşağıdaki komut tam satırı gösterir. `-a` komut satırını yazar, `-f` aramayı onun tamamında yapar.\n3. **Dışarıdan deneme:** Telefonunun ağ adresine kendi telefonundan bağlanmayı dene: `curl -I http://TELEFON-ADRESI:8080/`. \"Connection refused\" beklenen ve iyi sonuçtur.\n\n```termux\npgrep -af http.server\n```\n\nBu komut yalnız okur. Çıktıda `--bind 127.0.0.1` görmelisin; çıktı boşsa sunucu çalışmıyordur.\n\nAndroid 10 ve üstünde uygulamalar `/proc/net` bilgisini okuyamaz. Bu yüzden `ss` ve `netstat` Termux'ta eksik veya hatalı sonuç verebilir; yukarıdaki üç kontrol daha güvenilirdir.\n\n### Yayımlanan dizini hazırla\n\n`site` dizinine yalnız yayımlanacak dosyaları koy. Projenin tamamını, `.git` klasörünü, `.env` dosyasını ve yedekleri dışarıda bırak. Yayımlamadan önce `find site -type f` ile listeye bak. Liste bir ekrana sığmıyorsa muhtemelen fazla dosya vardır.",Örnekler:`Yayımlanacak dizini hazırlayıp gizli dosya kalmadığını denetleyelim.

\`\`\`bash calistir
mkdir -p proje site
echo "<h1>Merhaba</h1>" > proje/index.html
echo "ANAHTAR=ornek" > proje/.env
cp proje/index.html site/
find site -type f
if [ -z "$(find site -name '.*')" ]; then
  echo "gizli dosya yok"
fi
\`\`\`
\`\`\`cikti
site/index.html
gizli dosya yok
\`\`\`

**Satır satır**

- Proje ile yayımlanan dizin ayrıdır. \`.env\` yalnız projede bulunur.
- \`cp\` tek dosyayı seçerek kopyalar.
- \`find site -type f\` yayımlanacak her şeyi gösterir: bir dosya.
- \`-z\` metnin boş olup olmadığını sınar. Noktayla başlayan ad bulunmadığı için ileti yazılır.

Python tarafında, bir adresin gerçekten geri döngü olup olmadığını standart kitaplıkla sınayabilirsin.

\`\`\`python calistir
import ipaddress

for metin in ["127.0.0.1", "0.0.0.0", "192.0.2.44", "::1"]:
    adres = ipaddress.ip_address(metin)
    if adres.is_loopback:
        durum = "yalnız bu cihaz"
    elif adres.is_unspecified:
        durum = "bütün arayüzler"
    else:
        durum = "tek arayüz, ağdan ulaşılabilir"
    print(f"{metin:12} {durum}")
\`\`\`
\`\`\`cikti
127.0.0.1    yalnız bu cihaz
0.0.0.0      bütün arayüzler
192.0.2.44   tek arayüz, ağdan ulaşılabilir
::1          yalnız bu cihaz
\`\`\`

**Satır satır**

- \`ip_address\` metni adres nesnesine çevirir; geçersiz metinde hata verir.
- \`is_loopback\` geri döngüyü tanır. \`::1\` bunun IPv6 karşılığıdır.
- \`is_unspecified\` \`0.0.0.0\` için doğrudur. Bu adresi gören bir betik sunucuyu başlatmayı reddedebilir.
- \`{metin:12}\` adları 12 karaktere tamamlar ve sütunları hizalar.`,"Sık yapılan hatalar":"- **`--bind` yazmamak.** Varsayılan herkese açıktır. Düzeltme: Komutu bir betiğe koy, adres sabit olsun.\n- **Ev dizininde sunucu başlatmak.** Düzeltme: `--directory` ile ayrı bir dizin ver.\n- **Sunucuyu açık unutmak.** Düzeltme: Ctrl+C, sonra `pgrep -af http.server` boş mu, bak.\n- **`https://` ile açmaya çalışmak.** Bu komut şifresiz HTTP sunar; tarayıcı hata verir. Düzeltme: `http://127.0.0.1:8080`.\n- **Değişen sayfayı görememek.** Tarayıcı önbelleği eski hâli gösterebilir. Düzeltme: Sayfayı yenile veya gizli sekmede aç.","Güvenlik döngüsü":`### Neden

Deneme sunucusu çoğu zaman aceleyle açılır, geniş adrese bağlanır ve unutulur. Parola yoktur, dizin listesi açıktır. Bu tür yanlış bağlanmanın kendi zayıflık kaydı vardır: CWE-1327.

### Tespit

\`pgrep -af http.server\` ile çalışan sunucuları ve \`--bind\` değerini gör. Sunucu günlüğünde \`127.0.0.1\` dışında bir adres varsa biri dışarıdan bağlanmıştır. \`/.env\`, \`/.git/config\` gibi istekler gizli dosya arandığını gösterir; yanındaki 200 kodu dosyanın verildiği anlamına gelir.

### Düzeltme

Sunucuyu durdur ve doğru adresle yeniden başlat. 200 ile verilen gizli dosyadaki bütün anahtar ve parolaları yenile. Dosyayı yayımlanan dizinden çıkar.

### Önleme

Başlatma komutunu betiğe yaz ve adresi sabitle. Ayrı bir \`site\` dizini kullan. Dizinde sembolik bağlantı bulundurma. İş bitince kapat ve kapandığını doğrula.`,Özet:"- Yerel sunucu: `python -m http.server 8080 --bind 127.0.0.1 --directory ~/site`.\n- `127.0.0.1` dışarıya kapalıdır; `0.0.0.0` bütün arayüzleri açar.\n- Varsayılan geniştir, bu yüzden adresi ve dizini her zaman yaz.\n- Dinlenen adresi başlangıç satırı, süreç ve bağlantı denemesiyle kanıtla.\n- Aynı cihazdaki uygulamalar ulaşabilir; yayımlanan dizinde gizli dosya bulundurma."},y={id:e,baslik:t,sure:40,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};