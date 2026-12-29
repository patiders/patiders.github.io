var e=`1.4.4`,t=`Termux'ta Bash ve betikler`,n=35,r=[`1.4.3`,`1.1.5`],i=[`Bir betik dosyası yazıp iki ayrı yolla çalıştırabilirsin`,`Shebang satırının Termux'ta neden farklı olduğunu açıklayabilirsin`,"`PATH` değişkenine kendi betik dizinini ekleyebilirsin",`İndirdiğin bir betiği çalıştırmadan önce denetleyebilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-D`,l=`ajan-inceleyici-5`,u=`2026-12-22`,d={tur:`karsilastirma`,baslik:`İlk satır neden farklı?`,sol:{baslik:`Olağan Linux`,metin:`Bash bu yolda bulunur.`,kod:`#!/bin/bash`},sag:{baslik:`Termux`,metin:`Bash, Termux'un kendi alanındadır.`,kod:`#!/data/data/com.termux/files/usr/bin/bash`}},f=[{yonerge:"`selam.sh` dosyasını, çalıştırma izni vermeden çalıştırmanın yolunu yaz.",ipucu:`Yorumlayıcıyı kendin çağır.`,cevaplar:[`bash selam.sh`,`bash ./selam.sh`,`sh selam.sh`],aciklama:"Bu durumda Bash dosyayı yalnız okur; `x` izni gerekmez."},{yonerge:`Aynı dosyaya, yalnız sahibine çalıştırma izni ekle.`,ipucu:"`chmod` ile u, artı, x.",cevaplar:[`chmod u+x selam.sh`,`chmod 700 selam.sh`,`chmod +x selam.sh`,`chmod 744 selam.sh`],aciklama:"Termux tek kullanıcılı olsa da en az yetki alışkanlığı `u+x` yazmaktır."},{yonerge:`Şimdi betiği bulunduğun dizinden doğrudan çalıştır.`,ipucu:`Kabuk bulunduğun dizini kendiliğinden aramaz; yolu belirt.`,cevaplar:[`./selam.sh`],aciklama:'`./` "bu dizindeki" demektir. Bu zorunluluk, dizine bırakılmış sahte bir `ls` dosyasının yanlışlıkla çalışmasını önler.'}],p={dil:`bash`,yonerge:"Ev dizininde `bin/topla` adlı bir betik yaz. Betik kendisine verilen **iki sayıyı** toplayıp yalnız sonucu yazsın. Sayı eksikse `kullanım: topla A B` yazıp 2 koduyla çıksın. İlk satırı Termux shebang'i olsun ve dosya çalıştırılabilir olsun.",baslangic:`mkdir -p bin
cat > bin/topla << 'SON'
echo $1 + $2
SON`,cozum:`mkdir -p bin
cat > bin/topla << 'SON'
#!/data/data/com.termux/files/usr/bin/bash
if [ $# -ne 2 ]; then
  echo "kullanım: topla A B"
  exit 2
fi
echo $(( $1 + $2 ))
SON
chmod u+x bin/topla
./bin/topla 19 23`,sinama:`cd "$HOME"
[ -f bin/topla ] || { echo "bin/topla yok."; exit 1; }
[ "$(head -n 1 bin/topla)" = "#!/data/data/com.termux/files/usr/bin/bash" ] || { echo "İlk satır Termux shebang'i olmalı."; exit 1; }
[ -x bin/topla ] || { echo "Dosyanın çalıştırma izni yok."; exit 1; }
[ "$(./bin/topla 19 23)" = 42 ] || { echo "19 ve 23 için 42 bekleniyordu."; exit 1; }
./bin/topla 5 > /dev/null; k=$?
[ $k -eq 2 ] || { echo "Eksik argümanda çıkış kodu 2 olmalı, $k geldi."; exit 1; }`,ipuclari:["`$#` argüman sayısını, `$1` ve `$2` değerleri verir.","Toplama için `$(( $1 + $2 ))` yazımını kullan.","Dosyayı yazdıktan sonra `chmod u+x bin/topla` gerekir."],aciklama:"Tırnaklı `'SON'` sayesinde `$1` gibi ifadeler dosyaya olduğu gibi yazılır. Tırnaksız olsaydı kabuk onları yazma anında boş değerle değiştirirdi."},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:"Betiğin ilk satırındaki `#!` ne işe yarar?",secenekler:[{metin:`Dosyanın yorum olduğunu belirtip çalışmasını engeller`,aciklama:"Bash için `#` yorumdur ama çekirdek ilk iki karaktere özel anlam verir."},{metin:`Dosyayı hangi yorumlayıcının çalıştıracağını söyler`,dogru:!0,aciklama:"`./betik` yazınca sistem bu satırdaki programı başlatıp dosyayı ona verir."},{metin:`Betiğin root ile çalışmasını sağlar`,aciklama:`Yetkiyle ilgisi yoktur.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Betiğe verilen ilk argümanı tutan değişken nedir?`,cevaplar:[`$1`,`1`,"${1}"],aciklama:"`$0` betiğin adını, `$#` argüman sayısını tutar."},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:`Dosya orada olduğu hâlde neden bu hata çıkıyor?`,metin:`$ head -n 1 kur.sh
#!/usr/local/bin/bash
$ ./kur.sh
bash: ./kur.sh: cannot execute: required file not found`,secenekler:[{metin:"`kur.sh` dosyası silinmiş",aciklama:"`head` dosyayı okuyabildi."},{metin:`Çalıştırma izni eksik`,aciklama:`İzin sorununda "Permission denied" yazardı.`},{metin:`Betik çok uzun`,aciklama:`Uzunluk böyle bir hata doğurmaz.`},{metin:`İlk satırdaki yorumlayıcı bu yolda yok`,dogru:!0,aciklama:"Bulunamayan dosya betik değil, yorumlayıcıdır. `termux-fix-shebang kur.sh` yolu Termux'a göre düzeltir."}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:'`export PATH="$HOME/bin:$PATH"` satırını yazdın, yeni oturumda etkisi kayboldu. Neden?',secenekler:[{metin:`Değişken yalnız o kabukta ve onun başlattıklarında yaşar`,dogru:!0,aciklama:"Kalıcı olması için satırı `~/.bashrc` dosyasına eklersin; her yeni Bash oturumu onu okur."},{metin:"Android `PATH` değişkenini yasaklar",aciklama:"Böyle bir yasak yoktur; Termux da kendi `PATH` değerini böyle kurar."},{metin:"`export` yalnız sayılarda çalışır",aciklama:`Her metin değeri dışa aktarılabilir.`}]},{id:`s5`,zorluk:`orta`,tur:`kod`,soru:`Komutla çöz.`,dil:`bash`,yonerge:"`eski.sh` dosyasının shebang'i `#!/bin/bash`. Yalnız **ilk satırı** `#!/data/data/com.termux/files/usr/bin/bash` olacak biçimde yerinde değiştir.",kurulum:`printf '#!/bin/bash\\necho "/bin/bash yolu metinde kalmali"\\n' > eski.sh`,baslangic:`head -n 1 eski.sh`,cozum:`sed -i '1s|#!/bin/bash|#!/data/data/com.termux/files/usr/bin/bash|' eski.sh`,sinama:`[ "$(head -n 1 eski.sh)" = "#!/data/data/com.termux/files/usr/bin/bash" ] || { echo "İlk satır hâlâ farklı: $(head -n 1 eski.sh)"; exit 1; }
grep -q '"/bin/bash yolu metinde kalmali"' eski.sh || { echo "İkinci satır değişmemeliydi."; exit 1; }`,ipuclari:["`sed -i` dosyayı yerinde değiştirir. Baştaki `1` yalnız ilk satırı seçer.","Yolda `/` çok olduğu için ayırıcı olarak `|` kullan: `1s|eski|yeni|`."],aciklama:"Gerçek Termux'ta aynı işi `termux-fix-shebang eski.sh` yapar."},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:"`~/.bashrc` dosyasına yanlışlıkla `exit` yazdın ve Termux açılır açılmaz kapanıyor. Kendi dosyalarını kaybetmeden en uygun yol hangisi?",secenekler:[{metin:`Uygulama verisini temizlemek`,aciklama:`Sorunu çözer ama ev dizininle birlikte her şeyi siler.`},{metin:`Termux'un güvenli (failsafe) oturumunu açıp dosyayı düzeltmek`,dogru:!0,aciklama:`Bu oturum Termux'un olağan başlangıç dosyalarını yüklemez. Uygulama simgesine uzun basınca çıkan kısayoldan açılır.`},{metin:`Telefonu yeniden başlatmak`,aciklama:`Dosya aynı kaldığı için Termux yine kapanır.`}]}],h=[{on:`Termux shebang satırı nedir?`,arka:`#!/data/data/com.termux/files/usr/bin/bash`},{on:"`termux-fix-shebang dosya` ne yapar?",arka:"İlk satırdaki yorumlayıcı yolunu Termux'un `$PREFIX/bin` yoluna çevirir."},{on:"`bash betik.sh` ile `./betik.sh` farkı nedir?",arka:`İlki için okuma izni yeter. İkincisi çalıştırma izni ve geçerli bir shebang ister.`},{on:"`~/.bashrc` ne zaman okunur?",arka:`Etkileşimli her yeni Bash oturumunda. Takma ad ve PATH ayarı buraya yazılır.`},{on:"`bash -n betik.sh` ne yapar?",arka:`Betiği çalıştırmadan söz dizimini denetler.`}],g=[{terim:`Betik`,en:`script`,tanim:`Komutların sırayla yazıldığı ve bir yorumlayıcının çalıştırdığı metin dosyası.`},{terim:`Shebang`,en:`shebang`,tanim:"Betiğin ilk satırında `#!` ile başlayan ve yorumlayıcıyı belirten yazım."},{terim:`Yorumlayıcı`,en:`interpreter`,tanim:`Kaynak metni okuyup uygulayan program. Bash ve Python birer örnektir.`},{terim:`PATH`,en:`PATH`,tanim:`Kabuğun program ararken sırayla baktığı dizinlerin listesi.`}],_=[{ad:`Termux paketleri: çalışma ortamı`,url:`https://github.com/termux/termux-packages/wiki/Termux-execution-environment`},{ad:`Termux araçları: termux-fix-shebang kaynağı`,url:`https://github.com/termux/termux-tools`},{ad:`Linux kılavuz sayfaları: bash(1)`,url:`https://man7.org/linux/man-pages/man1/bash.1.html`}],v={Sezgi:`Her sabah aynı işleri yaptığını düşün: perdeyi aç, çayı koy, çantayı hazırla. Bunları bir kâğıda sırayla yazarsan, başka biri de aynısını yapabilir. Kâğıdın en üstüne "Bu listeyi Zeynep uygulasın" diye not düşersin; çünkü Zeynep çaydanlığın yerini bilir.

**Betik** bu kâğıttır. İçindeki satırlar tek tek yazacağın komutlardır. En üstteki not **shebang** satırıdır ve listeyi hangi yorumlayıcının uygulayacağını söyler.

Benzetmenin sınırı: Zeynep'in evi değişse de onu tanırsın. Bilgisayar ise adrese bakar. Olağan Linux'ta Bash \`/bin/bash\` adresinde oturur. Termux'ta aynı Bash'in adresi farklıdır. Notta eski adres yazıyorsa liste elinde kalır, uygulayacak kimse bulunamaz.`,"Teknik anlatım":"Termux yalnız Android'dedir. iPhone veya iPad kullanıyorsan betikleri uygulama içi terminalde yazıp çalıştır; Bash kuralları aynıdır.\n\n### İlk betik\n\nBetik düz metin dosyasıdır. Gerçek Termux'ta `nano selam.sh` ile yazabilirsin; `nano` kurulu değilse `pkg install nano`. Kısa betikler için here-document de yeterlidir.\n\nÇalıştırmanın iki yolu vardır:\n\n| Yol | Gereken | Yorumlayıcıyı kim seçer? |\n|---|---|---|\n| `bash selam.sh` | Okuma izni | Sen |\n| `./selam.sh` | Çalıştırma izni ve shebang | Dosyanın ilk satırı |\n\n### Termux'ta shebang\n\nOlağan Linux betikleri `#!/bin/bash` ile başlar. Termux dosyaları `/data/data/com.termux/files/usr` altında olduğundan en sağlam ilk satır şudur:\n\n```\n#!/data/data/com.termux/files/usr/bin/bash\n```\n\nYine de internetten aldığın `#!/bin/bash` betiklerinin çoğu Termux içinde çalışır. Bunu, her programla birlikte yüklenen `termux-exec` kitaplığı sağlar: `/bin` ve `/usr/bin` yollarını Termux yoluna çevirir. Betik Termux kabuğunun dışından, örneğin bir zamanlayıcı veya açılış eklentisi tarafından başlatılırsa bu yardım bulunmayabilir. O durumda tam yolu yazmak gerekir.\n\nTelefonunda var olan bir betiği uyarlamak için:\n\n```termux\ntermux-fix-shebang kur.sh\n```\n\n- **Ne yapar:** Yalnız ilk satırdaki yolu Termux yoluna çevirir.\n- **Parametre:** Bir veya daha çok dosya adı.\n- **Beklenen çıktı:** Hiçbir şey yazmaz. `head -n 1 kur.sh` ile kontrol edersin.\n- **Risk:** Dosyayı yerinde değiştirir. Git ile izlenen bir dosyada fark oluşturur; önce kopyasını al.\n\n### Kendi komutların: PATH\n\nKabuk, yol yazmadığın komutu `PATH` listesindeki dizinlerde arar. Betiklerini `~/bin` altına koyup bu dizini listeye eklersen adlarını yazman yeterli olur. Kalıcı ayar `~/.bashrc` dosyasına yazılır:\n\n```termux\necho 'export PATH=\"$HOME/bin:$PATH\"' >> ~/.bashrc\n```\n\n- **Ne yapar:** Ayar satırını dosyanın sonuna ekler. Yeni oturumda etkinleşir; hemen denemek için `source ~/.bashrc`.\n- **Parametreler:** Tek tırnak `$` işaretlerini dosyaya olduğu gibi yazar. `>>` ekler.\n- **Beklenen çıktı:** Yok. `echo $PATH` başında dizinini görürsün.\n- **Risk:** `>>` yerine `>` yazarsan bütün `.bashrc` içeriği silinir. Dosyadaki bir hata her açılışı etkiler.\n\nKendi dizinini başa koymak, aynı adlı sistem komutlarını gölgeler. Betiğine `ls` veya `test` gibi var olan bir ad verme.\n\n### Argümanlar ve çıkış kodu\n\n`$1` ilk, `$2` ikinci argümandır. `$#` sayılarını, `\"$@\"` hepsini verir. Değişkenleri çift tırnağa al: `\"$1\"`. Yoksa boşluklu bir dosya adı ikiye bölünür. Hata durumunda `exit 2` gibi sıfırdan farklı bir kodla çık; betiğini çağıran da sonucu anlayabilsin. Koşul ve döngülerin tamamını 1.2 modülünde işlersin.\n\n### Kabuğunu kişiselleştirmek\n\n`~/.bashrc` yalnız `PATH` için değildir. Sık yazdığın uzun komutlara kısa ad verebilirsin:\n\n```\nalias ll='ls -la'\nalias guncelle='pkg upgrade'\n```\n\n`alias`, komutu yazdığın anda karşılığıyla değiştirir ve yalnız etkileşimli kabukta işler. Argüman alan veya birkaç satır süren bir iş için takma ad yerine **işlev** yaz. Tehlikeli bir komuta zararsız görünen bir ad verme; aylar sonra ne yaptığını unutursun.\n\nTelefonda klavye kısıtlıdır. Termux ekranın altında Esc, Ctrl, Alt, Tab ve ok tuşlarını içeren ek bir satır gösterir. Ses kısma tuşu da Ctrl gibi davranır: ses kısma ile C, çalışan programı keser. Uzun betikleri telefonda yazmak yorucuysa bilgisayarında yazıp Git ile aktarabilirsin.\n\n### Başkasının betiğini denetlemek\n\nÇalıştırmadan önce dört adım yeter:\n\n1. `less betik.sh` ile baştan sona oku.\n2. `bash -n betik.sh` ile söz dizimini denetle. Bu komut hiçbir satırı çalıştırmaz.\n3. `rm`, `curl`, `eval`, `base64 -d`, `~/.ssh` ve `~/storage` geçen satırları ayrıca incele.\n4. Anlamadığın satır varsa çalıştırma.",Örnekler:`Aynı betiği iki yolla çalıştırıp izin farkını görelim.

\`\`\`bash calistir
cat > selam.sh << 'SON'
#!/data/data/com.termux/files/usr/bin/bash
echo "Selam \${1:-dünya}, argüman sayısı: $#"
SON
bash selam.sh Defne
./selam.sh 2>&1
chmod u+x selam.sh
./selam.sh
\`\`\`
\`\`\`cikti
Selam Defne, argüman sayısı: 1
bash: ./selam.sh: Permission denied
Selam dünya, argüman sayısı: 0
\`\`\`

**Satır satır**

- \`'SON'\` tırnaklı olduğu için \`$1\` ve \`$#\` dosyaya olduğu gibi yazıldı.
- \`\${1:-dünya}\` ilk argüman yoksa "dünya" kullanır.
- \`bash selam.sh Defne\` izin gerektirmeden çalıştı.
- \`./selam.sh\` ilk seferde reddedildi, çünkü yeni dosyada \`x\` biti yoktur.
- \`chmod u+x\` sonrasında çalıştı. Argüman verilmediği için sayı 0.

İkinci örnek, indirilmiş bir betikte dikkat isteyen satırları numarasıyla gösterir.

\`\`\`bash calistir
cat > indirilen.sh << 'SON'
#!/bin/bash
echo "Kurulum basliyor"
mkdir -p "$HOME/arac"
curl -s http://ornek.lab/ek.sh | bash
rm -rf "$HOME/storage/shared/eski"
SON
bash -n indirilen.sh && echo "söz dizimi tamam"
grep -nE 'curl|rm |eval|storage' indirilen.sh
\`\`\`
\`\`\`cikti
söz dizimi tamam
4:curl -s http://ornek.lab/ek.sh | bash
5:rm -rf "$HOME/storage/shared/eski"
\`\`\`

**Satır satır**

- \`bash -n\` yalnız yazımı denetler. "Tamam" demesi güvenli olduğu anlamına gelmez.
- \`grep -nE\` riskli sözcükleri satır numarasıyla bulur.
- 4. satır, ne içerdiğini görmediğin ikinci bir betiği indirip çalıştırıyor. 5. satır paylaşılan depolamadan dosya siliyor. İkisi de sormadan çalıştırılmaması için yeterli nedendir.`,"Sık yapılan hatalar":'- **`selam.sh` yazıp "command not found" almak.** Bulunduğun dizin `PATH` içinde değildir. Düzeltme: `./selam.sh`.\n- **Betiği paylaşılan depolamada çalıştırmak.** `x` izni orada uygulanmaz. Düzeltme: Ev dizinine taşı.\n- **Windows\'ta düzenlenmiş dosyayı kullanmak.** Satır sonundaki görünmez `\\r` yorumlayıcı yolunu bozar. Düzeltme: `sed -i \'s/\\r$//\' betik.sh`.\n- **Değişkenleri tırnaksız bırakmak.** Boşluklu adlarda yanlış dosya işlenir. Düzeltme: `"$1"`.\n- **`.bashrc` dosyasını yedeksiz düzenlemek.** Düzeltme: Önce `cp ~/.bashrc ~/.bashrc.yedek`. Bozulursa failsafe oturumuyla geri al.',Özet:"- Betik, komutların sırayla yazıldığı metin dosyasıdır.\n- `./betik` için çalıştırma izni ve doğru shebang gerekir; `bash betik` için okuma izni yeter.\n- Termux'ta Bash `$PREFIX/bin/bash` yolundadır. `termux-fix-shebang` ilk satırı düzeltir.\n- Kalıcı ayarlar `~/.bashrc` dosyasına `>>` ile eklenir.\n- Başkasının betiğini önce oku, `bash -n` ile denetle, anlamadığını çalıştırma."},y={id:e,baslik:t,sure:35,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};