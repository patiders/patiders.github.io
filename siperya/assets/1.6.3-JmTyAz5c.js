var e=`1.6.3`,t=`Hipotez kurma ve daraltma`,n=45,r=[`1.6.2`,`1.1.4`],i=[`Hatayı güvenilir biçimde tekrar üretebilirsin`,`Yanlışlanabilir bir varsayım yazıp onu ayıran bir deney seçebilirsin`,`Arama alanını ikiye bölerek hatalı girdiyi veya adımı bulabilirsin`,`Düzeltmenin nedeni giderdiğini kanıtlayabilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-E`,l=`ajan-inceleyici-6`,u=`2026-12-23`,d={tur:`akis`,baslik:`Kanıtla ilerleme döngüsü`,adimlar:[{baslik:`Tekrarla`,metin:`Hatayı her seferinde üreten en kısa adımları yaz.`,kod:`girdi + komut + beklenen + gelen`},{baslik:`Varsayım kur`,metin:`Yanlış çıkabilecek tek bir cümle yaz.`,kod:`"HATASIZ satırları da sayılıyor"`},{baslik:`Ayıran deney`,metin:`Varsayım doğruysa ve yanlışsa farklı sonuç verecek deneyi seç.`,kod:`HATASIZ içermeyen dosyayla çalıştır`},{baslik:`Daralt`,metin:`Sonuç hangi yarıyı eliyorsa onu bırak, kalanla sürdür.`,kod:`1000 -> 500 -> 250 ...`},{baslik:`Kanıtla`,metin:`Düzelt, aynı adımla tekrar dene, düzeltmeyi geri alınca hatanın döndüğünü gör.`,kod:`önce kalır, sonra geçer`}]},f=[{yonerge:`1000 satırlık dosyada tek bir bozuk satır var. İkiye bölerek ararsan en çok kaç denemede bulursun?`,ipucu:`1000'i 1 kalana dek 2'ye böl. 2^10 = 1024.`,cevaplar:[`10`,`on`],aciklama:`Her deneme kalanı yarıya indirir. Tek tek bakmak ise en kötü durumda 1000 deneme ister.`},{yonerge:`"Bir yerde bir şey bozuk" cümlesi iyi bir varsayım mı? evet veya hayır yaz.`,ipucu:`Bu cümleyi yanlış çıkarabilecek bir deney düşünebiliyor musun?`,cevaplar:[`hayır`,`değil`,`hayır değil`],aciklama:`Hiçbir deney onu çürütemez. "Boş satırda çöküyor" ise tek denemeyle sınanır.`},{yonerge:`Çıktı yanlış. Akış: oku, ayır, topla, yaz. Ortadan daraltmak için ilk hangi adımın çıktısına bakarsın?`,ipucu:`Dört adımı iki yarıya böl.`,cevaplar:[`ayır`,`ayır adımı`,`ayır adımının çıktısı`,`ayırma`,`2`,`ikinci`,`2. adım`,`ikinci adım`],aciklama:`Ayırma sonucu doğruysa sorun topla veya yaz adımındadır. Yanlışsa oku veya ayır adımında.`},{yonerge:`İki şeyi aynı anda değiştirdin ve hata gitti. Hangi değişikliğin düzelttiğini biliyor musun? evet veya hayır yaz.`,ipucu:`Biri gereksiz, hatta zararlı olabilir.`,cevaplar:[`hayır`,`bilmiyorum`,`bilmiyorsun`],aciklama:`Birini geri al ve yeniden dene. Tek seferde tek değişiklik bu belirsizliği baştan önler.`}],p={lab:`bozuk-betik`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Bir hata bildirimi geldi. Kodu değiştirmeden önce ilk iş nedir?`,secenekler:[{metin:`En son değişen dosyayı eski hâline getirmek`,aciklama:`İyi bir varsayım olabilir ama hatayı tekrarlayamıyorsan işe yarayıp yaramadığını göremezsin.`},{metin:`Hatayı kendin tekrar üretmek`,dogru:!0,aciklama:`Tekrar üretilen hata bir ölçüttür. Düzeltmenin tuttuğunu ancak onunla gösterirsin.`},{metin:`Kodu baştan yazmak`,aciklama:`Nedeni bilmeden yazılan yeni kod aynı yanlış varsayımı taşıyabilir.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Her denemede arama alanını yarıya indiren yöntemin adı nedir? (iki sözcük, ikincisi "arama")`,cevaplar:[`ikili arama`,`binary search`,`yarıya bölerek arama`],aciklama:"Aynı düşünce Git'te `git bisect` komutuyla sürümler üzerinde uygulanır."},{id:`s3`,zorluk:`orta`,tur:`log`,soru:`Hangi varsayım bütün gözlemlerle uyumlu?`,metin:`girdi: "ada;10"      -> tamam
girdi: "ada ;10"     -> tamam
girdi: "ada;10,5"    -> ValueError
girdi: "çınar;10"    -> tamam
girdi: "ada;10.5"    -> ValueError
girdi: "ada;-3"      -> tamam`,secenekler:[{metin:`Türkçe harf içeren adlar çöküyor`,aciklama:`"çınar" sorunsuz geçti, bu varsayım çürüdü.`},{metin:`Virgüllü sayılar çöküyor`,aciklama:`Doğru ama eksik. Noktalı 10.5 de çöktü, neden virgül değil.`},{metin:`Tamsayı olmayan değerler çöküyor`,dogru:!0,aciklama:"10,5 ve 10.5 çöküyor, 10 ve -3 geçiyor. Kodda `int(...)` kullanıldığını düşündürür ve sınanabilir."},{metin:`Eksi değerler çöküyor`,aciklama:`-3 sorunsuz geçti.`}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:`Varsayım: "Hata yalnız dosya boşken oluşuyor." Hangi deney onu en iyi sınar?`,secenekler:[{metin:`Boş dosyayla ve tek satırlık dosyayla birer kez çalıştırmak`,dogru:!0,aciklama:`Varsayım doğruysa ilki kalır, ikincisi geçer. Her iki sonuç da sana bir şey öğretir.`},{metin:`Boş dosyayla on kez çalıştırmak`,aciklama:`Boş dosyada hata olduğunu gösterir ama "yalnız" sözcüğünü sınamaz.`},{metin:`Büyük dosyayla bir kez çalıştırmak`,aciklama:`Geçerse varsayımı destekler ama boş dosyayı hiç denememiş olursun.`}]},{id:`s5`,zorluk:`orta`,tur:`hata`,soru:`Bu düzeltme neden kanıt sayılmaz?`,metin:`Belirti : rapor bazen boş geliyor (10 çalıştırmada 3 kez)
Değişen : bekleme süresi 1 sn'den 2 sn'ye çıkarıldı
Deneme  : 1 kez çalıştırıldı, rapor dolu geldi
Sonuç   : düzeltildi`,secenekler:[{metin:`Bekleme süresi hiçbir hatayı düzeltemez`,aciklama:`Süreyle ilgili sorunlarda etkisi olabilir. Yine de bunu ölçmek gerekir.`},{metin:`Rapor dolu geldiyse sorun yoktur`,aciklama:`Sorun zaten on çalıştırmanın yedisinde görünmüyordu.`},{metin:`Hata seyrek görünüyor, tek deneme yetmez`,dogru:!0,aciklama:`Hiçbir şey değişmese bile tek deneme %70 olasılıkla geçerdi. Hatayı her seferinde üreten koşulu bul, sonra dene.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`İkili arama hangi durumda seni yanlış yere götürebilir?`,secenekler:[{metin:`Dosya her yarısı ayrı ayrı açılamayacak kadar büyükse`,aciklama:`Büyüklük yöntemin asıl yararını artırır.`},{metin:`Hata iki satırın birlikte bulunmasıyla oluşuyorsa`,dogru:!0,aciklama:`İki satır ayrı yarılara düşünce iki yarı da sorunsuz görünür. O zaman yarı değil, parçalar çıkarılarak küçültülür.`},{metin:`Bozuk satır tam ortadaysa`,aciklama:`Orta satır iki yarıdan birindedir, arama olağan sürer.`},{metin:`Bozuk satır ilk satırsa`,aciklama:`Hep ilk yarı seçilir ve sonunda bulunur.`}]},{id:`s7`,zorluk:`zor`,tur:`kod`,soru:`İkili aramayı yaz.`,dil:`python`,yonerge:"`ilk_bozuk(n, bozuk_mu)` işlevini yaz. 1'den n'ye kadar sürümler var, bir sürümden başlayarak hepsi bozuk. `bozuk_mu(i)` doğru/yanlış döndürür ve pahalıdır. İlk bozuk sürümün numarasını en çok 11 çağrıyla (n = 1000 için) bul. En az bir bozuk sürüm olduğu kesin.",baslangic:`def ilk_bozuk(n, bozuk_mu):
    for i in range(1, n + 1):
        if bozuk_mu(i):
            return i

print(ilk_bozuk(1000, lambda i: i >= 731))`,cozum:`def ilk_bozuk(n, bozuk_mu):
    alt, ust = 1, n
    while alt < ust:
        orta = (alt + ust) // 2
        if bozuk_mu(orta):
            ust = orta
        else:
            alt = orta + 1
    return alt

print(ilk_bozuk(1000, lambda i: i >= 731))`,sinama:`for hedef in (1, 2, 500, 501, 731, 999, 1000):
    sayac = [0]
    def _b(i, hedef=hedef, sayac=sayac):
        assert 1 <= i <= 1000, f"Aralık dışında sürüm soruldu: {i}"
        sayac[0] += 1
        assert sayac[0] <= 11, "11 çağrı aşıldı. Her adımda aralığı yarıya indir."
        return i >= hedef
    gelen = ilk_bozuk(1000, _b)
    assert gelen == hedef, f"İlk bozuk {hedef} olmalıydı, {gelen} bulundu."
assert ilk_bozuk(1, lambda i: True) == 1`,ipuclari:["`alt` ve `ust` sınırlarını tut, ortadaki sürümü dene.","Orta bozuksa ilk bozuk orta veya öncesidir: `ust = orta`. Sağlamsa sonrasıdır: `alt = orta + 1`."],aciklama:"Aralık her adımda yarılanır, 1000 sürüm 10 denemede biter. `git bisect` aynı aramayı kayıtlı sürümler üzerinde yapar."}],h=[{on:`İyi bir varsayımın ölçütü nedir?`,arka:`Yanlış çıkabilmesi. Onu çürütecek bir deney düşünebilmelisin.`},{on:`1000 olasılığı ikiye bölerek kaç adımda bitirirsin?`,arka:`En çok 10. 2¹⁰ = 1024.`},{on:`Düzeltme ne zaman kanıtlanmış sayılır?`,arka:`Hatayı üreten deneme önce kalıyor, düzeltmeyle geçiyor, düzeltme geri alınınca yine kalıyorsa.`},{on:`Neden tek seferde tek şey değiştirilir?`,arka:`Sonucun hangi değişiklikten geldiği ancak böyle bilinir.`},{on:`Arada sırada oluşan hatada ilk hedef nedir?`,arka:`Onu her seferinde üreten koşulu bulmak. Yoksa hiçbir deneme bir şey kanıtlamaz.`}],g=[{terim:`Tekrar üretme`,en:`reproduce`,tanim:`Hatayı bilinen adımlarla istendiği zaman yeniden oluşturma.`},{terim:`Varsayım`,en:`hypothesis`,tanim:`Belirtiyi açıklayan ve deneyle çürütülebilen cümle.`},{terim:`İkili arama`,en:`binary search / bisection`,tanim:`Her adımda arama alanını yarıya indiren yöntem.`},{terim:`Kök neden`,en:`root cause`,tanim:`Giderildiğinde belirtinin bir daha oluşmadığı asıl neden.`},{terim:`Gerileme`,en:`regression`,tanim:`Önceden çalışan bir şeyin bir değişiklikle bozulması.`}],_=[{ad:`Git belgeleri: git-bisect`,url:`https://git-scm.com/docs/git-bisect`},{ad:`Stack Overflow: En küçük tekrar üretilebilir örnek`,url:`https://stackoverflow.com/help/minimal-reproducible-example`},{ad:`bash(1) kılavuz sayfası: -x seçeneği ve set komutu`,url:`https://man7.org/linux/man-pages/man1/bash.1.html`}],v={Sezgi:`Odandaki lamba yanmıyor. Ampulü değiştirirsin, yanmaz. Sigortaya bakarsın, sağlam. Fişi başka prize takarsın, yanar. Üç denemede sorunun prizde olduğunu buldun.

Fark ettiysen her deneme bir soruydu: "Ampul mü? Sigorta mı? Priz mi?" Hangi yanıt gelirse gelsin bir olasılık elendi. Prizi değiştirip aynı anda yeni ampul taksaydın lamba yanardı ama hangisi bozuktu bilmezdin. Bir dahaki sefer yine ikisini de alırdın.

Hata ayıklama bu alışkanlığın adıdır. Hızlı olan çok deneyen değil, her denemede en çok olasılığı eleyendir.

Benzetmenin sınırı: Lambada üç parça var. Bir programda binlerce satır ve milyonlarca olası girdi olur. Hepsini sırayla deneyemezsin, alanı bölmen gerekir.`,"Teknik anlatım":`### 1. Tekrarla

Hatayı istediğinde üretemiyorsan düzelttiğini de gösteremezsin. Dört şeyi yaz:

- **Girdi:** hangi dosya, hangi değer
- **Adım:** hangi komut, hangi sırayla
- **Beklenen:** ne olmalıydı ve neden
- **Gelen:** ne oldu, iletinin tam metni

"Bazen oluyor" diyorsan değişen bir şey vardır: saat, dosya sırası, ağ, önceki çalıştırmadan kalan veri. Bunları tek tek sabitle. Hata her seferinde görünmeye başladığında aradığın koşulu buldun demektir.

### 2. Yanlış çıkabilecek bir cümle yaz

Varsayım bir tahmin değil, sınanacak bir cümledir. "Ayırma işlevinde bir sorun var" zayıftır. "Satırda iki noktalı virgül varsa üçüncü alan kayboluyor" güçlüdür, çünkü tek bir girdiyle doğru ya da yanlış çıkar.

Kanıtı destekleyen değil, **çürütebilecek** deneyi seç. Kendi fikrini doğrulayan örnek bulmak kolaydır ve seni yanlış yolda saatlerce tutabilir.

### 3. Alanı böl

En güçlü araç ikiye bölmektir. Üç yerde kullanırsın.

**Girdide:** Dosyanın ilk yarısıyla çalıştır. Hata varsa sorun oradadır, yoksa öbür yarıda. 1000 satır 10 denemede tek satıra iner.

**Akışta:** Program oku, ayır, hesapla, yaz sırasıyla çalışıyorsa ortadaki değeri yazdır. Orada doğruysa ilk yarıyı ele.

**Zamanda:** Dün çalışıyordu, bugün bozuk. Aradaki değişiklikleri ikiye böl. Git kullanıyorsan \`git bisect\` bunu yapar: iyi ve kötü sürümü söylersin, sana ortadakini verir. Bunu 1.7'de göreceksin.

Bölme bir koşula dayanır: Hatanın tek bir yerde olması ve yarıların birbirinden bağımsız çalışabilmesi. İki satır **birlikte** hata üretiyorsa iki yarı da temiz çıkar. O zaman parçaları birer birer çıkararak küçültürsün. Sonraki derste bunu yapacaksın.

### 4. Tek değişken

Her denemede tek şeyi değiştir ve sonucu yaz. Kısa bir tablo yeter:

| Varsayım | Deney | Beklenti | Sonuç |
|---|---|---|---|
| Dosya yok | \`ls yol\` | "No such file" | Dosya var, elendi |
| Boş satır çökertiyor | Boş satırı sil | Hata gitmeli | Sürüyor, elendi |
| Virgüllü sayı çökertiyor | \`10,5\` yerine \`10\` | Hata gitmeli | Gitti, doğrulandı |

Tablo seni aynı şeyi iki kez denemekten kurtarır ve yardım isterken hazır kanıt olur.

Bir denemede işe yaramayan değişikliği **geri al**. Yoksa kodda neden orada olduğunu bilmediğin satırlar birikir.

### 5. Kök neden ve kanıt

Hata kaybolunca bir soru daha sor: Neden? "Listeyi kontrol eden \`if\` ekledim, geçti" belirtiyi örter. Liste neden boştu? Yanıt kök nedene götürür.

Düzeltme şu üç adımla kanıtlanır: Hatayı üreten deneme düzeltmeden önce **kalır**, düzeltmeden sonra **geçer**, düzeltmeyi geri alınca yeniden **kalır**. Son adım, hatayı başka bir şeyin gidermediğini gösterir. Bu denemeyi kalıcı bir sınama olarak sakla. Aynı hata geri gelirse, yani bir **gerileme** olursa, hemen görünür.

### Kabuk betiklerinde

Aynı yöntem Bash için de geçerlidir. \`bash -x betik.sh\` her komutu, değişkenler yerine konmuş olarak yazar. İzlenen satırlar \`+\` ile başlar. Uygulamadaki eğitim kabuğunda da bu komut çalışır. Betiğin yalnız bir bölümünü izlemek istersen o bölümü \`set -x\` ile \`set +x\` arasına al. \`(set -x; source betik.sh)\` yazımı da aynı izi verir. Parantez alt kabuk açar, böylece izleme senin kabuğunda açık kalmaz. Bir borunun ortasındaki değeri görmek için komutu orada kes ve çıktısına bak. Laboratuvarda hem görünür hem sessiz bir hatayı böyle bulacaksın.`,Örnekler:`İlk örnek bozuk satırı ikiye bölerek bulur. \`calisiyor_mu\` işlevi yalnız "geçti" veya "kaldı" söyler, hangi satır olduğunu söylemez.

\`\`\`python calistir
satirlar = [f"urun{i};{i}" for i in range(1, 1001)]
satirlar[730] = "urun731;yedi"

def calisiyor_mu(parca):
    try:
        for satir in parca:
            int(satir.split(";")[1])
    except ValueError:
        return False
    return True

alt, ust = 0, len(satirlar)
deneme = 0
while ust - alt > 1:
    orta = (alt + ust) // 2
    deneme += 1
    ilk_yari_temiz = calisiyor_mu(satirlar[alt:orta])
    print(f"{deneme:>2}. satır {alt + 1}-{orta}: {'temiz' if ilk_yari_temiz else 'BOZUK'}")
    if ilk_yari_temiz:
        alt = orta
    else:
        ust = orta
print("Bozuk satır:", alt + 1, repr(satirlar[alt]))
\`\`\`
\`\`\`cikti
 1. satır 1-500: temiz
 2. satır 501-750: BOZUK
 3. satır 501-625: temiz
 4. satır 626-687: temiz
 5. satır 688-718: temiz
 6. satır 719-734: BOZUK
 7. satır 719-726: temiz
 8. satır 727-730: temiz
 9. satır 731-732: BOZUK
10. satır 731-731: BOZUK
Bozuk satır: 731 'urun731;yedi'
\`\`\`

**Satır satır**

- \`alt\` ve \`ust\` şüpheli aralığın sınırlarıdır. \`ust\` aralığa dahil değildir, dilim kuralıyla aynı.
- Her turda yalnız **ilk yarı** denenir. Temizse bozuk satır ikinci yarıda olmak zorundadır.
- Bu çıkarım "bir bozuk satır var" koşuluna dayanır. Başta bütün dosyanın kaldığını görmüş olmalısın.
- 1000 satır 10 denemede bire indi. \`repr\` değerin tamamını tırnaklarıyla gösterir.

İkinci örnek bir varsayımlar tablosunu koda çevirir. Her varsayım, onu ayıran bir girdiyle sınanır.

\`\`\`python calistir
def etiket_say(metin):
    return len(set(metin.lower().split(",")))

# Belirti: "kedi, köpek,kedi " için 2 beklenirken 3 geliyor.
print("belirti:", etiket_say("kedi, köpek,kedi "))

deneyler = [
    ("Türkçe harf sayımı bozuyor", "köpek,köpek", 1),
    ("Büyük harf farkı ayrı sayılıyor", "Kedi,kedi", 1),
    ("Yineleneni hiç elemiyor", "kedi,kedi", 1),
    ("Virgülün çevresindeki boşluk farklı sayılıyor", "kedi, kedi", 1),
]
for varsayim, girdi, beklenen in deneyler:
    gelen = etiket_say(girdi)
    print("ELENDİ   " if gelen == beklenen else "DESTEKLENDİ", varsayim, "->", gelen)
\`\`\`
\`\`\`cikti
belirti: 3
ELENDİ    Türkçe harf sayımı bozuyor -> 1
ELENDİ    Büyük harf farkı ayrı sayılıyor -> 1
ELENDİ    Yineleneni hiç elemiyor -> 1
DESTEKLENDİ Virgülün çevresindeki boşluk farklı sayılıyor -> 2
\`\`\`

**Satır satır**

- Her girdi tek bir özelliği sınar: yalnız Türkçe harf, yalnız büyük harf, yalnız boşluk.
- İlk üç deney beklenen sonucu verdi, o nedenler elendi. Elemek de ilerlemektir.
- Dördüncü deneyde \`"kedi"\` ile \`" kedi"\` ayrı sayıldı. Belirtinin nedeni budur.
- Düzeltme her parçayı \`strip()\` ile temizlemektir: \`{p.strip() for p in metin.lower().split(",")}\`. Sonra belirtiyi üreten girdiyi yeniden çalıştırırsın.`,"Sık yapılan hatalar":`- **Tekrar üretmeden düzeltmeye başlamak.** Düzeldiğini sanırsın. Düzeltme: Önce hatayı her seferinde gösteren adımı yaz.
- **Yalnız kendi fikrini doğrulayan denemeler yapmak.** Düzeltme: "Bu yanlış olsaydı ne görürdüm" diye sor, onu dene.
- **Bir seferde beş şey değiştirmek.** Düzeltme: Tek değişiklik, tek deneme, not.
- **İşe yaramayan denemeyi kodda bırakmak.** Düzeltme: Sonraki denemeden önce geri al.
- **Belirti kaybolunca durmak.** Düzeltme: Nedenini bir cümleyle açıkla. Açıklayamıyorsan bitmemiştir.`,Özet:`- Önce tekrar üret: girdi, adım, beklenen, gelen.
- Varsayımı yanlış çıkabilecek biçimde yaz ve onu ayıran deneyi seç.
- Girdiyi, akışı veya sürümleri ikiye bölerek daralt.
- Her denemede tek şeyi değiştir, sonucu yaz, işe yaramayanı geri al.
- Düzeltmeyi kalır, geçer, geri alınca kalır sırasıyla kanıtla ve sınama olarak sakla.`},y={id:e,baslik:t,sure:45,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};