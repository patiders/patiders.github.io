var e=`1.4.8`,t=`Otomasyon ve zamanlanmış görevler`,n=40,r=[`1.4.4`,`1.1.7`],i=[`Beş alanlı cron zamanını okuyup yazabilirsin`,"`cronie` ile `termux-job-scheduler` arasında duruma göre seçim yapabilirsin",`Günlük tutan ve kendi üzerine binmeyen bir görev betiği yazabilirsin`,`Görevin neden çalışmadığını sırayla araştırabilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-D`,l=`ajan-inceleyici-5`,u=`2026-12-22`,d={tur:`karsilastirma`,baslik:`Hangi zamanlayıcı?`,sol:{baslik:`cron (cronie)`,metin:`Dakikası belli işler. crond süreci çalışır durumda kalmalıdır.`,kod:`30 7 * * 1-5`},sag:{baslik:`termux-job-scheduler`,metin:`Yaklaşık aralıklı işler. Zamanı Android seçer; şarj ve ağ koşulu konabilir. En kısa aralık 15 dakika.`,kod:`--period-ms 900000`}},f=[{yonerge:"Cron'da `0 8 * * *` ne zaman çalışır? Saati SS:DD biçiminde yaz.",ipucu:`İlk alan dakika, ikinci alan saattir.`,cevaplar:[`08:00`,`8:00`,`her gün 08:00`,`her gün 8:00`],aciklama:`Yıldızlar her gün, her ay ve haftanın her günü demektir.`},{yonerge:`Her 20 dakikada bir çalışacak görevin beş alanını yaz.`,ipucu:`Dakika alanında yıldız, eğik çizgi ve adım sayısı.`,cevaplar:[`*/20 * * * *`,`0,20,40 * * * *`],aciklama:"`*/20` 0, 20 ve 40. dakikalara uyar."},{yonerge:`Kendi cron tablonu düzenlemek için açan komutu yaz.`,ipucu:`Edit sözcüğünün ilk harfi.`,cevaplar:[`crontab -e`],aciklama:"`crontab -l` listeler. Dikkat: `crontab -r` bütün tabloyu sormadan siler."},{yonerge:"15 dakika kaç milisaniyedir? `--period-ms` için gereken sayıyı yaz.",ipucu:`15 × 60 × 1000.`,cevaplar:[`900000`,`900.000`,`900 000`],aciklama:`Android 7'den beri yinelenen işlerde en kısa süre budur.`}],p={dil:`bash`,yonerge:"Zamanlayıcının çağıracağı `yedekle.sh` betiğini yaz. Betik `notlar` dizinini `yedek/notlar` olarak kopyalasın ve `gorev.log` dosyasına `TAMAM` satırı eklesin. `notlar` yoksa `HATA` satırı ekleyip 1 koduyla çıksın. Zamanlayıcı başka dizinde başlayabilir; yolları `$HOME` ile yaz.",kurulum:`mkdir notlar; echo 'ders 1' > notlar/a.txt`,baslangic:`cat > yedekle.sh << 'SON'
cp -r notlar yedek
echo TAMAM > gorev.log
SON
bash yedekle.sh`,cozum:`cat > yedekle.sh << 'SON'
#!/data/data/com.termux/files/usr/bin/bash
gunluk="$HOME/gorev.log"
if [ ! -d "$HOME/notlar" ]; then
  echo "$(date '+%F %T') HATA notlar yok" >> "$gunluk"
  exit 1
fi
rm -rf "$HOME/yedek/notlar"
mkdir -p "$HOME/yedek"
cp -r "$HOME/notlar" "$HOME/yedek/notlar"
echo "$(date '+%F %T') TAMAM" >> "$gunluk"
SON
bash yedekle.sh
cat gorev.log`,sinama:`rm -rf "$HOME/yedek" "$HOME/gorev.log"
cd /tmp
bash "$HOME/yedekle.sh" > /dev/null 2>&1; bash "$HOME/yedekle.sh" > /dev/null 2>&1
[ -f "$HOME/yedek/notlar/a.txt" ] || { echo "Betik başka dizinden çağrılınca yedek almıyor. Yolları \\$HOME ile yaz."; exit 1; }
[ ! -e "$HOME/yedek/notlar/notlar" ] || { echo "İkinci çalıştırma iç içe kopya oluşturdu."; exit 1; }
[ "$(grep -c TAMAM "$HOME/gorev.log")" -eq 2 ] || { echo "Her çalıştırma günlüğe bir TAMAM satırı eklemeli."; exit 1; }
mv "$HOME/notlar" "$HOME/x"
bash "$HOME/yedekle.sh" > /dev/null 2>&1; k=$?
mv "$HOME/x" "$HOME/notlar"
[ $k -eq 1 ] || { echo "notlar yokken çıkış kodu 1 olmalı, $k geldi."; exit 1; }
grep -q HATA "$HOME/gorev.log" || { echo "Günlükte HATA satırı yok."; exit 1; }`,ipuclari:["Günlüğe `>>` ile ekle. `>` önceki kayıtları siler.","`cp -r a b` ikinci kez çalışınca `b` var olduğu için `b/a` oluşturur. Kopyadan önce eski yedeği kaldır.",'`[ ! -d "$HOME/notlar" ]` dizin yoksa doğrudur.'],aciklama:`Zamanlanmış işin ekranı yoktur; ne olduğunu yalnız günlük anlatır. Tam yol, tarih ve çıkış kodu bu yüzden zorunlu alışkanlıklardır. Gerçek hayatta eski yedeği yenisi başarılı olmadan silmek de risklidir; 1.2.6'da daha sağlam bir kalıp göreceksin.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Cron satırındaki beş alanın doğru sırası hangisi?`,secenekler:[{metin:`saat, dakika, gün, ay, haftanın günü`,aciklama:`Dakika saatten önce gelir. En sık yapılan karışıklık budur.`},{metin:`dakika, saat, ayın günü, ay, haftanın günü`,dogru:!0,aciklama:`Ardından çalıştırılacak komut yazılır.`},{metin:`yıl, ay, gün, saat, dakika`,aciklama:`Cron tablosunda yıl alanı yoktur.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:"`crontab` tablosunu yalnız listeleyen seçenek harfi nedir?",cevaplar:[`-l`,`l`,`crontab -l`],aciklama:`List sözcüğünden gelir ve hiçbir şeyi değiştirmez.`},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:`Görev neden her çalıştığında hata veriyor?`,metin:`$ crontab -l
0 9 * * * echo "$(date +%F) basladi" >> ~/gorev.log
# günlük boş; betik elle çalışınca sorunsuz`,secenekler:[{metin:`Saat 24'lük düzende yazılmamış`,aciklama:`9 geçerli bir saattir.`},{metin:"`echo` cron içinde kullanılamaz",aciklama:"Cron satırı bir kabukla çalıştırır; `echo` kullanılır."},{metin:"Kaçışsız `%` cron için satır sonu sayılır",dogru:!0,aciklama:"Komut `%` işaretinde kesilir. `\\%` yaz ya da en iyisi komutu bir betiğe taşı."}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:`Bir iş haftada birkaç kez, yalnız telefon şarjdayken ve dakikası önemli olmadan çalışsın istiyorsun. Hangisi daha uygun?`,secenekler:[{metin:"`termux-job-scheduler`",dogru:!0,aciklama:"`--charging true` koşulu vardır ve işi Android uygun bir anda başlatır; sürekli açık bir süreç gerekmez."},{metin:"`crond`",aciklama:`Şarj koşulunu bilmez ve sürekli çalışması gerekir.`},{metin:"Sonsuz döngü ve `sleep`",aciklama:`Pili tüketir; Android süreci büyük olasılıkla durdurur.`}]},{id:`s5`,zorluk:`orta`,tur:`kod`,soru:`Komutla çöz.`,dil:`bash`,yonerge:"`tablo.txt` bir cron tablosu. Yorum ve boş satırları atla; etkin her görev için yalnız **saat:dakika** değerini yazdır (örneğin `7:30`).",kurulum:`printf '# sabah\\n30 7 * * 1-5 bash ~/uyan.sh\\n\\n# gece\\n15 23 * * * bash ~/yedekle.sh\\n' > tablo.txt`,baslangic:`awk '{print $1":"$2}' tablo.txt`,cozum:`grep -vE '^(#|$)' tablo.txt | awk '{print $2":"$1}'`,sinama:`[ "$CIKTI" = "$(printf '7:30\\n23:15')" ] || { echo "Beklenen: 7:30 ve 23:15. Sıraya ve yorumlara dikkat."; exit 1; }`,ipuclari:[`İlk alan dakika, ikinci alan saattir; yazarken yer değiştir.`,"`grep -vE '^(#|$)'` yorum ve boş satırları atar."],aciklama:`Alanların sırası günlük alışkanlığın tersidir. Bu yüzden yazdığın satırı yüksek sesle okumak iyi bir denetimdir.`},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:"`0 6 1 * 1` satırı ne zaman çalışır?",secenekler:[{metin:`Yalnız ayın 1'i pazartesiye denk gelirse`,aciklama:`Beklenen budur ama cron böyle yorumlamaz.`},{metin:`Yalnız ayın ilk pazartesisinde`,aciklama:`Bunun için betikte ayrıca tarih sınaması gerekir.`},{metin:`Hiç çalışmaz, alanlar çelişir`,aciklama:`Söz dizimi geçerlidir.`},{metin:`Her ayın 1'inde ve ayrıca her pazartesi, saat 06:00'da`,dogru:!0,aciklama:`Ayın günü ile haftanın günü birlikte kısıtlanırsa cron ikisinden biri uyduğunda çalıştırır.`}]}],h=[{on:`Cron'un beş alanı nedir?`,arka:`Dakika, saat, ayın günü, ay, haftanın günü (0 ve 7 pazar).`},{on:"`crontab -r` ne yapar?",arka:"Bütün tabloyu siler. `-e` tuşuna yakındır; önce `crontab -l > yedek.txt`."},{on:"`termux-job-scheduler` için ne gerekir?",arka:"Termux:API uygulaması ve `termux-api` paketi. Uygulama Termux ile aynı kaynaktan gelmelidir."},{on:`Yinelenen Android işinde en kısa aralık?`,arka:`15 dakika (900000 ms). Zaman yaklaşıktır.`},{on:`Cron görevi elle çalışıyor ama cron'da çalışmıyorsa?`,arka:"Yol, PATH, çalışma dizini ve `%` işaretine bak; çıktıyı günlüğe yönlendir."}],g=[{terim:`Zamanlanmış görev`,en:`scheduled job`,tanim:`Belirli zamanda veya koşulda kendiliğinden başlatılan iş.`},{terim:`Cron tablosu`,en:`crontab`,tanim:`Kullanıcının zamanlanmış komutlarını tutan tablo.`},{terim:`Yinelenebilirlik`,en:`idempotence`,tanim:`Bir işin tekrar çalışınca sonucu bozmaması özelliği.`}],_=[{ad:`Linux kılavuz sayfaları: crontab(5)`,url:`https://man7.org/linux/man-pages/man5/crontab.5.html`},{ad:`Termux hizmetleri: runit ile hizmet yönetimi`,url:`https://github.com/termux/termux-services`},{ad:`Termux:API komutları: termux-job-scheduler kaynağı`,url:`https://github.com/termux/termux-api-package`},{ad:`Android belgeleri: JobInfo.Builder`,url:`https://developer.android.com/reference/android/app/job/JobInfo.Builder`}],v={Sezgi:`Apartmanda çöpü her akşam dokuzda kapıcı toplar. Kimsenin hatırlatması gerekmez, çünkü saat ve iş bellidir. Bir de kargo görevlisi vardır: "Öğleden sonra uğrarım" der, tam dakikasını yolun durumuna göre kendisi seçer.

**cron** kapıcıdır: dakikası dakikasına çalışır, ama binada bulunması gerekir. Android'in iş zamanlayıcısı kargo görevlisidir: birçok işi birleştirir, pil ve ağ uygun olunca uğrar. \`termux-job-scheduler\` ona sipariş vermeni sağlar.

Benzetmenin sınırı: Kapıcı bir akşam gelmezse çöpün durduğunu görürsün. Zamanlanmış görev çalışmazsa kimse haber vermez. Bu yüzden her görevin arkasında bir **günlük** bırakması gerekir.`,"Teknik anlatım":"Cihaz adımları yalnız Android içindir. iPhone veya iPad'de Termux yoktur; betik ve zaman satırı alıştırmalarını uygulama içi terminalde yap.\n\n### Önce iyi bir betik\n\nZamanlayıcı yalnız başlatır. İşin doğru bitmesi betiğe bağlıdır. Dört kurala uy:\n\n1. **Tam yol kullan.** Görev, senin bulunduğun dizinde başlamaz. `notlar` yerine `\"$HOME/notlar\"` yaz.\n2. **Günlük tut.** Tarih ve sonuç yaz, `>>` ile ekle.\n3. **Tekrar çalışmaya dayanıklı yap.** İkinci çalıştırma sonucu bozmamalı.\n4. **Çıkış kodunu doğru ver.** Hata olursa `exit 1`.\n\nBetiği önce elle, başka bir dizinden çalıştırarak sına: `cd / && bash ~/yedekle.sh`.\n\n### cron satırını okumak\n\n```\n30 7 * * 1-5 bash $HOME/uyan.sh\n```\n\n| Alan | Değer | Anlamı |\n|---|---|---|\n| Dakika (0-59) | `30` | 30. dakika |\n| Saat (0-23) | `7` | Sabah 7 |\n| Ayın günü (1-31) | `*` | Her gün |\n| Ay (1-12) | `*` | Her ay |\n| Haftanın günü (0-7) | `1-5` | Pazartesiden cumaya |\n\n`*/15` \"her 15'te bir\", `1,15` \"1 ve 15\", `1-5` aralık demektir. Ayın günü ile haftanın günü **birlikte** kısıtlanırsa ikisinden biri uyduğunda çalışır. Komut içindeki `%` özel anlam taşır; satır sonu sayılır. Uzun komutları bu yüzden betiğe taşı.\n\n### Termux'ta cron kurmak\n\nBunları yalnız gerçekten düzenli bir işin varsa kendi telefonunda sen çalıştır. Önce kurulum:\n\n```termux\npkg install cronie termux-services\n```\n\nTermux'u tamamen kapatıp yeniden aç, sonra hizmeti etkinleştir:\n\n```termux\nsv-enable crond\n```\n\nKomutların anlamı ve riski:\n\n| Komut | Ne yapar | Beklenen çıktı | Risk |\n|---|---|---|---|\n| `pkg install cronie termux-services` | Cron programını ve hizmet yöneticisini kurar | Onay sorusu, kurulum satırları | Yer kaplar |\n| `sv-enable crond` | `crond` hizmetini etkinleştirir | Yok ya da kısa ileti | Termux açıkken sürekli çalışan bir süreç ekler |\n| `crontab -e` | Tabloyu düzenleyicide açar | Düzenleyici ekranı | Yanlış satır istemediğin anda çalışır |\n| `crontab -l` | Tabloyu listeler | Yazdığın satırlar | Yok |\n\nYeniden açman gerekir, çünkü hizmet yöneticisi yeni oturumda başlar. `sv-enable` parametre olarak yalnız hizmetin adını alır. Kapatmak için `sv-disable crond` yaz.\n\n`crontab -r` tabloyu tamamen siler ve sormaz. `e` ile `r` klavyede yan yanadır. Düzenlemeden önce `crontab -l > ~/cron-yedek.txt` ile kopya al.\n\n### termux-job-scheduler\n\nBu araç işi Android'in JobScheduler hizmetine bırakır. **Termux:API** uygulaması ve `pkg install termux-api` gerekir. Uygulama, Termux ile aynı kaynaktan kurulmalıdır.\n\n```termux\ntermux-job-scheduler --script ~/yedekle.sh --job-id 7 --period-ms 900000 --charging true --network none\n```\n\n- `--script` çalıştırılacak betik. Dosya okunabilir olmalı, çalıştırma izni ve Termux'un tam yolunu içeren shebang satırı olsun.\n- `--job-id 7` işin numarası. Aynı numarayla yeniden çağırırsan eski kaydın yerine geçer.\n- `--period-ms 900000` yaklaşık 15 dakikada bir yineler. Android 7'den beri daha kısa aralık kabul edilmez. Yazmazsan iş bir kez çalışır.\n- `--charging true` yalnız şarjdayken çalıştırır.\n- `--network none` ağ koşulu koymaz. Yazmazsan varsayılan `any` olur ve iş bir ağ bağlantısı bekler; yerel yedek için bu gereksizdir.\n- `--battery-not-low` varsayılan olarak açıktır: pil düşükken iş bekletilir.\n- `--persisted true` eklersen iş, telefon yeniden başlayınca da korunur.\n- Beklenen çıktı: `Scheduling Job 7` ile başlayan ve `response 1` ile biten bir satır; 1 kabul edildiğini gösterir. `--pending` bekleyen işleri listeler.\n- Risk: Unutulan iş aylarca çalışır. `--cancel --job-id 7` tek işi, `--cancel-all` hepsini kaldırır.\n\n### Neden zamanında çalışmıyor?\n\nTelefon uzun süre hareketsiz kalınca Android **Doze** kipine geçer; ağ erişimini durdurur, işleri bakım penceresine erteler. `crond` ise bir süreçtir; Termux kapatılırsa o da durur. Sırayla bak: Süreç çalışıyor mu (`pgrep crond`)? Tablo doğru mu? Günlükte satır var mı? Betik elle çalışıyor mu? Ayrıntı 1.4.9'da.",Örnekler:`Tekrar çalışınca bozulmayan, günlük tutan bir betiği sınayalım.

\`\`\`bash calistir
mkdir notlar
echo "ders" > notlar/a.txt
cat > yedek.sh << 'SON'
hedef="$HOME/yedek"
mkdir -p "$hedef"
if cp "$HOME"/notlar/*.txt "$hedef"/; then
  echo "TAMAM $(ls "$hedef" | wc -l) dosya" >> "$HOME/gorev.log"
else
  echo "HATA kopyalanamadı" >> "$HOME/gorev.log"
  exit 1
fi
SON
cd /tmp
bash "$HOME/yedek.sh"
echo "yeni" > "$HOME/notlar/b.txt"
bash "$HOME/yedek.sh"
cat "$HOME/gorev.log"
\`\`\`
\`\`\`cikti
TAMAM 1 dosya
TAMAM 2 dosya
\`\`\`

**Satır satır**

- Betik bütün yolları \`$HOME\` ile yazar; \`/tmp\` içinden çağrılması sonucu değiştirmez.
- \`mkdir -p\` dizin varsa hata vermez, yani ikinci çalıştırmada sorun çıkmaz.
- \`if cp ...\` kopyanın başarısına göre dallanır.
- \`>>\` sayesinde iki çalıştırmanın kaydı da durur. Gerçek kullanımda satır başına \`$(date '+%F %T')\` ekle; burada çıktı her gün aynı kalsın diye yazmadık.

İkinci örnek, bir zaman çizelgesinde hangi görevlerin hafta içi çalıştığını bulur.

\`\`\`bash calistir
cat > tablo.txt << 'SON'
# dakika saat gün ay haftanın-günü komut
30 7 * * 1-5 bash uyan.sh
*/20 * * * * bash denetle.sh
0 10 * * 6,7 bash haftasonu.sh
SON
grep -v '^#' tablo.txt | awk '$5 == "1-5" { print $NF, "hafta içi", $2 ":" $1 }'
grep -v '^#' tablo.txt | grep -c "bash"
\`\`\`
\`\`\`cikti
uyan.sh hafta içi 7:30
3
\`\`\`

**Satır satır**

- \`grep -v '^#'\` açıklama satırını çıkarır.
- \`awk\` beşinci alana bakar; \`$NF\` satırın son alanı, yani betik adıdır.
- Saat ikinci, dakika birinci alandadır. Yazdırırken yerlerini değiştirdik.
- Son satır etkin görev sayısını verir.`,"Sık yapılan hatalar":"- **Dakika ile saati karıştırmak.** `7 30 * * *` geçersizdir, `7 3 * * *` ise 03:07'dir. Düzeltme: \"Önce dakika\" diye oku.\n- **Dakika alanına `*` bırakmak.** `* 8 * * *` saat 8'de 60 kez çalışır. Düzeltme: `0 8 * * *`.\n- **Göreli yol kullanmak.** Elle çalışır, zamanlayıcıda bozulur. Düzeltme: `$HOME` ile tam yol.\n- **Çıktıyı kaybetmek.** Düzeltme: Satır sonuna `>> $HOME/gorev.log 2>&1` ekle.\n- **Betiğe parola yazmak.** Düzeltme: 600 izinli ayrı bir dosyadan oku ve betiği başkasının yazamayacağı yerde tut.\n- **Termux:API uygulamasını kurmadan komutu denemek.** Paket ve uygulama ayrı ayrı gerekir.",Özet:"- Cron sırası: dakika, saat, ayın günü, ay, haftanın günü.\n- `cronie` kesin saat ister ve `crond` süreci çalışmalıdır; `sv-enable crond` onu açar.\n- `termux-job-scheduler` esnek zamanlıdır, koşul alır, en kısa aralığı 15 dakikadır.\n- Görev betiği tam yol kullanır, günlük tutar, tekrar çalışınca bozulmaz.\n- Gereksiz işi kaldır; `crontab -r` komutundan önce yedek al."},y={id:e,baslik:t,sure:40,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};