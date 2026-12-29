var e=`1.3.5`,t=`PowerShell betikleri`,n=60,r=[`1.3.4`],i=[`Türü ve sınırları belirtilmiş parametreler alan bir betik okuyup yazabilirsin`,"Sonlandıran ve sonlandırmayan hata farkını bilerek `try/catch` kurabilirsin","`-WhatIf` desteğiyle değiştiren bir komutu önceden sınayabilirsin",`Çalıştırma ilkesinin neyi önlediğini ve neyi önlemediğini açıklayabilirsin`],a=!0,o=`onayli`,s=1,c=`ajan-yazar-F`,l=`ajan-inceleyici-10`,u=`2026-12-23`,d={tur:`akis`,baslik:`Silen bir betiğin güvenli akışı`,adimlar:[{baslik:`Parametre denetimi`,metin:`Tür ve aralık, gövde çalışmadan sınanır. Uymayan değer betiği başlatmaz.`,kod:`[ValidateRange(1, 365)] [int]$Gun = 30`},{baslik:`Aday listesi`,metin:`Yalnız okuma yapılır. Neyin etkileneceği bir değişkende toplanır.`,kod:`Get-ChildItem ... | Where-Object { ... }`},{baslik:`Onay kapısı`,metin:"`-WhatIf` verildiyse ne yapılacağı yazılır, iş yapılmaz.",kod:`if ($PSCmdlet.ShouldProcess($d.FullName, 'Sil'))`},{baslik:`Sonuç kodu`,metin:`Başarıda 0, yakalanan hatada 1. Zamanlayıcı bu sayıya bakar.`,kod:`exit 0  |  exit 1`}]},f=[{yonerge:"`-Gun` parametresinin yalnız tamsayı almasını sağlayan tür yazımını tamamla: `___$Gun`",ipucu:`Köşeli ayraç içinde tamsayının kısaltması.`,cevaplar:[`[int]`,`[int32]`,`[int]$Gun`],aciklama:"`-Gun yarin` yazılırsa PowerShell gövdeye girmeden hata verir."},{yonerge:"`Get-Item` bulamadığı dosyada olağan durumda uyarıp sürer. `catch` bloğuna düşmesi için hangi parametreyi ve değeri eklersin?",ipucu:`ErrorAction.`,cevaplar:[`-ErrorAction Stop`,`-EA Stop`,`-ErrorAction 'Stop'`,`-ErrorAction "Stop"`,`ErrorAction Stop`],aciklama:"Böylece sonlandırmayan hata sonlandıran hataya çevrilir. `$ErrorActionPreference = 'Stop'` aynı şeyi bütün betik için yapar."},{yonerge:`Betiğin neyi sileceğini silmeden görmek istiyorsun. Komut satırına hangi parametreyi eklersin?`,ipucu:`"Ya şöyle olsaydı" anlamına gelir.`,cevaplar:[`-WhatIf`,`WhatIf`],aciklama:"Betiğin bunu desteklemesi için `SupportsShouldProcess` ve `ShouldProcess` çağrısı gerekir."}],p={dil:`python`,yonerge:'Bir inceleme aracı yaz: `tara(betik)` işlevi PowerShell betiğinin metnini alıp riskli satırların `(satır numarası, kural)` listesini döndürsün. Kurallar: `Invoke-Expression` veya bağımsız `iex` sözcüğü → `"ifade"`; `-ExecutionPolicy Bypass` → `"ilke"`; `ConvertTo-SecureString` ile aynı satırda `-AsPlainText` → `"parola"`. Harf büyüklüğü önemsiz. İlk boş olmayan karakteri `#` olan satırlar atlanır. Bir satır birden çok kurala uyarsa bu sırayla hepsi yazılır.',kurulum:`ORNEK = '''# Eskiden Invoke-Expression kullaniyorduk
$ad = Read-Host "Hizmet"
Invoke-Expression "Get-Service $ad"
$indeks = 3
powershell.exe -executionpolicy bypass -File .\\\\\\\\is.ps1
$p = ConvertTo-SecureString "deneme" -AsPlainText -Force
'''`,baslangic:`def tara(betik):
    bulgu = []
    for no, satir in enumerate(betik.splitlines(), 1):
        if "Invoke-Expression" in satir:
            bulgu.append((no, "ifade"))
    return bulgu

print(tara(ORNEK))`,cozum:`import re

KURALLAR = [
    ("ifade", re.compile(r"\\b(invoke-expression|iex)\\b", re.I)),
    ("ilke", re.compile(r"-executionpolicy\\s+bypass\\b", re.I)),
    ("parola", re.compile(r"convertto-securestring\\b.*-asplaintext\\b", re.I)),
]

def tara(betik):
    bulgu = []
    for no, satir in enumerate(betik.splitlines(), 1):
        if satir.lstrip().startswith("#"):
            continue
        for ad, desen in KURALLAR:
            if desen.search(satir):
                bulgu.append((no, ad))
    return bulgu

print(tara(ORNEK))`,sinama:`g = tara(ORNEK)
assert (1, "ifade") not in g, "Yorum satırı bildirilmemeli."
assert g == [(3, "ifade"), (5, "ilke"), (6, "parola")], f"Beklenen üç bulgu: 3 ifade, 5 ilke, 6 parola. Gelen: {g}"
assert tara("$x | IEX") == [(1, "ifade")], "Büyük harfli IEX yakalanmalı."
assert tara("$iexplore = 1") == [], "iexplore içindeki iex bulgu değildir; sözcük sınırı kullan."
assert tara("iex 'x'; powershell -ExecutionPolicy  Bypass") == [(1, "ifade"), (1, "ilke")], "Bir satırda iki kural da yazılmalı."`,ipuclari:['Önce yorumları ele: `if satir.lstrip().startswith("#"): continue`.',"Harf farkı için `re.I`, sözcük sınırı için `\\b` kullan: `\\b(invoke-expression|iex)\\b`.","Kuralları `(ad, desen)` listesi yap ve her satırda sırayla dene."],aciklama:`Bu bir ön eleme aracıdır. Bulgu, satırın kesin kötü olduğunu değil, bir insanın bakması gerektiğini söyler. Gizlenmiş kodu yakalamaz; onun için betik bloğu günlüğü gerekir.`},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:"Bir PowerShell betiği içinde `param( )` bloğu nerede durur?",secenekler:[{metin:`Betiğin en sonunda, ana akışın hemen ardından`,aciklama:`O zamana kadar gövde çalışmış olurdu.`},{metin:`İlk çalıştırılabilir deyim olarak, en üstte`,dogru:!0,aciklama:"Önünde yorumlar, `#Requires` ve `using` satırları ile `[CmdletBinding()]` bulunabilir."},{metin:"Ayrı bir `.param` dosyasında",aciklama:`Böyle bir dosya türü yoktur.`}]},{id:`s2`,zorluk:`orta`,tur:`secmeli`,soru:`Çalıştırma ilkesi (execution policy) için hangisi doğrudur?`,secenekler:[{metin:`Yanlışlıkla betik çalıştırmayı zorlaştırır, güvenlik sınırı değildir`,dogru:!0,aciklama:`Microsoft bunu açıkça yazar: kullanıcı betiğin içeriğini elle yazarak ilkeyi kolayca aşabilir.`},{metin:"`Restricted` ayarı PowerShell üzerinden gelen saldırıları durdurur",aciklama:`Komutlar etkileşimli olarak yine çalışır ve ilke başlatırken değiştirilebilir.`},{metin:`Yalnız yönetici hesaplarında uygulanır`,aciklama:`Kapsamı kullanıcı, süreç veya bilgisayar olabilir; yönetici olmaya bağlı değildir.`}]},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:"Dosya yokken `catch` neden çalışmıyor?",metin:`try {
    Remove-Item C:\\Kurgu\\yok.txt
    Write-Output "silindi"
}
catch {
    Write-Output "hata yakalandı"
}`,secenekler:[{metin:"`catch` bloğunda hata türü yazılmamış",aciklama:"Türsüz `catch` bütün sonlandıran hataları yakalar."},{metin:"`Remove-Item` burada sonlandırmayan hata üretir",dogru:!0,aciklama:'Hata ekrana yazılır, sonraki satır çalışır ve yanlışlıkla "silindi" görünür. `-ErrorAction Stop` ekle.'},{metin:"`try` yalnız işlevlerin içinde çalışır",aciklama:`Betiğin her yerinde kullanılabilir.`}]},{id:`s4`,zorluk:`orta`,tur:`bosluk`,soru:`Metni kod olarak çalıştıran ve kullanıcı girdisiyle kullanılmaması gereken komutun tam adı nedir?`,cevaplar:[`Invoke-Expression`,`iex`],aciklama:"Bash'teki `eval` komutunun karşılığıdır. Komutu doğrudan çağırıp değeri parametre olarak ver."},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:'`Get-Service -Name $ad` ile `Invoke-Expression "Get-Service -Name $ad"` arasındaki güvenlik farkı nedir?',secenekler:[{metin:`Fark yok; ikisi de aynı hizmet komutunu çalıştırır`,aciklama:"Olağan girdide aynı görünürler, `x; Remove-Item ...` girdisinde ayrılırlar."},{metin:`İlki daha yavaş ama daha güvenlidir`,aciklama:`Doğrudan çağrı daha yavaş değildir.`},{metin:`İlkinde değer tek bir parametre olarak kalır`,dogru:!0,aciklama:`Noktalı virgül komut ayırıcısı olarak yorumlanmaz. İkincide metnin tamamı yeniden kod olarak çözümlenir.`}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:`5.1'de çalışan betikteki \`"işlendi"\` yazısı ekranda bozuk görünüyor. Dosya UTF-8 (BOM'suz) kaydedilmiş. En doğru çözüm?`,secenekler:[{metin:`Betikteki bütün Türkçe harfleri silmek`,aciklama:`Belirtiyi gizler; dosya adı veya veri içindeki harfler yine bozulur.`},{metin:`Betiği BOM'lu UTF-8 olarak kaydetmek`,dogru:!0,aciklama:`Windows PowerShell 5.1, BOM bulamazsa dosyayı sistemin eski kod sayfasıyla okur. PowerShell 7 BOM olmadan da UTF-8 varsayar.`},{metin:`Betiği yönetici olarak çalıştırmak`,aciklama:`Yetki, dosyanın nasıl çözüleceğini değiştirmez.`}]}],h=[{on:"`$ErrorActionPreference = 'Stop'` ne sağlar?",arka:"Komutların sonlandırmayan hataları sonlandıran hataya dönüşür, `catch` onları yakalar."},{on:"`-WhatIf` desteği için iki parça nedir?",arka:"`[CmdletBinding(SupportsShouldProcess)]` ve işi saran `if ($PSCmdlet.ShouldProcess(...))`."},{on:"`RemoteSigned` neyi ister?",arka:`İnternetten geldiği işaretlenmiş betiklerin güvenilen bir yayıncı tarafından imzalanmasını.`},{on:`Olay 4104 nedir?`,arka:`Betik bloğu günlüğü açıkken çalıştırılan PowerShell kodunun kaydı.`},{on:"Bash `set -u` karşılığı nedir?",arka:"`Set-StrictMode -Version Latest`; tanımsız değişken ve alan kullanımını hataya çevirir."}],g=[{terim:`Çalıştırma ilkesi`,en:`execution policy`,tanim:`Betiklerin hangi koşulda yükleneceğini belirleyen, güvenlik sınırı olmayan ayar.`},{terim:`Sonlandıran hata`,en:`terminating error`,tanim:`Akışı kesen ve catch bloğuna düşen hata.`},{terim:`Kuru çalıştırma`,en:`dry run`,tanim:`Değişiklik yapmadan ne yapılacağını gösterme; PowerShell'de -WhatIf.`},{terim:`Betik bloğu günlüğü`,en:`script block logging`,tanim:`Çalışan PowerShell kodunun içeriğini olay günlüğüne yazan ayar.`}],_=[{ad:`Microsoft Learn: about_Execution_Policies (5.1)`,url:`https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_execution_policies?view=powershell-5.1`},{ad:`Microsoft Learn: about_Try_Catch_Finally (5.1)`,url:`https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_try_catch_finally?view=powershell-5.1`},{ad:`Microsoft Learn: ShouldProcess hakkında her şey`,url:`https://learn.microsoft.com/en-us/powershell/scripting/learn/deep-dives/everything-about-shouldprocess`},{ad:`Microsoft Learn: Betik enjeksiyonunu önleme`,url:`https://learn.microsoft.com/en-us/powershell/scripting/security/preventing-script-injection`},{ad:`Microsoft Learn: about_Character_Encoding (5.1)`,url:`https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_character_encoding?view=powershell-5.1`},{ad:`Microsoft Learn: about_Logging, betik bloğu günlüğü (5.1)`,url:`https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_logging?view=powershell-5.1`},{ad:`Microsoft Learn: App Control ve AppLocker karşılaştırması`,url:`https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/appcontrol-and-applocker-overview`},{ad:`Microsoft Learn: robocopy çıkış kodları`,url:`https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/robocopy`},{ad:`MITRE ATT&CK T1059.001: PowerShell`,url:`https://attack.mitre.org/techniques/T1059/001/`}],v={Sezgi:`Bir vinç operatörü düşün. Yükü kaldırmadan önce üç şey yapar: ağırlık etiketi sınırlar içinde mi diye bakar, kancayı boşta bir kez hareket ettirip yolu dener, sonra kaldırır. Halat gerilirse durur ve telsizle haber verir.

İyi bir PowerShell betiği de aynı sırayı izler. Etiketi okumak **parametre denetimi**, boşta deneme \`-WhatIf\`, durup haber vermek \`try/catch\` ve çıkış kodudur.

Ayrıca kabin kapısında "Yetkisiz girilmez" levhası asılıdır. Levha dalgın birini durdurur, kararlı birini durdurmaz. PowerShell'in **çalıştırma ilkesi** bu levhadır, kilit değildir.

Benzetmenin sınırı: Vinç boşta denendiğinde yolun gerçekten açık olduğunu gösterir. \`-WhatIf\` ise yalnız niyeti yazar. Dosyanın kilitli olduğunu veya yetkinin yetmediğini ancak gerçek çalıştırmada görürsün.`,"Teknik anlatım":`### Bir betiğin tamamı

Aşağıdaki betik, bir dizindeki eski \`.log\` dosyalarını siler. \`Remove-EskiGunluk.ps1\` adıyla kaydedilir:

\`\`\`
#Requires -Version 5.1
[CmdletBinding(SupportsShouldProcess)]
param(
    [Parameter(Mandatory)]
    [string]$Dizin,

    [ValidateRange(1, 365)]
    [int]$Gun = 30
)
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

try {
    $sinir = (Get-Date).AddDays(-$Gun)
    $eski = @(Get-ChildItem -LiteralPath $Dizin -Filter *.log -File |
        Where-Object { $_.LastWriteTime -lt $sinir })
    foreach ($d in $eski) {
        if ($PSCmdlet.ShouldProcess($d.FullName, 'Sil')) {
            Remove-Item -LiteralPath $d.FullName
        }
    }
    Write-Output "Eski dosya: $($eski.Count)"
    exit 0
}
catch {
    [Console]::Error.WriteLine("Hata: $($_.Exception.Message)")
    exit 1
}
\`\`\`

Parça parça:

- \`#Requires\` sürüm tutmazsa betiği hiç başlatmaz.
- \`SupportsShouldProcess\` betiğe \`-WhatIf\` ve \`-Confirm\` parametrelerini ekler.
- \`Mandatory\` dizini zorunlu kılar, \`ValidateRange\` gün sayısını 1-365 arasında tutar. 0 yazıp her şeyi silmek mümkün olmaz.
- \`Set-StrictMode\` tanımsız değişkeni hataya çevirir. Bash'teki \`set -u\` ile aynı amaca hizmet eder.
- \`@( ... )\` sonuç tek dosya veya boş olsa da dizi üretir, böylece \`.Count\` güvenilirdir.
- \`-LiteralPath\` köşeli ayraç içeren adların kalıp sanılmasını önler.

Kullanım ve beklenen çıktı:

\`\`\`
.\\Remove-EskiGunluk.ps1 -Dizin C:\\Deneme\\Gunluk -WhatIf

What if: Performing the operation "Sil" on target "C:\\Deneme\\Gunluk\\eski.log".
Eski dosya: 1
\`\`\`

**Risk:** \`-WhatIf\` olmadan dosyalar geri dönüşüm kutusuna gitmeden silinir. İlk denemeyi kendi oluşturduğun bir dizinde ve \`-WhatIf\` ile yap. Betik adının başına \`.\\\` yazman gerekir; PowerShell de bulunduğun dizini kendiliğinden aramaz.

### Hatalar

PowerShell iki tür hata üretir. **Sonlandıran** hata akışı keser ve \`catch\` bloğuna düşer. **Sonlandırmayan** hata kırmızı bir ileti yazar, sonraki satır çalışır. Bulunamayan dosya gibi günlük sorunların çoğu ikinci türdendir. \`-ErrorAction Stop\` tek komut için, \`$ErrorActionPreference = 'Stop'\` bütün betik için onları birinci türe çevirir.

\`catch\` içinde \`$_\` hatanın kendisidir. \`finally\` bloğu hata olsa da olmasa da çalışır, Bash'teki \`trap ... EXIT\` gibi temizlik için kullanılır.

Bir tuzak: \`$ErrorActionPreference\`, 5.1'de \`robocopy.exe\` gibi dış programların başarısızlığını yakalamaz. Onlardan sonra \`$LASTEXITCODE\` değerine bakarsın. Anlamı programa göre değişir: \`robocopy\` bütün dosyaları kopyaladığında 1 döndürür, 8 ve üstü en az bir hata olduğunu bildirir.

### Çalıştırma ilkesi

\`Get-ExecutionPolicy -List\` her kapsamın ayarını gösterir, yalnız okur. İstemci Windows'ta varsayılan \`Restricted\` (betik yok), sunucuda \`RemoteSigned\` değeridir. \`RemoteSigned\`, internetten indirilmiş olarak işaretlenen betikte imza ister, yerel betikte istemez.

Microsoft'un kendi ifadesiyle bu bir güvenlik sınırı değildir. Amacı yanlışlıkla betik çalıştırmayı önlemektir. İlkeyi kalıcı olarak gevşetmek yerine, betiği okuduktan sonra tek dosyanın işaretini \`Unblock-File\` ile kaldırmak daha dar bir değişikliktir.

### Kodlama

5.1, BOM'suz bir \`.ps1\` dosyasını sistemin eski kod sayfasıyla okur ve Türkçe harfler bozulur. İki sürümde de çalışacak betiği **BOM'lu UTF-8** kaydet.`,Örnekler:`Parametre denetimi ile kuru çalıştırmayı burada çalışan JavaScript ile modelleyelim.

\`\`\`js calistir
function eskileriSil(dosyalar, { gun = 30, kuru = false } = {}) {
  if (!Number.isInteger(gun) || gun < 1 || gun > 365) throw new RangeError(\`gun 1-365 olmalı: \${gun}\`);
  const eski = dosyalar.filter((d) => d.yas > gun);
  for (const d of eski) {
    if (kuru) console.log(\`Kuru: \${d.ad} silinirdi\`);
    else dosyalar.splice(dosyalar.indexOf(d), 1);
  }
  return eski.length;
}
const dizin = [{ ad: "a.log", yas: 90 }, { ad: "b.log", yas: 5 }, { ad: "c.log", yas: 45 }];
console.log(eskileriSil(dizin, { kuru: true }), "aday,", dizin.length, "dosya duruyor");
console.log(eskileriSil(dizin), "silindi,", dizin.length, "dosya kaldı");
try {
  eskileriSil(dizin, { gun: 0 });
} catch (e) {
  console.log("Hata:", e.message);
}
\`\`\`
\`\`\`cikti
Kuru: a.log silinirdi
Kuru: c.log silinirdi
2 aday, 3 dosya duruyor
2 silindi, 1 dosya kaldı
Hata: gun 1-365 olmalı: 0
\`\`\`

**Satır satır**

- İlk satırdaki sınama \`ValidateRange\` gibidir: geçersiz değer hiçbir dosyaya dokunmadan durdurur.
- \`eski\` listesi silmeden **önce** tamamlanır. Aynı liste kuru ve gerçek çalıştırmada kullanılır, yoksa deneme yanıltıcı olurdu.
- \`kuru\` doğruysa yalnız yazılır. \`ShouldProcess\` çağrısının \`-WhatIf\` ile yaptığı budur.
- \`gun: 0\` reddedilir. Bu denetim olmasa bütün günlükler silinirdi.

İkinci örnek, enjeksiyonun metin düzeyinde nasıl oluştuğunu gösterir.

\`\`\`python calistir
girdi = "Spooler; Remove-Item C:\\\\Kurgu -Recurse"

metin = f"Get-Service -Name {girdi}"
print("Invoke-Expression şunu çözümler:")
for i, komut in enumerate(metin.split(";"), 1):
    print(f"  {i}. {komut.strip()}")

cagri = ["Get-Service", "-Name", girdi]
print("Doğrudan çağrı:", len(cagri) - 1, "argüman, ad =", repr(cagri[2][:16]))
\`\`\`
\`\`\`cikti
Invoke-Expression şunu çözümler:
  1. Get-Service -Name Spooler
  2. Remove-Item C:\\Kurgu -Recurse
Doğrudan çağrı: 2 argüman, ad = 'Spooler; Remove-'
\`\`\`

**Satır satır**

- \`girdi\` kullanıcının yazdığı metindir ve içinde noktalı virgül vardır.
- Metin birleştirilip yeniden çözümlenince iki ayrı komut ortaya çıkar. Buradaki bölme, PowerShell'in yaptığının yalınlaştırılmış bir modelidir.
- Doğrudan çağrıda aynı metin tek argümandır. Öyle bir hizmet yoktur, komut yalnız "bulunamadı" der.`,"Sık yapılan hatalar":"- **`try` yazıp `-ErrorAction Stop` unutmak.** Hata yakalanmaz, betik \"başarılı\" der. Düzeltme: Betiğin başında `$ErrorActionPreference = 'Stop'`.\n- **İşlevi `F(1, 2)` biçiminde çağırmak.** PowerShell bunu tek dizi argümanı sayar. Düzeltme: `F 1 2`.\n- **Parolayı betiğe yazmak.** Betiği okuyabilen herkes görür. Düzeltme: Etkileşimde `Get-Credential`, hizmetlerde yönetilen kimlik veya gizli bilgi kasası.\n- **Hata alınca `Bypass` ilkesini kalıcı yapmak.** Düzeltme: Betiği oku, `Unblock-File` ile yalnız onu aç.\n- **Boş `catch { }` bırakmak.** Sorun görünmez olur. Düzeltme: En azından günlüğe yaz ve sıfırdan farklı kodla çık.","Güvenlik döngüsü":`### Neden

PowerShell her Windows'ta hazır bulunur ve sistemin her yerine ulaşır. Yönetici için yararlı olan bu güç saldırgan için de yararlıdır (MITRE T1059.001). Yüksek yetkiyle çalışan betikler iki yoldan kötüye kullanılır: girdi koda dönüşür veya betik dosyası değiştirilir.

### Tespit

Betik bloğu günlüğünü grup ilkesiyle aç. Çalışan kodun içeriği, \`Microsoft-Windows-PowerShell/Operational\` günlüğüne 4104 numarayla yazılır. \`Invoke-Expression\`, gizli pencere ve \`-ExecutionPolicy Bypass\` içeren başlatmaları ara. Bunlar meşru araçlarda da görülür, bu yüzden hangi hesabın ve hangi üst sürecin başlattığına birlikte bak.

### Düzeltme

\`Invoke-Expression\` satırını doğrudan komut çağrısına çevir, girdiyi türü belirli bir parametreye bağla. Betiğe yazılmış parolayı silmek yetmez; o parolayı değiştir. Betik dosyasına kimlerin yazabildiğini 1.3.2'deki gibi denetle.

### Önleme

Betikleri sürüm denetiminde tut, ikinci bir kişiye okut ve imzala. Zamanlanmış betiği en dar yetkili hesapla çalıştır, dizinini olağan kullanıcıya yazmaya kapat. Gerçek sınır gereken yerde çalıştırma ilkesine değil, güvenlik özelliği olarak tasarlanmış App Control for Business'a güven. AppLocker onaysız yazılımı azaltan ek bir katmandır, ama Microsoft onu güvenlik özelliği ölçütlerini karşılayan bir sınır saymaz. 4104 kayıtları parola içerebilir; günlüğe erişimi de sınırla.`,Özet:"- Betik `param` bloğuyla başlar; tür ve `Validate...` öznitelikleri girdiyi gövdeden önce denetler.\n- `$ErrorActionPreference = 'Stop'` olmadan çoğu hata `catch` bloğuna düşmez.\n- Değiştiren betiğe `ShouldProcess` ekle, önce `-WhatIf` ile çalıştır.\n- Çalıştırma ilkesi dalgınlığı önler, saldırganı durdurmaz.\n- Girdiyi `Invoke-Expression` ile çalıştırma; parametre olarak ver ve 4104 kaydını izle."},y={id:e,baslik:t,sure:60,onKosullar:r,hedefler:i,guvenlik:!0,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};