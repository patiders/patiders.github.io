var e=`1.3.3`,t=`Kayıt defteri (Registry) ve hizmetler`,n=55,r=[`1.3.2`],i=[`Kayıt defterinin anahtar, değer ve kovan (hive) yapısını açıklayabilirsin`,`Bir hizmetin hesabını, başlangıç türünü ve program yolunu okuyabilirsin`,`Tırnaksız hizmet yolu ve zayıf izin gibi yapılandırma hatalarını bulabilirsin`,`Kayıt defterinde değişiklik yapmadan önce güvenli biçimde yedek alabilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-F`,l=`ajan-inceleyici-10`,u=`2026-12-23`,d={tur:`akis`,baslik:`Tırnaksız yolda Windows neyi dener`,adimlar:[{baslik:`Kayıtlı yol`,metin:`Hizmetin program yolu boşluk içeriyor ve tırnak yok. Adın nerede bittiği belirsiz.`,kod:`C:\\Kurgu Araclar\\Ajan Hizmeti\\ajan.exe`},{baslik:`İlk deneme`,metin:`İlk boşluğa kadar olan bölüm program sayılır ve uzantı eklenir.`,kod:`C:\\Kurgu.exe`},{baslik:`İkinci deneme`,metin:`Bulunamazsa sonraki boşluğa kadar uzatılır.`,kod:`C:\\Kurgu Araclar\\Ajan.exe`},{baslik:`Doğru program`,metin:`Öncekilerden hiçbiri yoksa gerçek dosyaya ulaşılır. Yolu tırnağa almak bütün bu denemeleri ortadan kaldırır.`,kod:`"C:\\Kurgu Araclar\\Ajan Hizmeti\\ajan.exe"`}]},f=[{yonerge:`Bilgisayarın tamamını ilgilendiren ayarların bulunduğu kök anahtarın kısaltması nedir?`,ipucu:`HKEY_LOCAL_MACHINE.`,cevaplar:[`HKLM`,`HKLM:`,`HKEY_LOCAL_MACHINE`],aciklama:"`HKCU` ise oturum açmış kullanıcının ayarlarıdır ve `HKEY_USERS` altındaki kendi dalına bağlanır."},{yonerge:"Hizmet anahtarındaki `Start` değeri 2. Hizmetin başlangıç türü nedir?",ipucu:`3 elle, 4 devre dışı demektir.`,cevaplar:[`otomatik`,`automatic`,`auto`],aciklama:`2 açılışta kendiliğinden, 3 istendiğinde başlar, 4 başlamaz.`},{yonerge:"`Get-Service` hizmetin program yolunu göstermiyor. Yolu ve hesabı veren CIM sınıfının adını yaz: `Get-CimInstance ___`",ipucu:`Win32 ile başlar.`,cevaplar:[`Win32_Service`,`-ClassName Win32_Service`,`Get-CimInstance Win32_Service`],aciklama:"`PathName` program yolunu, `StartName` hizmet hesabını taşır."}],p={dil:`python`,yonerge:"`tirnaksiz(csv_metni)` işlevi hizmet listesini okuyup **tırnaksız ve program yolunda boşluk olan** hizmetlerin adlarını, geldikleri sırayla listelesin. Dikkat: `svchost.exe -k ag` gibi satırlarda boşluk yolda değil argümandadır; bunlar bildirilmemeli. Program yolu ilk `.exe` ile biter. Başlangıç kodu bütün boşlukları suçluyor.",kurulum:`CSV = '''Name,StartName,PathName
KurguAjan,LocalSystem,C:\\\\Kurgu Araclar\\\\Ajan Hizmeti\\\\ajan.exe
KurguYedek,LocalSystem,"""C:\\\\Kurgu Araclar\\\\Yedek\\\\yedek.exe"" -gece"
AgKonak,NT AUTHORITY\\\\NetworkService,C:\\\\Windows\\\\System32\\\\svchost.exe -k ag
KurguRapor,LocalSystem,C:\\\\Kurgu Rapor\\\\rapor.EXE -hizmet
KurguSaat,NT AUTHORITY\\\\LocalService,C:\\\\Kurgu\\\\saat.exe
'''`,baslangic:`import csv, io

def tirnaksiz(csv_metni):
    return [s["Name"] for s in csv.DictReader(io.StringIO(csv_metni)) if " " in s["PathName"]]

print(tirnaksiz(CSV))`,cozum:`import csv, io

def tirnaksiz(csv_metni):
    sonuc = []
    for s in csv.DictReader(io.StringIO(csv_metni)):
        yol = s["PathName"].strip()
        if yol.startswith('"'):
            continue
        son = yol.lower().find(".exe")
        program = yol if son < 0 else yol[:son + 4]
        if " " in program:
            sonuc.append(s["Name"])
    return sonuc

print(tirnaksiz(CSV))`,sinama:`g = tirnaksiz(CSV)
assert "AgKonak" not in g, "svchost satırındaki boşluk argümandan geliyor, bildirilmemeli."
assert "KurguYedek" not in g, "Tırnaklı yol güvenlidir, bildirilmemeli."
assert g == ["KurguAjan", "KurguRapor"], f"['KurguAjan', 'KurguRapor'] bekleniyordu, {g} geldi."
assert tirnaksiz("Name,StartName,PathName\\n") == [], "Boş listede boş sonuç dönmeli."`,ipuclari:["Önce tırnakla başlayan yolları atla: `yol.startswith('\"')`.",'Program bölümünü ayır: `yol.lower().find(".exe")` uzantının yerini verir, dört karakter ekle.',`Boşluğu yalnız bu bölümde ara. Uzantı büyük harfli olabilir.`],aciklama:"Bulgu tek başına açık demek değildir. Sömürülebilmesi için olağan kullanıcının `C:\\` veya aradaki bir dizine yazabilmesi de gerekir. Yine de düzeltmesi ucuzdur: tırnak ekle."},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Kayıt defterinde anahtar ile değer arasındaki ilişki hangisine benzer?`,secenekler:[{metin:`Dizin ile içindeki dosyaya`,dogru:!0,aciklama:`Anahtarlar iç içe geçer; değerler adı, türü ve verisi olan yapraklardır.`},{metin:`Kullanıcı ile parolasına`,aciklama:`Değerler gizli bilgi olmak zorunda değildir; çoğu olağan ayardır.`},{metin:`Süreç ile iş parçacığına`,aciklama:`Bunlar çalışma zamanı kavramlarıdır, kayıt defteri ise kalıcı ayar deposudur.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:"32 bitlik bir sayı tutan kayıt defteri değer türünün adı nedir? (`REG_` ile başlar)",cevaplar:[`REG_DWORD`,`DWORD`],aciklama:"`REG_SZ` metin, `REG_EXPAND_SZ` içinde `%SystemRoot%` gibi değişken bulunan metin, `REG_BINARY` ham bayttır."},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:`Bir hizmet yalnız kendi günlük dizinine yazıyor ve ağa çıkmıyor. Hangi hesap en uygundur?`,secenekler:[{metin:`LocalSystem, izin sorunu çıkmasın diye`,aciklama:`Yerel bilgisayarda çok geniş ayrıcalığı vardır. Hizmetteki bir açık bütün sistemi verir.`},{metin:`Bir yöneticinin kişisel hesabı`,aciklama:`Parola değişince hizmet durur, ele geçirilirse yöneticinin yetkisi gider.`},{metin:`LocalService`,dogru:!0,aciklama:`Yerelde en az ayrıcalıkla çalışır, ağa anonim çıkar. Yalnız gereken dizine izin verirsin.`}]},{id:`s4`,zorluk:`orta`,tur:`log`,soru:`Kullanıcı oturum açtığında çalışan kayıtlar aşağıda. Hangisi önce incelenmeli?`,metin:`Anahtar: HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run
KurguSohbet   "C:\\Program Files\\KurguSohbet\\sohbet.exe" --arka
KurguBulut    "C:\\Program Files\\KurguBulut\\esitle.exe"
Guncelleyici  powershell.exe -WindowStyle Hidden -File C:\\Users\\Public\\g.ps1`,secenekler:[{metin:`KurguSohbet, çünkü argümanla başlıyor ve pencere açmadan arkada kalıyor`,aciklama:`Arka planda başlatma seçeneği yaygındır; yol tırnaklı ve olağan yerde.`},{metin:`KurguBulut, çünkü bulut yazılımı`,aciklama:`Eşitleme programının oturumla başlaması beklenir.`},{metin:`Guncelleyici, çünkü ortak dizindeki betiği gizlice çalıştırıyor`,dogru:!0,aciklama:`Herkesin yazabildiği yer, gizli pencere ve genel bir ad bir arada. Run anahtarları kalıcılık için kullanılır: MITRE T1547.001.`}]},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:`Kayıt defterinde bir değeri değiştirmeden önce ilk adım ne olmalı?`,secenekler:[{metin:`Bilgisayarı yeniden başlatmak`,aciklama:`Yeniden başlatma geri dönüş sağlamaz.`},{metin:`Yalnız ilgili anahtarı dışa aktarıp yedeklemek`,dogru:!0,aciklama:"`reg export` ile alınan dosya hem geri dönüş hem değişiklik kanıtıdır."},{metin:"Bütün `HKLM` anahtarının izinlerini açmak",aciklama:`Bu, sistemin tamamını değiştirilebilir kılar ve ayrı bir açık oluşturur.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:"Hizmetin yolu tırnaklı ve `C:\\Program Files` altında. Olağan kullanıcı, hizmetin **kayıt defteri anahtarına** yazabiliyor. Risk var mı?",secenekler:[{metin:`Yok, program dosyasının ve dizininin izinleri doğru olduğu sürece`,aciklama:`Dosyayı değiştirmeye gerek kalmaz; hangi dosyanın çalışacağı anahtarda yazar.`},{metin:`Var, ama yalnız hizmet ağa açıksa`,aciklama:`Bu yerel bir yetki yükseltme yoludur, ağ erişimi gerekmez.`},{metin:"Var, `ImagePath` değeri başka bir programa çevrilebilir",dogru:!0,aciklama:`Hizmet yeniden başladığında o program hizmet hesabıyla çalışır. Anahtarın da izinleri denetlenmelidir.`}]}],h=[{on:`Kovan (hive) nedir?`,arka:"Kayıt defterinin, diskte kendi dosyası olan bölümü. Çoğu `System32\\Config` altındadır."},{on:`Hizmet ayarları hangi anahtardadır?`,arka:"`HKLM\\SYSTEM\\CurrentControlSet\\Services\\<ad>`"},{on:"`Start` değerleri 2, 3, 4 ne demektir?",arka:`Otomatik, elle (istendiğinde), devre dışı.`},{on:`LocalSystem, LocalService, NetworkService farkı nedir?`,arka:`LocalSystem çok yetkilidir. Diğer ikisi yerelde az yetkilidir; ağda LocalService anonim, NetworkService bilgisayar kimliğiyle görünür.`},{on:`Tırnaksız hizmet yolu nasıl düzeltilir?`,arka:"`ImagePath` değerindeki program yolu çift tırnağa alınır, üst dizinlerin yazma izni denetlenir."}],g=[{terim:`Kayıt defteri`,en:`registry`,tanim:`Windows'un ve uygulamaların ayarlarını tutan hiyerarşik veritabanı.`},{terim:`Kovan`,en:`hive`,tanim:`Kayıt defterinin belleğe yüklenen, kendi dosyasıyla saklanan bölümü.`},{terim:`Hizmet hesabı`,en:`service account`,tanim:`Hizmet sürecinin kimliğini ve yetkisini belirleyen hesap.`},{terim:`Kalıcılık`,en:`persistence`,tanim:`Saldırganın yeniden başlatmadan sonra da erişimini sürdürme yöntemi.`}],_=[{ad:`Microsoft Learn: Kayıt defteri kovanları`,url:`https://learn.microsoft.com/en-us/windows/win32/sysinfo/registry-hives`},{ad:`Microsoft Learn: Services kayıt defteri ağacı`,url:`https://learn.microsoft.com/en-us/windows-hardware/drivers/install/hklm-system-currentcontrolset-services-registry-tree`},{ad:`Microsoft Learn: CreateProcess ve boşluklu yollar`,url:`https://learn.microsoft.com/en-us/windows/win32/api/processthreadsapi/nf-processthreadsapi-createprocessa`},{ad:`Microsoft Learn: LocalSystem hesabı`,url:`https://learn.microsoft.com/en-us/windows/win32/services/localsystem-account`},{ad:`Microsoft Learn: LocalService hesabı`,url:`https://learn.microsoft.com/en-us/windows/win32/services/localservice-account`},{ad:`Microsoft Learn: NetworkService hesabı`,url:`https://learn.microsoft.com/en-us/windows/win32/services/networkservice-account`},{ad:`MITRE ATT&CK T1003.002: SAM veritabanı`,url:`https://attack.mitre.org/techniques/T1003/002/`},{ad:`MITRE ATT&CK T1543.003: Windows hizmeti`,url:`https://attack.mitre.org/techniques/T1543/003/`},{ad:`MITRE ATT&CK T1574.009: Tırnaksız yol`,url:`https://attack.mitre.org/techniques/T1574/009/`},{ad:`MITRE ATT&CK T1547.001: Run anahtarları`,url:`https://attack.mitre.org/techniques/T1547/001/`}],v={Sezgi:`Bir binanın kat görevlileri sabah gelmeden önce çalışan ekipler vardır: kazancı, güvenlik, asansör bakımcısı. Kimse onları çağırmaz; bina açılınca işe başlarlar. Windows'ta bunlara **hizmet** denir.

Yönetim odasında kalın bir defter durur. Her ekibin sayfasında şunlar yazar: hangi odadan çıkacak, hangi anahtarla çalışacak, kendiliğinden mi başlayacak yoksa çağrılınca mı? Bu defter **kayıt defteri**dir.

Defterin kendisi de korunmalıdır. Biri bakımcının sayfasındaki oda numarasını değiştirirse, sabah o anahtarla başka biri işe başlar.

Benzetmenin sınırı: Kâğıt defterde yazılana görevli itiraz edebilir. Windows sayfada ne yazıyorsa onu çalıştırır. Yazılanın doğru olup olmadığını senin denetlemen gerekir.`,"Teknik anlatım":"### Kayıt defterinin yapısı\n\nYapı bir dizin ağacına benzer. **Anahtar** dizin gibidir, **değer** ise adı, türü ve verisi olan yapraktır.\n\n| Kök | Kısaltma | İçeriği |\n|---|---|---|\n| `HKEY_LOCAL_MACHINE` | `HKLM` | Bütün bilgisayarın ayarları |\n| `HKEY_CURRENT_USER` | `HKCU` | Oturum açan kullanıcının ayarları |\n| `HKEY_USERS` | `HKU` | Yüklü bütün kullanıcı dalları |\n| `HKEY_CLASSES_ROOT` | `HKCR` | Dosya türleri ve COM kayıtları |\n\nBölümler diskte **kovan** dosyalarında saklanır; çoğu `C:\\Windows\\System32\\Config` altındadır. Kullanıcı kovanı profil dizinindedir. `SAM` kovanı yerel hesapların veritabanıdır ve parola özetlerini de barındırır. İçeriğini okumak SYSTEM düzeyinde erişim ister.\n\nSık göreceğin türler: `REG_SZ` metin, `REG_EXPAND_SZ` değişken içeren metin, `REG_DWORD` 32 bit sayı, `REG_MULTI_SZ` metin listesi.\n\n### Okumak ve yedeklemek\n\nPowerShell kayıt defterini bir sürücü gibi gösterir:\n\n```\nGet-ItemProperty 'HKLM:\\SYSTEM\\CurrentControlSet\\Services\\W32Time' |\n  Select-Object Start, ObjectName, ImagePath\n```\n\nKomut yalnız okur. Saat hizmetinin başlangıç türünü, hesabını ve yolunu verir; `Start` için 2, 3 veya 4 görmen beklenir.\n\nDeğişiklikten önce ilgili anahtarı dışa aktar:\n\n```\nreg export \"HKCU\\Software\\KurguDeneme\" C:\\Yedek\\kurgu.reg\n```\n\nBirinci argüman anahtar, ikincisi hedef dosyadır. Sonradan `/y` eklersen var olan dosyanın üzerine sormadan yazar. **Risk:** yanlış anahtarı değiştirmek Windows'un açılmamasına yol açabilir. Denemeyi yalnız kendi oluşturduğun bir `HKCU` anahtarında yap. İnternetten bulduğun `.reg` dosyasını çift tıklamadan önce metin düzenleyicide oku.\n\n### Hizmetler\n\nHer hizmetin `HKLM\\SYSTEM\\CurrentControlSet\\Services\\<ad>` altında bir anahtarı vardır:\n\n| Değer | Anlamı |\n|---|---|\n| `ImagePath` | Çalışacak program ve argümanları |\n| `Start` | 0 ve 1 sürücüler, 2 otomatik, 3 elle, 4 devre dışı |\n| `ObjectName` | Hizmet hesabı |\n\nHizmetin gücü hesabından gelir. **LocalSystem** yerel bilgisayarda çok geniş ayrıcalık taşır. **LocalService** ve **NetworkService** yerelde az yetkilidir; ağda ilki anonim, ikincisi bilgisayar kimliğiyle görünür.\n\n```\nGet-Service -Name W32Time | Select-Object Name, Status, StartType\n\nGet-CimInstance Win32_Service |\n  Select-Object Name, State, StartMode, StartName, PathName\n```\n\nİlki durumu verir, ikincisi hesabı ve yolu da ekler. İkisi de okur. PowerShell 7'de `Get-Service` nesnesi `BinaryPathName` ve `UserName` alanlarını da taşır; 5.1'de bunlar yoktur, o yüzden CIM sınıfı iki sürümde de güvenli yoldur.\n\nDurum değiştiren `Stop-Service`, `Set-Service -StartupType Disabled` gibi komutlar yönetici yetkisi ister. Bir hizmeti kapatmadan önce ona bağımlı olanlara bak: `Get-Service ad -DependentServices`.\n\n### İki klasik yapılandırma hatası\n\n**Tırnaksız yol.** `C:\\Kurgu Araclar\\Ajan Hizmeti\\ajan.exe` tırnaksız yazılmışsa Windows adın nerede bittiğini bilemez ve sırayla `C:\\Kurgu.exe`, sonra `C:\\Kurgu Araclar\\Ajan.exe` dener. Aradaki bir dizine yazabilen kullanıcı oraya kendi programını koyabilir.\n\n**Zayıf izin.** Program dosyası, dizini veya hizmetin kayıt defteri anahtarı olağan kullanıcıya yazılabilir durumdadır. Bu, 1.3.2'deki izin denetiminin hizmetlere uygulanmış hâlidir.\n\n### Oturumla başlayanlar\n\n`Run` ve `RunOnce` anahtarları (`HKLM` ve `HKCU` altında) kullanıcı oturum açınca program başlatır. `RunOnce` bir kez çalıştırıp kaydı siler. Olağan yazılımlar bunları kullanır, saldırganlar da kalıcılık için.",Örnekler:`Dışa aktarılmış hizmet listesini SQL ile sorgulayalım. Veri kurgusaldır.

\`\`\`sql calistir
CREATE TABLE hizmet (ad TEXT, hesap TEXT, start INTEGER, durum TEXT, yol TEXT);
INSERT INTO hizmet VALUES
 ('KurguAjan','LocalSystem',2,'Running','C:\\Kurgu Araclar\\Ajan Hizmeti\\ajan.exe'),
 ('KurguYedek','LocalSystem',2,'Stopped','"C:\\Kurgu Araclar\\Yedek\\yedek.exe" -gece'),
 ('KurguSaat','NT AUTHORITY\\LocalService',3,'Stopped','C:\\Kurgu\\saat.exe');

SELECT ad, CASE start WHEN 2 THEN 'otomatik' WHEN 3 THEN 'elle' WHEN 4 THEN 'kapalı' END AS baslangic, durum
FROM hizmet WHERE start = 2 AND durum <> 'Running';

SELECT ad, hesap FROM hizmet
WHERE hesap = 'LocalSystem' AND yol NOT LIKE '"%' AND yol LIKE '% %.exe%';
\`\`\`
\`\`\`cikti
ad | baslangic | durum
KurguYedek | otomatik | Stopped

ad | hesap
KurguAjan | LocalSystem
\`\`\`

**Satır satır**

- Tablo, \`Get-CimInstance Win32_Service\` çıktısındaki alanların küçük bir karşılığıdır.
- İlk sorgu açılışta başlaması gerekip çalışmayan hizmeti bulur. Bu bir güvenlik değil, işletim belirtisidir: yedek hizmeti durmuş.
- İkinci sorgu üç koşulu birleştirir: güçlü hesap, tırnakla başlamayan yol, \`.exe\` öncesinde boşluk.
- \`KurguYedek\` boşluk içerdiği hâlde tırnaklı olduğu için elenir.

İkinci örnek, Windows'un tırnaksız yolda hangi adları denediğini üretir.

\`\`\`js calistir
function denenenler(yol) {
  if (yol.startsWith('"')) return [yol.slice(1, yol.indexOf('"', 1))];
  const parca = yol.split(" ");
  const l = [];
  for (let i = 1; i <= parca.length; i++) {
    const aday = parca.slice(0, i).join(" ");
    l.push(/\\.exe$/i.test(aday) ? aday : aday + ".exe");
    if (/\\.exe$/i.test(aday)) break;
  }
  return l;
}
console.log(denenenler("C:\\\\Kurgu Araclar\\\\Ajan Hizmeti\\\\ajan.exe").join("\\n"));
console.log("---");
console.log(denenenler('"C:\\\\Kurgu Araclar\\\\Ajan Hizmeti\\\\ajan.exe" -x').join("\\n"));
\`\`\`
\`\`\`cikti
C:\\Kurgu.exe
C:\\Kurgu Araclar\\Ajan.exe
C:\\Kurgu Araclar\\Ajan Hizmeti\\ajan.exe
---
C:\\Kurgu Araclar\\Ajan Hizmeti\\ajan.exe
\`\`\`

**Satır satır**

- Tırnaklı yolda aday tektir: iki tırnağın arası.
- Tırnaksız yolda her boşluk olası bir bitiştir. Döngü yolu parça parça uzatır.
- Uzantısı olmayan adaya \`.exe\` eklenir; CreateProcess belgesinde anlatılan davranış budur.
- Çıktıdaki ilk iki satır, denetlemen gereken yerleri de söyler: \`C:\\\` ve \`C:\\Kurgu Araclar\` dizinlerine kim yazabiliyor?`,"Sık yapılan hatalar":'- **"Hızlandırma" listesine bakıp hizmet kapatmak.** Bağımlı hizmetler de durur. Düzeltme: Bağımlılıklara bak, tek tek dene, eski değeri not et.\n- **Kayıt defterini temizleme aracı kullanmak.** Kazancı küçük, bozma olasılığı gerçektir. Düzeltme: Yalnız bildiğin anahtarı değiştir.\n- **Hizmeti LocalSystem ile çalıştırıp geçmek.** Düzeltme: LocalService ile başla, eksik izni dizine ver.\n- **`Status` ile `StartType` değerini karıştırmak.** Durdurulan otomatik hizmet yeniden başlatmada geri gelir. Düzeltme: İkisini ayrı denetle.',"Güvenlik döngüsü":`### Neden

Hizmetler oturum açılmadan, çoğu zaman yüksek yetkiyle çalışır. Program yolunu, dosyayı veya anahtarı değiştirebilen kişi o yetkiyi alır. Aynı yerler kalıcılık için de kullanılır: yeni hizmet MITRE'de T1543.003, \`Run\` anahtarı T1547.001 olarak geçer.

### Tespit

Hizmet listesini düzenli olarak dışa aktar ve öncekiyle karşılaştır. Yeni hizmet kurulunca **System** günlüğüne 7045 numaralı olay yazılır. Tırnaksız yolları, \`C:\\Users\` veya \`C:\\ProgramData\` altından çalışan hizmetleri ve gizli pencereyle başlayan \`Run\` kayıtlarını ara.

### Düzeltme

Şüpheli kaydı hemen silme; önce anahtarı dışa aktar, dosyanın özetini al, sonra hizmeti durdur. Yapılandırma hatasında yolu tırnağa al, izinleri daralt, hizmeti yeniden başlatıp çalıştığını doğrula. Yazılım üreticisine de bildir; sonraki güncelleme hatayı geri getirebilir.

### Önleme

Hizmetleri en az yetkili hesapla kur. Programları \`C:\\Program Files\` altında tut. Hizmet ve \`Run\` kayıtlarının onaylı bir listesini sakla, sapmayı uyarıya bağla. Kurulum betiklerinde yolu her zaman tırnakla yaz.`,Özet:"- Kayıt defteri anahtar ve değerlerden oluşur, kovan dosyalarında saklanır; `HKLM` bilgisayarın, `HKCU` kullanıcınındır.\n- Hizmetin üç kritik bilgisi `ImagePath`, `Start` ve `ObjectName` değerleridir.\n- Tırnaksız yol ve yazılabilir dosya, dizin veya anahtar yetki yükseltmeye kapı açar.\n- `Run` anahtarları ve yeni hizmetler kalıcılık için ilk bakılacak yerlerdir.\n- Değiştirmeden önce dışa aktar, sonra doğrula."},y={id:e,baslik:t,sure:55,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};