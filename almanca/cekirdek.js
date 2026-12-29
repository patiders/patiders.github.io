/*! © 2026 Patiders · https://patiders.github.io · Tüm hakları saklıdır. İzinsiz kopyalanamaz, değiştirilip yayımlanamaz. Ayrıntı: LISANS.txt */
// Veri, kayıt, aralıklı tekrar (FSRS-4.5) ve cevap denetimi. Arayüzden bağımsızdır.
const GUN=864e5;
const gunNo=(t=Date.now())=>{const d=new Date(t-4*36e5);return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/GUN)};// gün 04.00'te döner
const VARS={surum:1,k:{},g:{},yol:{},ay:{hedef:1,hiz:.9,klavye:1,pm:'klasik'},pomo:null,notlar:[],dondur:1};
const kopya=o=>JSON.parse(JSON.stringify(o));
let D=kopya(VARS);
const ANAHTAR='almanca-yolu';
// Dışarıdan ya da eski kayıttan gelen veriyi süzer: yalnız bilinen kart, ders ve sayılar geçer.
function gecerle(x){if(!x||x.surum!==1||typeof x.k!=='object'||typeof x.g!=='object'||!x.k||!x.g)return null;const say=v=>typeof v==='number'&&isFinite(v),y=kopya(VARS),var_=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
  for(const i in x.k){const c=x.k[i];if(var_(KM,i)&&c&&['s','d','n','y','l','v'].every(z=>say(c[z]))&&c.s>0)y.k[i]={s:c.s,d:c.d,n:c.n,y:c.y,l:c.l,v:c.v}}
  for(const i in x.g)if(/^\d+$/.test(i)&&x.g[i]){y.g[i]={};for(const z of['t','d','y','sn','p','pd','ps','kn','ders','don'])if(say(x.g[i][z]))y.g[i][z]=x.g[i][z]}
  for(const i in x.yol||{})if(var_(DERSM,i)&&say(x.yol[i]))y.yol[i]=x.yol[i];
  y.notlar=(Array.isArray(x.notlar)?x.notlar:[]).filter(z=>z&&say(z.g)&&typeof z.t==='string').slice(0,60).map(z=>({g:z.g,t:z.t.slice(0,3000)}));
  for(const z of['basladi','rekor','dondur','tur','sonD','sonHak','molaBek','akisMola'])if(say(x[z]))y[z]=x[z];
  const a=x.ay||{};if([1,2,4].includes(a.hedef))y.ay.hedef=a.hedef;if([.7,.9,1.1].includes(a.hiz))y.ay.hiz=a.hiz;if(a.klavye===0)y.ay.klavye=0;if(['kisa','klasik','derin','akis'].includes(a.pm))y.ay.pm=a.pm;
  const p=x.pomo;if(p&&['odak','mola','akis'].includes(p.f)&&say(p.b)&&say(p.s))y.pomo={f:p.f,b:p.b,s:p.s,d:say(p.d)?p.d:null};return y}
const yukle=()=>{try{const x=gecerle(JSON.parse(localStorage.getItem(ANAHTAR)||'null'));if(x)D=x}catch(e){}};
let kayitYok=false;const kaydet=()=>{try{localStorage.setItem(ANAHTAR,JSON.stringify(D))}catch(e){kayitYok=true}};
// Kartlar: her kelime/cümle bir kez. Aynı yazılan kelimelerin anlamları birleşir.
const KART=[],KM={};
VERI.forEach((c,ci)=>c.s.forEach((s,si)=>s.i.forEach(i=>{if(i.k!=='v'||s.t==='Okuma parçası')return;i.r.forEach(r=>{
  const id=r[0];if(r[2].split(',')[0]===id)return;if(KM[id]){if(KM[id].tr!==r[2])KM[id].tr+=' / '+r[2];return}
  const m=/^(der|die|das) ([A-ZÄÖÜ][^ ]*)$/.exec(id);
  const k={id,de:r[0],ok:r[1],tr:r[2],ek:r[3],c:ci,s:si,art:m&&m[1],isim:m&&m[2],cumle:id.split(' ').length>3};KART.push(k);KM[id]=k})})));
