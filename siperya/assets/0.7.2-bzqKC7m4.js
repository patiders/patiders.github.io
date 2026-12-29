var e=`0.7.2`,t=`Not alma ve bilgi haritası`,n=35,r=[`0.7.1`],i=[`Bir konuyu kendi sözcüklerinle kısa ve aranabilir nota dönüştürebilirsin`,`Notunu soru ve cevap biçiminde yazıp kendini sınamak için kullanabilirsin`,`Kavramları adlandırılmış oklarla bağlayan bir bilgi haritası çizebilirsin`,`mkdir, echo, cat ve grep ile küçük bir not düzeni kurabilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-C`,l=`ajan-inceleyici-2`,u=`2026-12-22`,d={tur:`akis`,baslik:`Dersten haritaya`,adimlar:[{baslik:`Dinle veya oku`,metin:`Bir bölümü bitirmeden yazmaya başlama.`},{baslik:`Kapat ve yaz`,metin:`Bakmadan, kendi sözcüklerinle iki üç cümle.`},{baslik:`Soru üret`,metin:`Her ana fikir için tek noktalı bir soru.`,kod:`soru: Kapsam neyi belirler?`},{baslik:`Bağla`,metin:`Kavramlar arasına ok çiz ve okun üstüne ilişkiyi yaz.`,kod:`yetki -> gerektirir -> kapsam`},{baslik:`Geri dön`,metin:`Ertesi gün yalnız soruları gör ve cevapla.`}]},f=[{yonerge:`Dersten şu cümle kaldı: "Kapsam, izinli sistemleri, işleri ve süreyi belirler." Bunu soruya çevir. Boşluğu doldur: "____ neyi belirler?"`,ipucu:`Cümlede tanımlanan sözcüğü bul.`,cevaplar:[`kapsam`],aciklama:`Soruda kavram, cevapta tanım kalır. İstersen tersini de yaz; iki yön ayrı ayrı çalışılır.`},{yonerge:"Haritada `yetki` ile `kapsam` arasında adsız bir çizgi var. Bu çizgide ne eksik?",ipucu:`İki kavramın nasıl bağlandığını okuyan kişi nereden anlayacak?`,cevaplar:[`ilişki`,`ilişkinin adı`,`etiket`,`ilişki adı`,`ad`,`yazı`,`bağlantı adı`,`isim`,`eylem`,`ilişki sözcüğü`,`ilişkinin türü`],aciklama:`Adsız çizgi yalnız "bir ilgisi var" der. "gerektirir" veya "sınırlar" yazınca çizgi bir cümleye dönüşür.`},{yonerge:"`notlar` adında bir klasör oluşturan komutu yaz.",ipucu:`"make directory" sözcüklerinin kısaltması.`,cevaplar:[`mkdir notlar`,`mkdir notlar/`,`mkdir ./notlar`,`mkdir -p notlar`],aciklama:"`mkdir` klasör oluşturur. Başarılı olunca ekrana bir şey yazmaz."},{yonerge:'Var olan `ag.txt` notunun **sonuna** satır eklemek istiyorsun. `echo "soru: ..." ____ ag.txt` komutunda boşluğa hangi işaret gelir?',ipucu:`Tek işaret dosyayı baştan yazar.`,cevaplar:[`>>`],aciklama:"`>>` ekler, `>` siler ve baştan yazar. Not dosyasında ikisini karıştırmak eski notlarını kaybettirir."}],p={lab:`calisma-plani`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Aşağıdaki notlardan hangisi bir hafta sonra en çok işine yarar?`,secenekler:[{metin:`"Bugün izinleri gördük, önemliydi."`,aciklama:`Konunun adı var ama içinde öğrenebileceğin bir bilgi yok.`},{metin:`Ders metninin baştan sona, hiçbir cümlesi atlanmadan yazılmış kopyası`,aciklama:`Aradığını bulmak zorlaşır ve ne anladığını göstermez.`},{metin:`"soru: 640 izni kime ne verir?" ve kısa cevabı`,dogru:!0,aciklama:`Hem aranabilir hem de cevabı kapatıp kendini sınayabilirsin.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:"Not klasöründeki bütün dosyalarda yalnız soru satırlarını göstermek için hangi komutu kullanırsın? `____ -r soru: notlar`",cevaplar:[`grep`],aciklama:"`grep` satır arar. `-r` klasörün içindeki bütün dosyalara bakmasını söyler."},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:`Notu elle mi, bilgisayarda mı almalısın? 2021'de yayımlanan yineleme çalışması bu konuda ne buldu?`,secenekler:[{metin:`Klavye kullananlar açık farkla kazandı`,aciklama:`Böyle bir fark bulunmadı.`},{metin:`Hemen yapılan sınavda anlamlı fark yoktu`,dogru:!0,aciklama:`Klavyeyle yazanlar daha çok sözcük yazdı ama sınav sonucu belirgin biçimde ayrılmadı. Sana uyan aracı seçebilirsin.`},{metin:`Elle yazmak her durumda üstündür`,aciklama:`İlk çalışma bazı sorularda böyle bir fark bildirmişti; doğrudan yineleme bunu desteklemedi.`}]},{id:`s4`,zorluk:`orta`,tur:`hata`,soru:`Deniz notunu ekledikten sonra eski satırların kaybolduğunu gördü. Neden?`,metin:`$ echo "soru: ls ne yapar?" > komutlar.txt
$ echo "cevap: listeler" >> komutlar.txt
$ echo "soru: cd ne yapar?" > komutlar.txt
$ cat komutlar.txt
soru: cd ne yapar?`,secenekler:[{metin:"`cat` yalnız son satırı gösterir",aciklama:"`cat` dosyanın tamamını gösterir; dosyada gerçekten tek satır kalmış."},{metin:`Bir dosyada tek soru bulunabilir`,aciklama:`Böyle bir sınır yok.`},{metin:"Üçüncü komutta `>>` yerine `>` yazdı",dogru:!0,aciklama:"Tek `>` dosyayı boşaltıp baştan yazar. Eklemek için `>>` gerekir."},{metin:`Dosyayı kaydetmeyi unuttu`,aciklama:"`echo` ile yönlendirilen metin hemen yazılır; ayrı bir kaydetme adımı yoktur."}]},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:`Bilgi haritasında iki kavram arasına en yararlı bağlantı yazısı hangisidir?`,secenekler:[{metin:`engeller`,dogru:!0,aciklama:`"Güvenlik duvarı -> engeller -> izinsiz bağlantı" gibi okununca anlamlı bir cümle olur.`},{metin:`bir şekilde ilgili`,aciklama:`Her şey bir şeyle ilgilidir; ilişkinin türünü söylemez.`},{metin:`ve`,aciklama:`Yan yana koyar ama nasıl bağlandıklarını anlatmaz.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`Karpicke ve Blunt (2011) çalışmasında hatırlama grubu ortalama %67, metne bakarak kavram haritası çizen grup %45 aldı. Bundan nasıl bir çalışma kararı çıkar?`,secenekler:[{metin:`Harita çizmek zararlıdır, tamamen bırakmalısın`,aciklama:`Çalışma haritayı zararlı bulmadı; yalnız kısa bir metinle yapılan deneyde hatırlamanın gerisinde kaldığını gösterdi.`},{metin:`Haritayı kaynağa bakmadan, aklından çizmek`,dogru:!0,aciklama:`Böylece haritanın düzenini, hatırlama çabasıyla birleştirirsin. Sonra kaynağı açıp eksikleri tamamla.`},{metin:`Haritayı daha renkli ve ayrıntılı çizmek`,aciklama:`Süsleme, bilgiyi geri çağırma çabasının yerini tutmaz.`}]}],h=[{on:`İyi bir notun üç özelliği nedir?`,arka:`Kısa, kendi sözcüklerinle yazılmış ve sonradan aranabilir.`},{on:`Bilgi haritasında okun üstüne ne yazılır?`,arka:`İki kavramın ilişkisi: gerektirir, engeller, parçasıdır, örneğidir gibi bir eylem.`},{on:"`>` ile `>>` arasındaki fark nedir?",arka:"`>` dosyayı baştan yazar, `>>` sonuna ekler."},{on:`Haritayı daha yararlı çizmenin yolu nedir?`,arka:`Önce kaynağa bakmadan aklından çizmek, sonra kaynağı açıp eksikleri başka renkle tamamlamak.`},{on:`Bir klasördeki bütün notlarda sözcük nasıl aranır?`,arka:"`grep -r sözcük klasör`"}],g=[{terim:`Bilgi haritası (kavram haritası)`,en:`concept map`,tanim:`Kavramları kutularla, aralarındaki ilişkileri adlandırılmış oklarla gösteren çizim.`},{terim:`Not dizini`,en:`notes directory`,tanim:`Notların konulara göre ayrı dosyalarda tutulduğu klasör.`},{terim:`Yineleme çalışması`,en:`replication study`,tanim:`Önceki bir araştırmanın sonucunu sınamak için aynı yöntemi yeniden uygulayan çalışma.`}],_=[{ad:`Nesbit ve Adesope (2006): Kavram ve bilgi haritalarıyla öğrenme, meta-analiz`,url:`https://www.sfu.ca/~jcnesbit/research/nesbitadesope2006.htm`},{ad:`What Works Clearinghouse: Karpicke ve Blunt (2011) çalışmasının incelemesi`,url:`https://ies.ed.gov/ncee/wwc/Docs/QuickReview/rp_062811.pdf`},{ad:`Psikoloji Bilimi Derneği (APS): Elle ve klavyeyle not alma yineleme çalışması`,url:`https://www.psychologicalscience.org/observer/writing-notes`},{ad:`Linux kılavuz sayfaları: mkdir(1)`,url:`https://man7.org/linux/man-pages/man1/mkdir.1.html`}],v={Sezgi:`Bir mutfak dolabı düşün. Baharatları poşetleriyle üst üste atarsan hepsi oradadır ama kimyonu bulmak için dolabı boşaltman gerekir. Aynı baharatları küçük kavanozlara koyup üstlerine ad yazarsan elin doğrudan aradığına gider.

Not almak da böyledir. Her şeyi yazmak, poşetleri dolaba atmaktır. İyi not ise küçük, etiketli kavanozlardır: tek konu, kısa anlatım, aranabilir ad. Bilgi haritası da dolabın kapağına astığın krokidir; hangi kavanozun hangisiyle birlikte kullanıldığını gösterir.

Benzetmenin sınırı: Kavanoza koyduğun baharat orada durur. Deftere yazdığın bilgi ise aklına kendiliğinden geçmez. Not, hatırlama çalışmasının yerini tutmaz; ona malzeme hazırlar.`,"Teknik anlatım":`### Notun işi ne

Bir not iki işe yarar. Birincisi, sonradan **bulmaktır**: "O komut neydi?" İkincisi, **düşünmektir**: Yazmak için konuyu kendi sözcüklerine çevirmen gerekir ve anlamadığın yer hemen ortaya çıkar. Metni olduğu gibi kopyaladığında ikinci işi kaçırırsın.

Şu düzen çoğu konu için yeterlidir:

1. Bir bölümü oku. Okurken yalnız anlamadığın yeri işaretle.
2. Sayfayı kapat. İki üç cümleyle ne anlattığını yaz.
3. Sayfayı aç, eksik veya yanlış olanı düzelt.
4. Ana fikirleri \`soru:\` ve \`cevap:\` satırlarına çevir.
5. Kaynağı ve tarihi yaz. İleride "Bunu nereden okumuştum?" diye aramazsın.

### Elle mi, klavyeyle mi

2014'te yayımlanan ünlü bir çalışma elle not almayı öne çıkarmıştı. Urry ve arkadaşları aynı deneyi 145 öğrenciyle yineledi ve 2021'de yayımladı. Klavye kullananlar daha çok sözcük yazdı ve konuşmacının cümlelerini daha çok aynen geçirdi. Hemen ardından yapılan sınavda ise istatistiksel olarak anlamlı bir fark bulunmadı.

Bu çalışmada öğrenciler notlarına dönüp çalışmadı; günler sonrası için sonuç farklı olabilir. Şimdilik çıkarılacak ders sadedir: Aracı değil, notu ne yaptığını düşün. Teknik konularda dosyaya yazmanın ek bir kazancı var: komutla arayabilirsin.

### Bilgi haritası

**Bilgi haritası** kavramları kutuya, ilişkileri oka koyar. Okun üstünde mutlaka bir sözcük bulunur ve üçü birlikte bir cümle gibi okunur:

\`\`\`
yetki   -> gerektirir -> kapsam
kapsam  -> sınırlar   -> sistem
kapsam  -> sınırlar   -> süre
\`\`\`

Harita çizerken şu sırayı izle:

1. Konudan 5-8 kavram seç. Daha fazlası ilk deneme için kalabalıktır.
2. En genel olanı üste koy.
3. İki kavram arasına ok çiz ve üstüne bir eylem yaz.
4. Her oku sesli oku. Cümle anlamsızsa ilişkiyi yeniden düşün.
5. Ok çizemediğin kavramı işaretle. Orası, henüz anlamadığın yerdir.

Nesbit ve Adesope 2006'da kavram haritalarıyla yapılan 55 çalışmayı birlikte inceledi. Haritalar çeşitli koşullarda bilgiyi hatırlamaya yardım ediyordu, ama etkinin büyüklüğü haritanın nasıl kullanıldığına ve neyle karşılaştırıldığına göre küçükten büyüğe değişiyordu.

Karpicke ve Blunt'ın 2011 deneyi ise bir uyarı ekler. Bir hafta sonraki sınavda, metni okuyup hatırladığını yazan grup ortalama %67, metinden harita çıkaran grup %45 aldı. What Works Clearinghouse bu iki gruba eşit çalışma süresi verildiğini belirtiyor. Sonuç "harita çizme" değildir. Haritayı metne bakarak çizersen kopyalamaya yaklaşır. **Önce aklından çiz**, sonra kaynağı aç ve eksikleri başka renkle ekle. Bu öneri iki bulgudan çıkardığımız bir sonuçtur; andığımız çalışma aklından harita çizmeyi ayrıca sınamadı.

### Notları bilgisayarda düzenlemek

Laboratuvarda küçük bir not düzeni kuracaksın. Beş komut yeter:

- \`mkdir notlar\` adı \`notlar\` olan bir klasör oluşturur.
- \`cd notlar\` o klasörün içine girer.
- \`echo "metin" > ag.txt\` metni dosyaya yazar. Dosya varsa **eski içeriğini siler**.
- \`echo "metin" >> ag.txt\` metni dosyanın sonuna ekler.
- \`cat ag.txt\` dosyayı gösterir, \`grep soru: ag.txt\` yalnız soru satırlarını gösterir.

Dosya adlarında boşluk ve Türkçe karakter kullanmamak ileride komut yazmanı kolaylaştırır: \`ag-temelleri.txt\` gibi. Her konuya ayrı dosya aç. Notlara parola veya başkasının kişisel bilgisini yazma.

Bu komutların bir riski var: Kendi bilgisayarında tek \`>\` ile yazdığında dosyanın eski içeriği geri gelmez. Laboratuvardaki sanal bilgisayarda ise rahatça deneyebilirsin.`,Örnekler:`Soru-cevap biçiminde bir not oluşturup yalnız soruları gösterelim.

\`\`\`bash calistir
mkdir notlar
echo "soru: Kapsam neyi belirler?" > notlar/yetki.txt
echo "cevap: İzinli sistem, iş ve süreyi" >> notlar/yetki.txt
echo "soru: Süresi dolan yetki geçerli mi?" >> notlar/yetki.txt
echo "cevap: Hayır, yazılı uzatma gerekir" >> notlar/yetki.txt
grep soru: notlar/yetki.txt
\`\`\`
\`\`\`cikti
soru: Kapsam neyi belirler?
soru: Süresi dolan yetki geçerli mi?
\`\`\`

**Satır satır**

- \`mkdir notlar\` klasörü oluşturdu ve sessizce bitti. Sessizlik burada başarı demektir.
- İlk \`echo\` tek \`>\` kullandı, çünkü dosya henüz yoktu. Sonrakiler \`>>\` ile ekledi.
- \`notlar/yetki.txt\` yazımı "notlar klasöründeki yetki.txt" anlamına gelir.
- \`grep soru:\` cevap satırlarını göstermedi. Artık yanıtı ekrana bakmadan söyleyebilirsin. Kontrol için \`cat notlar/yetki.txt\` yazman yeter.

İkinci örnek, küçük bir bilgi haritasını cümle cümle okur ve en çok bağlanan kavramı bulur.

\`\`\`python calistir
harita = [
    ("yetki", "gerektirir", "kapsam"),
    ("kapsam", "sınırlar", "sistem"),
    ("kapsam", "sınırlar", "süre"),
]
sayac = 0
for kimden, iliski, kime in harita:
    print(kimden, iliski, kime)
    if kimden == "kapsam" or kime == "kapsam":
        sayac = sayac + 1
print("kapsam", sayac, "bağlantıda geçiyor")
\`\`\`
\`\`\`cikti
yetki gerektirir kapsam
kapsam sınırlar sistem
kapsam sınırlar süre
kapsam 3 bağlantıda geçiyor
\`\`\`

**Satır satır**

- \`harita\` listesindeki her satır üç parçadır: kavram, ilişki, kavram.
- \`for kimden, iliski, kime in harita:\` üç parçayı ayrı adlarla alır.
- \`if\` satırı, okun iki ucundan birinde "kapsam" varsa sayacı artırır.
- En çok bağlantısı olan kavram konunun merkezidir. Önce onu iyi öğrenmek geri kalanını kolaylaştırır.`,"Sık yapılan hatalar":"- **Her cümleyi yazmak.** Not, metnin kopyası olur ve bir daha açılmaz. Düzeltme: Bölüm bitmeden yazma, bitince kapatıp özetle.\n- **Çok güzel ama hiç kullanılmayan not.** Süslemek çalışmak gibi hissettirir. Düzeltme: Notun değerini, ondan çıkardığın soru sayısıyla ölç.\n- **Haritada adsız oklar bırakmak.** Bir hafta sonra ne demek istediğini hatırlamazsın. Düzeltme: Her oka bir eylem yaz.\n- **Ekleme yerine `>` kullanmak.** Dosya sıfırlanır. Düzeltme: Yeni dosyada `>`, var olan dosyada `>>` yaz ve ardından `cat` ile bak.",Özet:"- İyi not kısa, kendi sözcüklerinle ve aranabilirdir.\n- `soru:` ve `cevap:` satırları notu kendini sınama aracına çevirir.\n- Bilgi haritasında ok adsız kalmaz; kavram, ilişki, kavram birlikte bir cümle olur.\n- Haritayı önce aklından çiz, sonra kaynakla tamamla.\n- `mkdir` klasör açar, `>` baştan yazar, `>>` ekler, `grep` arar."},y={id:e,baslik:t,sure:35,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};