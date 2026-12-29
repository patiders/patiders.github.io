var e=`0.7.1`,t=`Aralıklı tekrar ve hatırlama pratiği`,n=30,r=[],i=[`Yeniden okumak ile hatırlamaya çalışmak arasındaki farkı açıklayabilirsin`,`Tekrarları günlere yayarak basit bir takvim çıkarabilirsin`,`Araştırma sonucunu abartmadan, sınırlarıyla birlikte yorumlayabilirsin`,`Bir konuyu kendini sınayabileceğin kısa sorulara çevirebilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-C`,l=`ajan-inceleyici-2`,u=`2026-12-22`,d={tur:`karsilastirma`,baslik:`Aynı süre, iki farklı dağılım`,sol:{baslik:`Tek oturum`,metin:`Dört tekrar aynı akşam yapılır. O gece bildiğini hissedersin, sonraki haftalara çok az şey kalabilir.`,kod:`Pzt: T T T T`},sag:{baslik:`Aralıklı`,metin:`Dört tekrar günlere yayılır. Her seferinde biraz unutmuş olursun ve hatırlamak için çaba harcarsın.`,kod:`Pzt: T  Sal: T  Per: T  Sonraki Pzt: T`}},f=[{yonerge:`Bugün 1 Mart ve yeni bir konu öğrendin. İlk tekrarı 1 gün sonraya koydun. Hangi güne denk gelir? Örnek yazım: 5 Mart`,ipucu:`Bugünün tarihine bir ekle.`,cevaplar:[`2 Mart`,`2`,`2 mart'a`,`02 Mart`],aciklama:`İlk tekrar yakındır, çünkü yeni bilgiyi henüz hatırlayabilirken yakalamak istersin.`},{yonerge:`İkinci tekrar, konuyu öğrendiğin 1 Mart'tan 3 gün sonra. Tarihi yaz.`,ipucu:`1 + 3`,cevaplar:[`4 Mart`,`4`,`04 Mart`],aciklama:`Aralık büyümeye başladı. Bu örnekte bütün günler öğrendiğin günden sayılıyor.`},{yonerge:"Üçüncü tekrar için notunu açtın. Önce ne yapmalısın: `oku` mu, `hatırla` mı?",ipucu:`Cevaba bakmadan önce zihnini çalıştır.`,cevaplar:[`hatırla`,`hatırlamak`,`hatırlamaya çalış`,`hatirla`],aciklama:`Önce kapağı kapalı tut ve bildiğini söyle. Sonra notla karşılaştır; eksik kalan yer, çalışacağın yerdir.`},{yonerge:`Bir soruyu üç tekrarda da kolayca bildin. Sonraki aralığı kısaltmalı mısın, uzatmalı mısın?`,ipucu:`Zamanını hatırlayamadıklarına ayırmak istersin.`,cevaplar:[`uzat`,`uzatmalı`,`uzatmalıyım`,`uzatırım`,`uzatmak`,`uzatmalısın`],aciklama:`Bildiğin soru seyrekleşir, bilemediğin sıklaşır. Uygulamadaki tekrar kartları da bu mantıkla çalışır.`}],p={dil:`python`,yonerge:"`tekrar_gunleri` işlevi, bir konuyu öğrendiğin günün sayısını alıyor ve tekrar edeceğin günleri liste olarak veriyor. Şu an yalnız 1 gün sonrasını yazıyor. Listeye 3, 7 ve 21 gün sonrasını da ekle. Yalnız `return` satırını değiştireceksin. Köşeli ayraç içindeki değerler virgülle ayrılır.",baslangic:`def tekrar_gunleri(gun):
    return [gun + 1]

print(tekrar_gunleri(1))`,cozum:`def tekrar_gunleri(gun):
    return [gun + 1, gun + 3, gun + 7, gun + 21]

print(tekrar_gunleri(1))`,sinama:`for g in [1, 10, 0]:
    beklenen = [g + 1, g + 3, g + 7, g + 21]
    gelen = tekrar_gunleri(g)
    assert gelen == beklenen, f"{g}. gün için {beklenen} bekleniyordu, {gelen} geldi."`,ipuclari:["`gun + 1` ifadesinin yanına virgül koy ve sıradaki günü aynı biçimde yaz.","Listede dört değer olacak: `gun + 1`, `gun + 3`, `gun + 7`, `gun + 21`.","`return [gun + 1, gun + 3, gun + 7, gun + 21]`"],aciklama:`1, 3, 7 ve 21 yalnız kolay hatırlanan bir başlangıçtır; araştırmalar herkes için geçerli tek bir sayı dizisi vermez. Bilgiyi ne kadar uzun süre hatırlamak istiyorsan aralıkları o kadar açabilirsin.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Hangisi hatırlama pratiğidir?`,secenekler:[{metin:`Konuyu ikinci kez dikkatle okumak`,aciklama:`Bu yeniden okumadır. Bilgi önünde durduğu için hatırlaman gerekmez.`},{metin:`Önemli cümlelerin altını çizmek`,aciklama:`Metni işaretlersin ama zihninden bir şey çağırmazsın.`},{metin:`Defteri kapatıp bildiğini kâğıda yazmak`,dogru:!0,aciklama:`Bilgiyi önünde olmadan geri çağırıyorsun. Pratiğin özü budur.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Tekrarları tek güne sıkıştırmak yerine günlere yaymaya ____ tekrar denir.`,cevaplar:[`aralıklı`,`aralikli`,`dağıtılmış`,`aralıklarla`],aciklama:`Araştırmalarda dağıtılmış çalışma (distributed practice) adıyla da geçer.`},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:`Roediger ve Karpicke'nin 2006 deneyinde sınanan grup ile yalnız çalışan grup arasında beş dakika sonra ne görüldü?`,secenekler:[{metin:`Yalnız çalışan grup daha çok hatırladı`,dogru:!0,aciklama:`Beş dakika sonra yüzde 81'e karşı 75'ti. Bir hafta sonra durum tersine döndü: 40'a karşı 61.`},{metin:`Sınanan grup daha çok hatırladı`,aciklama:`Bu, bir hafta sonraki sonuçtur. Kısa sürede tersi görüldü.`},{metin:`Hiçbir grup bir şey hatırlamadı`,aciklama:`İki grup da metnin büyük bölümünü hatırladı.`}]},{id:`s4`,zorluk:`orta`,tur:`log`,soru:`Aşağıdaki çalışma günlüğünde hangi konu bugün en çok ilgiyi hak ediyor?`,metin:`konu        son tekrar   sonuç
ikili sayı  dün          hatırladım
izinler     8 gün önce   hatırlayamadım
ls komutu   3 gün önce   hatırladım`,secenekler:[{metin:`ikili sayı`,aciklama:`Dün hatırladın. Bugün bakmak kolay gelir ama az şey kazandırır.`},{metin:`ls komutu`,aciklama:`Hatırladığın bir konu; aralığını biraz daha açabilirsin.`},{metin:`Üçü de eşit`,aciklama:`Zamanın sınırlıysa öncelik, hatırlayamadığın konuya gider.`},{metin:`izinler`,dogru:!0,aciklama:`Hem araya zaman girmiş hem de hatırlanamamış. Yeniden çalış ve kısa aralıkla başlat.`}]},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:`Tekrar sırasında cevabı hatırlayamadın. Bu ne anlama gelir?`,secenekler:[{metin:`Yöntem işe yaramıyor, okumaya dönmelisin`,aciklama:`Unutmak beklenen bir durumdur; yöntem zaten bunu ortaya çıkarmak için var.`},{metin:`Nereye çalışacağını öğrendin`,dogru:!0,aciklama:`Cevaba bak, nedenini anla ve soruyu yakın bir güne koy.`},{metin:`Konu sana göre değil`,aciklama:`Tek bir unutma yetenek hakkında bir şey söylemez.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`Bir yazıda "En iyi tekrar aralığı herkes için 1, 3, 7, 21 gündür, bilim kanıtladı" deniyor. En doğru itiraz hangisi?`,secenekler:[{metin:`Tekrarlar arasına gün koymak bugüne kadar hiçbir araştırmada işe yaramadı`,aciklama:`Tam tersi: Çok sayıda çalışmanın birlikte incelendiği derleme, aralıklı çalışmanın yararını gösteriyor.`},{metin:`Uygun aralık, bilgiyi ne kadar süre hatırlamak istediğine bağlıdır`,dogru:!0,aciklama:`2006 derlemesine göre en çok hatırlatan aralık, hedeflenen hatırlama süresi uzadıkça büyüyor. Tek dizi herkese uymaz.`},{metin:`Doğru dizi 2, 4, 8, 16'dır`,aciklama:`Bir sabit dizinin yerine başka bir sabit dizi koymak aynı hatayı yineler.`}]}],h=[{on:`Hatırlama pratiği nedir?`,arka:`Bilgiyi önünde durmadan zihninden geri çağırmaya çalışmak: soru çözmek, boş kâğıda yazmak, birine anlatmak.`},{on:`Aralıklı tekrar nedir?`,arka:`Aynı çalışma süresini tek oturum yerine günlere yaymak.`},{on:`Yeniden okumak neden yanıltır?`,arka:`Metin tanıdık geldiği için bildiğini sanırsın. Tanımak, metin yokken hatırlamak demek değildir.`},{on:`Hatırlayamadığın soruyla ne yaparsın?`,arka:`Cevaba bakar, nedenini anlar ve soruyu yakın bir güne yeniden koyarsın.`},{on:`Tek doğru tekrar takvimi var mı?`,arka:`Hayır. Uygun aralık, bilgiyi ne kadar süre hatırlamak istediğine göre değişir.`}],g=[{terim:`Hatırlama pratiği`,en:`retrieval practice`,tanim:`Bilgiyi kaynağa bakmadan zihinden geri çağırarak yapılan çalışma.`},{terim:`Aralıklı tekrar`,en:`spaced repetition`,tanim:`Tekrarların zamana yayıldığı çalışma düzeni.`},{terim:`Yığılmış çalışma`,en:`massed practice`,tanim:`Bütün tekrarların arka arkaya, tek oturumda yapılması.`}],_=[{ad:`Cepeda ve diğerleri (2006): Dağıtılmış çalışma üzerine derleme, USF arşivi`,url:`https://digitalcommons.usf.edu/psy_facpub/1771/`},{ad:`Washington Üniversitesi: Roediger ve Karpicke (2006) deneyinin özeti`,url:`https://source.washu.edu/2006/03/repeated-testtaking-better-for-retention-than-repeated-studying-research-shows/`},{ad:`ABD Eğitim Bilimleri Enstitüsü (IES): Öğrenmeyi düzenleme uygulama rehberi (2007)`,url:`https://ies.ed.gov/ncee/WWC/Docs/PracticeGuide/20072004.pdf`}],v={Sezgi:`Yeni taşındığın mahallede fırına ilk kez giderken telefondaki haritayı izlersin. Haritayı on kez izlesen de yolu öğrenmeyebilirsin, çünkü düşünme işini harita yapar. Bir gün telefonun kapanır. Köşede durur, "Buradan sola mıydı?" diye düşünür ve yolu bulursun. O gün öğrendiğini fark edersin.

Ders çalışırken metni yeniden okumak haritayı izlemeye benzer. Kitabı kapatıp anlatmaya çalışmak ise telefonsuz yürümektir. Daha zordur, bazen yanlış sokağa girersin, ama yol sende kalır.

Benzetmenin sınırı: Yolu her gün yürüdüğün için unutmazsın. Öğrendiğin konular ise her gün karşına çıkmaz. Bu yüzden ne zaman yeniden deneyeceğini senin planlaman gerekir.`,"Teknik anlatım":`Bu derste iki fikir var ve birbirini tamamlarlar. **Hatırlama pratiği** nasıl çalışacağını, **aralıklı tekrar** ne zaman çalışacağını söyler.

### Hatırlama pratiği

Bilgiyi önünde durmadan geri çağırmaya çalışmaktır. Boş kâğıda bildiklerini yazmak, soru çözmek, birine anlatmak veya kart çevirmek bu gruba girer. Yeniden okumak girmez, çünkü cevap zaten gözünün önündedir.

Roediger ve Karpicke 2006'da üniversite öğrencilerine kısa metinler çalıştırdı. Bir deneyde bir grup metni dört kez çalıştı. Başka bir grup ise bir kez çalıştı, üç kez de hatırladığını yazdı. Sonuçlar şöyleydi:

| Son sınav ne zaman? | Yalnız çalışan | Hatırlama deneyen |
|---|---|---|
| 5 dakika sonra | %81 | %75 |
| 1 hafta sonra | %40 | %61 |

Tablo iki şey söyler. Sınavın beş dakika sonraysa yeniden okumak işe yarıyor gibi görünür. Bir hafta sonra hatırlamak istiyorsan geri çağırmayı denemiş olanlar öndedir. İlk satır, okumanın neden bu kadar inandırıcı geldiğini de açıklar: Hemen ardından kendini ölçersen iyi sonuç alırsın.

### Aralıklı tekrar

Aynı süreyi tek akşama sıkıştırmak yerine günlere yaymaktır. Cepeda ve arkadaşları 2006'da bu konudaki 184 makalede yer alan 317 deneyi birlikte inceledi. Vardıkları sonuçlardan biri, en çok hatırlatan aralığın sabit olmadığıdır: Bilgiyi ne kadar uzun süre sonra hatırlamak istiyorsan, tekrarlar arasındaki uygun aralık da o kadar büyür.

ABD Eğitim Bilimleri Enstitüsü'nün 2007 rehberi bunu pratik bir dile çevirir. Aralık, hatırlamak istediğin sürenin kabaca yüzde 5'inden kısa olmamalıdır. Rehber ayrıca aralığı fazla uzun tutmanın bedelinin, çok kısa tutmanın bedelinden küçük olduğunu yazar. Yani tam sayıyı bulmak için uğraşma; önemli olan hepsini aynı güne yığmamaktır.

### Kanıt ne kadar güçlü

Aynı rehber önerilerini kanıt gücüne göre derecelendirir. Bilgiyle yeniden karşılaşmak için kısa sınavlar kullanmayı **güçlü**, öğrenmeyi zamana yaymayı **orta** düzeyde kanıtlı sayar. Çalışmaların çoğu sözcük listesi, kısa metin veya okul konularıyla yapılmıştır. Bir programı baştan sona yazmak gibi karmaşık işlerde aynı kazancın görüleceğini bu kaynaklar doğrudan göstermez. Yöntemi komut adları, kavramlar ve kurallar için kullan; beceri için ayrıca uygulama yap.

### Kendine bir düzen kur

1. Konuyu çalış ve anladığından emin ol. Anlamadığın şeyi ezberlemek zaman kaybıdır.
2. Dersin sonunda 3-5 kısa soru yaz. Her soru tek bir şey sorsun.
3. Ertesi gün cevaplara bakmadan soruları yanıtla.
4. Bildiğini birkaç gün, sonra bir hafta, sonra birkaç hafta ileri at.
5. Bilemediğini yakın bir güne geri getir.

Bu uygulamadaki tekrar kartları aynı mantıkla çalışır. Hatırladığın kartın aralığı 1, 3, 7, 16 gün diye büyür, unuttuğun kart başa döner. Bu sayılar bir tercihtir, doğa yasası değildir.

### Bir tekrar oturumu nasıl geçer

Diyelim ki konu dosya izinleri ve bugün on dakikan var. Şöyle ilerle:

1. **Boş kâğıt (3 dakika).** Notu açmadan aklında kalanı yaz: "r okumak, w yazmak, x çalıştırmak. Üç grup var: sahip, grup, ..." Takıldığın yerde boşluk bırak.
2. **Karşılaştır (2 dakika).** Notu aç. Doğruyu işaretle, yanlışı ve boş kalanı başka renkle tamamla.
3. **Nedenini söyle (3 dakika).** Yanlış çıkan her nokta için tek cümle kur: "Üçüncü grup diğer kullanıcılardır, çünkü sahibin ve grubun dışında kalan herkesi kapsar." Yalnız doğru cevabı okuyup geçersen aynı yanlışı yineleyebilirsin.
4. **Yeniden planla (2 dakika).** Takıldığın soruları yarına, kolay gelenleri daha ileriye yaz.

Cevaba bakma adımını atlama. Kontrol etmeden yapılan tekrar, yanlış hatırladığın bir şeyi de sana doğru gibi gösterebilir.

Soruları iki yönde yazmak da işe yarar. "\`ls\` ne yapar?" sorusunu bilen kişi, "Klasördekileri listeleyen komut hangisi?" sorusunda takılabilir. Terminalde ihtiyacın olan çoğu zaman ikincisidir: işi bilirsin, komutu ararsın.`,Örnekler:`Bu program, bugünden başlayarak tekrar günlerini yazar.

\`\`\`python calistir
bugun = 1
for ara in [1, 3, 7, 21]:
    print(ara, "gün sonra -> gün", bugun + ara)
\`\`\`
\`\`\`cikti
1 gün sonra -> gün 2
3 gün sonra -> gün 4
7 gün sonra -> gün 8
21 gün sonra -> gün 22
\`\`\`

**Satır satır**

- \`bugun = 1\` konuyu öğrendiğin güne 1 numarasını verir.
- \`for ara in [...]\` köşeli ayraçtaki sayıları sırayla alır ve alttaki satırı her biri için çalıştırır.
- \`bugun + ara\` tekrar gününü hesaplar.
- Günler giderek seyrekleşir: İlk hafta üç tekrar, sonraki iki haftada bir tekrar var.

İkinci örnek, bir kartın bildikçe ileri, unuttukça başa gittiğini gösterir.

\`\`\`python calistir
araliklar = [1, 3, 7, 16]
basamak = 0
for sonuc in ["bildi", "bildi", "unuttu", "bildi"]:
    if sonuc == "bildi":
        basamak = basamak + 1
    else:
        basamak = 0
    print(sonuc, "-> sonraki tekrar", araliklar[basamak], "gün sonra")
\`\`\`
\`\`\`cikti
bildi -> sonraki tekrar 3 gün sonra
bildi -> sonraki tekrar 7 gün sonra
unuttu -> sonraki tekrar 1 gün sonra
bildi -> sonraki tekrar 3 gün sonra
\`\`\`

**Satır satır**

- \`araliklar\` dört bekleme süresini tutar. \`basamak\` hangisinde olduğunu gösterir ve saymaya 0'dan başlar.
- \`if sonuc == "bildi":\` doğruysa basamağı bir artırır, yani bekleme uzar.
- \`else:\` diğer durumda, yani unutunca, basamağı sıfırlar.
- Üçüncü satırda aralık 7 günden 1 güne düştü. Bu bir ceza değil, zamanını doğru yere ayırmaktır.`,"Sık yapılan hatalar":`- **"Okudum, anladım" deyip geçmek.** Anlamak ile yarın hatırlamak farklıdır. Düzeltme: Sayfayı kapat ve üç cümleyle özetle.
- **Cevaba hemen bakmak.** Hatırlama çabasını atlamış olursun. Düzeltme: En az on saniye düşün, tahminini söyle, sonra bak.
- **Çok uzun sorular yazmak.** "İzinleri anlat" sorusunun cevabını ölçemezsin. Düzeltme: "Dizinde x izni ne sağlar?" gibi tek noktalı sor.
- **Bir gün kaçırınca planı bırakmak.** Aralığın biraz uzaması planı bozmaz. Düzeltme: Kaldığın yerden sür, önce bilemediklerini al.
- **Yalnız kart çalışıp uygulama yapmamak.** Komutun adını bilmek onu kullanabilmek değildir. Düzeltme: Her konuda en az bir laboratuvar veya görev çöz.`,Özet:`- Yeniden okumak kısa sürede iyi hissettirir; hatırlamaya çalışmak bir hafta sonra daha çok bilgi bırakabilir.
- Çalışmayı günlere yay. Kesin sayı arama, hepsini tek güne yığmamaya bak.
- Uygun aralık, bilgiyi ne kadar süre hatırlamak istediğine bağlıdır.
- Bildiğini seyrekleştir, bilemediğini yakına al.
- Kavramlar için kart, beceri için uygulama kullan.`},y={id:e,baslik:t,sure:30,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};