KART.forEach(k=>{k.artOyun=!!k.art&&!/çoğul/.test(k.tr);k.res=RESIM[k.id];k.orn=ORNEK[k.id]});
// Dilbilgisi soruları da kart gibi aralıklı tekrar edilir.
const GM={},GKART=[];GR.forEach(t=>{GM[t.id]=t;t.k=t.q.map((q,i)=>{const temiz=q[0].replace(/\s*\([^)]*\)/g,''),de=/^Hangisi/.test(q[0])?q[1]:temiz.replace('___',q[1]);const k={id:'g:'+t.id+':'+i,konu:t.id,soru:q[0],cev:q[1],yan:[q[2],q[3]],tr:q[4],ne:q[5],de,ok:'',ek:''};GKART.push(k);KM[k.id]=k;return k})});
const SM={};SES.forEach(t=>SM[t.id]=t);
// Dersler: kimlik, önceki dersler değişse de aynı kalır.
const DERS=[],DERSM={};YOL.forEach((u,ui)=>{u.d.push({k:'t',id:'u'+ui,t:'Ünite sınavı',g:'Öğrendiklerini karışık sorularla dene'});u.d.forEach(d=>{d.key=d.k+':'+d.id;d.u=ui;DERS.push(d);DERSM[d.key]=d})});
const uniteKart=ui=>YOL[ui].d.flatMap(d=>d.k==='k'?d.c.map(i=>KM[i]):d.k==='g'?GM[d.id].k:[]);
// FSRS-4.5
const W=[.4872,1.4003,3.7145,13.8206,5.1618,1.2298,.8975,.031,1.6474,.1367,1.0461,2.1072,.0793,.3246,1.587,.2272,2.8755];
const sik=(x,a,b)=>Math.min(b,Math.max(a,x));
const hatirlama=(k,g=gunNo())=>k.s?Math.pow(1+19/81*Math.max(0,g-k.l)/k.s,-.5):0;
function notla(id,n,g=gunNo()){ // n: 1 unuttum, 2 zor, 3 iyi, 4 kolay
  let k=D.k[id];
  if(!k)k=D.k[id]={s:W[n-1],d:sik(W[4]-(n-3)*W[5],1,10),n:1,y:n===1?1:0};
  else{ const R=hatirlama(k,g);
    if(n===1){k.y++;k.s=Math.max(.3,Math.min(k.s,W[11]*Math.pow(k.d,-W[12])*(Math.pow(k.s+1,W[13])-1)*Math.exp(W[14]*(1-R))))}
    else k.s*=1+Math.exp(W[8])*(11-k.d)*Math.pow(k.s,-W[9])*(Math.exp(W[10]*(1-R))-1)*(n===2?W[15]:n===4?W[16]:1);
    k.d=sik(W[7]*W[4]+(1-W[7])*(k.d-W[6]*(n-3)),1,10);k.n++}
  k.l=g;k.v=g+Math.max(1,Math.min(365,Math.round(k.s)));
  const h=D.g[g]=D.g[g]||{};h.t=(h.t||0)+1;if(n>1)h.d=(h.d||0)+1;if(k.n===1)h.y=(h.y||0)+1;return k}
const vadesi=(g=gunNo())=>KART.concat(GKART).filter(k=>D.k[k.id]&&D.k[k.id].v<=g).sort((a,b)=>hatirlama(D.k[a.id],g)-hatirlama(D.k[b.id],g));
const aktif=g=>{const x=D.g[g];return !!x&&((x.t||0)>=5||!!x.ders||(x.sn||0)>=180||!!x.don)};
function seri(){let g=gunNo(),n=0;if(!aktif(g))g--;while(aktif(g)){n++;g--}return n}
// Dün boş geçtiyse ve hak varsa seri dondurulur; her 7 günde bir hak kazanılır (en çok 2).
function seriKoru(){const g=gunNo();if(!aktif(g-1)&&aktif(g-2)&&D.dondur>0&&D.sonD!==g){D.dondur--;D.g[g-1]={...(D.g[g-1]||{}),don:1};D.sonD=g;kaydet();return true}
  const s=seri();if(s&&s%7===0&&D.sonHak!==g&&aktif(g)){D.sonHak=g;D.dondur=Math.min(2,D.dondur+1)}return false}
