var e=`1.3.2`,t=`Kullanıcılar, NTFS izinleri ve UAC`,n=55,r=[`1.3.1`,`0.3.4`],i=[`Hesap, grup, SID ve erişim belirteci arasındaki ilişkiyi açıklayabilirsin`,"`icacls` çıktısındaki harfleri okuyup kimin ne yapabildiğini söyleyebilirsin",`İzin veren ve reddeden kayıtların hangi sırayla değerlendirildiğini uygulayabilirsin`,`UAC'nin neyi koruduğunu, neyi korumadığını ayırabilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-F`,l=`ajan-inceleyici-10`,u=`2026-12-23`,d={tur:`karsilastirma`,baslik:`Yönetici hesabının iki belirteci`,sol:{baslik:`Olağan çalışma`,metin:`Yönetici oturum açsa da masaüstü standart belirteçle çalışır. Yönetici grubunun hakları kullanılmaz.`,kod:`whoami /groups
Mandatory Label\\
  Medium Mandatory Level
# C:\\Windows altına yazma: reddedilir`},sag:{baslik:`UAC onayından sonra`,metin:`Yalnız onaylanan süreç tam yönetici belirtecini alır. Onun başlattığı süreçler de bu belirteci devralır.`,kod:`whoami /groups
Mandatory Label\\
  High Mandatory Level
# C:\\Windows altına yazma: olabilir`}},f=[{yonerge:"`icacls` çıktısında `(M)` hangi hakkı gösterir? (Türkçe veya İngilizce adıyla)",ipucu:`Dosyayı değiştirebilir ve silebilir, ama izinlerini değiştiremez.`,cevaplar:[`değiştirme`,`değiştir`,`modify`,`modify access`,`değiştirme (modify)`],aciklama:"`F` tam denetim, `M` değiştirme, `RX` okuma ve çalıştırma, `R` okuma, `W` yazmadır."},{yonerge:"`BUILTIN\\Users:(I)(RX)` satırındaki `(I)` ne anlatır? Tek sözcükle yaz.",ipucu:`Bu izin dosyanın kendisine verilmemiş, üst dizinden gelmiş.`,cevaplar:[`devralınmış`,`devralınan`,`devralma`,`miras`,`inherited`,`inherit`],aciklama:`Devralınan izni değiştirmek için üst dizine bakman gerekir.`},{yonerge:"Bir dosyada `Muhasebe` grubuna açıkça izin (Allow R), `deniz` hesabına açıkça ret (Deny R) yazılı. deniz bu grubun üyesi. Dosyayı okuyabilir mi? (evet/hayır)",ipucu:`Açık kayıtlar arasında ret önce değerlendirilir.`,cevaplar:[`hayır`,`okuyamaz`],aciklama:`Belirteçteki kimliklerden biri eşleşen bir ret kaydına önce rastlar ve istek reddedilir.`}],p={dil:`js`,yonerge:'`erisim(acl, kimlikler, hak)` işlevini tamamla. `acl` kayıtları **listedeki sırayla** değerlendirilir; her kayıtta `kim`, `tur` (`"izin"` veya `"ret"`) ve `haklar` (dizi) vardır. `kimlikler` kullanıcının adını ve gruplarını içerir. İlk uyan kayıt kararı verir: izin ise `true`, ret ise `false`. Hiçbiri uymazsa `false`. `acl` değeri `null` ise nesnenin izin listesi yoktur ve `true` dönmelidir.',baslangic:`function erisim(acl, kimlikler, hak) {
  return acl.some((k) => kimlikler.includes(k.kim) && k.haklar.includes(hak));
}

const acl = [
  { kim: "deniz", tur: "ret", haklar: ["oku"] },
  { kim: "Muhasebe", tur: "izin", haklar: ["oku", "yaz"] },
];
console.log(erisim(acl, ["deniz", "Muhasebe"], "oku"));`,cozum:`function erisim(acl, kimlikler, hak) {
  if (acl === null) return true;
  for (const k of acl) {
    if (kimlikler.includes(k.kim) && k.haklar.includes(hak)) return k.tur === "izin";
  }
  return false;
}

const acl = [
  { kim: "deniz", tur: "ret", haklar: ["oku"] },
  { kim: "Muhasebe", tur: "izin", haklar: ["oku", "yaz"] },
];
console.log(erisim(acl, ["deniz", "Muhasebe"], "oku"));`,sinama:`const a = [
  { kim: "deniz", tur: "ret", haklar: ["oku"] },
  { kim: "Muhasebe", tur: "izin", haklar: ["oku", "yaz"] },
];
bekle(erisim(a, ["deniz", "Muhasebe"], "oku") === false, "deniz için ret kaydı önce geliyor, sonuç false olmalı.");
bekle(erisim(a, ["deniz", "Muhasebe"], "yaz") === true, "Ret yalnız okumayı kapsıyor; yazma izni geçerli olmalı.");
bekle(erisim(a, ["ece", "Muhasebe"], "oku") === true, "ece gruptan izin almalı.");
bekle(erisim(a, ["mert"], "oku") === false, "Hiçbir kayda uymayan istek reddedilmeli.");
bekle(erisim([], ["mert"], "oku") === false, "Boş liste herkesi reddeder.");
bekle(erisim(null, ["mert"], "oku") === true, "Listenin hiç olmaması herkese açık demektir.");
const b = [
  { kim: "ece", tur: "izin", haklar: ["oku"] },
  { kim: "Stajyer", tur: "ret", haklar: ["oku"] },
];
bekle(erisim(b, ["ece", "Stajyer"], "oku") === true, "Açık izin, devralınmış retten önce gelirse izin geçerlidir.");`,ipuclari:["`some` sırayı ve kaydın türünü önemsemiyor. `for` döngüsüyle ilk uyan kayıtta karar ver.",'Uyan kayıtta `return k.tur === "izin";` yaz. Döngü biterse `return false;`.',"`null` durumunu döngüden önce ele al."],aciklama:`Windows'ta sıra genellikle araçlar tarafından düzenlenir: açık ret, açık izin, devralınan ret, devralınan izin. Boş liste ile listenin hiç olmaması arasındaki fark gerçek ve tehlikelidir.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Windows izin kararlarında bir hesabı içeride hangi değerle tanır?`,secenekler:[{metin:`Ekranda görünen hesap adıyla`,aciklama:`Ad değiştirilebilir; izinler bundan etkilenmez.`},{metin:`SID ile`,dogru:!0,aciklama:`Güvenlik tanımlayıcısı benzersizdir ve yeniden kullanılmaz. Hesabı silip aynı adla açarsan izinler geri gelmez.`},{metin:`Parola özetiyle`,aciklama:`Parola yalnız oturum açarken kimliği kanıtlamak içindir.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:`UAC açılımındaki U, A ve C harfleri hangi üç İngilizce sözcüğün baş harfleridir?`,cevaplar:[`User Account Control`,`User, Account, Control`],aciklama:`Türkçe Windows'ta Kullanıcı Hesabı Denetimi adıyla görünür.`},{id:`s3`,zorluk:`orta`,tur:`log`,soru:`Bir hizmetin programı için hangi satır en ciddi sorundur?`,metin:`C:\\Kurgu\\Hizmet\\ajan.exe NT AUTHORITY\\SYSTEM:(I)(F)
                         BUILTIN\\Administrators:(I)(F)
                         BUILTIN\\Users:(M)
                         KURGU\\Destek:(I)(RX)`,secenekler:[{metin:`SYSTEM için (F)`,aciklama:`İşletim sisteminin kendi dosyalarında tam denetimi olağandır.`},{metin:`Administrators için (F)`,aciklama:`Yöneticilerin kurulu programı yönetmesi beklenir.`},{metin:`Users için (M)`,dogru:!0,aciklama:"Her olağan kullanıcı programı değiştirebilir. Hizmet yüksek yetkiyle çalışıyorsa bu yetki yükseltme yoludur. `(I)` olmadığı için elle eklenmiş."},{metin:`Destek için (RX)`,aciklama:`Okuma ve çalıştırma, dosyayı değiştirmeye izin vermez.`}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:"Paylaşım izni `Everyone: Okuma`, NTFS izni `deniz: Değiştirme`. deniz dosyaya **ağ üzerinden** erişince ne yapabilir?",secenekler:[{metin:`Yalnız okuyabilir`,dogru:!0,aciklama:`Ağdan erişimde iki denetim de geçilmelidir; sonuç dar olandır. Bilgisayarda yerel oturumda yalnız NTFS izni geçerlidir.`},{metin:`Değiştirebilir, NTFS izni üstündür`,aciklama:`İki denetim birbirini ezmez, ikisi de uygulanır.`},{metin:`Hiçbir şey yapamaz, izinler çelişiyor`,aciklama:`Okuma iki tarafta da var, bu yüzden okuyabilir.`}]},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:`UAC penceresi beklenmedik bir anda, tanımadığın bir yayıncı adıyla açıldı. En doğru davranış?`,secenekler:[{metin:`Evet de, sonra bütün diski kapsayan bir virüs taraması yap`,aciklama:`Onaydan sonra süreç tam yönetici yetkisiyle çalışır; tarama geç kalır.`},{metin:`UAC'yi kapat, çok soru soruyor`,aciklama:`Kapatmak her programa sormadan yetki verir.`},{metin:`Hayır de ve pencereyi açan programı araştır`,dogru:!0,aciklama:`UAC tam olarak bu anı görünür kılmak için vardır. Beklemediğin onay isteği bir bulgudur.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:"Dosyada açık `Allow R: ece`, üst dizinden devralınmış `Deny R: Stajyer` var. ece Stajyer grubunda. Olağan sıralamada sonuç nedir?",secenekler:[{metin:`Okuyamaz, ret her zaman üstündür`,aciklama:`Yaygın ama eksik bir kural. Ret yalnız **aynı düzeydeki** izinlerden önce gelir.`},{metin:`Okuyabilir, açık kayıtlar devralınanlardan önce gelir`,dogru:!0,aciklama:`Sıra: açık ret, açık izin, devralınan ret, devralınan izin. İlk uyan kayıt açık izindir.`},{metin:`Windows hata verir ve yöneticiye sorar`,aciklama:`Değerlendirme sessizdir; ilk uyan kayıt kararı verir.`}]}],h=[{on:`ACL, DACL ve ACE nedir?`,arka:`ACE tek bir izin veya ret kaydı. DACL erişim kararındaki kayıt listesi. ACL bu listelerin genel adı.`},{on:"`icacls` harfleri F, M, RX ne demektir?",arka:`Tam denetim, değiştirme, okuma ve çalıştırma.`},{on:"`(OI)(CI)` ne işe yarar?",arka:`İzin dizindeki dosyalara (OI) ve alt dizinlere (CI) aktarılır.`},{on:`Olağan ACE sırası nedir?`,arka:`Açık ret, açık izin, devralınan ret, devralınan izin.`},{on:`Boş DACL ile olmayan DACL farkı nedir?`,arka:`Boş liste herkesi reddeder. Listenin hiç olmaması herkese tam erişim verir.`}],g=[{terim:`Güvenlik tanımlayıcısı`,en:`SID (security identifier)`,tanim:`Hesap veya grubu benzersiz olarak gösteren, S-1-5-... biçimindeki değer.`},{terim:`Erişim belirteci`,en:`access token`,tanim:`Sürecin kimliğini, gruplarını ve ayrıcalıklarını taşıyan nesne.`},{terim:`Erişim denetim kaydı`,en:`ACE (access control entry)`,tanim:`Bir kimliğe izin veren veya reddeden tek kayıt.`},{terim:`Devralma`,en:`inheritance`,tanim:`Üst dizindeki kayıtların alt nesnelere aktarılması.`}],_=[{ad:`Microsoft Learn: Güvenlik tanımlayıcıları`,url:`https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/understand-security-identifiers`},{ad:`Microsoft Learn: Erişim denetim listeleri`,url:`https://learn.microsoft.com/en-us/windows/win32/secauthz/access-control-lists`},{ad:`Microsoft Learn: DACL içindeki kayıt sırası`,url:`https://learn.microsoft.com/en-us/windows/win32/secauthz/order-of-aces-in-a-dacl`},{ad:`Microsoft Learn: icacls`,url:`https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/icacls`},{ad:`Microsoft Learn: Kullanıcı Hesabı Denetimi nasıl çalışır`,url:`https://learn.microsoft.com/en-us/windows/security/application-security/application-control/user-account-control/how-it-works`}],v={Sezgi:`Bir iş merkezine girerken yakana kart takılır. Kartta adın değil, bir numara ve hangi ekiplerde olduğun yazar. Her kapıda bir liste asılıdır. Görevli listeyi yukarıdan aşağı okur ve kartındaki numaralardan birine rastladığı ilk satırda karar verir: "gir" veya "giremez". Liste biterse giremezsin.

Yöneticiysen sana iki kart verirler. Günlük işlerinde mavi kartı takarsın, o da herkesinki gibidir. Kazan dairesine inmen gerektiğinde görevli sorar: "Kırmızı kartı kullanmak istediğine emin misin?" UAC bu sorudur.

Benzetmenin sınırı: Gerçek görevli tuhaf bir davranış görünce şüphelenir. Windows yalnız listeye ve karta bakar. Kırmızı kartla açtığın program ne isterse yapar; kartı ona sen verdin.`,"Teknik anlatım":`### Hesap, grup, SID, belirteç

Her hesabın ve grubun \`S-1-5-...\` biçiminde bir **SID** değeri vardır. İzinler ada değil bu değere yazılır. Bazıları her Windows'ta aynıdır: \`S-1-5-18\` SYSTEM, \`S-1-5-32-544\` yerel Administrators grubu, \`S-1-1-0\` Everyone. Kuralını SID ile yazmak, Türkçe ve İngilizce Windows arasındaki ad farkından da korur.

Oturum açınca Windows sana bir **erişim belirteci** hazırlar: SID'in, gruplarının SID'leri ve ayrıcalıkların. Başlattığın her süreç bunun kopyasını taşır. Bir gruba yeni eklenen kullanıcının oturumu kapatıp açması bu yüzden gerekir; eski belirteç yeni grubu bilmez.

### NTFS izinleri

Linux'taki üç kümenin yerine burada istediğin kadar kayıt içeren bir liste vardır. Her kayıt (ACE) "kim, izin mi ret mi, hangi haklar" der.

| Harf | Hak | Kabaca |
|---|---|---|
| \`F\` | Tam denetim | Her şey, izinleri değiştirmek dahil |
| \`M\` | Değiştirme | Oku, yaz, çalıştır, sil |
| \`RX\` | Okuma ve çalıştırma | Programı kullan |
| \`R\` / \`W\` | Okuma / yazma | Tek tek |

Dizindeki kayıtlar alt nesnelere **devralınır**. \`(OI)\` dosyalara, \`(CI)\` alt dizinlere aktar demektir; \`(I)\` kaydın yukarıdan geldiğini gösterir.

Araçlar kayıtları şu sıraya dizer: açık ret, açık izin, devralınan ret, devralınan izin. Karar sırayla verilir. Buradan iki sonuç çıkar: "ret her zaman kazanır" tam doğru değildir ve gruplardan gelen izinler toplanır. Uyan kayıt yoksa sonuç rettir.

Ağ paylaşımında ayrıca paylaşım izinleri vardır. Ağdan gelen istek iki listeyi de geçmelidir, sonuç **dar** olandır.

### İzinleri okumak ve değiştirmek

Okuma güvenlidir:

\`\`\`
icacls C:\\Veri\\Rapor
Get-Acl C:\\Veri\\Rapor | Select-Object -ExpandProperty Access
\`\`\`

İlk satır kısa harflerle liste verir. İkincisi aynı bilgiyi nesne olarak döndürür: \`FileSystemRights\`, \`AccessControlType\`, \`IdentityReference\`, \`IsInherited\`. Bunlar 1.3.4'teki gibi süzülebilir.

Değiştirme **kalıcıdır** ve yanlış dizinde \`/t\` ile çalıştırılırsa geniş zarar verir. Önce kaydet:

\`\`\`
icacls C:\\Veri\\Rapor /save C:\\Yedek\\rapor-acl.txt /t
icacls C:\\Veri\\Rapor /grant "KURGU\\Muhasebe:(OI)(CI)(M)"
icacls C:\\Veri\\Rapor /remove:g "BUILTIN\\Users"
\`\`\`

\`/save\` izin listesini dosyaya yazar, \`/t\` alt dizinleri de kapsar. \`/grant\` izin ekler. \`/remove:g\` o kimliğe verilen izinleri kaldırır, ama yalnız açık kayıtları; devralınanı üst dizinde düzeltirsin. Beklenen son satır, işlenen ve başarısız dosya sayısıdır. Bu üç komutu yalnız kendi deneme dizininde çalıştır.

### UAC

Yönetici oturum açtığında Windows iki belirteç üretir. Standart olanda yönetici SID'i ve yönetim ayrıcalıkları etkisizdir, masaüstü bununla başlar. Yetki isteyen program açılınca onay penceresi gelir; standart kullanıcıda ise bir yönetici hesabının parolası istenir. Pencere olağan ayarda **güvenli masaüstünde** çizilir ve öbür programlar ona tıklayamaz.

Süreçlerin bir **bütünlük düzeyi** de vardır: düşük, orta, yüksek. Düşük düzeydeki süreç yüksek düzeydekinin verisini değiştiremez.

UAC'nin yapmadığı şey: onayladığın programı denetlemez. Microsoft'un önerisi de günlük hesabın standart hesap olmasıdır; UAC bunun yerine geçmez.`,Örnekler:`Metin olarak dışa aktarılmış izin listesini çözümleyip zayıf kaydı bulalım.

\`\`\`python calistir
import re

metin = r"""C:\\Kurgu\\ajan.exe NT AUTHORITY\\SYSTEM:(I)(F)
                  BUILTIN\\Administrators:(I)(F)
                  BUILTIN\\Users:(M)
C:\\Kurgu\\oku.txt BUILTIN\\Users:(I)(RX)
"""
GENIS = {r"BUILTIN\\Users", "Everyone", r"NT AUTHORITY\\Authenticated Users"}
YAZAR = {"F", "M", "W"}
dosya = ""
for satir in metin.splitlines():
    if satir.startswith("C:"):
        dosya, satir = satir.split(" ", 1)
    kim, haklar = satir.strip().rsplit(":", 1)
    parcalar = re.findall(r"\\(([A-Z,]+)\\)", haklar)
    hak = parcalar[-1]
    if kim in GENIS and YAZAR & set(hak.split(",")):
        kaynak = "devralınmış" if "I" in parcalar[:-1] else "açıkça verilmiş"
        print(f"{dosya}: {kim} -> {hak} ({kaynak})")
\`\`\`
\`\`\`cikti
C:\\Kurgu\\ajan.exe: BUILTIN\\Users -> M (açıkça verilmiş)
\`\`\`

**Satır satır**

- \`GENIS\` herkesi veya neredeyse herkesi kapsayan kimliklerdir; \`YAZAR\` değiştirmeye yeten haklardır.
- Dosya adı yalnız ilk satırda bulunur. Sonraki satırlar aynı dosyaya aittir, bu yüzden \`dosya\` saklanır. Ayrıştırma adda boşluk olmadığını varsayar.
- \`rsplit(":", 1)\` son iki noktadan böler. Kimlikteki ters eğik çizgi sorun çıkarmaz.
- \`findall\` ayraçların içini toplar; sonuncusu hak, öncekiler devralma bilgisidir.
- \`oku.txt\` satırı elenir: geniş bir grup ama yalnız okuma ve çalıştırma.

İkinci örnek, kayıt sırasının sonucu nasıl belirlediğini gösterir.

\`\`\`js calistir
const sira = (k) => (k.devralinan ? 2 : 0) + (k.tur === "ret" ? 0 : 1);
const kayitlar = [
  { kim: "Stajyer", tur: "ret", devralinan: true },
  { kim: "ece", tur: "izin", devralinan: false },
  { kim: "Personel", tur: "izin", devralinan: true },
];
const liste = [...kayitlar].sort((a, b) => sira(a) - sira(b));
liste.forEach((k, i) => console.log(i + 1, k.kim, k.tur, k.devralinan ? "devralınan" : "açık"));
const karar = (kimler) => liste.find((k) => kimler.includes(k.kim))?.tur ?? "ret (kayıt yok)";
console.log("ece:", karar(["ece", "Stajyer", "Personel"]));
console.log("can:", karar(["can", "Stajyer", "Personel"]));
console.log("misafir:", karar(["misafir"]));
\`\`\`
\`\`\`cikti
1 ece izin açık
2 Stajyer ret devralınan
3 Personel izin devralınan
ece: izin
can: ret
misafir: ret (kayıt yok)
\`\`\`

**Satır satır**

- \`sira\` dört öbeğe 0'dan 3'e puan verir: açık ret, açık izin, devralınan ret, devralınan izin.
- \`find\` kullanıcının kimliklerinden birine uyan **ilk** kaydı bulur.
- \`ece\` aynı reddedilen gruptadır ama kendi açık kaydı önce gelir.
- \`can\` için önce devralınan ret eşleşir; Personel izni hiç sınanmaz.
- \`misafir\` hiçbir kayda uymaz ve reddedilir. Bu sadeleştirilmiş modelde tek bir hak vardır.`,"Sık yapılan hatalar":'- **Sorunu `Everyone: Full Control` ile çözmek.** Herkes dosyayı ve izinlerini değiştirebilir. Düzeltme: Gereken gruba `M` veya `RX` ver.\n- **Kişiye tek tek izin yazmak.** Kişi ayrılınca kayıtlar kalır. Düzeltme: Gruba izin ver, üyeliği yönet.\n- **Ret kaydını sık kullanmak.** Sonucu öngörmek zorlaşır. Düzeltme: İzni hiç verme; ret, istisna için kalsın.\n- **Yönetici hesabıyla günlük iş yapmak.** Tek yanlış "Evet" tam yetkidir. Düzeltme: Standart hesap kullan.\n- **Devralınan izni dosyada silmeye çalışmak.** Düzeltme: `(I)` görüyorsan üst dizine git.',"Güvenlik döngüsü":"### Neden\n\nKurulum programları ve aceleci yöneticiler bazen geniş gruplara yazma izni bırakır. Dosya bir hizmet veya zamanlanmış görev tarafından yüksek yetkiyle çalıştırılıyorsa, onu değiştirebilen olağan kullanıcı o yetkiye ulaşır (CWE-732).\n\n### Tespit\n\nYüksek yetkiyle çalışan programların ve bulundukları dizinlerin izinlerini tara. `Users`, `Authenticated Users` veya `Everyone` için `F`, `M`, `W` ara. `whoami /groups` ile kendi belirtecini, `Get-LocalGroupMember -Group Administrators` ile yönetici listesini gözden geçir. Türkçe Windows'ta grup adı farklı olabilir; `-SID S-1-5-32-544` her dilde çalışır.\n\n### Düzeltme\n\nÖnce `icacls /save` ile mevcut durumu kaydet. Geniş yazma kaydını kaldır, gereken gruba en dar hakkı ver, sonra iki hesapla dene: çalışması gereken çalışmalı, yazmaması gereken yazamamalı. Dosya uzun süre açık kaldıysa özetini güvenilir kopyayla karşılaştır; izin düzeltmek değiştirilmiş dosyayı temizlemez.\n\n### Önleme\n\nProgramları olağan kullanıcının yazamadığı `C:\\Program Files` altına kur. Günlük hesapları standart tut, yönetici hesabını ayır. UAC'yi güvenli masaüstü ayarıyla açık bırak. Beklenen izin listesini belgele ve düzenli taramayla karşılaştır.",Özet:"- İzinler SID'e yazılır; süreç, oturum açılışında hazırlanan belirteci taşır.\n- `icacls` harfleri: `F` tam, `M` değiştirme, `RX` okuma ve çalıştırma, `(I)` devralınmış.\n- Sıra açık ret, açık izin, devralınan ret, devralınan izindir; ilk uyan karar verir, uyan yoksa erişim yoktur.\n- Ağ paylaşımında paylaşım ve NTFS izinlerinin dar olanı geçerlidir.\n- UAC yetki yükseltmeyi görünür kılar, ama onayladığın programı denetlemez."},y={id:e,baslik:t,sure:55,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};