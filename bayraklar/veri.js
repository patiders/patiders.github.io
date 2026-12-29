/*! © 2026 Patiders · https://patiders.github.io · Tüm hakları saklıdır. İzinsiz kopyalanamaz, değiştirilip yayımlanamaz. Ayrıntı: LISANS.txt */
'use strict';
/* Her satır: kod|ülke|başkent|kıta|zorluk (1 kolay, 3 zor)|nasıl tanırsın|yazarken kabul edilen diğer adlar (virgülle)
   Kıtalar: A Avrupa, S Asya, F Afrika, K Kuzey ve Orta Amerika, G Güney Amerika, O Okyanusya. Bayrak dosyası: b/kod.svg */
const HAM = `
al|Arnavutluk|Tiran|A|2|Kırmızı zeminde çift başlı siyah kartal.
ad|Andorra|Andorra la Vella|A|3|Mavi, sarı, kırmızı dikey şeritler. Ortadaki sarı biraz daha geniş ve üstünde arma var.
at|Avusturya|Viyana|A|2|Kırmızı, beyaz, kırmızı yatay şeritler. Üçü de aynı kalınlıkta.
by|Belarus|Minsk|A|3|Üstte kırmızı, altta yeşil. Sol kenarda kırmızı beyaz nakış deseni var.|beyaz rusya,belarusya
be|Belçika|Brüksel|A|1|Siyah, sarı, kırmızı dikey şeritler. Almanya'nın renkleri ayağa kalkmış gibi.
ba|Bosna-Hersek|Saraybosna|A|2|Mavi zeminde sarı üçgen ve yanında çapraz dizilmiş beyaz yıldızlar.|bosna,bosna hersek
bg|Bulgaristan|Sofya|A|2|Beyaz, yeşil, kırmızı yatay şeritler.
hr|Hırvatistan|Zagreb|A|1|Ortasındaki kırmızı beyaz damalı arma hemen ele verir.
cz|Çekya|Prag|A|2|Üstte beyaz, altta kırmızı. Soldan mavi bir üçgen giriyor.|çek cumhuriyeti
dk|Danimarka|Kopenhag|A|1|Kırmızı zeminde beyaz haç. Haç sola kayıktır.
ee|Estonya|Tallinn|A|2|Mavi, siyah, beyaz yatay şeritler. Gökyüzü, toprak, kar diye düşün.
fi|Finlandiya|Helsinki|A|1|Beyaz zeminde mavi haç. Kar ve göller diye düşün.
fr|Fransa|Paris|A|1|Mavi, beyaz, kırmızı dikey şeritler.
de|Almanya|Berlin|A|1|Siyah, kırmızı, altın sarısı yatay şeritler.
gr|Yunanistan|Atina|A|1|Mavi beyaz çizgiler, sol üst köşede beyaz haç.
hu|Macaristan|Budapeşte|A|2|Kırmızı, beyaz, yeşil yatay şeritler. İtalya'nın renkleri yan yatmış.
is|İzlanda|Reykjavik|A|2|Mavi zeminde beyaz kenarlı kırmızı haç. Norveç'in renkleri yer değiştirmiş hâli.
ie|İrlanda|Dublin|A|1|Yeşil, beyaz, turuncu dikey şeritler. Yeşil solda, direk tarafındadır.
it|İtalya|Roma|A|1|Yeşil, beyaz, kırmızı dikey şeritler. Üstünde arma yok.
xk|Kosova|Priştine|A|2|Mavi zeminde sarı Kosova haritası, üstünde altı beyaz yıldız.
lv|Letonya|Riga|A|3|Koyu bordo zeminin ortasından ince beyaz bir şerit geçer. Avusturya'dan daha koyudur.
li|Lihtenştayn|Vaduz|A|3|Üstte mavi, altta kırmızı. Sol üstte sarı bir taç var.|lihtenstayn
lt|Litvanya|Vilnius|A|2|Sarı, yeşil, kırmızı yatay şeritler. Üstünde hiçbir işaret yok.
lu|Lüksemburg|Lüksemburg|A|3|Kırmızı, beyaz, mavi yatay şeritler. Mavisi Hollanda'nınkinden belirgin biçimde açık.
mt|Malta|Valletta|A|2|Solu beyaz, sağı kırmızı. Beyaz tarafın köşesinde gri bir haç madalyası var.
md|Moldova|Kişinev|A|3|Mavi, sarı, kırmızı dikey şeritler. Ortasında göğsünde kalkan olan bir kartal var.
mc|Monako|Monako|A|3|Üstte kırmızı, altta beyaz. Endonezya ile neredeyse aynı, gerçeğinde Monako'nunki daha kısa.
me|Karadağ|Podgorica|A|2|Kırmızı zemin, altın sarısı kenarlık ve ortada çift başlı altın kartal.
nl|Hollanda|Amsterdam|A|1|Kırmızı, beyaz, mavi yatay şeritler. Mavisi koyudur.
mk|Kuzey Makedonya|Üsküp|A|2|Kırmızı zeminde sekiz ışınlı sarı güneş.|makedonya
no|Norveç|Oslo|A|1|Kırmızı zeminde beyaz kenarlı lacivert haç.
pl|Polonya|Varşova|A|1|Üstte beyaz, altta kırmızı. Endonezya'nın ters çevrilmişi.
pt|Portekiz|Lizbon|A|1|Solu yeşil, sağı kırmızı. İki rengin birleştiği yerde kalkanlı bir küre var.
ro|Romanya|Bükreş|A|2|Mavi, sarı, kırmızı dikey şeritler. Çad ile neredeyse aynı, Romanya'nın mavisi biraz daha açık.
ru|Rusya|Moskova|A|1|Beyaz, mavi, kırmızı yatay şeritler. Üstünde arma yok.|rusya federasyonu
sm|San Marino|San Marino|A|3|Üstte beyaz, altta açık mavi. Ortadaki armada üç kule var.
rs|Sırbistan|Belgrad|A|2|Kırmızı, mavi, beyaz yatay şeritler. Taçlı, çift başlı kartal arması var.
sk|Slovakya|Bratislava|A|2|Beyaz, mavi, kırmızı yatay şeritler. Kırmızı kalkanda çift kollu beyaz haç var.
si|Slovenya|Ljubljana|A|3|Beyaz, mavi, kırmızı yatay şeritler. Sol üstteki küçük kalkanda beyaz dağ var.
es|İspanya|Madrid|A|1|Kırmızı, sarı, kırmızı. Ortadaki sarı iki kat kalın ve solunda arma var.
se|İsveç|Stockholm|A|1|Mavi zeminde sarı haç.
ch|İsviçre|Bern|A|1|Kırmızı zeminin ortasında beyaz artı. Gerçeği kare biçimindedir.
ua|Ukrayna|Kiev|A|1|Üstte mavi, altta sarı. Buğday tarlasının üstündeki gökyüzü.
gb|Birleşik Krallık|Londra|A|1|Lacivert zeminde üst üste binmiş kırmızı beyaz haçlar.|ingiltere,büyük britanya,britanya
va|Vatikan|Vatikan|A|2|Yarısı sarı, yarısı beyaz. Beyaz tarafta çapraz anahtarlar ve papalık tacı var.|vatikan şehri
af|Afganistan|Kabil|S|2|Siyah, kırmızı, yeşil dikey şeritler ve ortada beyaz arma. Bu, 2021'e kadar kullanılan ve uluslararası kurumlarda hâlâ görülen bayrak.
am|Ermenistan|Erivan|S|2|Kırmızı, mavi, turuncu yatay şeritler.
az|Azerbaycan|Bakü|S|1|Mavi, kırmızı, yeşil yatay şeritler. Ortada ay ve sekiz köşeli yıldız var.
bh|Bahreyn|Manama|S|3|Beyaz ile kırmızıyı beş dişli bir çizgi ayırır. Katar'dan daha kırmızı, dişi daha az.
bd|Bangladeş|Dakka|S|2|Yeşil zeminde kırmızı daire. Daire tam ortada değil, biraz solda.
bt|Butan|Thimphu|S|2|Çapraz bölünmüş sarı ve turuncu zeminde beyaz ejderha.|bhutan
bn|Brunei|Bandar Seri Begawan|S|3|Sarı zeminde beyaz ve siyah çapraz şeritler, üstünde kırmızı arma.
kh|Kamboçya|Phnom Penh|S|2|Mavi, kırmızı, mavi zeminde beyaz Angkor Wat tapınağı.
cn|Çin|Pekin|S|1|Kırmızı zeminde bir büyük, dört küçük sarı yıldız.
cy|Kıbrıs|Lefkoşa|S|2|Beyaz zeminde bakır renginde ada haritası, altında iki zeytin dalı.|kıbrıs cumhuriyeti,güney kıbrıs
kktc|Kuzey Kıbrıs Türk Cumhuriyeti|Lefkoşa|S|1|Beyaz zeminde kırmızı ay yıldız, üstte ve altta birer kırmızı şerit.|kktc,kuzey kıbrıs
ge|Gürcistan|Tiflis|S|1|Beyaz zeminde büyük kırmızı haç, dört köşede birer küçük haç.
in|Hindistan|Yeni Delhi|S|1|Safran turuncusu, beyaz, yeşil yatay şeritler. Ortada 24 kollu lacivert çark var.
id|Endonezya|Cakarta|S|3|Üstte kırmızı, altta beyaz. Monako ile neredeyse aynı, gerçeğinde Endonezya'nınki daha uzun.
ir|İran|Tahran|S|2|Yeşil, beyaz, kırmızı yatay şeritler. Ortada kırmızı amblem, şerit kenarlarında yazı var.
iq|Irak|Bağdat|S|2|Kırmızı, beyaz, siyah yatay şeritler. Ortada yeşil Arapça yazı var.
il|İsrail|Kudüs (uluslararası alanda tartışmalı)|S|1|Beyaz zeminde iki mavi şerit, ortada altı köşeli mavi yıldız.
jp|Japonya|Tokyo|S|1|Beyaz zeminin tam ortasında kırmızı daire: doğan güneş.
jo|Ürdün|Amman|S|2|Siyah, beyaz, yeşil şeritler. Kırmızı üçgenin içinde beyaz yıldız var.
kz|Kazakistan|Astana|S|1|Gök mavisi zeminde sarı güneş ve kartal. Solda sarı bir nakış şeridi var.
kw|Kuveyt|Kuveyt|S|2|Yeşil, beyaz, kırmızı şeritler. Solda üçgen değil, siyah bir yamuk var.
kg|Kırgızistan|Bişkek|S|2|Kırmızı zeminde sarı güneş. Güneşin içinde çadır tepesi (tündük) var.
la|Laos|Vientiane|S|3|Kırmızı, mavi, kırmızı yatay şeritler. Ortada beyaz daire var: nehrin üstünde dolunay.
lb|Lübnan|Beyrut|S|1|Kırmızı, beyaz, kırmızı şeritlerin ortasında yeşil sedir ağacı.
my|Malezya|Kuala Lumpur|S|2|Kırmızı beyaz çizgiler. Lacivert köşede sarı ay ve çok köşeli yıldız var.
mv|Maldivler|Male|S|2|Kırmızı çerçeve içinde yeşil dikdörtgen, onun da içinde beyaz hilal.|maldiv adaları
mn|Moğolistan|Ulan Batur|S|2|Kırmızı, mavi, kırmızı dikey şeritler. Solda sarı Soyombo işareti var.|mogolistan
mm|Myanmar|Naypyidaw|S|2|Sarı, yeşil, kırmızı yatay şeritler. Ortada kocaman beyaz bir yıldız var.|burma,birmanya
np|Nepal|Katmandu|S|1|Dikdörtgen olmayan tek ülke bayrağı: üst üste iki üçgen, ay ve güneş.
kp|Kuzey Kore|Pyongyang|S|2|Üstte ve altta mavi, ortada geniş kırmızı. Beyaz dairede kırmızı yıldız var.
om|Umman|Maskat|S|3|Solda kırmızı dikey şerit ve hançer arması, sağda beyaz, kırmızı, yeşil şeritler.
pk|Pakistan|İslamabad|S|1|Koyu yeşil zeminde beyaz ay yıldız. Sol kenarda beyaz bir şerit var.
ps|Filistin|Kudüs (ilan edilen), Ramallah (yönetim)|S|1|Siyah, beyaz, yeşil yatay şeritler ve kırmızı üçgen. Üçgende yıldız yok.
ph|Filipinler|Manila|S|2|Üstte mavi, altta kırmızı. Beyaz üçgende sarı güneş ve üç yıldız var.
qa|Katar|Doha|S|2|Beyaz ile bordoyu dokuz dişli bir çizgi ayırır.
sa|Suudi Arabistan|Riyad|S|1|Yeşil zeminde beyaz Arapça yazı ve altında bir kılıç.
sg|Singapur|Singapur|S|2|Üstte kırmızı, altta beyaz. Sol üstte hilal ve beş yıldız var.
kr|Güney Kore|Seul|S|1|Beyaz zeminde kırmızı mavi daire, dört köşede siyah çizgiler.|kore
lk|Sri Lanka|Sri Jayawardenepura Kotte|S|2|Bordo zeminde kılıç tutan sarı aslan. Solda yeşil ve turuncu şeritler var.
sy|Suriye|Şam|S|2|Yeşil, beyaz, siyah yatay şeritler. Ortada üç kırmızı yıldız var.
tw|Tayvan|Taipei|S|2|Kırmızı zemin. Sol üstteki mavi köşede beyaz güneş var.
tj|Tacikistan|Duşanbe|S|3|Kırmızı, beyaz, yeşil yatay şeritler. Ortada sarı taç ve yedi yıldız var.
th|Tayland|Bangkok|S|2|Kırmızı, beyaz, lacivert, beyaz, kırmızı. En kalın şerit ortadaki laciverttir.
tl|Doğu Timor|Dili|S|3|Kırmızı zemin. Solda siyah üçgende beyaz yıldız, arkasında sarı bir üçgen daha var.|timor leste
tr|Türkiye|Ankara|S|1|Kırmızı zeminde beyaz ay yıldız.|türkiye cumhuriyeti
tm|Türkmenistan|Aşkabat|S|2|Yeşil zeminde solda halı desenli dikey şerit, yanında ay ve beş yıldız.
ae|Birleşik Arap Emirlikleri|Abu Dabi|S|2|Solda kırmızı dikey şerit, sağda yeşil, beyaz, siyah yatay şeritler.|bae
uz|Özbekistan|Taşkent|S|2|Mavi, beyaz, yeşil şeritler. Araları kırmızı çizgili, sol üstte ay ve 12 yıldız var.
vn|Vietnam|Hanoi|S|1|Kırmızı zeminin ortasında tek bir büyük sarı yıldız.
ye|Yemen|Sana|S|3|Kırmızı, beyaz, siyah yatay şeritler. Üstünde hiçbir işaret yok.
dz|Cezayir|Cezayir|F|1|Yarısı yeşil, yarısı beyaz. Ortada kırmızı ay yıldız var.
ao|Angola|Luanda|F|2|Üstte kırmızı, altta siyah. Ortada sarı yarım dişli, pala ve yıldız var.
bj|Benin|Porto-Novo|F|3|Solda yeşil dikey şerit, sağda üstte sarı, altta kırmızı.
bw|Botsvana|Gaborone|F|2|Açık mavi zeminin ortasında beyaz kenarlı siyah şerit.|botswana
bf|Burkina Faso|Vagadugu|F|3|Üstte kırmızı, altta yeşil. Tam ortada sarı bir yıldız var.
bi|Burundi|Gitega|F|3|Beyaz çapraz haç, kırmızı ve yeşil bölümler. Ortadaki dairede üç yıldız var.
cv|Yeşil Burun Adaları|Praia|F|3|Mavi zeminde beyaz ve kırmızı şeritler, üstünde halka olmuş on sarı yıldız.|cabo verde,yeşil burun,kap verde
cm|Kamerun|Yaounde|F|2|Yeşil, kırmızı, sarı dikey şeritler. Kırmızının ortasında sarı yıldız var.
cf|Orta Afrika Cumhuriyeti|Bangui|F|3|Mavi, beyaz, yeşil, sarı yatay şeritleri ortadan kırmızı dikey bir şerit keser.|orta afrika
td|Çad|Encemine|F|3|Mavi, sarı, kırmızı dikey şeritler. Romanya ile neredeyse aynı, Çad'ın mavisi biraz daha koyu.
km|Komorlar|Moroni|F|3|Sarı, beyaz, kırmızı, mavi şeritler. Yeşil üçgende hilal ve dört yıldız var.|komor adaları,komor
cg|Kongo Cumhuriyeti|Brazzaville|F|3|Yeşil ile kırmızıyı sarı çapraz bir şerit ayırır. Üstünde yıldız yok.|kongo
cd|Demokratik Kongo Cumhuriyeti|Kinşasa|F|3|Mavi zeminde sarı kenarlı kırmızı çapraz şerit, sol üstte sarı yıldız.|demokratik kongo,kongo demokratik cumhuriyeti
dj|Cibuti|Cibuti|F|3|Üstte açık mavi, altta yeşil. Beyaz üçgende kırmızı yıldız var.
eg|Mısır|Kahire|F|1|Kırmızı, beyaz, siyah yatay şeritler. Ortada altın renkli kartal var.
gq|Ekvator Ginesi|Malabo|F|3|Yeşil, beyaz, kırmızı şeritler ve mavi üçgen. Ortadaki armada bir ağaç var.
er|Eritre|Asmara|F|3|Soldan uzanan büyük kırmızı üçgenin içinde sarı zeytin dalı. Üstü yeşil, altı mavi.
sz|Esvatini|Mbabane|F|3|Mavi ve kırmızı şeritlerin ortasında siyah beyaz kalkan ve mızraklar.|svaziland,eswatini
et|Etiyopya|Addis Ababa|F|2|Yeşil, sarı, kırmızı yatay şeritler. Mavi dairede çizgilerden oluşan sarı yıldız var.
ga|Gabon|Libreville|F|3|Yeşil, sarı, mavi yatay şeritler: orman, güneş, deniz.
gm|Gambiya|Banjul|F|3|Kırmızı, mavi, yeşil yatay şeritler. Aralarında ince beyaz çizgiler var.
gh|Gana|Akra|F|2|Kırmızı, sarı, yeşil yatay şeritler. Ortada siyah yıldız var.
gn|Gine|Konakri|F|3|Kırmızı, sarı, yeşil dikey şeritler. Mali'nin aynadaki görüntüsü.
gw|Gine-Bissau|Bissau|F|3|Solda siyah yıldızlı kırmızı dikey şerit, sağda üstte sarı, altta yeşil.|gine bissau
ci|Fildişi Sahili|Yamoussoukro|F|2|Turuncu, beyaz, yeşil dikey şeritler. İrlanda'nın aynadaki görüntüsü.|fildişi kıyısı
ke|Kenya|Nairobi|F|2|Siyah, kırmızı, yeşil şeritler. Ortada Masai kalkanı ve çapraz mızraklar var.
ls|Lesotho|Maseru|F|3|Mavi, beyaz, yeşil yatay şeritler. Ortada siyah hasır şapka var.|lesoto
lr|Liberya|Monrovia|F|2|Amerika bayrağına benzer ama mavi köşede tek bir yıldız vardır.
ly|Libya|Trablus|F|2|Kırmızı, siyah, yeşil şeritler. Kalın siyah şeritte beyaz ay yıldız var.
mg|Madagaskar|Antananarivo|F|2|Solda beyaz dikey şerit, sağda üstte kırmızı, altta yeşil.
mw|Malavi|Lilongwe|F|3|Siyah, kırmızı, yeşil yatay şeritler. Siyahın üstünde doğan kırmızı güneş var.
ml|Mali|Bamako|F|3|Yeşil, sarı, kırmızı dikey şeritler. Üstünde hiçbir işaret yok.
mr|Moritanya|Nuakşot|F|2|Yeşil zeminde yatık sarı hilal ve yıldız. Üstte ve altta kırmızı şerit var.
mu|Mauritius|Port Louis|F|3|Kırmızı, mavi, sarı, yeşil: dört eşit yatay şerit.|morityus
ma|Fas|Rabat|F|1|Kırmızı zeminde çizgilerle çizilmiş yeşil bir yıldız.
mz|Mozambik|Maputo|F|2|Bayrağında tüfek olan ülke. Kırmızı üçgende yıldız, kitap, çapa ve tüfek var.
na|Namibya|Windhoek|F|2|Mavi ve yeşil bölümlerin arasından kırmızı çapraz şerit geçer. Sol üstte sarı güneş var.
ne|Nijer|Niamey|F|3|Turuncu, beyaz, yeşil yatay şeritler. Ortada çark değil, turuncu bir daire var.
ng|Nijerya|Abuja|F|1|Yeşil, beyaz, yeşil dikey şeritler.
rw|Ruanda|Kigali|F|2|Geniş mavi, altında sarı ve yeşil. Güneş ortada değil, sağ üst köşededir.
st|Sao Tome ve Principe|Sao Tome|F|3|Yeşil, sarı, yeşil şeritler. Sarının üstünde iki siyah yıldız, solda kırmızı üçgen var.|sao tome,sao tome principe
sn|Senegal|Dakar|F|2|Yeşil, sarı, kırmızı dikey şeritler. Sarının ortasında yeşil yıldız var.
sc|Seyşeller|Victoria|F|2|Sol alt köşeden yelpaze gibi açılan beş renk.|seyşel adaları
sl|Sierra Leone|Freetown|F|3|Yeşil, beyaz, mavi yatay şeritler. Üstünde hiçbir işaret yok.
so|Somali|Mogadişu|F|1|Açık mavi zeminin ortasında tek bir beyaz yıldız.
za|Güney Afrika|Pretoria (yönetim)|F|1|Yana yatmış yeşil Y harfi. Altı renk birden var.|güney afrika cumhuriyeti
ss|Güney Sudan|Cuba|F|3|Siyah, kırmızı, yeşil şeritler. Mavi üçgenin içinde sarı yıldız var.
sd|Sudan|Hartum|F|3|Kırmızı, beyaz, siyah şeritler. Solda yeşil üçgen var.
tz|Tanzanya|Dodoma|F|2|Yeşil ile maviyi sarı kenarlı siyah çapraz bir şerit ayırır.
tg|Togo|Lome|F|3|Yeşil ve sarı çizgiler. Kırmızı köşede beyaz yıldız var.
tn|Tunus|Tunus|F|1|Kırmızı zeminde beyaz daire, dairenin içinde kırmızı ay yıldız.
ug|Uganda|Kampala|F|2|Siyah, sarı, kırmızı altı şerit. Ortada taçlı turna kuşu var.
zm|Zambiya|Lusaka|F|3|Yeşil zemin. Sağda turuncu kartal ve altında kırmızı, siyah, turuncu dikey şeritler var.
zw|Zimbabve|Harare|F|3|Yedi yatay şerit. Beyaz üçgende kırmızı yıldızın üstünde sarı bir kuş var.
ag|Antigua ve Barbuda|Saint John's|K|3|Kırmızı zeminde büyük bir V. İçinde siyah gökte doğan güneş, mavi ve beyaz var.|antigua
bs|Bahamalar|Nassau|K|2|Turkuaz, sarı, turkuaz şeritler. Solda siyah üçgen var.|bahama adaları
bb|Barbados|Bridgetown|K|2|Mavi, sarı, mavi dikey şeritler. Ortada siyah üç dişli mızrak ucu var.
bz|Belize|Belmopan|K|3|Mavi zemin, üstte ve altta ince kırmızı şerit. Ortada iki insanlı arma var.
ca|Kanada|Ottawa|K|1|Kırmızı akçaağaç yaprağı.
cr|Kosta Rika|San Jose|K|2|Mavi, beyaz, kırmızı, beyaz, mavi. En kalın şerit ortadaki kırmızıdır.
cu|Küba|Havana|K|1|Mavi beyaz çizgiler. Kırmızı üçgende beyaz yıldız var.
dm|Dominika|Roseau|K|3|Yeşil zeminde üç renkli haç. Ortadaki kırmızı dairede bir papağan var.
do|Dominik Cumhuriyeti|Santo Domingo|K|2|Beyaz haç bayrağı mavi ve kırmızı dört parçaya böler. Ortada küçük arma var.|dominik
sv|El Salvador|San Salvador|K|3|Mavi, beyaz, mavi yatay şeritler. Ortadaki armanın çevresinde yazı ve defne dalları var.
gd|Grenada|Saint George's|K|3|Kırmızı çerçeve, sarı ve yeşil üçgenler. Sol üçgende küçük Hindistan cevizi var.
gt|Guatemala|Guatemala|K|2|Açık mavi, beyaz, açık mavi dikey şeritler. Ortada yeşil ketzal kuşu var.|guatemala şehri
ht|Haiti|Port-au-Prince|K|2|Üstte mavi, altta kırmızı. Ortadaki beyaz karede palmiyeli arma var.
hn|Honduras|Tegucigalpa|K|3|Mavi, beyaz, mavi yatay şeritler. Ortada X biçiminde dizilmiş beş yıldız var.
jm|Jamaika|Kingston|K|1|Sarı çapraz haç, yeşil ve siyah üçgenler.
mx|Meksika|Meksiko|K|1|Yeşil, beyaz, kırmızı dikey şeritler. Ortada yılan yiyen kartal var.
ni|Nikaragua|Managua|K|3|Mavi, beyaz, mavi yatay şeritler. Ortadaki arma üçgen biçimindedir.
pa|Panama|Panama|K|2|Dört parça: iki beyaz parçada birer yıldız, biri mavi, biri kırmızı.|panama şehri
kn|Saint Kitts ve Nevis|Basseterre|K|3|Yeşil ile kırmızıyı sarı kenarlı siyah çapraz şerit ayırır. Üstünde iki beyaz yıldız var.|saint kitts
lc|Saint Lucia|Castries|K|3|Açık mavi zeminde üst üste siyah ve sarı üçgenler.
vc|Saint Vincent ve Grenadinler|Kingstown|K|3|Mavi, sarı, yeşil dikey şeritler. Ortada üç yeşil elmas V biçiminde dizilir.|saint vincent
tt|Trinidad ve Tobago|Port of Spain|K|2|Kırmızı zemini beyaz kenarlı siyah çapraz bir şerit keser.|trinidad,trinidad tobago
us|Amerika Birleşik Devletleri|Washington|K|1|13 kırmızı beyaz çizgi ve lacivert köşede 50 yıldız.|abd,amerika
ar|Arjantin|Buenos Aires|G|1|Açık mavi, beyaz, açık mavi yatay şeritler. Ortada yüzü olan bir güneş var.
bo|Bolivya|Sucre (yönetim La Paz)|G|2|Kırmızı, sarı, yeşil yatay şeritler. Ortada arma var.
br|Brezilya|Brasilia|G|1|Yeşil zeminde sarı eşkenar dörtgen, içinde yıldızlı lacivert küre.
cl|Şili|Santiago|G|1|Üstte beyaz, altta kırmızı. Sol üstteki mavi karede tek yıldız var.
co|Kolombiya|Bogota|G|1|Sarı, mavi, kırmızı yatay şeritler. Sarı yarısını kaplar, arma yok.
ec|Ekvador|Quito|G|2|Kolombiya gibi sarı, mavi, kırmızı ama ortasında kanatlarını açmış kondorlu arma var.
gy|Guyana|Georgetown|G|3|Yeşil zeminde soldan sağa uzanan iç içe kırmızı ve sarı ok uçları.
py|Paraguay|Asuncion|G|3|Kırmızı, beyaz, mavi yatay şeritler. Ortada yuvarlak, yıldızlı bir arma var.
pe|Peru|Lima|G|2|Kırmızı, beyaz, kırmızı dikey şeritler.
sr|Surinam|Paramaribo|G|3|Yeşil, beyaz, kırmızı, beyaz, yeşil şeritler. Ortada sarı yıldız var.
uy|Uruguay|Montevideo|G|2|Mavi beyaz çizgiler. Sol üstte yüzü olan sarı bir güneş var.
ve|Venezuela|Karakas|G|2|Sarı, mavi, kırmızı eşit şeritler. Mavinin üstünde yay gibi dizilmiş sekiz yıldız var.
au|Avustralya|Canberra|O|1|Lacivert zeminde Britanya bayrağı, altında büyük bir yıldız, sağda beyaz yıldızlar.
fj|Fiji|Suva|O|2|Açık mavi zeminde Britanya bayrağı, sağda kalkan biçiminde arma.
ki|Kiribati|Tarava|O|2|Dalgaların üstünden doğan güneş ve üstünde uçan sarı bir kuş.
mh|Marshall Adaları|Majuro|O|3|Lacivert zeminde sağa doğru açılan turuncu ve beyaz ışın, sol üstte beyaz yıldız.
fm|Mikronezya|Palikir|O|3|Açık mavi zeminde baklava gibi dizilmiş dört beyaz yıldız.
nr|Nauru|Yaren|O|3|Lacivert zemini ince sarı bir çizgi böler. Altında 12 köşeli beyaz yıldız var.
nz|Yeni Zelanda|Wellington|O|1|Lacivert zeminde Britanya bayrağı ve sağda dört kırmızı yıldız.
pw|Palau|Ngerulmud|O|3|Açık mavi zeminde sarı daire. Daire biraz solda: denizin üstünde dolunay.
pg|Papua Yeni Gine|Port Moresby|O|2|Çapraz bölünmüş kırmızı ve siyah. Sarı cennet kuşu ve beyaz yıldızlar var.
ws|Samoa|Apia|O|3|Kırmızı zemin. Sol üstteki lacivert köşede beş beyaz yıldız var.
sb|Solomon Adaları|Honiara|O|3|Mavi ile yeşili sarı çapraz bir çizgi ayırır. Sol üstte beş beyaz yıldız var.
to|Tonga|Nuku'alofa|O|3|Kırmızı zemin. Sol üstteki beyaz köşede kırmızı artı var.
tv|Tuvalu|Funafuti|O|3|Açık mavi zeminde Britanya bayrağı ve dokuz sarı yıldız.
vu|Vanuatu|Port Vila|O|3|Yana yatmış sarı bir Y. Siyah üçgende kıvrık yaban domuzu dişi var.
`;
const KITA = { A: ['Avrupa', 'avrupa'], S: ['Asya', 'asya'], F: ['Afrika', 'afrika'], K: ['Kuzey ve Orta Amerika', 'kuzey-amerika'], G: ['Güney Amerika', 'guney-amerika'], O: ['Okyanusya', 'okyanusya'] };
/* Birbirine karışan bayraklar: yanlış şıklar önce buradan seçilir, "Karışanlar" testi bunlardan oluşur. */
const BENZER = 'ro td md ad|id mc pl sg|nl lu hr py|ie ci it mx|hu bg ir tj|ru si sk rs|no is dk|fi se|au nz fj tv|ve co ec|ml gn sn cm|gh bo et mm lt|at lv lb pe|jo ps sd kw ae|ye iq eg sy|qa bh|jp bd pw|hn ni sv ar|us lr my|tr tn kktc|in ne|be de|th cr|kn tz na cg|ke ss mw ly|vn cn ma|pk tm mr dz|uy gr|ga sl ls gm|cu bs tl'.split('|').map(g => g.split(' '));
/* Bakarak ayırt edilemeyen çiftler: aynı soruda ikisi birden şık olmaz, yazarken ikisi de kabul edilir. */
const IKIZ = { ro: 'td', td: 'ro', id: 'mc', mc: 'id' };
const ULKE = HAM.trim().split('\n').map(s => { const [k, ad, bas, kita, zor, ipucu, es] = s.split('|'); return { k, ad, bas, kita, zor: +zor, ipucu, es: es ? es.split(',') : [] }; });
if (typeof module !== 'undefined') module.exports = { ULKE, KITA, BENZER, IKIZ };
