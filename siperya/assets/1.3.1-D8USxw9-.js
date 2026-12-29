var e=`1.3.1`,t=`Windows mimarisine bakış`,n=45,r=[`0.3.2`,`0.3.5`],i=[`Kullanıcı kipi ile çekirdek kipi arasındaki farkı ve çökmenin sonuçlarını açıklayabilirsin`,`Açılıştan masaüstüne kadar temel sistem süreçlerini görevleriyle eşleştirebilirsin`,`Windows yollarını, sürücü harflerini ve önemli dizinleri tanıyabilirsin`,`Süreç listesinde ebeveyni veya konumu olağan dışı olan süreci ayırabilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-F`,l=`ajan-inceleyici-10`,u=`2026-12-23`,d={tur:`akis`,baslik:`Hizmet zinciri ve ondan ayrı kullanıcı masaüstü`,adimlar:[{baslik:`wininit.exe`,metin:`Açılışın başlarında oluşur. Oturum 0'da çalışır, kullanıcı masaüstü yoktur.`,kod:`oturum 0`},{baslik:`services.exe`,metin:`Hizmet Denetim Yöneticisidir. Hizmetleri başlatır, durdurur ve izler. Ebeveyni wininit'tir.`,kod:`wininit.exe → services.exe`},{baslik:`svchost.exe`,metin:`DLL olarak yazılmış hizmetleri barındıran ortak konak süreçtir. Aynı anda onlarcası çalışır.`,kod:`services.exe → svchost.exe (birçok)`},{baslik:`Ayrı bir kol: explorer.exe`,metin:`Hizmet zincirinin parçası değildir, kullanıcı oturumunun kabuğudur. Masaüstünden açtığın programların ebeveyni genellikle budur.`,kod:`oturum 1 → explorer.exe → tarayıcı`}]},f=[{yonerge:`Windows yollarında dizinleri hangi karakter ayırır?`,ipucu:`Linux'takinin tersi yönde bir çizgi.`,cevaplar:[`\\`,`ters eğik çizgi`,`ters bölü`,`backslash`],aciklama:"`C:\\Users\\deniz\\not.txt`. Birçok Windows işlevi `/` karakterini de kabul eder ama gösterimde ters eğik çizgi kullanılır."},{yonerge:`Hizmetleri başlatan ve izleyen sürecin adını yaz.`,ipucu:`Hizmet Denetim Yöneticisi (Service Control Manager) bu dosyadadır.`,cevaplar:[`services.exe`,`services`],aciklama:"`svchost.exe` hizmetin çalıştığı konaktır; onu başlatan `services.exe` sürecidir."},{yonerge:"64 bit Windows'ta 32 bit sistem DLL'leri hangi dizindedir? `C:\\Windows\\___`",ipucu:`Adın içinde 64 geçer, bu da kafa karıştırır.`,cevaplar:[`SysWOW64`,`C:\\Windows\\SysWOW64`],aciklama:"WOW64, 64 bit Windows üzerinde 32 bit Windows demektir. `System32` ise 64 bit dosyaları tutar; adı eski yazılımlar bozulmasın diye değişmemiştir."}],p={dil:`python`,yonerge:"`supheli(surecler)` işlevi, adı `svchost.exe` olduğu hâlde (harf büyüklüğü fark etmez) ebeveyni `services.exe` **olmayan** veya yolu `C:\\Windows\\System32\\svchost.exe` **olmayan** süreçlerin PID listesini küçükten büyüğe döndürsün. Her süreç `pid`, `ebeveyn` (PID), `ad` ve `yol` alanlarını taşır. Başlangıç kodu yalnız ada bakıyor.",kurulum:`SURECLER = [
    {"pid": 620, "ebeveyn": 480, "ad": "services.exe", "yol": r"C:\\Windows\\System32\\services.exe"},
    {"pid": 480, "ebeveyn": 4, "ad": "wininit.exe", "yol": r"C:\\Windows\\System32\\wininit.exe"},
    {"pid": 900, "ebeveyn": 620, "ad": "svchost.exe", "yol": r"C:\\Windows\\System32\\svchost.exe"},
    {"pid": 912, "ebeveyn": 620, "ad": "SvcHost.exe", "yol": r"c:\\windows\\system32\\svchost.exe"},
    {"pid": 3300, "ebeveyn": 700, "ad": "explorer.exe", "yol": r"C:\\Windows\\explorer.exe"},
    {"pid": 5120, "ebeveyn": 3300, "ad": "svchost.exe", "yol": r"C:\\Users\\Public\\svchost.exe"},
    {"pid": 4040, "ebeveyn": 620, "ad": "svchost.exe", "yol": r"C:\\ProgramData\\svchost.exe"},
]`,baslangic:`def supheli(surecler):
    return [s["pid"] for s in surecler if s["ad"] == "svchost.exe"]

print(supheli(SURECLER))`,cozum:`BEKLENEN = r"c:\\windows\\system32\\svchost.exe"

def supheli(surecler):
    adlar = {s["pid"]: s["ad"].lower() for s in surecler}
    sonuc = []
    for s in surecler:
        if s["ad"].lower() != "svchost.exe":
            continue
        if adlar.get(s["ebeveyn"]) != "services.exe" or s["yol"].lower() != BEKLENEN:
            sonuc.append(s["pid"])
    return sorted(sonuc)

print(supheli(SURECLER))`,sinama:`assert supheli(SURECLER) == [4040, 5120], f"[4040, 5120] bekleniyordu, {supheli(SURECLER)} geldi."
tek = [{"pid": 7, "ebeveyn": 99, "ad": "SVCHOST.EXE", "yol": r"C:\\Windows\\System32\\svchost.exe"}]
assert supheli(tek) == [7], "Ebeveyni listede bulunmayan svchost da bildirilmeli."
assert supheli([]) == [], "Boş liste için boş liste dönmeli."`,ipuclari:['Önce PID\'den ada giden bir sözlük kur: `adlar = {s["pid"]: s["ad"].lower() for s in surecler}`.',"Windows adlarında harf büyüklüğü ayırt edilmez. Karşılaştırmadan önce iki tarafı da `lower()` ile küçült.","Ebeveyn listede yoksa `adlar.get(...)` `None` döndürür; bu da `services.exe` değildir."],aciklama:"Ad kolayca taklit edilir; ebeveyn ve konum birlikte daha güçlü bir ölçüttür. Bulgu yine de kanıt değil, inceleme nedenidir. Gerçek 64 bit Windows'ta `SysWOW64` altında 32 bitlik meşru bir `svchost.exe` da bulunur; bu görev kuralı sade tutuyor."},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`Kullanıcı kipindeki bir not defteri programı çökerse olağan olarak ne olur?`,secenekler:[{metin:`Bütün sistem mavi ekranla durur`,aciklama:`Bu, çekirdek kipindeki bir hatanın sonucudur.`},{metin:`Yalnız o program kapanır`,dogru:!0,aciklama:`Her sürecin sanal adres alanı kendine özgüdür; bozulma başka sürece yayılmaz.`},{metin:`Aynı kullanıcının bütün programları kapanır`,aciklama:`Süreçler aynı kullanıcıya ait olsa da bellek alanları ayrıdır.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:"Parola doğrulamasından ve yerel güvenlik ilkesinden sorumlu sürecin adı nedir? (`.exe` ile)",cevaplar:[`lsass.exe`,`lsass`],aciklama:`LSASS, Local Security Authority Subsystem Service sözcüklerinin kısaltmasıdır. Kimlik bilgilerini bellekte tuttuğu için saldırganların da hedefidir.`},{id:`s3`,zorluk:`orta`,tur:`secmeli`,soru:"Görev Yöneticisi'nde 60'tan çok `svchost.exe` görüyorsun. İlk yorumun ne olmalı?",secenekler:[{metin:`Olağan olabilir; hizmetler ayrı konaklarda çalışır`,dogru:!0,aciklama:`Windows 10 1703'ten beri 3,5 GB'tan çok RAM'i olan istemcilerde hizmetler çoğunlukla ayrı süreçlere bölünür. Sayıya değil ebeveyne ve yola bak.`},{metin:`Zararlı yazılım çoğalmıştır, fişi çek`,aciklama:`Sayı tek başına belirti değildir. Fişi çekmek bellekteki kanıtı da yok eder.`},{metin:`Fazla olanlar güvenle sonlandırılabilir`,aciklama:`Her biri bir hizmet barındırır; rastgele sonlandırmak ağı veya oturumu bozabilir.`}]},{id:`s4`,zorluk:`orta`,tur:`log`,soru:`Aşağıdaki süreç listesinde hangisi önce incelenir?`,metin:`PID   EBEVEYN        AD            YOL
704   wininit.exe    lsass.exe     C:\\Windows\\System32\\lsass.exe
1180  services.exe   svchost.exe   C:\\Windows\\System32\\svchost.exe
3992  explorer.exe   notepad.exe   C:\\Windows\\System32\\notepad.exe
6216  winword.exe    lsass.exe     C:\\Users\\Public\\lsass.exe`,secenekler:[{metin:`704`,aciklama:"Ebeveyn `wininit.exe`, konum `System32`: beklenen durum."},{metin:`1180`,aciklama:"`services.exe` tarafından başlatılmış ve doğru yerde."},{metin:`3992`,aciklama:`Kullanıcının masaüstünden Not Defteri açması olağandır.`},{metin:`6216`,dogru:!0,aciklama:`Ad sistem sürecini taklit ediyor, ebeveyni Word ve konumu herkesin yazabildiği bir dizin. MITRE ATT&CK bunu T1036.005 altında ele alır.`}]},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:"`Rapor.TXT` ve `rapor.txt` aynı NTFS dizininde olağan ayarlarla yan yana bulunabilir mi?",secenekler:[{metin:`Evet, harfler farklı olduğu için iki ayrı dosyadır`,aciklama:`Linux'ta böyledir. Windows olağan durumda harf büyüklüğünü korur ama ayırt etmez.`},{metin:`Hayır, Windows ikisini aynı ad sayar`,dogru:!0,aciklama:`NTFS harf duyarlılığını destekleyebilir ama bu olağan davranış değildir.`},{metin:`Yalnız yönetici oluşturursa bulunabilir`,aciklama:`Yetki adların nasıl karşılaştırıldığını değiştirmez.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:"32 bitlik bir betik ana süreci `C:\\Windows\\System32\\arac.exe` dosyasını arıyor ve bulamıyor, oysa dosya Gezgin'de görünüyor. En olası neden?",secenekler:[{metin:`Dosya gizli olduğu için 32 bit süreçler onu göremez`,aciklama:`Gizli özniteliği dosyaya erişimi engellemez.`},{metin:"Erişim `SysWOW64` dizinine yönlendirilmiştir",dogru:!0,aciklama:"WOW64 dosya sistemi yönlendiricisi 32 bit süreçlerin `System32` isteğini çevirir. Gerçek dizine `C:\\Windows\\Sysnative` takma adıyla ulaşılır."},{metin:"`System32` yalnız 32 bit programların okuyabildiği bir dizindir",aciklama:`Ad yanıltıcıdır: 64 bit Windows'ta 64 bit dosyaları tutar.`}]}],h=[{on:`Çekirdek kipindeki bir sürücü çökerse ne olur?`,arka:`Bütün sistem durur, çünkü çekirdek kipindeki kod ortak adres alanını paylaşır.`},{on:"`services.exe` ve `svchost.exe` farkı nedir?",arka:`İlki hizmetleri yönetir. İkincisi DLL biçimindeki hizmetlerin çalıştığı konaktır.`},{on:"`System32` ve `SysWOW64` neyi tutar (64 bit Windows)?",arka:"`System32` 64 bit, `SysWOW64` 32 bit sistem dosyalarını."},{on:`Oturum 0 nedir?`,arka:`Hizmetlerin çalıştığı, kullanıcı masaüstünden ayrılmış oturum.`},{on:`Taklit edilmiş bir sistem sürecini ne ele verir?`,arka:`Ebeveyni, dosya yolu, imzası ve çalıştıran hesabı. Ad tek başına yetmez.`}],g=[{terim:`Çekirdek kipi`,en:`kernel mode`,tanim:`İşletim sistemi çekirdeğinin ve sürücülerin çalıştığı ayrıcalıklı işlemci kipi.`},{terim:`Kullanıcı kipi`,en:`user mode`,tanim:`Uygulamaların, belleği birbirinden ayrılmış olarak çalıştığı kısıtlı kip.`},{terim:`Hizmet`,en:`service`,tanim:`Oturum açılmasını beklemeden arka planda çalışabilen program.`},{terim:`Oturum`,en:`session`,tanim:`Bir oturum açma sırasında oluşan süreçleri ve masaüstünü bir arada tutan ortam.`}],_=[{ad:`Microsoft Learn: Kullanıcı kipi ve çekirdek kipi`,url:`https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/user-mode-and-kernel-mode`},{ad:`Microsoft Learn: Service Host süreçlerinin ayrılması`,url:`https://learn.microsoft.com/en-us/windows/application-management/svchost-service-refactoring`},{ad:`Microsoft Learn: Dosya sistemi yönlendiricisi (WOW64)`,url:`https://learn.microsoft.com/en-us/windows/win32/winprog64/file-system-redirector`},{ad:`Microsoft Learn: Dosya, yol ve ad alanı kuralları`,url:`https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file`},{ad:`MITRE ATT&CK T1036.005: Meşru kaynak adını veya konumunu taklit etme`,url:`https://attack.mitre.org/techniques/T1036/005/`}],v={Sezgi:`Büyük bir otel düşün. Misafirlerin kendi odaları vardır; biri odasında su taşırsa öbür odalar etkilenmez. Misafirler kazan dairesine giremez. Sıcak su isterlerse resepsiyonu ararlar, görevli onların yerine işi yapar.

Windows da böyle iki bölgelidir. Uygulamalar odalarda yaşar: bu **kullanıcı kipi**dir. Kazan dairesi ise **çekirdek kipi**dir; bellek, disk ve ağ oradan yönetilir. Bir uygulama dosya okumak istediğinde diske kendisi dokunmaz, çekirdekten ister.

Kazan dairesindeki bir kaza bütün oteli karartır. Bir sürücünün hatasıyla gelen mavi ekran budur.

Benzetmenin sınırı: Otelde personel kimin ne istediğini hatırlar ve yorumlar. Çekirdek yorum yapmaz; isteği yapan sürecin kimlik kartına (erişim belirteci) ve nesnenin izinlerine bakar, sonra evet veya hayır der.`,"Teknik anlatım":"### İki kip\n\n| | Kullanıcı kipi | Çekirdek kipi |\n|---|---|---|\n| Kim çalışır | Uygulamalar, hizmetler | Çekirdek, sürücülerin çoğu |\n| Bellek | Her sürece özel sanal alan | Ortak sanal alan |\n| Çökme | Yalnız o süreç | Bütün sistem |\n\nUygulama bir dosyayı açarken Windows API işlevini çağırır, istek `ntdll.dll` üzerinden çekirdeğe geçer. Linux'taki sistem çağrısının karşılığıdır. Bu ayrım güvenliğin temelidir: kullanıcı kipindeki kod izin denetimini atlayamaz, çekirdeğe yüklenen kötü bir sürücü ise atlayabilir.\n\n### Açılıştan masaüstüne\n\nBilmen gereken süreçler azdır:\n\n| Süreç | Görevi | Olağan ebeveyni |\n|---|---|---|\n| `System` (PID 4) | Çekirdek iş parçacıkları | Yok |\n| `wininit.exe` | Oturum 0'ı hazırlar | Kapanmış bir `smss.exe` |\n| `services.exe` | Hizmetleri yönetir | `wininit.exe` |\n| `lsass.exe` | Kimlik doğrular, güvenlik ilkesini uygular | `wininit.exe` |\n| `svchost.exe` | DLL biçimindeki hizmetleri barındırır | `services.exe` |\n| `explorer.exe` | Masaüstü ve Gezgin | Kapanmış bir süreç |\n\n`wininit.exe` ve `explorer.exe` satırlarında ebeveyn artık çalışmadığı için araçlar boş gösterir; bu tek başına şüphe nedeni değildir. Hizmetler **oturum 0**'da, kullanıcı masaüstleri oturum 1 ve sonrasında yaşar.\n\n### Dosya düzeni\n\nWindows'ta tek kök yoktur; her birim bir **sürücü harfi** alır. Yollar `C:\\Users\\deniz` biçimindedir, ters eğik çizgi ayırır ve harf büyüklüğü ayırt edilmez. Ağdaki yollar `\\\\dosya.lab\\ortak` biçiminde başlar (UNC).\n\n| Dizin | İçeriği |\n|---|---|\n| `C:\\Windows\\System32` | Sistem programları ve kitaplıkları (64 bit) |\n| `C:\\Windows\\SysWOW64` | 32 bit karşılıkları |\n| `C:\\Program Files` | Kurulu uygulamalar; olağan kullanıcı yazamaz |\n| `C:\\ProgramData` | Uygulamaların ortak verisi |\n| `C:\\Users\\<ad>\\AppData` | Kullanıcıya özgü uygulama verisi |\n\n`< > : \" / \\ | ? *` karakterleri dosya adında kullanılamaz. `CON` ve `NUL` gibi eski aygıt adları da yasaktır.\n\n### PowerShell ile bakmak\n\nAşağıdaki komutlar yalnız okur, sistemi değiştirmez. Windows PowerShell 5.1 ve PowerShell 7'de çalışır:\n\n```\nGet-CimInstance Win32_OperatingSystem |\n  Select-Object Caption, Version, BuildNumber, OSArchitecture\n```\n\n`Get-CimInstance` sistem bilgisini bir sınıftan okur, `Select-Object` yalnız istediğin alanları bırakır. Beklenen çıktı dört alanlı küçük bir tablodur; `BuildNumber` güncelleme durumunu anlamak için sürüm adından daha kesindir.\n\n```\nGet-CimInstance Win32_Process -Filter \"Name='svchost.exe'\" |\n  Select-Object ProcessId, ParentProcessId, ExecutablePath\n```\n\n`-Filter` süzmeyi kaynağında yapar. Her satır bir süreçtir. Yönetici olmadan çalıştırırsan başka hesaplara ait bazı süreçlerin yolu **boş** gelir. Boş yol \"gizleniyor\" değil \"okuma yetkin yok\" anlamına da gelir. Risk yalnız mahremiyettir: çıktı kullanıcı adı ve kurulu yazılım bilgisi içerebilir, paylaşmadan önce gözden geçir.",Örnekler:`Dışa aktarılmış bir süreç listesinden ağaç çizelim. Liste kurgusaldır.

\`\`\`python calistir
surecler = [
    (4, 0, "System"), (480, 4, "wininit.exe"), (620, 480, "services.exe"),
    (704, 480, "lsass.exe"), (900, 620, "svchost.exe"), (912, 620, "svchost.exe"),
    (3300, 2990, "explorer.exe"), (4100, 3300, "notepad.exe"),
]
pidler = {pid for pid, _, _ in surecler}

def yaz(ebeveyn, derinlik):
    for pid, ust, ad in surecler:
        if ust == ebeveyn:
            print("  " * derinlik + f"{ad} ({pid})")
            yaz(pid, derinlik + 1)

for ust in sorted({u for _, u, _ in surecler if u not in pidler}):
    yaz(ust, 0)
\`\`\`
\`\`\`cikti
System (4)
  wininit.exe (480)
    services.exe (620)
      svchost.exe (900)
      svchost.exe (912)
    lsass.exe (704)
explorer.exe (3300)
  notepad.exe (4100)
\`\`\`

**Satır satır**

- Her satır \`(PID, ebeveyn PID, ad)\` üçlüsüdür. Gerçek listede \`smss.exe\` ara adımı kapandığı için burada sadeleştirildi.
- \`pidler\` hangi ebeveynlerin hâlâ listede olduğunu bilmek içindir.
- \`yaz\` işlevi bir ebeveynin çocuklarını yazar ve her çocuk için kendini çağırır.
- Döngü, listede bulunmayan ebeveynlerden başlar. \`explorer.exe\` bu yüzden ayrı bir kök olarak görünür.

İkinci örnek, Windows yolunu Linux'ta bile doğru parçalar.

\`\`\`python calistir
from pathlib import PureWindowsPath as Yol

a = Yol(r"C:\\Windows\\System32\\svchost.exe")
b = Yol(r"c:\\windows\\SYSTEM32\\SvcHost.exe")
print(a.drive, a.parent.name, a.name)
print(a == b)
print(Yol(r"C:\\Users\\Public\\svchost.exe").is_relative_to(r"C:\\Windows"))
\`\`\`
\`\`\`cikti
C: System32 svchost.exe
True
False
\`\`\`

**Satır satır**

- \`r"..."\` ham metindir; \`\\S\` gibi parçalar kaçış sayılmaz.
- \`drive\` sürücüyü, \`parent.name\` üst dizini, \`name\` dosya adını verir.
- \`a == b\` doğrudur, çünkü \`PureWindowsPath\` harf büyüklüğünü Windows kuralına göre yok sayar. Düz metin karşılaştırması burada yanılırdı.
- Son satır yolun \`C:\\Windows\` altında olmadığını gösterir. Adı aynı, yeri farklı.`,"Sık yapılan hatalar":"- **`System32` adına bakıp 32 bit sanmak.** 64 bit Windows'ta tersidir. Düzeltme: 32 bit dosyalar `SysWOW64` altındadır.\n- **Tanımadığın süreci hemen sonlandırmak.** Hizmeti durdurabilir, kanıtı silersin. Düzeltme: Önce yol, ebeveyn, hesap ve imzayı not et.\n- **Yalnız ada güvenmek.** Herkes dosyasına `svchost.exe` diyebilir. Düzeltme: Konumu ve ebeveyni birlikte değerlendir.\n- **Yolları harf duyarlı karşılaştırmak.** Tespit kuralı `c:\\WINDOWS` yazımını kaçırır. Düzeltme: Karşılaştırmadan önce küçült veya yol kitaplığı kullan.",Özet:"- Uygulamalar kullanıcı kipinde ayrı bellek alanlarında, çekirdek ve sürücüler ortak ayrıcalıklı alanda çalışır.\n- Hizmet zinciri `wininit.exe` → `services.exe` → `svchost.exe` biçimindedir; `lsass.exe` kimlik doğrular.\n- Yollar sürücü harfiyle başlar, `\\` ile ayrılır ve harf büyüklüğü ayırt edilmez.\n- `System32` 64 bit, `SysWOW64` 32 bit dosyaları tutar.\n- Bir süreci ada göre değil, konum, ebeveyn ve hesap birlikte değerlendir."},y={id:e,baslik:t,sure:45,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};