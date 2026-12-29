var e=`1.3.4`,t=`PowerShell: komutlar ve nesne hattı`,n=55,r=[`1.3.1`],i=["Fiil-Ad biçimindeki komutları tahmin edip `Get-Help` ve `Get-Command` ile bulabilirsin",`Borudan metin değil nesne geçtiğini ve bunun ne kazandırdığını açıklayabilirsin`,"`Where-Object`, `Sort-Object`, `Select-Object`, `Group-Object` ile sorgu kurabilirsin",`Windows PowerShell 5.1 ile PowerShell 7 arasındaki temel farkları sayabilirsin`],a=!1,o=`onayli`,s=1,c=`ajan-yazar-F`,l=`ajan-inceleyici-10`,u=`2026-12-23`,d={tur:`karsilastirma`,baslik:`Borudan ne geçiyor?`,sol:{baslik:`Bash, metin`,metin:`Komut satırlar üretir. Sonraki komut hangi sütunun ne olduğunu konumundan tahmin eder.`,kod:`ps aux | awk '$3 > 50 {print $2}'
# 3. sütun gerçekten CPU mu?
# Çıktı biçimi değişirse bozulur.`},sag:{baslik:`PowerShell, nesne`,metin:`Komut alanları adlandırılmış nesneler üretir. Sonraki komut alanı adıyla ister.`,kod:`Get-Process |
  Where-Object { $_.CPU -gt 50 } |
  Select-Object Id
# CPU burada yüzde değil, toplam işlemci saniyesidir.
# Ekrandaki görünüm yalnız gösterimdir.`}},f=[{yonerge:`Hizmetleri listeleyen komutu yaz. Kural: Fiil-Ad, ad tekildir.`,ipucu:`Almak fiili ve hizmet sözcüğünün İngilizcesi.`,cevaplar:[`Get-Service`],aciklama:"`Get-` fiili okur, değiştirmez. `Get-Process`, `Get-ChildItem`, `Get-Date` aynı kalıptadır."},{yonerge:"Bunu, durumu `Running` olanları bırakan bir süzgeçle sürdür. Yalnız borudan sonrasını yaz: `Get-Service | ___`",ipucu:"`Where-Object`, süslü ayraç, `$_` ve `-eq`.",cevaplar:[`Where-Object { $_.Status -eq 'Running' }`,`Where-Object {$_.Status -eq 'Running'}`,`Where-Object { $_.Status -eq "Running" }`,`Where-Object {$_.Status -eq "Running"}`,`Where-Object Status -eq Running`,`Where-Object Status -eq 'Running'`,`Where-Object -Property Status -eq 'Running'`,`? { $_.Status -eq 'Running' }`,`? Status -eq Running`,`where Status -eq Running`],aciklama:"`$_` o an borudan geçen nesnedir. Karşılaştırma `==` ile değil `-eq` ile yapılır."},{yonerge:"Sonuçtan yalnız `Name` alanını bırakmak için hangi komutu eklersin? (alan adıyla birlikte)",ipucu:`Seçmek fiili.`,cevaplar:[`Select-Object Name`,`| Select-Object Name`,`Select-Object -Property Name`,`select Name`],aciklama:"`Select-Object -ExpandProperty Name` yazsaydın nesne yerine düz metin alırdın."},{yonerge:`Bir nesnenin hangi alan ve yöntemlere sahip olduğunu gösteren komut nedir?`,ipucu:`Üye sözcüğünün İngilizcesi.`,cevaplar:[`Get-Member`,`gm`,`| Get-Member`],aciklama:"Alan adını tahmin etmek yerine `komut | Get-Member` ile bak."}],p={dil:`js`,yonerge:`Şu PowerShell satırının yaptığını JavaScript dizisiyle kur:

\`Get-Service | Where-Object { $_.Status -eq 'Stopped' -and $_.StartType -eq 'Automatic' } | Sort-Object Name | Select-Object Name, DisplayName\`

\`durmusOtomatik(hizmetler)\` yeni bir dizi döndürsün. Karşılaştırmalar PowerShell'deki gibi harf büyüklüğünü ayırmamalı ve sonuç nesnelerinde yalnız iki alan bulunmalı. Gelen diziyi değiştirme.`,baslangic:`function durmusOtomatik(hizmetler) {
  return hizmetler.filter((h) => h.Status === "Stopped");
}

console.log(durmusOtomatik([
  { Name: "KurguYedek", DisplayName: "Kurgu Yedek", Status: "stopped", StartType: "Automatic" },
  { Name: "KurguAjan", DisplayName: "Kurgu Ajan", Status: "Running", StartType: "Automatic" },
]));`,cozum:`const esit = (a, b) => a.toLowerCase() === b.toLowerCase();

function durmusOtomatik(hizmetler) {
  return hizmetler
    .filter((h) => esit(h.Status, "Stopped") && esit(h.StartType, "Automatic"))
    .sort((a, b) => a.Name.toLowerCase().localeCompare(b.Name.toLowerCase(), "en"))
    .map(({ Name, DisplayName }) => ({ Name, DisplayName }));
}

console.log(durmusOtomatik([
  { Name: "KurguYedek", DisplayName: "Kurgu Yedek", Status: "stopped", StartType: "Automatic" },
  { Name: "KurguAjan", DisplayName: "Kurgu Ajan", Status: "Running", StartType: "Automatic" },
]));`,sinama:`const h = [
  { Name: "Yedek", DisplayName: "Y", Status: "Stopped", StartType: "automatic", Pid: 1 },
  { Name: "ajan", DisplayName: "A", Status: "STOPPED", StartType: "Automatic", Pid: 2 },
  { Name: "Baski", DisplayName: "B", Status: "Stopped", StartType: "Manual", Pid: 3 },
  { Name: "Web", DisplayName: "W", Status: "Running", StartType: "Automatic", Pid: 4 },
];
const s = durmusOtomatik(h);
bekle(s.length === 2, "İki hizmet kalmalıydı, " + s.length + " kaldı. Harf büyüklüğü ve StartType koşuluna bak.");
bekle(s[0].Name === "ajan" && s[1].Name === "Yedek", "Sonuç ada göre sıralı olmalı.");
bekle(Object.keys(s[0]).sort().join() === "DisplayName,Name", "Yalnız Name ve DisplayName alanları kalmalı.");
bekle(h[0].Name === "Yedek" && h.length === 4, "Gelen dizi değişmemeli.");`,ipuclari:["Boru zinciri dizide `filter`, `sort`, `map` sırasına karşılık gelir.","`-eq` harf ayırmaz; iki tarafı da `toLowerCase()` ile küçült.","`map(({ Name, DisplayName }) => ({ Name, DisplayName }))` yalnız iki alanı bırakır. `filter` yeni dizi ürettiği için ardından `sort` güvenlidir."],aciklama:"Her aşama adı belli alanlarla çalışır; satır kesme veya sütun sayma yoktur. Alanı `Select-Object` ile attıktan sonra ona göre süzemezsin, bu yüzden sıra önemlidir."},m=[{id:`s1`,zorluk:`kolay`,tur:`secmeli`,soru:`PowerShell'de komut adlarının kalıbı nedir?`,secenekler:[{metin:"Kısaltılmış tek sözcük (`ls`, `rm`)",aciklama:"Bunlar takma addır; asıl adlar `Get-ChildItem` ve `Remove-Item` biçimindedir."},{metin:`Fiil-Ad`,dogru:!0,aciklama:"`Get-Service`, `Stop-Process` gibi. Kalıbı bilince bilmediğin komutu tahmin edebilirsin."},{metin:`Ad.Fiil()`,aciklama:`Bu, nesnelerin yöntem çağırma yazımıdır.`}]},{id:`s2`,zorluk:`kolay`,tur:`bosluk`,soru:'`Where-Object` içinde "büyüktür" karşılaştırmasını yapan işleci yaz.',cevaplar:[`-gt`,`-igt`],aciklama:"`>` PowerShell'de de dosyaya yönlendirmedir. `$_.CPU > 50` yazmak `50` adlı dosya oluşturur."},{id:`s3`,zorluk:`orta`,tur:`hata`,soru:`Bu satır neden boş sonuç veriyor?`,metin:`Get-Service |
  Select-Object Name, DisplayName |
  Where-Object { $_.Status -eq 'Running' }`,secenekler:[{metin:"`Select-Object` sonrasında `Status` alanı kalmadı",dogru:!0,aciklama:"Yeni nesnede yalnız iki alan var. `$_.Status` boştur ve hiçbir satır uymaz. Süzgeci öne al."},{metin:"`-eq` metinle çalışmaz",aciklama:"`-eq` metinleri harf ayırmadan karşılaştırır."},{metin:"`Get-Service` yalnız yönetici ile sonuç verir",aciklama:`Olağan kullanıcı da hizmet listesini görebilir.`}]},{id:`s4`,zorluk:`orta`,tur:`secmeli`,soru:'`"5" + 3` ifadesinin sonucu nedir?',secenekler:[{metin:`8`,aciklama:'`5 + "3"` yazsaydın 8 olurdu; dönüşümü soldaki değer belirler.'},{metin:`Tür hatası`,aciklama:`PowerShell burada kendisi dönüştürür, hata vermez.`},{metin:`53`,dogru:!0,aciklama:`Soldaki metin olduğu için sağdaki sayı metne çevrilir ve birleştirilir.`}]},{id:`s5`,zorluk:`orta`,tur:`secmeli`,soru:"Betikte `Get-EventLog` kullanan bir ekip PowerShell 7'ye geçti ve komut bulunamadı. Doğru yaklaşım nedir?",secenekler:[{metin:"`Get-WinEvent` kullanmak",dogru:!0,aciklama:"`Get-EventLog` PowerShell 7'de yoktur. `Get-WinEvent` iki sürümde de bulunur ve yeni günlükleri de okur."},{metin:`PowerShell 7'yi yönetici olarak açmak`,aciklama:`Eksik komut yetkiyle geri gelmez.`},{metin:"Komutu `cmd` içinden çağırmak",aciklama:"`Get-EventLog` bir PowerShell komutudur, `cmd` onu tanımaz."}]},{id:`s6`,zorluk:`zor`,tur:`secmeli`,soru:"`Get-Process | Format-Table Name, CPU | Export-Csv s.csv` dosyada anlamsız alanlar oluşturuyor. Neden?",secenekler:[{metin:"`Export-Csv` ondalıklı sayıları dosyaya doğru biçimde yazamaz",aciklama:`Sayılar metin olarak yazılır, sorun bu değil.`},{metin:"`CPU` alanı salt okunurdur",aciklama:`Okumak için yazılabilir olması gerekmez.`},{metin:"`Format-Table` çıktısı süreç değil, görüntüleme yönergesidir",dogru:!0,aciklama:"`Format-*` komutları yalnız ekran içindir ve hattın sonunda durur. Dosya için `Select-Object` kullan."}]}],h=[{on:`Borudan geçen nesneye nasıl erişilir?`,arka:"`$_` veya `$PSItem`; alanı `$_.Ad` ile."},{on:"`-eq`, `-ne`, `-gt`, `-like`, `-match` ne yapar?",arka:`Eşit, eşit değil, büyük, joker kalıp, düzenli ifade. Hepsi olağan durumda harf ayırmaz.`},{on:`Komutu, yardımı ve alanları nasıl keşfedersin?`,arka:"`Get-Command *hizmet*`, `Get-Help komut -Examples`, `komut | Get-Member`."},{on:"`Format-Table` nereye yazılır?",arka:`Hattın en sonuna. Ardından süzme veya dışa aktarma yapılmaz.`},{on:`Tek ve çift tırnak farkı nedir?`,arka:"Çift tırnak `$degisken` ve `$(ifade)` açar, tek tırnak açmaz."}],g=[{terim:`Komutçuk`,en:`cmdlet`,tanim:`PowerShell'in Fiil-Ad biçimindeki yerleşik komutu.`},{terim:`Nesne`,en:`object`,tanim:`Adlandırılmış alanları ve yöntemleri olan veri birimi.`},{terim:`Boru hattı`,en:`pipeline`,tanim:`Bir komutun ürettiği nesneleri sonrakine aktaran zincir.`},{terim:`Takma ad`,en:`alias`,tanim:"Bir komut için kısa ad; `ls` ile `Get-ChildItem` gibi."}],_=[{ad:`Microsoft Learn: about_Pipelines (5.1)`,url:`https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_pipelines?view=powershell-5.1`},{ad:`Microsoft Learn: about_Comparison_Operators (5.1)`,url:`https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_comparison_operators?view=powershell-5.1`},{ad:`Microsoft Learn: Windows PowerShell 5.1 ile PowerShell 7 farkları`,url:`https://learn.microsoft.com/en-us/powershell/scripting/whats-new/differences-from-windows-powershell`},{ad:`Microsoft Learn: Get-Service (5.1)`,url:`https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-service?view=powershell-5.1`}],v={Sezgi:`Bir depoda iki ekip var. Birinci ekip kolileri birbirine aktarırken içindekileri bir kâğıda yazar ve kâğıdı uzatır: "mavi kazak 3 adet M beden". Sonraki kişi kâğıdı okuyup üçüncü sözcüğün sayı olduğunu tahmin eder. Yazı biçimi değişirse şaşırır. Bash borusu böyle çalışır.

İkinci ekip kolinin kendisini uzatır. Üzerinde etiketli bölmeler vardır: Renk, Adet, Beden. Sonraki kişi "Adet bölmesine bak" der ve bulur. PowerShell borusu budur.

Ekranda gördüğün tablo, kolinin fotoğrafıdır. Fotoğrafta altı alan görünür ama kolide altmış alan olabilir.

Benzetmenin sınırı: Koliyi açmak bedava değildir. Çok büyük dosyalarda nesne oluşturmak düz metin süzmekten yavaş olabilir; o zaman süzmeyi kaynağına yaptırırsın.`,"Teknik anlatım":"### Komutları bulmak\n\nBütün komutlar **Fiil-Ad** kalıbındadır. Fiiller sınırlı bir listeden gelir: `Get` okur, `Set` değiştirir, `New` oluşturur, `Remove` siler, `Start` ve `Stop` başlatır, durdurur. Üç keşif komutu yeter:\n\n```\nGet-Command -Noun Service\nGet-Help Get-Service -Examples\nGet-Service | Get-Member\n```\n\nİlki adında Service bulunan komutları, ikincisi örnekleri, üçüncüsü nesnenin alan ve yöntemlerini listeler. Üçü de yalnız okur. Yardım metni eksik görünürse yerel yardım dosyaları kurulmamıştır; `Get-Help ad -Online` tarayıcıda belgeyi açar.\n\nParametreler tire ile başlar ve adları tamdır: `-Name`, `-Path`, `-Recurse`. `ls`, `cat`, `rm` yazınca da bir şeyler olur, çünkü bunlar Windows'ta **takma addır**. Ama `ls -la` hata verir; arkasındaki komut `Get-ChildItem` ve öyle bir parametresi yoktur. Betikte tam adı kullan.\n\n### Nesne hattı\n\nBoru metin değil nesne taşır. Beş komut işlerin çoğunu görür:\n\n| Komut | İşi | SQL karşılığı |\n|---|---|---|\n| `Where-Object` | Süzer | `WHERE` |\n| `Select-Object` | Alan veya ilk n kaydı seçer | `SELECT`, `LIMIT` |\n| `Sort-Object` | Sıralar | `ORDER BY` |\n| `Group-Object` | Gruplar ve sayar | `GROUP BY` |\n| `Measure-Object` | Sayar, toplar | `COUNT`, `SUM` |\n\nBir örneği aşama aşama oku:\n\n```\nGet-Service |\n  Where-Object { $_.Status -eq 'Stopped' -and $_.StartType -eq 'Automatic' } |\n  Sort-Object Name |\n  Select-Object Name, DisplayName\n```\n\n- `Get-Service` her hizmet için bir nesne üretir.\n- `Where-Object` süslü ayraç içindeki koşulu her nesnede sınar; `$_` eldeki nesnedir.\n- `Sort-Object` ada göre dizer, `Select-Object` iki alan bırakır.\n\nBeklenen çıktı iki sütunlu bir tablodur ve boş olabilir. Komut yalnız okur, riski yoktur. Her otomatik hizmetin sürekli çalışması gerekmez; listedeki ad bir arıza değil, sorulacak bir sorudur.\n\nSıra önemlidir. `Select-Object` alanı attıysa sonraki komut onu göremez. Alan adını yanlış yazarsan hata almazsın, değer boş gelir. Şüphelenince araya `| Get-Member` koy.\n\n### Karşılaştırma ve türler\n\n`-eq -ne -gt -ge -lt -le` karşılaştırır. `-like` joker (`*.log`), `-match` düzenli ifade kullanır. Hepsi harf büyüklüğünü **ayırmaz**; ayırmak için başa `c` eklenir: `-ceq`. Birleştirmek için `-and`, `-or`, `-not` yazılır.\n\nTür dönüşümünü soldaki değer belirler: `\"5\" + 3` metindir ve `53` olur, `5 + \"3\"` sayıdır ve `8` olur.\n\n### Gösterim ve veri\n\nEkrandaki tablo, nesnenin kısa görünümüdür. `Format-Table` ve `Format-List` yalnız bu görünümü değiştirir ve hattın **sonunda** durur. Veriyi kaydetmek için:\n\n```\nGet-Service | Select-Object Name, Status, StartType |\n  Export-Csv .\\hizmetler.csv -NoTypeInformation -Encoding UTF8\n```\n\n`Export-Csv` dosya oluşturur ve aynı adlı dosyanın üzerine sormadan yazar; bunu önlemek için `-NoClobber` ekle. `-NoTypeInformation` 5.1'in ilk satıra yazdığı `#TYPE` bilgisini kapatır, PowerShell 7'de bu satır zaten yazılmaz.\n\n### İki sürüm\n\n| | Windows PowerShell 5.1 | PowerShell 7 |\n|---|---|---|\n| Program | `powershell.exe` | `pwsh.exe` |\n| Nerede | Windows ile gelir | Ayrıca kurulur; Linux ve macOS'ta da çalışır |\n| `>` çıktısı | UTF-16LE | UTF-8 (BOM'suz) |\n| `&&` ve `||` | Yok | Var |\n| `Get-EventLog`, `Get-WmiObject` | Var | Yok |\n\nSürümünü `$PSVersionTable.PSVersion` ile öğren. İki yerde de çalışacak betikte `Get-CimInstance` ve `Get-WinEvent` kullan.",Örnekler:`Bu uygulamada PowerShell çalışmaz. Aynı düşünceyi JavaScript nesneleriyle görelim: gruplama ve sayma.

\`\`\`js calistir
const hizmetler = [
  { Name: "KurguAjan", Status: "Running", StartType: "Automatic" },
  { Name: "KurguYedek", Status: "Stopped", StartType: "Automatic" },
  { Name: "KurguBaski", Status: "Stopped", StartType: "Manual" },
];
// Get-Service | Group-Object Status
const grup = {};
for (const h of hizmetler) (grup[h.Status] ??= []).push(h.Name);
for (const [ad, liste] of Object.entries(grup)) console.log(liste.length, ad, liste.join(", "));

// ... | Select-Object Name | Where-Object { $_.Status -eq 'Stopped' }
const secili = hizmetler.map(({ Name }) => ({ Name }));
console.log("yanlış sıra:", secili.filter((h) => h.Status === "Stopped").length);
console.log("doğru sıra:", hizmetler.filter((h) => h.Status === "Stopped").map((h) => h.Name).join(", "));
\`\`\`
\`\`\`cikti
1 Running KurguAjan
2 Stopped KurguYedek, KurguBaski
yanlış sıra: 0
doğru sıra: KurguYedek, KurguBaski
\`\`\`

**Satır satır**

- Her hizmet bir nesnedir; alanlara konumla değil adla erişilir.
- \`grup\` nesnesi \`Group-Object\` gibi duruma göre kutular oluşturur. PowerShell çıktısında \`Count\`, \`Name\`, \`Group\` sütunlarını görürsün.
- \`secili\` yalnız \`Name\` alanını taşır. \`Status\` artık yoktur, süzgeç hata vermeden boş döner. PowerShell de aynı sessizlikle davranır.
- Doğru sırada önce süzülür, sonra alan seçilir.

İkinci örnek, metin ile nesne işlemenin farkını Python'da gösterir. Girdi, \`Export-Csv\` çıktısı biçimindedir.

\`\`\`python calistir
import csv, io

metin = '''"Name","DisplayName","Status"
"KurguYedek","Kurgu Yedek, gece","Stopped"
"KurguAjan","Kurgu Ajan","Running"
'''
satirlar = metin.splitlines()[1:]
print("virgülden bölünce:", [s.split(",")[2] for s in satirlar])
nesneler = list(csv.DictReader(io.StringIO(metin)))
print("alan adıyla:", [n["Status"] for n in nesneler])
\`\`\`
\`\`\`cikti
virgülden bölünce: [' gece"', '"Running"']
alan adıyla: ['Stopped', 'Running']
\`\`\`

**Satır satır**

- Görünen adın içinde virgül vardır. Düz bölme üçüncü parçayı yanlış yerden alır ve tırnakları da taşır.
- \`csv.DictReader\` tırnakları anlar ve her satırı alan adlı bir sözlüğe çevirir.
- PowerShell'de bunun karşılığı \`Import-Csv hizmetler.csv\` komutudur; sonuç yine nesnedir ve aynı hatta girer.`,"Sık yapılan hatalar":"- **`>` ile karşılaştırmak.** `50` adlı dosya oluşur. Düzeltme: `-gt`.\n- **`Format-Table` sonrasında işlem yapmak.** Düzeltme: Biçimlendirmeyi en sona bırak.\n- **Ekranda görünmeyen alanı yok sanmak.** Düzeltme: `Select-Object *` veya `Get-Member` ile bak.\n- **`Remove-` ve `Stop-` komutlarını süzgeçle birlikte ilk denemede çalıştırmak.** Düzeltme: Önce hattı `Get-` ile çalıştırıp listeyi gör, sonra `-WhatIf` ekle.\n- **5.1'de `komut1 && komut2` yazmak.** Söz dizimi hatasıdır. Düzeltme: Ayrı satırlar veya `if ($?) { ... }`.",Özet:"- Komutlar Fiil-Ad biçimindedir; `Get-Command`, `Get-Help`, `Get-Member` ile keşfedilir.\n- Boru nesne taşır; alanlara adla erişilir ve ekran yalnız bir görünümdür.\n- Kalıp: `Where-Object` ile süz, `Sort-Object` ile sırala, `Select-Object` ile seç, en son biçimlendir.\n- Karşılaştırma `-eq` ailesiyle yapılır ve harf ayırmaz.\n- 5.1 Windows ile gelir, 7 ayrı kurulur; kodlama ve bazı komutlar farklıdır."},y={id:e,baslik:t,sure:55,onKosullar:r,hedefler:i,guvenlik:!1,durum:o,surum:1,yazar:c,onaylayan:l,sonDogrulama:u,gorsel:d,alistirma:f,gorev:p,sorular:m,kartlar:h,terimler:g,kaynaklar:_,bolumler:v};export{f as alistirma,t as baslik,v as bolumler,y as default,o as durum,p as gorev,d as gorsel,a as guvenlik,i as hedefler,e as id,h as kartlar,_ as kaynaklar,r as onKosullar,l as onaylayan,u as sonDogrulama,m as sorular,n as sure,s as surum,g as terimler,c as yazar};