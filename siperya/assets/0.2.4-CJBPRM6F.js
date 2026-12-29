var e=`0.2.4`,t=`Metin nasıl saklanır: ASCII ve UTF-8`,n=35,r=[`0.2.2`,`0.2.3`],i=[`Karakter, karakter numarası ve bayt arasındaki farkı açıklayabilirsin`,`Türkçe harflerin UTF-8'de neden birden çok bayt tuttuğunu gösterebilirsin`,"Bozuk görünen bir metinde (`ÅŸ` gibi) sorunun ne olduğunu tanıyabilirsin",`Bir dosyanın baytlarını okuyup hangi harflere karşılık geldiğini bulabilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-A`,l=`ajan-inceleyici-4`,u=`2026-12-22`,d={tur:`akis`,baslik:`ş harfinin klavyeden dosyaya yolculuğu`,adimlar:[{baslik:`Karakter`,metin:`Klavyede ş tuşuna basarsın. Senin için bu bir harftir.`,kod:`ş`},{baslik:`Numara`,metin:`Unicode her karaktere bir numara verir. ş harfinin numarası onaltılık 015F'dir.`,kod:`ş → U+015F`},{baslik:`Bayt`,metin:`UTF-8 bu numarayı baytlara çevirir. 127'den büyük olduğu için iki bayt gerekir.`,kod:`U+015F → C5 9F`},{baslik:`Geri okuma`,metin:`Dosyayı açan program baytları yine UTF-8 kuralıyla çözerse harf geri gelir. Başka kuralla çözerse bozuk görünür.`,kod:`C5 9F → ş   (UTF-8)
C5 9F → ÅŸ  (Windows-1254)`}]},f=[{yonerge:"ASCII'de `A` harfinin numarası 65'tir. `D` harfinin numarası kaçtır?",ipucu:`Harfler alfabedeki sıralarıyla art arda numaralanmıştır.`,cevaplar:[`68`,`altmış sekiz`],aciklama:`A 65, B 66, C 67, D 68.`},{yonerge:"`Ada` sözcüğü UTF-8'de kaç bayt tutar?",ipucu:`Harflerin hepsi ASCII'de var. ASCII karakterleri birer bayttır.`,cevaplar:[`3`,`3 bayt`,`üç`],aciklama:`Üç ASCII harfi, üç bayt.`},{yonerge:"`şişe` sözcüğü UTF-8'de kaç bayt tutar?",ipucu:`ş harfi iki bayt tutar ve iki kez geçiyor. i ve e birer bayt.`,cevaplar:[`6`,`6 bayt`,`altı`],aciklama:`2 + 1 + 2 + 1 = 6. Dört karakter, altı bayt.`},{yonerge:"Bir form en fazla 10 bayt kabul ediyor. `üçgüngüç` (uydurma bir takma ad, 8 harf; ü, ç, ü, ü, ç ikişer bayt) sığar mı? (evet / hayır)",ipucu:`Beş harf ikişer, üç harf birer bayt.`,cevaplar:[`hayır`,`sığmaz`],aciklama:`5 × 2 + 3 = 13 bayt. Sınırlar bazen karakterle, bazen baytla konur; hangisi olduğunu bilmek gerekir.`}],p={lab:`bayt-inceleme`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`ASCII kaç karaktere numara verir?`,secenekler:[{metin:`26`,aciklama:`Yalnız büyük harfler 26 tanedir. ASCII'de küçük harf, rakam ve işaretler de vardır.`},{metin:`128`,dogru:!0,aciklama:`7 bit kullanır: 2⁷ = 128 değer, 0'dan 127'ye.`},{metin:`256`,aciklama:`256 bir baytın tutabileceği değer sayısıdır. ASCII bunun yalnız yarısını tanımlar.`},{metin:`65.536`,aciklama:`Bu 16 bitlik değer sayısıdır, ASCII ile ilgisi yoktur.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`UTF-8'de bir karakter en fazla kaç bayt tutar?`,cevaplar:[`4`,`dört`,`4 bayt`],aciklama:`RFC 3629'a göre karakterler 1 ile 4 bayt arasında yazılır.`},{id:`s3`,zorluk:`orta`,tur:`log`,soru:`Bir web sayfasında aşağıdaki yazı görünüyor. En olası neden nedir?`,metin:`Sipariş  →  SipariÅŸ
Çay      →  Ã‡ay`,secenekler:[{metin:`UTF-8 baytları başka bir kodlamayla çözülmüş`,dogru:!0,aciklama:`Her Türkçe harfin yerinde iki garip karakter var. Bu, iki baytın iki ayrı harf sanılmasının tipik izidir.`},{metin:`Bilgisayarda Türkçe klavye yok`,aciklama:`Klavye yazmayı etkiler, var olan metnin görüntülenmesini değil.`},{metin:`Dosya virüs bulaştığı için bozulmuş`,aciklama:`Baytlar sağlam; yalnız yanlış kuralla okunuyor. Doğru kodlama seçilince düzelir.`},{metin:`Yazı tipinde Türkçe harf yok`,aciklama:`O durumda genellikle boş kutu görürsün, düzenli iki karakterlik diziler değil.`}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:`Unicode ile UTF-8 arasındaki ilişki nedir?`,secenekler:[{metin:`İkisi aynı şeyin iki adıdır; biri resmî, öteki günlük kullanımdır`,aciklama:`Unicode numaraları belirler. UTF-8 ise o numaraları bayta çevirme yollarından biridir; UTF-16 ve UTF-32 de vardır.`},{metin:`UTF-8, Unicode'un eski sürümüdür`,aciklama:`UTF-8 bugün de kullanılan bir kodlamadır, sürüm değildir.`},{metin:`Unicode karaktere numara verir, UTF-8 numarayı bayta çevirir`,dogru:!0,aciklama:`Biri sözlük, öteki yazım kuralıdır.`}]},{id:`s5`,zorluk:`orta`,tur:`kod`,soru:`Küçük programı düzelt.`,dil:`python`,yonerge:'Program bir metnin kaç **bayt** tuttuğunu yazmalı ama karakter sayısını yazıyor. `len(metin)` karakter sayar. Önce metni bayta çevirmek için `metin.encode("utf-8")` kullan ve `len` ile onu say. Yalnız `sonuc` satırını değiştir.',baslangic:`metin = "ağaç"
sonuc = len(metin)
print(sonuc)`,cozum:`metin = "ağaç"
sonuc = len(metin.encode("utf-8"))
print(sonuc)`,sinama:`assert metin == "ağaç", "metin satırını değiştirme."
assert sonuc == 6, f"ağaç sözcüğü UTF-8'de 6 bayttır, {sonuc} geldi."`,ipuclari:["`len( ... )` parantezinin içine `metin` yerine bayta çevrilmiş hâlini koy.",'`sonuc = len(metin.encode("utf-8"))`'],aciklama:`a ve a birer, ğ ve ç ikişer bayt tutar. Toplam 6.`},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:"`c3 a7 61 79` baytları UTF-8 olarak kaç karakterdir ve ilk karakter hangisidir? (`61` = a, `79` = y)",secenekler:[{metin:`4 karakter, ilki Ã`,aciklama:`Her baytı ayrı harf saymak, eski tek baytlık kodlamalarla okumak demektir.`},{metin:`2 karakter, ilki bir Çince karakter`,aciklama:"`c3`, `110` ile başlar ve iki baytlık bir dizi başlatır. Çince karakterlerin çoğu üç bayt tutar."},{metin:`Geçersizdir, çünkü 7F'den büyük bayt var`,aciklama:`ASCII'de geçersiz olurdu. UTF-8 tam da bu baytları çok baytlı karakterler için kullanır.`},{metin:`3 karakter, ilki ç`,dogru:!0,aciklama:"`c3 a7` tek bir karakterdir: ç (U+00E7). Ardından a ve y gelir."}]}],h=[{on:`ASCII kaç bit kullanır, kaç karakter tanımlar?`,arka:`7 bit, 128 karakter (0-127).`},{on:`Unicode ne yapar?`,arka:`Her karaktere tek bir numara (kod noktası) verir. Örnek: ş = U+015F.`},{on:`UTF-8'de Türkçe'ye özgü harfler kaç bayttır?`,arka:`ç, ğ, ı, İ, ö, ş, ü ikişer bayt.`},{on:"`ÅŸ` veya `Ã§` gibi diziler neyi düşündürür?",arka:`UTF-8 metnin tek baytlık başka bir kodlamayla okunduğunu.`},{on:`ASCII metin aynı zamanda geçerli UTF-8 midir?`,arka:`Evet. İlk 128 karakterin baytları aynıdır.`}],g=[{terim:`Karakter kodlaması`,en:`character encoding`,tanim:`Karakterlerin baytlara nasıl çevrileceğini belirleyen kural.`},{terim:`Kod noktası`,en:`code point`,tanim:`Unicode'un bir karaktere verdiği numara. U+ ile yazılır.`},{terim:`ASCII`,en:`ASCII`,tanim:`128 karakterlik, 7 bitlik eski ve yaygın karakter tablosu.`},{terim:`Bozuk metin`,en:`mojibake`,tanim:`Yanlış kodlamayla çözüldüğü için anlamsız görünen metin.`}],_=[{ad:`RFC 3629: UTF-8`,url:`https://www.rfc-editor.org/rfc/rfc3629.html`},{ad:`RFC 20: Ağ alışverişi için ASCII biçimi`,url:`https://www.rfc-editor.org/rfc/rfc20.html`},{ad:`Python belgeleri: Unicode nasıl kullanılır`,url:`https://docs.python.org/3/howto/unicode.html`},{ad:`Unicode SSS: UTF-8, UTF-16, UTF-32 ve BOM`,url:`https://www.unicode.org/faq/utf_bom.html`}],v={Sezgi:`İki arkadaş gizli mesajlaşmak için bir tablo hazırlıyor: 1 = A, 2 = B, 3 = C. Biri "3-1-2" yazıyor, öteki tabloya bakıp "CAB" diye okuyor. Kâğıtta harf yok, yalnız sayı var. Harf, ikisinin de aynı tabloyu kullanmasından doğuyor.

Bir gün birinin eline farklı bir tablo geçerse ne olur? Sayılar aynı kalır ama okunan yazı anlamsızlaşır. Mesaj bozulmamıştır, yalnız yanlış tabloyla okunmuştur. Bir web sayfasında \`ÅŸ\` gördüğünde yaşanan tam olarak budur.

Benzetmenin sınırı: Bu tablolar gizlilik için değildir. Herkese açıktır ve bütün dünya aynı tabloyu kullansın diye yayımlanmıştır. Amaç saklamak değil, anlaşmaktır.`,"Teknik anlatım":`Bilgisayar yalnız bayt saklar. Metni saklamak için iki soruya yanıt gerekir: Her karakterin numarası ne? O numara bayt olarak nasıl yazılacak?

### ASCII: ilk ortak tablo

**ASCII** 7 bit kullanır ve 128 karaktere numara verir. İçinde İngiliz alfabesinin büyük ve küçük harfleri, rakamlar, noktalama ve satır sonu gibi görünmeyen denetim karakterleri vardır.

| Karakter | Onluk | Onaltılık |
|---|---|---|
| \`A\` | 65 | 41 |
| \`a\` | 97 | 61 |
| \`0\` (rakam) | 48 | 30 |
| boşluk | 32 | 20 |
| satır sonu | 10 | 0A |

Üç ayrıntıya dikkat et. Büyük ve küçük harf farklı numaralardır, bu yüzden parolalarda ikisi farklı sayılır. \`0\` rakamının numarası sıfır değil 48'dir; yani "5" yazısı ile 5 sayısı bilgisayar için farklı şeylerdir. Boşluk da bir karakterdir ve yer tutar.

ASCII'de ç, ğ, ı, İ, ö, ş, ü yoktur. Bir baytın geri kalan 128 değeri boş durduğu için farklı ülkeler buraya kendi harflerini koydu. Türkçe için Windows-1254 kullanıldı. Aynı bayt bir ülkede ş, başka bir ülkede bambaşka bir harf oldu. Dosya paylaşınca yazılar bozuluyordu.

### Unicode: herkese bir numara

**Unicode** bu dağınıklığı tek bir büyük tabloyla çözer. Her karaktere yalnız bir numara verir. Numaraya **kod noktası** denir ve \`U+\` ile onaltılık yazılır:

- \`A\` → U+0041 (ASCII'deki 65 ile aynı)
- \`ç\` → U+00E7
- \`ş\` → U+015F
- \`€\` → U+20AC

Unicode numarayı söyler, ama o numaranın dosyada nasıl duracağını söylemez. Bunu kodlama belirler.

### UTF-8: numarayı bayta çevirmek

**UTF-8** en yaygın kodlamadır. Küçük numaralara az, büyük numaralara çok bayt harcar:

| Numara aralığı | Bayt sayısı | Bit kalıbı |
|---|---|---|
| U+0000 - U+007F | 1 | \`0xxxxxxx\` |
| U+0080 - U+07FF | 2 | \`110xxxxx 10xxxxxx\` |
| U+0800 - U+FFFF | 3 | \`1110xxxx 10xxxxxx 10xxxxxx\` |
| U+10000 - U+10FFFF | 4 | \`11110xxx 10xxxxxx 10xxxxxx 10xxxxxx\` |

\`x\` yerlerine numaranın bitleri konur. Baytın başındaki kalıp, okuyana "bu tek başına mı, dizinin başı mı, devamı mı" bilgisini verir. \`10\` ile başlayan her bayt bir devam baytıdır.

\`ş\` için yapalım. U+015F ikilide \`1 0101 1111\`, yani 9 bittir. İki baytlık kalıpta 5 + 6 = 11 bit yer var, bu yüzden başına iki sıfır eklenir: \`00101 011111\`. Kalıba yerleştirince: \`110\`**00101** \`10\`**011111**. Onaltılık yazınca \`C5 9F\`. Laboratuvarda bu tür baytları kendin göreceksin.

Bu tasarımın güzel bir sonucu var: ilk 128 karakterin baytı ASCII ile aynıdır. Eski bir ASCII dosyası hiç değiştirilmeden geçerli bir UTF-8 dosyasıdır.

### Karakter sayısı bayt sayısı değildir

"ağaç" 4 karakter ama 6 bayttır. Bu fark gerçek sorunlar doğurur. Veritabanı sütunu 10 bayt alıyorsa 10 Türkçe harf sığmayabilir. Metni bayt sayısına göre kesen bir program, iki baytlık bir harfi ortasından bölüp bozabilir.

### Program kodlamayı nereden bilir

Baytların üzerinde "ben UTF-8'im" yazmaz. Bu yüzden kodlama ayrıca bildirilir. Web sayfaları bunu \`<meta charset="utf-8">\` satırıyla veya sunucunun yanıtındaki bir başlıkla söyler. Düzenleyiciler çoğu zaman tahmin eder ve tahminini pencerenin altında gösterir. Bazı dosyaların başında **BOM** denen üç baytlık bir işaret (\`EF BB BF\`) bulunur; UTF-8 için zorunlu değildir ve onu beklemeyen programlarda baştaki görünmez karakter yüzünden garip hatalar çıkarabilir.

Yeni bir şey üretirken seçim kolaydır: UTF-8 kullan ve kodlamayı belirt. Eski bir dosya açarken ise önce UTF-8'i dene, bozuksa Türkçe metinler için Windows-1254'ü dene.

### Satır sonu da bir karakterdir

Yeni satıra geçmek de dosyada bayt olarak durur. Linux ve macOS tek bayt kullanır: \`0A\`. Windows'ta geleneksel olarak iki bayt vardır: \`0D 0A\`. Aynı görünen iki metin dosyasının boyutunun satır sayısı kadar farklı olmasının nedeni bu olabilir.

### Aynı görünen farklı karakterler

Unicode büyük olduğu için birbirine çok benzeyen karakterler içerir. Latin \`a\` (U+0061) ile Kiril \`а\` (U+0430) çoğu yazı tipinde aynı görünür ama bilgisayar için farklıdır. Sahte bir web adresi bu benzerlikten yararlanabilir. Oltalama dersinde bu konuya döneceğiz. Şimdilik şunu bil: gözün aynı gördüğü iki yazı, bayt olarak farklı olabilir ve bunu anlamanın yolu baytlara bakmaktır.`,Örnekler:'İlk örnek, dört karakterin numarasını ve UTF-8 baytlarını yazar.\n\n```python calistir\nfor harf in ["A", "ç", "ş", "€"]:\n    numara = ord(harf)\n    baytlar = harf.encode("utf-8")\n    print(harf, numara, baytlar.hex(" "), len(baytlar), "bayt")\n```\n```cikti\nA 65 41 1 bayt\nç 231 c3 a7 2 bayt\nş 351 c5 9f 2 bayt\n€ 8364 e2 82 ac 3 bayt\n```\n\n**Satır satır**\n\n- `for harf in [...]` listedeki her karakter için alttaki satırları yineler.\n- `ord(harf)` karakterin Unicode numarasını onluk verir. 351 onaltılıkta 15F\'dir.\n- `encode("utf-8")` karakteri UTF-8 kuralıyla baytlara çevirir.\n- `hex(" ")` baytları aralarında boşlukla onaltılık yazar.\n- `A` ile `ş` arasındaki tek fark numaranın büyüklüğüdür; 127\'yi geçince ikinci bayt gerekir.\n\nİkinci örnek, bozuk metnin nasıl doğduğunu ve nasıl düzeldiğini gösterir.\n\n```python calistir\nbaytlar = "kuş".encode("utf-8")\nprint(baytlar.decode("cp1254"))\nprint(baytlar.decode("utf-8"))\nprint("5" + "5", 5 + 5)\n```\n```cikti\nkuÅŸ\nkuş\n55 10\n```\n\n**Satır satır**\n\n- İlk satır sözcüğü UTF-8 baytlarına çevirir: `6b 75 c5 9f`.\n- `decode("cp1254")` aynı baytları Windows-1254 tablosuyla okur. O tabloda her bayt ayrı bir harftir, bu yüzden `c5` ve `9f` iki garip karaktere dönüşür.\n- `decode("utf-8")` doğru tabloyu kullanınca harf geri gelir. Veri hiç kaybolmamıştı.\n- Son satır ek bir derstir: tırnak içindeki 5 bir karakterdir, `+` onları yan yana koyar. Tırnaksız 5 bir sayıdır ve toplanır.',"Sık yapılan hatalar":`- **Bozuk metni elle düzeltmeye çalışmak.** Tek tek harf değiştirmek veriyi gerçekten bozar. Düzeltme: Dosyayı doğru kodlamayı seçerek yeniden aç.
- **Bozuk görünen metni kaydetmek.** Yanlış okunan karakterler kalıcı olur. Düzeltme: Önce kodlamayı düzelt, sonra kaydet.
- **"Bir karakter bir bayttır" varsaymak.** Türkçe metinde sınırlar ve kesme işlemleri şaşar. Düzeltme: Sınırın karakterle mi baytla mı ölçüldüğünü belgeden öğren.
- **Unicode ile UTF-8'i aynı şey sanmak.** Biri numara, öteki yazım kuralıdır. Düzeltme: "Numarası ne" ve "baytı ne" sorularını ayrı sor.
- **Sondaki boşluğu gözden kaçırmak.** Boşluk da bayttır. Düzeltme: Şüphelendiğinde baytlara bak.`,Özet:`- Metin, karakterlerin numaralarının baytlara çevrilmiş hâlidir.
- ASCII 128 karakter tanımlar, Türkçe'ye özgü harfleri içermez.
- Unicode her karaktere bir numara verir; UTF-8 onu 1 ile 4 bayt arasında yazar.
- Türkçe'ye özgü harfler UTF-8'de ikişer bayttır. Karakter sayısı ile bayt sayısı farklı olabilir.
- Bozuk görünen metin çoğu zaman yanlış kodlamayla okunmuş sağlam veridir.`},y={id:e,baslik:t,sure:35,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};