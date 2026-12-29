var e=`0.6.3`,t=`Kişisel veri ve özel hayat`,n=40,r=[`0.6.1`],i=[`Bir bilginin kişisel veri olup olmadığını kanundaki tanıma göre değerlendirebilirsin`,`Özel nitelikli kişisel verileri ayırt edebilirsin`,`Kişisel verin için hangi haklara sahip olduğunu ve nereye başvuracağını söyleyebilirsin`,`Bir ekran görüntüsünü veya kaydı paylaşmadan önce kişisel veriyi maskeleyebilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-C`,l=`ajan-inceleyici-2`,u=`2026-12-29`,d={tur:`akis`,baslik:`Verin için başvuru yolu`,adimlar:[{baslik:`Başvur`,metin:`Talebini yazılı olarak veya Kurulun belirlediği yöntemle veri sorumlusuna ilet (KVKK m.13/1).`},{baslik:`Bekle`,metin:`Veri sorumlusu en geç otuz gün içinde sonuçlandırır (m.13/2).`},{baslik:`Değerlendir`,metin:`Ret, yetersiz cevap veya sessizlik varsa şikâyet yolu açılır (m.14/1).`},{baslik:`Şikâyet et`,metin:`Cevabı öğrendiğin tarihten itibaren otuz, her hâlde başvurudan itibaren altmış gün içinde Kurula git.`}]},f=[{yonerge:"Bir listede yalnız `34 numaralı öğrenci` yazıyor. Okul bu numaranın kim olduğunu biliyor. Bu bilgi okul için kişisel veri midir? (evet/hayır)",ipucu:`Tanımda "kimliği belirli veya belirlenebilir" yazar. Ad yazması şart mı?`,cevaplar:[`evet`,`kişisel veridir`],aciklama:`Numara, okuldaki kayıtla birleşince kişiyi gösterir. Kişi belirlenebilir olduğu için bilgi kişisel veridir.`},{yonerge:`Şu bilgilerden hangisi KVKK m.6'da sayılan özel nitelikli veridir: telefon numarası, kan tahlili sonucu, ev adresi?`,ipucu:`Sağlıkla ilgili olanı seç.`,cevaplar:[`kan tahlili sonucu`,`kan tahlili`,`tahlil sonucu`,`tahlil`],aciklama:`Sağlık verileri m.6/1'de sayılır. Telefon ve adres de kişisel veridir ama bu özel listede yer almaz.`},{yonerge:`Bir şirkete verinle ilgili başvuru yaptın. Kanuna göre en geç kaç gün içinde sonuçlandırmalı? Sayı yaz.`,ipucu:`Bir ay kadar.`,cevaplar:[`30`,`otuz`,`30 gün`,`otuz gün`],aciklama:`m.13/2 "en geç otuz gün içinde" der. Kural olarak ücretsizdir; ayrı bir maliyet varsa Kurulun belirlediği ücret alınabilir.`},{yonerge:"`ayse@ornek.lab` adresini, ilk harf ve alan adı kalacak, aradaki harflerin yerine üç yıldız gelecek biçimde maskele.",ipucu:`İlk harf, üç yıldız, sonra @ ve devamı.`,cevaplar:[`a***@ornek.lab`],aciklama:`Okuyan kişi bunun bir e-posta olduğunu anlar ama adresi doğrudan kullanamaz.`}],p={dil:`python`,yonerge:"Bir hata kaydını arkadaşlarınla paylaşacaksın ve içindeki e-posta adreslerini gizlemen gerekiyor. `maskele` işlevi adresi ikiye ayırıyor: `ad` değişkeninde @ işaretinden öncesi, `alan` değişkeninde sonrası var. Yalnız `return eposta` satırını değiştir: sonuç, adın ilk harfi, ardından `***@`, ardından alan olsun. `ad[0]` adın ilk harfini verir ve metinler `+` ile birleştirilir.",baslangic:`def maskele(eposta):
    ad, alan = eposta.split("@")
    return eposta

print(maskele("ayse@ornek.lab"))`,cozum:`def maskele(eposta):
    ad, alan = eposta.split("@")
    return ad[0] + "***@" + alan

print(maskele("ayse@ornek.lab"))`,sinama:`for adres, beklenen in [("ayse@ornek.lab", "a***@ornek.lab"), ("mert.kurgu@posta.lab", "m***@posta.lab"), ("z@kisa.lab", "z***@kisa.lab")]:
    gelen = maskele(adres)
    assert gelen == beklenen, f"{adres} için {beklenen} bekleniyordu, {gelen} geldi."`,ipuclari:['Üç parçayı birleştireceksin: `ad[0]`, `"***@"` ve `alan`.',"Metinleri birleştirmek için aralarına `+` koy. Yıldızlar ve @ tırnak içinde olmalı.",'`return ad[0] + "***@" + alan`'],aciklama:`Yıldız sayısını adın uzunluğuna göre değiştirmedik; sabit üç yıldız, adın kaç harf olduğunu da gizler. Maskeleme riski azaltır ama veriyi anonim yapmaz, çünkü başka bilgilerle kişi yine bulunabilir.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`KVKK'ya göre kişisel veri nedir?`,secenekler:[{metin:`Yalnız T.C. kimlik numarası ve ad soyad`,aciklama:`Bunlar en bilinen örneklerdir ama tanım çok daha geniştir.`},{metin:`Kimliği belirli veya belirlenebilir gerçek kişiye ilişkin her türlü bilgi`,dogru:!0,aciklama:`m.3/1-d'deki tanım budur. Kişiye ulaştırabilen dolaylı bilgiler de girer.`},{metin:`Yalnız kişinin gizli olduğunu açıkça söylediği ve kimseyle paylaşmadığı bilgiler`,aciklama:`Tanım gizliliğe bağlı değildir. Herkesin bildiği bir telefon numarası da kişisel veridir.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`Kişisel verilerin işleme amaçlarını ve vasıtalarını belirleyen kişi veya kuruluşa kanunda veri ____ denir.`,cevaplar:[`sorumlusu`,`sorumlu`,`veri sorumlusu`],aciklama:`Veri sorumlusu amaç ve yöntemi belirler. Onun verdiği yetkiyle onun adına çalışan ise veri işleyendir.`},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:`Grup sohbetindeki yazışmanın ekran görüntüsünü, arkadaşlarının haberi olmadan herkese açık bir hesapta paylaşmak istiyorsun. En doğru değerlendirme hangisi?`,secenekler:[{metin:`Sohbette ben de varım, istediğimi yaparım`,aciklama:`TCK m.132/3, kendisiyle yapılan haberleşmenin içeriğini diğer tarafın rızası olmadan hukuka aykırı olarak alenen ifşa etmeyi de suç sayar.`},{metin:`Yalnız adları kesersem her durumda sorunsuz olur`,aciklama:`Yazış biçimi, fotoğraf veya olayın kendisi kişiyi belli edebilir. Maskeleme rızanın yerini tutmaz.`},{metin:`Rıza almadan paylaşmamalıyım`,dogru:!0,aciklama:`Yazışmanın içeriği karşındakileri de ilgilendirir. Önce sormak en güvenli yoldur.`}]},{id:`s4`,zorluk:`orta`,tur:`hata`,soru:`Bir kulüp üye formunda aşağıdaki alanlar var. Amaç yalnız toplantı saatini duyurmak. Formdaki sorun nedir?`,metin:`Ad: ____
E-posta: ____
Kan grubu: ____
Dini inanç: ____
Amaç: Toplantı saatlerini e-postayla duyurmak`,secenekler:[{metin:`Amaçla ilgisi olmayan, üstelik özel nitelikli veri istiyor`,dogru:!0,aciklama:`m.4 verinin amaçla bağlantılı, sınırlı ve ölçülü olmasını ister. Sağlık ve inanç verileri ayrıca m.6 kapsamındadır.`},{metin:`E-posta adresi hiçbir formda istenemez`,aciklama:`Duyuru e-postayla yapılacaksa bu alan amaçla bağlantılıdır.`},{metin:`Formda doğum tarihi eksik`,aciklama:`Duyuru için doğum tarihi gerekmez; eklemek sorunu büyütür.`},{metin:`Amaç yazıldığı için form tamamen uygundur`,aciklama:`Amacı yazmak iyidir ama istenen verinin o amaca gerekli olması da gerekir.`}]},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:`İnternette herkese açık bir profilde gördüğün telefon numarasını toplayıp listelemek neden otomatik olarak serbest değildir?`,secenekler:[{metin:`Çünkü telefon numaraları gizli bilgi sayılır`,aciklama:`Sorun gizlilik değildir; kişisel verinin her işlenişinin bir dayanağı olmalıdır.`},{metin:`Görünür olması, her amaçla işlenebileceği anlamına gelmez`,dogru:!0,aciklama:`m.5/2-d, kişinin kendisinin alenileştirdiği veriyi bir işleme şartı sayar; ama m.4'teki belirli ve meşru amaç, ölçülülük gibi ilkeler yine geçerlidir. TCK m.136 da hukuka aykırı ele geçirmeyi ve yaymayı suç sayar.`},{metin:`Çünkü liste yapmak her durumda yasaktır`,aciklama:`Kendi rehberin de bir listedir. Belirleyici olan amaç, dayanak ve ölçüdür.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`Bir dosyada adlar silinmiş, ama doğum tarihi, mahalle ve meslek sütunları duruyor. "Bu veri anonim" denebilir mi?`,secenekler:[{metin:`Evet, ad olmadığı için`,aciklama:`Tanım ada değil, kişinin belirlenebilir olmasına bakar.`},{metin:`Evet, dosya şifrelenirse`,aciklama:`Şifreleme erişimi zorlaştırır; veriyi anonim yapmaz.`},{metin:`Hayır, çünkü anonimleştirme yalnız kurumlar için geçerlidir`,aciklama:`Tanım böyle bir ayrım yapmaz.`},{metin:`Hayır, sütunlar birleşince kişi bulunabilir`,dogru:!0,aciklama:`m.3/1-b, başka verilerle eşleştirilse bile kişiyle ilişkilendirilemeyecek hâle gelmesini arar.`}]}],h=[{on:`Kişisel verinin kanundaki tanımı nedir?`,arka:`Kimliği belirli veya belirlenebilir gerçek kişiye ilişkin her türlü bilgi (KVKK m.3/1-d).`},{on:`Maskeleme ile anonimleştirme aynı mı?`,arka:`Hayır. Maskeleme bir kısmı gizler. Anonim veride ise başka bilgilerle eşleştirilse bile kişi bulunamaz.`},{on:`Veri sorumlusuna başvurudan sonraki en uzun süre nedir?`,arka:`Otuz gün (KVKK m.13/2). Cevap olumsuz, yetersiz veya hiç yoksa Kurula şikâyet yolu açılır.`},{on:`TCK m.134 neyi korur?`,arka:`Özel hayatın gizliliğini. Görüntü veya ses kaydıyla ihlalde ceza bir kat artırılır.`},{on:`Veri paylaşmadan önce sorulacak üç soru?`,arka:`Bu bilgi birini gösteriyor mu? Paylaşmam gerekli mi? O kişinin haberi ve rızası var mı?`}],g=[{terim:`Kişisel veri`,en:`personal data`,tanim:`Kimliği belirli veya belirlenebilir gerçek kişiye ilişkin her türlü bilgi.`},{terim:`Özel nitelikli kişisel veri`,en:`special category data`,tanim:`Sağlık, inanç, biyometrik veri gibi, kanunun ayrıca saydığı ve daha sıkı koruduğu veriler.`},{terim:`Açık rıza`,en:`explicit consent`,tanim:`Belirli bir konuya ilişkin, bilgilendirmeye dayanan ve özgür iradeyle açıklanan rıza.`},{terim:`Veri sorumlusu`,en:`data controller`,tanim:`Kişisel verilerin işleme amaçlarını ve vasıtalarını belirleyen kişi veya kuruluş.`},{terim:`Maskeleme`,en:`masking`,tanim:`Verinin bir bölümünü yıldız gibi işaretlerle gizleme.`}],_=[{ad:`6698 sayılı Kişisel Verilerin Korunması Kanunu, resmî metin`,url:`https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6698.pdf`},{ad:`5237 sayılı Türk Ceza Kanunu (m.132-140), resmî metin`,url:`https://www.mevzuat.gov.tr/mevzuatmetin/1.5.5237.pdf`},{ad:`KVKK: İlgili kişinin hakları`,url:`https://www.kvkk.gov.tr/Icerik/2036/Ilgili-Kisinin-Haklari`},{ad:`KVKK: Veri ihlali bildirimi`,url:`https://www.kvkk.gov.tr/Icerik/5362/Veri-Ihlali-Bildirimi`}],v={Sezgi:`Bir günlük tuttuğunu düşün. Kapağında adın yazmıyor. Ama içinde okulun, sokağın, köpeğinin adı ve her salı gittiğin kurs var. Günlüğü bulan bir komşu, adını hiç görmeden kime ait olduğunu birkaç dakikada anlar.

Dijital dünyada bıraktığın bilgiler de böyledir. Tek başına önemsiz görünen parçalar yan yana gelince seni gösterir. Kanun bu yüzden yalnız adını değil, seni **belirlenebilir** kılan her bilgiyi korur.

Başkalarının bilgisi senin eline geçtiğinde ise günlüğü bulan komşu sensin. Okuyabiliyor olman, okuma veya dağıtma hakkın olduğunu göstermez.

Benzetmenin sınırı: Günlük tek bir defterdir ve geri verebilirsin. Dijital bilgi saniyeler içinde kopyalanır; paylaşılan bir görüntünün bütün kopyalarını geri toplamak çoğu zaman mümkün olmaz.`,"Teknik anlatım":`> Bu ders genel bilgidir, hukuki danışmanlık değildir. Kanun metinleri 29.12.2026 tarihinde mevzuat.gov.tr üzerinden okundu. Kanunlar değişebilir; güncel metne oradan bak.

### Kişisel veri nedir

6698 sayılı Kanun (kısaca KVKK) m.3 kişisel veriyi "kimliği belirli veya belirlenebilir gerçek kişiye ilişkin her türlü bilgi" diye tanımlar. Telefon numarası, fotoğraf, plaka, öğrenci numarası ve konum geçmişi bu tanıma girebilir. Bir bilginin gizli olması gerekmez.

**İşlemek** sözcüğü de geniştir: elde etmek, kaydetmek, saklamak, değiştirmek, açıklamak ve aktarmak gibi veri üzerinde yapılan her türlü işlem.

m.6 bazı verileri ayrıca sayar ve **özel nitelikli** der. Irk, etnik köken, siyasi düşünce, felsefi inanç, din, mezhep veya diğer inançlar, kılık ve kıyafet, dernek, vakıf ya da sendika üyeliği, sağlık, cinsel hayat, ceza mahkûmiyeti ve güvenlik tedbirleriyle ilgili veriler ile biyometrik ve genetik veriler bu listededir. Bunların işlenmesi yasaktır; kanun yalnız saydığı hâllerde izin verir.

### Beş temel ilke

m.4 her veri işlemede uyulacak ilkeleri yazar:

1. Hukuka ve dürüstlük kurallarına uygun ol.
2. Veri doğru ve gerektiğinde güncel olsun.
3. Belirli, açık ve meşru bir amacın olsun.
4. Amaçla bağlantılı, sınırlı ve ölçülü kal.
5. Yalnız gereken süre kadar sakla.

Bir program yazarken dördüncü ilke en çok işine yarayanıdır. Doğum tarihine ihtiyacın yoksa sorma. Toplamadığın veri senden sızamaz.

Açık rıza bir dayanaktır ama tek dayanak değildir. m.5/2, kanunda açıkça öngörülme veya bir sözleşmenin kurulması için gerekli olma gibi başka şartlar da sayar.

### Haklarının listesi

m.11'e göre veri sorumlusuna başvurarak şunları isteyebilirsin: verinin işlenip işlenmediğini ve ne amaçla işlendiğini öğrenmek, kimlere aktarıldığını bilmek, eksik veya yanlış veriyi düzelttirmek, şartları varsa sildirmek ve kanuna aykırı işleme yüzünden zarara uğradıysan zararın giderilmesini istemek.

Yol sıralıdır. Önce veri sorumlusuna başvurursun, o en geç otuz gün içinde cevaplar (m.13). Cevap ret, yetersiz veya yoksa Kişisel Verileri Koruma Kuruluna şikâyet edebilirsin (m.14). Süren, cevabı öğrendiğin tarihten itibaren otuz, her hâlde başvurudan itibaren altmış gündür. İlk başvuruyu atlayarak doğrudan şikâyet edilemez. Kurul altmış gün içinde cevap vermezse talep reddedilmiş sayılır (m.15/4).

Bir kurumun elindeki veriler kanuni olmayan yollarla başkasının eline geçerse m.12/5, durumu en kısa sürede ilgilisine ve Kurula bildirmesini ister. Kurul, kendi sitesindeki kararında Kurula bildirim için bu süreyi, ihlalin öğrenildiği andan itibaren en geç 72 saat olarak yorumlar.

### Kendi evindeki kullanım

m.28/1-a bir istisna getirir. Gerçek kişi, veriyi tamamen kendisiyle veya aynı konutta yaşayan aile fertleriyle ilgili faaliyetler kapsamında işliyor, üçüncü kişilere vermiyor ve veri güvenliği yükümlülüklerine uyuyorsa bu Kanun uygulanmaz. Telefon rehberin buna örnek gösterilebilir. Rehberi başkasına gönderdiğinde ise "üçüncü kişiye vermeme" koşulu ortadan kalkar.

### Ceza kanununun koruduğu alanlar

KVKK'nın m.17 hükmü, kişisel veri suçları için Türk Ceza Kanunu'nun 135-140. maddelerine gönderme yapar. Aynı bölümdeki 132-134. maddeler ise haberleşmeyi, konuşmayı ve özel hayatı korur. Sık karşılaşılanlar:

| TCK | Konu | Metinde yazan temel ceza |
|---|---|---|
| 132/1 | Haberleşmenin gizliliğini ihlal | Bir yıldan üç yıla kadar hapis; içerik kaydedilirse bir kat artar |
| 132/2 | Başkalarının haberleşme içeriğini hukuka aykırı ifşa | İki yıldan beş yıla kadar hapis |
| 132/3 | Kendi yazışmanı karşı tarafın rızası olmadan hukuka aykırı olarak alenen ifşa | Bir yıldan üç yıla kadar hapis |
| 133/1 | Aleni olmayan konuşmayı taraflardan birinin rızası olmadan aletle dinlemek veya kaydetmek | İki yıldan beş yıla kadar hapis |
| 133/2 | Katıldığın aleni olmayan söyleşiyi diğer konuşanların rızası olmadan ses cihazıyla kaydetmek | Altı aydan iki yıla kadar hapis veya adlî para |
| 134/1 | Özel hayatın gizliliğini ihlal | Bir yıldan üç yıla kadar hapis; görüntü veya ses kaydıyla olursa bir kat artar |
| 134/2 | Özel hayata ilişkin görüntü veya sesleri ifşa | İki yıldan beş yıla kadar hapis |
| 135/1 | Kişisel veriyi hukuka aykırı kaydetmek | Bir yıldan üç yıla kadar hapis |
| 136/1 | Kişisel veriyi hukuka aykırı vermek, yaymak veya ele geçirmek | İki yıldan dört yıla kadar hapis |

"Sohbette ben de vardım" demek tek başına yeterli değildir: 132/3 ve 133/2 tam olarak konuşmanın tarafı olan kişiyi anlatır. m.135/2, kaydedilen veri sağlık durumu veya dinî görüş gibi konulardaysa cezayı yarı oranında artırır. m.137 ise suç, mesleğin sağladığı kolaylıkla işlenirse aynı oranda artırım öngörür; bilgi işlemde çalışan biri için bu önemli bir uyarıdır.

m.139'a göre bu bölümde 135, 136 ve 138 dışındaki suçların soruşturulması şikâyete bağlıdır. Yani kişisel veriyi hukuka aykırı kaydetme ve yaymada, mağdurun şikâyeti olmadan da soruşturma açılabilir.`,Örnekler:'Bu program, bir yazıda e-posta adresi olabilecek sözcükleri arar. Paylaşmadan önce son kontrol gibi düşün.\n\n```python calistir\nmetin = "Sorun ayse@ornek.lab hesabında görüldü, saat 14.20"\n\nfor sozcuk in metin.split():\n    if "@" in sozcuk:\n        print("Dikkat, kişisel veri olabilir:", sozcuk)\n```\n```cikti\nDikkat, kişisel veri olabilir: ayse@ornek.lab\n```\n\n**Satır satır**\n\n- `metin.split()` cümleyi boşluklardan bölüp sözcük listesine çevirir.\n- `for sozcuk in ...` her sözcüğü sırayla ele alır.\n- `if "@" in sozcuk:` sözcükte @ işareti varsa alttaki satırı çalıştırır.\n- Saat bilgisi uyarı vermedi. Program yalnız aradığın kalıbı bulur, bu yüzden son kararı yine sen verirsin.\n\nİkinci örnek, telefon numarasının yalnız son iki hanesini gösterir.\n\n```python calistir\ntelefon = "00000001122"\ngizli = "*" * (len(telefon) - 2) + telefon[-2:]\nprint(gizli)\n```\n```cikti\n*********22\n```\n\n**Satır satır**\n\n- `len(telefon)` numarada kaç karakter olduğunu sayar: 11.\n- `"*" * 9` yıldızı dokuz kez yan yana yazar.\n- `telefon[-2:]` sondan iki karakteri alır.\n- `+` iki parçayı birleştirir. Numara sahibine "sonu 22 olan" diye sorabilirsin, ama gören başka biri numarayı arayamaz.',"Sık yapılan hatalar":`- **"Adını yazmadım, sorun yok" demek.** Plaka, okul numarası veya fotoğraf da kişiyi gösterir. Düzeltme: "Tanıyan biri kim olduğunu anlar mı?" diye sor.
- **Bulanıklaştırmaya fazla güvenmek.** İnce bir bulanıklığın altındaki yazı okunabilir. Düzeltme: Alanı düz renkle kapat ve görüntüyü yeniden kaydet.
- **Lazım olur diye her veriyi toplamak.** Hem ölçülülük ilkesine aykırıdır hem sızınca zararı büyütür. Düzeltme: Her alanın yanına nedenini yaz; yazamadığını sil.
- **Herkese açık bilgiyi sahipsiz sanmak.** Görünür olması, istediğin amaçla kullanabileceğini göstermez. Düzeltme: Amacını ve dayanağını belirle.`,"Güvenlik döngüsü":`### Neden

Kişisel veri dolandırıcının ham maddesidir. Adını, bankanı ve son siparişini bilen biri çok daha inandırıcı bir mesaj yazar. Bilgi çoğu zaman bir saldırıyla değil, dikkatsiz paylaşılan bir ekran görüntüsü veya gereğinden fazla soru soran bir formla dışarı çıkar.

### Tespit

Paylaşmak üzere olduğun dosyada şunları ara: ad, e-posta, telefon, adres, plaka, konum, yüz, kimlik numarası, sağlık bilgisi. Fotoğrafın arka planına da bak; masadaki bir zarf adresini gösterebilir. Yazdığın program için, sakladığı her alanı listele ve nedenini yanına yaz.

### Düzeltme

Yanlışlıkla paylaştıysan önce içeriği kaldır, sonra ilgili kişiye haber ver. Kopya alanlardan silmelerini iste. Kendi verin izinsiz kullanılıyorsa ekran görüntüsü ve bağlantıyı sakla, veri sorumlusuna yazılı başvur. Özel hayatına ilişkin görüntüler söz konusuysa bekleme; kolluğa veya savcılığa başvur.

### Önleme

Az veri topla, kısa süre sakla, erişimi daralt. Örnek ve sınama yaparken gerçek kişi yerine kurgusal kayıt kullan. Paylaşmadan önce maskeleme adımını alışkanlık yap ve arkadaşlarınla ilgili her paylaşımda önce sor.`,Özet:`- Kişisel veri, seni belirli veya belirlenebilir kılan her türlü bilgidir; gizli olması gerekmez.
- Sağlık, inanç ve biyometrik veri gibi özel nitelikli veriler daha sıkı korunur.
- Önce veri sorumlusuna başvurursun, sonra gerekirse Kurula şikâyet edersin.
- TCK m.132-136 haberleşmeyi, konuşmayı, özel hayatı ve kişisel veriyi korur.
- Maskeleme riski azaltır ama veriyi anonim yapmaz.`},y={id:e,baslik:t,sure:40,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};