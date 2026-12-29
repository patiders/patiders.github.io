var e=`1.4.9`,t=`Sorun giderme ve Android süreç kısıtları`,n=45,r=[`1.4.6`,`1.4.7`,`1.4.8`],i=[`"Process completed (signal 9)" iletisinin nedenini açıklayabilirsin`,`Doze, uygulama bekletme ve hayalet süreç sınırını birbirinden ayırabilirsin`,`Bir Termux sorununu belirtiden kanıta giderek daraltabilirsin`,`Kısıtları gevşetmenin bedelini tartıp en küçük değişikliği seçebilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-D`,l=`ajan-inceleyici-5`,u=`2026-12-22`,d={tur:`akis`,baslik:`Süreç kendiliğinden öldü`,adimlar:[{baslik:`İletiyi oku`,metin:`Signal 9 dışarıdan zorla sonlandırma demektir.`,kod:`[Process completed (signal 9)]`},{baslik:`Sürümü belirle`,metin:`Android 12 ve üstünde hayalet süreç sınırı vardır.`},{baslik:`Süreç say`,metin:`Çok sayıda çocuk süreç var mı, işlemci yoğun mu?`,kod:`ps aux | wc -l`},{baslik:`Yükü azalt`,metin:`Gereksiz oturum ve hizmetleri kapat, paralel iş sayısını düşür.`},{baslik:`Ayarı değerlendir`,metin:`Hâlâ gerekiyorsa pil ayarı veya geliştirici seçeneği. Bedelini bil, geri alma yolunu not et.`}]},f=[{yonerge:`9 numaralı sinyalin adı nedir?`,ipucu:`1.1.7'de son çare olarak görmüştün.`,cevaplar:[`SIGKILL`,`KILL`],aciklama:`Program bu sinyali yakalayamaz; bu yüzden veda iletisi veya kayıt bırakamadan ölür.`},{yonerge:`Android 12 ve üstünde bütün uygulamaların hayalet süreçleri için varsayılan toplam sınır kaçtır?`,ipucu:`İkinin beşinci kuvveti.`,cevaplar:[`32`,`otuz iki`],aciklama:`Sınır yalnız Termux'a ait değildir; bütün uygulamaların toplamıdır.`},{yonerge:`İşlemcinin uyumasını engelleyen Termux komutunu yaz.`,ipucu:`termux-wake- ile başlar.`,cevaplar:[`termux-wake-lock`],aciklama:"Pil tüketir. İş bitince `termux-wake-unlock` ile bırak. Hayalet süreç sınırını kaldırmaz."},{yonerge:`Hata bildirirken sürüm ve cihaz bilgisini toplayan Termux komutunu yaz.`,ipucu:`termux- ile başlar, bilgi sözcüğünün İngilizce kısaltmasıyla biter.`,cevaplar:[`termux-info`],aciklama:`Çıktıyı paylaşmadan önce oku ve kişisel bilgi varsa çıkar.`}],p={lab:`termux-yerel-sunucu`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`"[Process completed (signal 9) - press Enter]" iletisi ne anlatır?`,secenekler:[{metin:`Betik işini başarıyla bitirdi`,aciklama:`Başarılı bitişte sinyal bilgisi değil, çıkış kodu olurdu.`},{metin:`Süreç dışarıdan zorla sonlandırıldı`,dogru:!0,aciklama:`SIGKILL gönderilmiştir. Android 12 ve üstünde en sık neden süreç sınırlarıdır.`},{metin:`Dosya izni eksik`,aciklama:`O durumda "Permission denied" görürdün ve kabuk açık kalırdı.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Telefon uzun süre hareketsiz ve ekranı kapalıyken girdiği pil tasarruf kipinin adı nedir?`,cevaplar:[`Doze`,`doze kipi`,`doze modu`],aciklama:`Bu kipte ağ erişimi durur, işler bakım penceresine ertelenir.`},{id:`s3`,zorluk:`orta`,tur:`log`,soru:`Bu kayıtlar hangi nedeni en çok destekler?`,metin:`cihaz: Android 13
14:02 derleme basladi: make -j40
14:02 ps aux | wc -l  -> 47
14:03 [Process completed (signal 9) - press Enter]
14:10 make -j4 ile yeniden denendi
14:31 derleme tamamlandi`,secenekler:[{metin:`Doze kipi, çünkü derleme uzun sürdü`,aciklama:`Bir dakika içinde ve ekran açıkken olmuş. Doze uzun hareketsizlik ister.`},{metin:`Bozuk kaynak kodu`,aciklama:`Aynı kod daha az paralel işle derlendi.`},{metin:`Çok sayıda çocuk süreç nedeniyle sınırın aşılması`,dogru:!0,aciklama:`47 süreç vardı; paralellik düşünce sorun kayboldu. Kesin kanıt için sistem günlüğü gerekir, ama deney güçlü bir destektir.`}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:"`termux-wake-lock` neyi çözmez?",secenekler:[{metin:`Ekran kapanınca işlemcinin uyumasını`,aciklama:`Uyanık tutma kilidinin amacı tam olarak budur (Doze sınırları saklı kalmak üzere).`},{metin:`Hayalet süreç sınırı nedeniyle öldürülmeyi`,dogru:!0,aciklama:`Kilit işlemcinin uyumasıyla ilgilidir, süreç sayısıyla değil. Süreçleri azaltman gerekir.`},{metin:`Uzun bir indirmenin ekran kapalıyken yavaşlamasını`,aciklama:`İşlemci uyumadığı için burada yardımcı olabilir.`}]},{id:`s5`,zorluk:`orta`,tur:`kod`,soru:`Komutla çöz.`,dil:`bash`,yonerge:"`surecler.txt` dosyasında PID ve komut adı var. Hangi komuttan kaç süreç çalıştığını, en çok olan üstte olacak biçimde yazdır.",kurulum:`printf '101 bash\\n102 cc1\\n103 cc1\\n104 sshd\\n105 cc1\\n106 bash\\n' > surecler.txt`,baslangic:`wc -l < surecler.txt`,cozum:`cut -d' ' -f2 surecler.txt | sort | uniq -c | sort -rn`,sinama:`echo "$CIKTI" | head -n 1 | grep -q '3 cc1$' || { echo "İlk satır 3 cc1 olmalı."; exit 1; }
[ "$(echo "$CIKTI" | wc -l)" -eq 3 ] || { echo "Üç farklı komut bekleniyordu."; exit 1; }`,ipuclari:[`Önce yalnız komut adını al.`,"`sort | uniq -c | sort -rn` kalıbını ekle."],aciklama:"`cc1` derleyicinin parçasıdır. En çok süreci hangi işin açtığını görünce neyi azaltacağını bilirsin."},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`Uzun bir işin iki kez signal 9 ile kesildi. Hangi yaklaşım en doğrusu?`,secenekler:[{metin:`İşi parçalara bölüp ara sonuçları kaydetmek ve süreçleri azaltmak`,dogru:!0,aciklama:`Telefonun korumasını değiştirmez ve yeniden kesilse de kaldığın yerden sürersin. Ayar değişikliği bundan sonra gelir.`},{metin:`Telefona root açıp bütün sınırları kaldırmak`,aciklama:`Sorunla orantısızdır ve cihazın güvenliğini düşürür.`},{metin:`Pil optimizasyonunu bütün uygulamalar için kapatmak`,aciklama:`Pili tüketir, hayalet süreç sınırını kaldırmaz; ilgisiz uygulamaları da etkiler.`},{metin:`Termux'u silip yeniden kurmak`,aciklama:`Sınır Android'dedir; dosyalarını kaybettiğinle kalırsın.`}]}],h=[{on:`Hayalet süreç nedir?`,arka:`Bir uygulamanın başlattığı, Android'in uygulama bileşeni olarak yönetmediği çocuk süreç. Termux'taki komutlar böyledir.`},{on:`Signal 9 görünce ilk üç adım?`,arka:`Android sürümüne bak, süreç sayısını ölç, paralelliği ve gereksiz oturumları azalt.`},{on:`Doze ne yapar?`,arka:`Ağı durdurur, işleri ve olağan alarmları bakım penceresine erteler, uyanık tutma kilitlerini yok sayar.`},{on:`Bozuk .bashrc, ev dizini silinmeden nasıl düzeltilir?`,arka:`Termux simgesine uzun basıp failsafe oturumu açılır.`},{on:`Hata sorarken ne paylaşırsın?`,arka:`Tam komut, tam ileti, Android ve Termux sürümü, denediğin adımlar. Anahtar, IP ve kişisel yol paylaşmazsın.`}],g=[{terim:`Hayalet süreç`,en:`phantom process`,tanim:`Uygulamanın başlattığı ve Android 12'den beri sayısı sınırlanan çocuk süreç.`},{terim:`Uyanık tutma kilidi`,en:`wake lock`,tanim:`Uygulamanın işlemcinin uyumasını engelleme isteği.`},{terim:`Uygulama bekletme`,en:`App Standby`,tanim:`Uzun süre kullanılmayan uygulamanın arka plan ağ ve işlerinin ertelenmesi.`}],_=[{ad:`Termux uygulaması: Android 12 ve üstü uyarısı`,url:`https://github.com/termux/termux-app`},{ad:`Termux hata kaydı 2366: hayalet süreçlerin öldürülmesi`,url:`https://github.com/termux/termux-app/issues/2366`},{ad:`Android belgeleri: Doze ve App Standby`,url:`https://developer.android.com/training/monitoring-device-state/doze-standby`},{ad:`Android Docs (agnostic-apollo, Termux geliştiricisi): hayalet süreçler`,url:`https://github.com/agnostic-apollo/Android-Docs/blob/master/en/docs/apps/processes/phantom-cached-and-empty-processes.md`},{ad:`Android belgeleri: Android 10 gizlilik değişiklikleri, /proc/net`,url:`https://developer.android.com/about/versions/10/privacy/changes`}],v={Sezgi:`Bir kütüphanenin ortak çalışma salonunu düşün. Görevli herkesin yer bulmasını ister. Eşyasını bırakıp saatlerce ortadan kaybolanın masasını toplar. Tek başına on masaya yayılan kişiyi uyarmaz, fazla eşyaları doğrudan kaldırır. Akşam olunca da ışıkları kısar ve yalnız belirli aralıklarla açar.

Android bu görevlidir. Pil ve bellek ortak kaynaktır. Işığın kısılması **Doze**, uzun süre uğramayanın bekletilmesi **App Standby**, çok yayılanın eşyasının kaldırılması ise **hayalet süreç** sınırıdır. Termux, çok sayıda küçük süreç açtığı için bu sonuncuya sık takılır.

Benzetmenin sınırı: Görevliyle konuşup süre isteyebilirsin. Android çoğu durumda sormaz ve programa toparlanma fırsatı vermez. Bu yüzden işini, her an kesilebilecekmiş gibi hazırlaman gerekir.`,"Teknik anlatım":`### Üç ayrı kısıt

| Kısıt | Ne zaman? | Belirti |
|---|---|---|
| Doze (Android 6+) | Ekran kapalı, telefon hareketsiz, şarjda değil | Ağ kesilir, işler gecikir |
| App Standby | Uygulama uzun süre kullanılmaz | Arka plan işleri seyrekleşir |
| Hayalet süreç sınırı (Android 12+) | Çocuk süreçler toplamda 32'yi aşar | \`signal 9\` ile ani ölüm |

Üretici firmalar bunlara kendi pil yöneticilerini de ekleyebilir. Menü adları ve davranış cihaza göre değişir.

Bunların hepsi Android'e özgüdür. iPhone veya iPad kullanıyorsan Termux yoktur; dersin laboratuvarını uygulama içi terminalde yaparsın.

### Hayalet süreç nedir?

Android bir uygulamayı kendi bileşenleriyle tanır. Termux'ta yazdığın komutların çoğu ise uygulamanın başlattığı ayrı bir çocuk süreçtir. Android 12'den beri sistem bunları **hayalet süreç** olarak izler. Varsayılan sınır, bütün uygulamalar için toplam 32'dir. Sınır aşılınca sistem fazlasını sonlandırır. Arka planda aşırı işlemci kullanan süreçler de aynı biçimde kesilebilir.

Sonuç Termux'ta şöyle görünür:

\`\`\`
[Process completed (signal 9) - press Enter]
\`\`\`

Dizüstünde sorunsuz çalışan \`make -j40\` gibi bir komut telefonda bu yüzden ölebilir.

### Önce kendi tarafını düzelt

En güvenli önlemler telefonun ayarına dokunmaz:

1. Kullanmadığın Termux oturumlarını \`exit\` ile kapat.
2. Paralelliği düşür: \`make -j2\`, \`xargs -P 2\`.
3. Gereksiz hizmetleri durdur: \`sv down crond\`, \`pkill sshd\`.
4. Uzun işi parçalara böl ve her parçanın sonucunu diske yaz.
5. Termux ekranda ve telefon şarjdayken çalıştır.

Kaç süreç açtığını görmek için telefonunda şunu çalıştırabilirsin:

\`\`\`termux
ps aux | wc -l
\`\`\`

- Ne yapar: \`ps aux\` görebildiğin süreçleri listeler, \`wc -l\` satırları sayar.
- Beklenen çıktı: Tek bir sayı. Başlık satırı da sayıldığı için bir eksiği süreç sayısıdır.
- Risk: Yok, yalnız okur. Öbür uygulamaların süreçlerini göstermez; sistem toplamı daha yüksektir.

### Uyanık tutma kilidi

\`\`\`termux
termux-wake-lock
\`\`\`

- Ne yapar: Termux, işlemcinin uyumaması için sistemden kilit ister. Parametresi yoktur.
- Beklenen çıktı: Terminalde ileti yok; Termux bildiriminde kilidin tutulduğu görünür.
- Risk: Pil tüketir. Doze sırasında kilitler, pil ayarında muaf tutulmayan uygulamalar için yok sayılır.

İş bitince kilidi bırak:

\`\`\`termux
termux-wake-unlock
\`\`\`

Kilit süreç sınırını **kaldırmaz**. İki sorunu ayrı düşün.

### Android ayarları: en küçük değişiklik

Kendi önlemlerin yetmezse sırayla şunları değerlendir. Hepsi yalnız kendi telefonun içindir ve kararı sen verirsin.

**Pil ayarı.** Ayarlar içinde Termux'un pil kullanımını "kısıtlanmamış" yapabilirsin. Kazancı: Doze sırasında ağ ve kısmi kilit kullanabilir. Bedeli: pil daha hızlı biter. Yalnız Termux için değiştir.

**Android 14 ve üstü.** Geliştirici seçeneklerinde "Disable child process restrictions" (alt süreç kısıtlamalarını devre dışı bırak) anahtarı bulunur. Geliştirici seçeneklerini kapatırsan ayar da eski hâline döner.

**Android 12L ve 13.** Olağan sürümlerde menü seçeneği yoktur. Ayar Termux'tan değil, **bilgisayardan** \`adb\` ile değiştirilir:

\`\`\`
adb shell settings put global settings_enable_monitor_phantom_procs false
\`\`\`

- Parametreler: \`settings put global\` genel bir sistem ayarı yazar; sonraki iki sözcük ayarın adı ve değeridir.
- Beklenen çıktı: Yok. \`adb shell settings get global settings_enable_monitor_phantom_procs\` ile okunur.
- Geri alma: \`adb shell settings delete global settings_enable_monitor_phantom_procs\`.
- Risk: Sınır **bütün uygulamalar** için kalkar; kötü yazılmış bir uygulama arka planda çok süreç açabilir. Komut için USB hata ayıklamayı açman gerekir. İş bitince kapat ve yabancı bir bilgisayarda bağlantı onayı verme.

Android 12'nin ilk sürümünde yol farklıdır. Ayrıntı kaynaklardaki belgededir. Bu dersler için bu değişikliklerin hiçbiri gerekmez.

### Sorun giderme sırası

Belirtiye değil kanıta bak. Beş soru çoğu sorunu daraltır:

1. **İleti tam olarak ne diyor?** İlk hata satırını oku; sonrakiler çoğunlukla sonuçtur.
2. **En son ne değişti?** Güncelleme, izin, yeni paket?
3. **Yineleniyor mu?** En kısa komutla yeniden üret.
4. **Tek değişken:** Her denemede yalnız bir şeyi değiştir ve not al.
5. **Nerede bozuluyor?** Paket mi, izin mi, ağ mı, Android sınırı mı?

| Belirti | Olası neden | İlk adım |
|---|---|---|
| \`Permission denied\`, \`~/storage\` | İzin verilmemiş | Android izinlerine bak |
| \`Unable to locate package\` | Eski liste veya yansı | \`pkg upgrade\`, \`termux-change-repo\` |
| \`cannot execute: required file not found\` | Yanlış shebang | \`termux-fix-shebang betik\` |
| \`Address already in use\` | Unutulmuş sunucu | \`pgrep -af http.server\` |
| \`ss\` boş veya hatalı | Android 10+ ağ bilgisi kısıtı | Süreç satırına bak, \`curl\` ile sına |
| \`signal 9\` | Süreç sınırı | Süreç sayısını azalt |

Bu modülün laboratuvarında aynı düşünceyi uygulayacaksın: \`ss\` çıktısına güvenmek yerine, sunucunun yalnız yerel adreste dinlediğini süreç satırı, HTTP isteği ve reddedilen bir bağlantıyla kanıtlayacaksın.`,Örnekler:`Kaydedilmiş bir süreç listesinden sınırı hangi işin zorladığını bulalım.

\`\`\`bash calistir
for i in $(seq 1 30); do echo "$((3000 + i)) cc1"; done > surecler.txt
printf '2001 bash\\n2002 sshd\\n2003 make\\n2004 bash\\n' >> surecler.txt
toplam=$(wc -l < surecler.txt)
echo "toplam: $toplam"
if [ "$toplam" -gt 32 ]; then echo "sınırın üstünde"; fi
cut -d' ' -f2 surecler.txt | sort | uniq -c | sort -rn | head -n 1
\`\`\`
\`\`\`cikti
toplam: 34
sınırın üstünde
     30 cc1
\`\`\`

**Satır satır**

- Döngü 30 derleyici süreci üretir; bu, \`make -j30\` çalışırken göreceğin tabloya benzer.
- \`wc -l <\` yalnız sayıyı verir. 34 süreç, 32 sınırının üstündedir. Gerçekte öbür uygulamaların süreçleri de sayıldığı için sorun daha erken başlayabilir.
- Son boru sorumluyu gösterir: \`cc1\`. Çözüm, paralel iş sayısını düşürmektir.

İkinci örnek kesilmeye dayanıklı bir iş yazar: biten parçayı atlar.

\`\`\`bash calistir
cat > parca.sh << 'SON'
for p in 1 2 3 4; do
  if [ -f "bitti.$p" ]; then echo "parça $p atlandı"; continue; fi
  if [ "$p" = "$1" ]; then echo "kesildi"; exit 137; fi
  touch "bitti.$p"
  echo "parça $p tamam"
done
SON
bash parca.sh 3
echo "kod: $?"
bash parca.sh
\`\`\`
\`\`\`cikti
parça 1 tamam
parça 2 tamam
kesildi
kod: 137
parça 1 atlandı
parça 2 atlandı
parça 3 tamam
parça 4 tamam
\`\`\`

**Satır satır**

- Her parça bitince \`bitti.N\` adlı bir işaret dosyası oluşur.
- İlk çalıştırmadaki \`3\`, üçüncü parçada kesilmeyi taklit eder. 137, kabuğun SIGKILL ile ölen süreç için bildirdiği koddur: 128 + 9.
- İkinci çalıştırma ilk iki parçayı atlar ve kaldığı yerden sürer. Android işi yeniden kesse bile en çok bir parça kaybedersin.`,"Sık yapılan hatalar":`- **Signal 9 görünce betikte hata aramak.** Süreç dışarıdan öldürülmüştür. Düzeltme: Önce süreç sayısına ve Android sürümüne bak.
- **\`termux-wake-lock\` ile her şeyin çözüleceğini sanmak.** Düzeltme: Uyku ile süreç sınırını ayrı ele al.
- **Aynı anda beş ayarı değiştirmek.** Hangisinin işe yaradığını bilemezsin. Düzeltme: Tek değişken, tek deneme.
- **Forumdan bulunan \`adb\` satırını anlamadan çalıştırmak.** Düzeltme: Ayarın adını, etkisini ve geri alma komutunu önce öğren.
- **Hata ekranını olduğu gibi paylaşmak.** İçinde yol, adres veya belirteç olabilir. Düzeltme: Oku, gizli kısımları çıkar.
- **Hemen kaldırıp yeniden kurmak.** Ev dizini silinir. Düzeltme: Önce yedek al, failsafe oturumunu dene.`,Özet:`- \`signal 9\`, sürecin dışarıdan zorla sonlandırıldığını söyler.
- Android 12 ve üstünde bütün uygulamaların hayalet süreç toplamı varsayılan olarak 32 ile sınırlıdır.
- Doze ağı ve işleri erteler; uyanık tutma kilidi süreç sınırını kaldırmaz.
- Önce süreçleri azalt ve işi parçala; sistem ayarını en son ve geri alma yolunu bilerek değiştir.
- İletiyi oku, yeniden üret, tek değişken değiştir, kanıtla.`},y={id:e,baslik:t,sure:45,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};