// Cevap denetimi
const sade=s=>s.toLocaleLowerCase('de').replace(/ß/g,'ss').replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/[^a-z0-9ıçşğ ]/g,' ').replace(/\s+/g,' ').trim();
function uzaklik(a,b){let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=q}return p[b.length]}
function denetle(c,k){ // 3 doğru, 2 küçük hata, 1 yanlış
  const x=sade(c);if(!x)return{n:1};const aday=KART.filter(o=>o.id===k.id||o.tr===k.tr||(!/\(/.test(k.tr)&&ortak(o,k)));
  for(const o of aday)if(sade(o.de)===x)return{n:3};
  if(k.art){const [ilk,...g]=x.split(' ');const ad=sade(k.isim);
    if(x===ad)return{n:2,m:'Kelime doğru, artikeli unuttun: '+k.art};
    if(['der','die','das'].includes(ilk)&&g.join(' ')===ad)return{n:1,m:'Kelime doğru ama artikel '+k.art+' olmalı'}}
  const d=uzaklik(x,sade(k.de)),L=sade(k.de).length;if(L>4&&d<=(L>18?2:1)&&!(k.art&&x.split(' ')[0]!==k.art))return{n:2,m:'Küçük bir yazım hatası var'};return{n:1}}
function benzer(duyulan,hedef){const a=sade(duyulan).split(' '),b=sade(hedef).split(' ');const kul=a.slice();const v=b.map(w=>{const i=kul.findIndex(z=>z===w||(w.length>4&&uzaklik(z,w)<=1));if(i>=0){kul.splice(i,1);return true}return false});return{oran:v.filter(Boolean).length/b.length,v}}
const kar=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// Aynı anlama gelen kartlar birbirinin yanlış şıkkı olamaz
const anlam=s=>s.replace(/\s*\([^)]*\)/g,'').split(/[,\/]/).map(x=>x.replace(/[.!?]/g,'').trim().toLocaleLowerCase('tr')).filter(Boolean),ortak=(a,b)=>anlam(a.tr).some(x=>anlam(b.tr).includes(x));
function secenek(k,alan='tr',n=4){const ilk=s=>alan==='de'?s:s.split(/[ ,(/]/)[0].toLocaleLowerCase('tr');const h=[k],G=new Set([ilk(k[alan])]);
  const hav=kar(KART.filter(o=>o.c===k.c&&o.s===k.s&&o.cumle===k.cumle)).concat(kar(KART.filter(o=>!!o.art===!!k.art&&o.cumle===k.cumle)),kar(KART));
  for(const o of hav){if(h.length>=n)break;if(o.id!==k.id&&(ortak(o,k)||sade(o.de)===sade(k.de)))continue;if(o.res&&h.some(z=>z.res===o.res))continue;if(o.id===k.id||o.tr===k.tr||h.includes(o)||G.has(ilk(o[alan])))continue;G.add(ilk(o[alan]));h.push(o)}return kar(h)}
// Sayılar ve saat
const BIR=['null','eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn','elf','zwölf','dreizehn','vierzehn','fünfzehn','sechzehn','siebzehn','achtzehn','neunzehn'],ON=['','','zwanzig','dreißig','vierzig','fünfzig','sechzig','siebzig','achtzig','neunzig'];
function sayi(n){if(n<20)return BIR[n];if(n<100){const b=n%10;return(b?(b===1?'ein':BIR[b])+'und':'')+ON[Math.floor(n/10)]}
  if(n<1000){const y=Math.floor(n/100);return(y===1?'ein':BIR[y])+'hundert'+(n%100?sayi(n%100):'')}
  const b=Math.floor(n/1000);return(b===1?'ein':sayi(b))+'tausend'+(n%1000?sayi(n%1000):'')}
function saatDe(s,d){const b=x=>BIR[((x+11)%12)+1];if(d===0)return 'Es ist '+(b(s)==='eins'?'ein':b(s))+' Uhr.';if(d===15)return`Es ist Viertel nach ${b(s)}.`;if(d===30)return`Es ist halb ${b(s+1)}.`;if(d===45)return`Es ist Viertel vor ${b(s+1)}.`;
  if(d<=20)return`Es ist ${sayi(d)} nach ${b(s)}.`;if(d<30)return`Es ist ${BIR[30-d]} vor halb ${b(s+1)}.`;if(d<40)return`Es ist ${BIR[d-30]} nach halb ${b(s+1)}.`;return`Es ist ${sayi(60-d)} vor ${b(s+1)}.`}

