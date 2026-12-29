var e=`0.7.3`,t=`Hata çözme ve soru sorma becerisi`,n=35,r=[`0.7.1`],i=[`Bir hata iletisinde hatanın türünü, açıklamasını ve satırını bulabilirsin`,`Tahmin edip tek şeyi değiştirerek hatanın yerini daraltabilirsin`,`Sorunu gösteren en küçük örneği hazırlayabilirsin`,`Cevap alma olasılığı yüksek, eksiksiz bir soru yazabilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-C`,l=`ajan-inceleyici-2`,u=`2026-12-22`,d={tur:`akis`,baslik:`Hatadan çözüme`,adimlar:[{baslik:`Oku`,metin:`Son satırdan başla: hatanın türü ve açıklaması.`,kod:`NameError: name 'yaz' is not defined`},{baslik:`Yerini bul`,metin:`Satır numarasına git ve o satırla bir üstüne bak.`},{baslik:`Tahmin et`,metin:`"Bence ... yüzünden" diye tek cümle yaz.`},{baslik:`Tek şeyi değiştir`,metin:`Yalnız tahminini sınayan değişikliği yap ve yeniden çalıştır.`},{baslik:`Küçült ve sor`,metin:`Çözülmediyse sorunu gösteren en kısa örneği hazırla ve sor.`}]},f=[{yonerge:"Şu iletide hatanın türü nedir? `ZeroDivisionError: division by zero`",ipucu:`İki noktanın solundaki sözcük.`,cevaplar:[`ZeroDivisionError`,`ZeroDivisionError:`,`sıfıra bölme`,`sıfıra bölme hatası`],aciklama:`Tür solda, açıklama sağda durur. Aramalarda önce türü yazmak işini kolaylaştırır.`},{yonerge:"Python iletisinde `line 12` yazıyor. Dosyanın kaçıncı satırına bakarsın?",ipucu:`"line" satır demektir.`,cevaplar:[`12`,`12.`,`12. satır`,`on iki`,`12. satıra`],aciklama:`Sorun bazen bir üst satırdadır; örneğin orada kapanmamış bir ayraç vardır. Bu yüzden 11. satıra da göz at.`},{yonerge:`Programda aynı anda üç yeri değiştirdin ve hata gitti. Hangi değişikliğin çözdüğünü biliyor musun? (evet/hayır)`,ipucu:`Üç değişikliği birbirinden ayırabilir misin?`,cevaplar:[`hayır`,`hayir`,`bilmiyorum`],aciklama:`Tek tek değiştirseydin hem nedeni öğrenir hem de gereksiz iki değişikliği yapmazdın.`},{yonerge:`Soru sorarken "çalışmıyor" yazdın. Karşındaki kişi iki şeyi daha bilmek ister: ne olmasını beklediğini ve ne ____.`,ipucu:`Beklenen ile gerçekleşen.`,cevaplar:[`olduğunu`,`oldu`,`gerçekte olduğunu`,`gördüğünü`,`gerçekleştiğini`],aciklama:`Beklediğin ile gerçekleşen arasındaki fark, sorunun kendisidir.`}],p={dil:`python`,yonerge:"Aşağıdaki program çalışınca `TypeError` veriyor, çünkü Python bir metinle bir sayıyı `+` işaretiyle birleştiremez. Önce **Çalıştır**'a bas ve iletinin son satırını oku. Sonra yalnız `return` satırını düzelt: `yas` değerini `str(yas)` yazarak metne çevir.",baslangic:`def tanit(ad, yas):
    return ad + " " + yas + " yaşında"

print(tanit("Deniz", 15))`,cozum:`def tanit(ad, yas):
    return ad + " " + str(yas) + " yaşında"

print(tanit("Deniz", 15))`,sinama:`for ad, yas in [("Deniz", 15), ("Ece", 9), ("Mert", 40)]:
    beklenen = f"{ad} {yas} yaşında"
    gelen = tanit(ad, yas)
    assert gelen == beklenen, f"'{beklenen}' bekleniyordu, '{gelen}' geldi. Boşlukları da kontrol et."`,ipuclari:["İletideki satır numarası seni `return` satırına götürür. Orada metin olmayan tek şey hangisi?",'`str(...)` içine yazılan sayıyı metne çevirir: `str(15)` sonucu `"15"` olur.','`return ad + " " + str(yas) + " yaşında"`'],aciklama:`Hatayı çözen şey tahmin değil, iletinin kendisiydi. Tür (TypeError) neyin yanlış olduğunu, satır numarası nerede olduğunu söyledi.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Uzun bir Python hata iletisinde önce nereye bakarsın?`,secenekler:[{metin:`En üst satıra`,aciklama:`İlk satır yalnız yığın izinin (traceback) başladığını söyler. Nedenini vermez.`},{metin:`Son satıra`,dogru:!0,aciklama:`Python belgeleri son satırın ne olduğunu gösterdiğini söyler: hatanın türü ve açıklaması oradadır.`},{metin:`Ortadaki en uzun satıra`,aciklama:`Uzunluk önem göstermez. Orta satırlar hatanın hangi yoldan geldiğini anlatır.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:"`NameError: name 'toplm' is not defined` iletisinde Python'un tanımadığı ad nedir?",cevaplar:[`toplm`,`'toplm'`],aciklama:"Büyük olasılıkla `toplam` yanlış yazılmış. Tırnak içindeki adı kodda ara."},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:`Bu kodda hata iletisi 3. satırı gösteriyor. Düzeltilmesi gereken yer neresi?`,metin:`1  puan = 70
2  gecme = "60"
3  if puan > gecme:
4      print("geçti")

TypeError: '>' not supported between instances of 'int' and 'str'`,secenekler:[{metin:`2. satır: 60 tırnak içinde, yani metin`,dogru:!0,aciklama:`İleti sayı (int) ile metnin (str) karşılaştırılamadığını söylüyor. Tırnakları kaldırınca ikisi de sayı olur. Hata 3. satırda ortaya çıktı ama nedeni 2. satırda.`},{metin:"4. satır: `print` yanlış yazılmış",aciklama:"`print` doğru yazılmış ve program o satıra ulaşamadı."},{metin:`3. satır: büyüktür işareti Python'da kullanılamaz`,aciklama:`İşaret geçerlidir; sorun iki yanındaki türlerin farklı olması.`}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:`Forumda hangi soru başlığı en iyi cevabı getirir?`,secenekler:[{metin:`ACİL!!! Yardım edin lütfen`,aciklama:`Konu belli değil. Bilen kişi soruyu açmadan geçer.`},{metin:`Python çalışmıyor`,aciklama:`Hangi işlemin nasıl çalışmadığı yazmıyor.`},{metin:`Kodumda hata var, neresi yanlış olabilir, bakabilecek biri var mı acaba?`,aciklama:`Uzun ama yine de sorunun ne olduğunu söylemiyor.`},{metin:`Sayıyla metni birleştirince TypeError alıyorum`,dogru:!0,aciklama:`Ne yapıldığı ve hangi hatanın alındığı tek satırda belli.`}]},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:`300 satırlık programın 3 satırında sorun var. Yardım isterken ne paylaşırsın?`,secenekler:[{metin:`300 satırın tamamını, bir şey eksik kalmasın diye`,aciklama:`Okuyan kişi önce sorunun yerini aramak zorunda kalır.`},{metin:`Yalnız hata iletisinin ekran fotoğrafını`,aciklama:`Kod olmadan sorun yinelenemez, fotoğraftaki yazı da kopyalanamaz.`},{metin:`Tek başına çalışıp aynı hatayı veren kısa bir örneği`,dogru:!0,aciklama:`En küçük, eksiksiz ve yinelenebilir örnek. Hazırlarken çoğu zaman hatayı kendin bulursun.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:"Yardım istemek için bir sunucu günlüğünü paylaşacaksın. Günlükte hata iletisinin yanında `parola=Kiraz42` ve bir müşterinin e-postası da var. Ne yaparsın?",secenekler:[{metin:`Eksik bilgi vermemek için olduğu gibi paylaşırsın`,aciklama:`Parola ve kişisel veri herkese açılır. Sorunu çözmek için bunlara gerek yok.`},{metin:`Gizli değerleri örnekleriyle değiştirir, hatayı yinelediğini kontrol edip paylaşırsın`,dogru:!0,aciklama:"`parola=***` ve `kisi@ornek.lab` yazınca hata iletisi değişmez. Gerçek parola bir kez bile açığa çıktıysa ayrıca değiştir."},{metin:`Paylaşır, cevap gelince silersin`,aciklama:`Silinene kadar kopyalanmış olabilir; arama motorları da kaydedebilir.`}]}],h=[{on:`Hata iletisini hangi sırayla okursun?`,arka:`Son satır (tür ve açıklama), sonra satır numarası, sonra o satırla bir üstü.`},{on:`Neden her denemede tek şey değiştirilir?`,arka:`Sonucun hangi değişiklikten geldiğini bilmek için. Üç değişiklik birden yaparsan nedeni öğrenemezsin.`},{on:`En küçük yinelenebilir örneğin üç özelliği nedir?`,arka:`En küçük, eksiksiz ve yinelenebilir: az kod, gerekli her parça, aynı hata.`},{on:`İyi bir soruda hangi dört bilgi bulunur?`,arka:`Ne yapmaya çalıştığın, ne beklediğin, ne olduğu (hata iletisiyle) ve şimdiye kadar ne denediğin.`},{on:`Soru paylaşmadan önce son kontrol nedir?`,arka:`Parola, anahtar, adres ve başkasının bilgisi kalmış mı diye bakmak.`}],g=[{terim:`Hata iletisi`,en:`error message`,tanim:`Programın neyin yanlış gittiğini anlattığı yazı.`},{terim:`Yığın izi`,en:`traceback`,tanim:`Python'da hataya hangi satırlardan geçilerek gelindiğini gösteren döküm.`},{terim:`Hipotez`,en:`hypothesis`,tanim:`Sınanabilecek açık bir tahmin: "Sorun şu satırdaki tırnak yüzünden."`},{terim:`En küçük yinelenebilir örnek`,en:`minimal reproducible example`,tanim:`Sorunu tek başına gösteren, gereksiz her şeyi çıkarılmış kısa kod.`}],_=[{ad:`Python belgeleri: Hatalar ve özel durumlar`,url:`https://docs.python.org/tr/3/tutorial/errors.html`},{ad:`Stack Overflow yardım: En küçük yinelenebilir örnek nasıl hazırlanır`,url:`https://stackoverflow.com/help/minimal-reproducible-example`},{ad:`Stack Overflow yardım: İyi soru nasıl sorulur`,url:`https://stackoverflow.com/help/how-to-ask`}],v={Sezgi:`Evde bir lamba yanmıyor. Ampulü değiştirip sigortayı açıp fişi başka prize takıp düğmeyi de değiştirirsen lamba yanabilir. Ama neyin bozuk olduğunu öğrenemezsin ve sağlam ampulü çöpe atmış olabilirsin. Sakin bir kişi önce sorar: Yandaki lamba yanıyor mu? Yanıyorsa sigorta sağlamdır. Sonra yalnız ampulü dener.

Hata çözmek de böyledir: gözle, tahmin et, tek şeyi dene, sonucu gör. Yetenekten çok sıraya dayanır ve öğrenilebilir.

Benzetmenin sınırı: Lamba sana hiçbir şey söylemez. Program ise çoğu zaman neyin yanlış gittiğini yazar. Kırmızı yazıyı görünce kapatmak, "ampulüm bozuk" diye not bırakan lambanın notunu okumadan atmaktır.`,"Teknik anlatım":`### Hata iletisi bir ipucudur

Python'da küçük bir hata şöyle görünür:

\`\`\`
Traceback (most recent call last):
  File "program.py", line 3, in <module>
    print(topla)
NameError: name 'topla' is not defined
\`\`\`

Bunu **sondan başlayarak** oku.

| Parça | Örnekte | Ne söyler |
|---|---|---|
| Tür | \`NameError\` | Bir adla ilgili sorun var |
| Açıklama | \`name 'topla' is not defined\` | \`topla\` adı tanımlı değil |
| Satır | \`line 3\` | Sorun 3. satırda ortaya çıktı |
| Kod | \`print(topla)\` | O satırda yazan |

Sık karşılaşacağın türler: \`SyntaxError\` yazım kuralı bozuk, \`NameError\` ad bulunamadı, \`TypeError\` türler birbirine uymuyor, \`ValueError\` tür doğru ama değer uygun değil (örneğin \`int("elma")\`), \`IndexError\` listede olmayan bir sıraya bakılmış, \`KeyError\` sözlükte olmayan bir ad aranmış, \`ZeroDivisionError\` sıfıra bölme var.

Bir uyarı: Gösterilen satır her zaman düzeltilecek satır değildir. Python belgeleri de yazım hatalarını anlatırken, gösterilen yerin her zaman düzeltilecek yer olmadığını söyler. Hata bir yerde doğar, başka bir yerde ortaya çıkar. Satırda sorun göremiyorsan bir üsttekine ve oradaki değişkenlerin nerede değer aldığına bak.

### Beş adımlık döngü

1. **Yinele.** Hata her seferinde oluyor mu? Hangi adımla?
2. **Oku.** Son satırdaki türü ve açıklamayı kendi sözcüklerinle söyle.
3. **Tahmin et.** Tek cümle yaz: "Bence \`yas\` sayı olduğu için birleşmiyor."
4. **Sına.** Yalnız bu tahmini sınayan bir değişiklik yap. Ya da değeri ekrana yazdır.
5. **Karar ver.** Tahmin doğruysa düzelt. Yanlışsa değişikliği geri al, yeni tahmine geç.

Dördüncü adımda \`print\` en iyi arkadaşındır. Bir değişkenin ne olduğunu sandığını değil, **gerçekte** ne olduğunu gösterir.

Yanlış çıkan tahmin boşa gitmez, bir olasılığı eler. Yine de aynı noktada çok uzun kalma. Kendine bir süre belirle, örneğin yarım saat; dolunca ara ver veya sor. Bu süre bir öneridir, araştırmayla belirlenmiş bir sınır değildir.

### Hata iletisi yoksa: yarıya böl

Bazen program çalışır ama sonuç yanlıştır. Bakacağın bir satır numarası yoktur. Böyle durumda sorunun yerini **yarıya bölerek** ararsın.

Diyelim ki program dosyayı okuyor, satırları ayırıyor, sayıları topluyor ve sonucu yazıyor. Toplam yanlış çıktı. Ortaya, satırların ayrıldığı yere bir \`print\` koy:

- Oradaki değerler doğruysa sorun **sonraki** yarıdadır: toplama veya yazma.
- Oradaki değerler yanlışsa sorun **önceki** yarıdadır: okuma veya ayırma.

Kalan yarının ortasına yeniden bak. Her bakış aranacak yeri yarıya indirir. 100 satırlık bir programda tek tek bakmak yerine yaklaşık yedi bakışta doğru satıra yaklaşırsın. Program dün çalışıyor, bugün çalışmıyorsa aynı fikir değişikliklere de uygulanır: Dünden beri neyi değiştirdin? Yarısını geri al ve yeniden dene.

İş bitince eklediğin \`print\` satırlarını sil.

### Sormadan önce ara

İletinin türünü ve açıklamasını arama kutusuna yaz. Kendi dosya adını ve değişken adını çıkar, çünkü onlar yalnız sende vardır. Örneğin \`NameError name is not defined python\` iyi bir aramadır. Bulduğun cevabı kopyalamadan önce ne yaptığını anla. Anlamadığın bir komutu, özellikle dosya silen veya yetki isteyen bir komutu çalıştırma.

### En küçük yinelenebilir örnek

Stack Overflow'un yardım sayfası iyi bir örnek için üç özellik sayar: **en küçük**, **eksiksiz** ve **yinelenebilir**. Yani aynı sorunu veren en az kod, çalışması için gereken her parça ve gerçekten aynı hatayı verdiğinin sınanmış olması.

Örneği iki yoldan hazırlayabilirsin. Ya programın kopyasından parçaları birer birer çıkarır ve hatanın sürüp sürmediğine bakarsın. Ya da boş bir dosyada yalnız kuşkulandığın satırları yazarsın. Bu sırada nedeni kendin bulursan şaşırma; küçültmek zaten bir hata bulma yöntemidir.

### İyi soru nasıl yazılır

Karşındaki kişi ekranını görmez. Ona şunları ver:

- **Amaç:** Ne yapmaya çalışıyorsun?
- **Beklenen:** Ne olmasını bekliyordun?
- **Gerçekleşen:** Ne oldu? İletiyi yazı olarak yapıştır, fotoğraf çekme.
- **Örnek:** Sorunu gösteren en küçük kod.
- **Denediklerin:** Neyi denedin, ne sonuç aldın?
- **Ortam:** Hangi işletim sistemi, hangi sürüm?

Başlığı sorunu özetleyen tek cümle yap. Göndermeden önce metinde parola, anahtar, gerçek adres veya başkasının bilgisi kalmış mı diye bak. Çözüm gelince teşekkür et ve neyin işe yaradığını yaz; aynı sorunu arayan sonraki kişi cevabı hazır bulur.

Hepsi bir araya gelince soru şöyle görünür:

\`\`\`
Başlık: Yaşı metne ekleyince TypeError alıyorum

Amaç: "Deniz 15 yaşında" yazdırmak istiyorum.
Kod: print("Deniz " + 15 + " yaşında")
Beklenen: Deniz 15 yaşında
Gerçekleşen: TypeError: can only concatenate str (not "int") to str
Denediğim: 15 yerine "15" yazınca çalışıyor, ama yaş bir değişkenden geliyor.
Ortam: Windows 10, Python 3.13
\`\`\`

Okuyan kişi tek satırı kopyalayıp aynı hatayı görebilir. "Denediğim" satırı da ona nereye kadar geldiğini söyler ve cevabı doğrudan \`str()\` işlevine götürür.`,Örnekler:'İlk örnek bilerek hata verir. Amaç çözmek değil, iletiyi okumak.\n\n```python calistir\ntry:\n    print(10 / 0)\nexcept Exception as hata:\n    print("Tür:", type(hata).__name__)\n    print("Açıklama:", hata)\n```\n```cikti\nTür: ZeroDivisionError\nAçıklama: division by zero\n```\n\n**Satır satır**\n\n- `try:` "bunu dene" demektir. Altındaki satır sıfıra bölmeye çalışır.\n- `except Exception as hata:` hata olursa programın durması yerine alttaki satırları çalıştırır.\n- `type(hata).__name__` hatanın türünü, `hata` açıklamasını verir.\n- Bu iki parça, normal bir hata iletisinin son satırında iki noktanın solunda ve sağında gördüklerindir.\n\nİkinci örnek, tahmini `print` ile sınar. Toplam neden 30 değil?\n\n```python calistir\na = "10"\nb = "20"\nprint(a + b)\nprint(type(a).__name__)\nprint(int(a) + int(b))\n```\n```cikti\n1020\nstr\n30\n```\n\n**Satır satır**\n\n- İlk `print` 1020 yazdı. Hata iletisi yok ama sonuç yanlış. Bu, en sinsi hata türüdür.\n- Tahmin: `a` sayı değil, metin. `type(a).__name__` bunu sınar ve `str`, yani metin der. Tahmin doğru.\n- `int(a)` metni sayıya çevirir. İki sayı toplanınca 30 çıkar.\n- Her adımda tek bir soru soruldu ve cevabı ekranda görüldü.',"Sık yapılan hatalar":`- **İletiyi okumadan kapatmak.** Çözüm çoğu zaman içindedir. Düzeltme: Son satırı sesli oku ve Türkçeye çevir.
- **Aynı anda birçok yeri değiştirmek.** Düzelse de nedenini bilmezsin, bozulursa nereden bozulduğunu bilmezsin. Düzeltme: Bir değişiklik, bir çalıştırma.
- **"Çalışmıyor" diye sormak.** Düzeltme: Beklediğini ve gerçekleşeni yan yana yaz.
- **Kodu fotoğraf olarak göndermek.** Kimse kopyalayıp deneyemez. Düzeltme: Yazı olarak yapıştır.
- **İnternetten bulunan komutu anlamadan çalıştırmak.** Düzeltme: Her parçasının ne yaptığını öğren, sonra dene.`,Özet:`- Hata iletisini sondan oku: tür, açıklama, satır.
- Gösterilen satır, hatanın doğduğu satır olmayabilir.
- Tek tahmin, tek değişiklik, tek deneme.
- Yardım isterken en küçük, eksiksiz ve yinelenebilir örneği ver.
- Paylaşmadan önce parolaları ve kişisel bilgileri çıkar.`},y={id:e,baslik:t,sure:35,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};