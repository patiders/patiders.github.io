/*! © 2026 Patiders · https://patiders.github.io · Tüm hakları saklıdır. İzinsiz kopyalanamaz, değiştirilip yayımlanamaz. Ayrıntı: LISANS.txt */
'use strict';
/* Soru sırası, şıklar ve ilerleme. Ekranla işi yoktur.
   Tekrar kuralı: görünen her bayrak numara alır (s) ve sıranın sonuna geçer; yeni soru hep en eski görünenlerden seçilir.
   Çalışırken aynı bayrak en az ARALIK adım sonra yeniden gelebilir.
   Durum: { n: sayaç, b: { kod: [seviye 0-5, tekrar zamanı, son görünme numarası, yanlış mı] }, acik: yarım oturum, zorluk } */
const BAYRAK = (() => {
  const V = typeof require !== 'undefined' ? require('./veri.js') : { ULKE, KITA, BENZER, IKIZ };
  const ADIL = Object.fromEntries(V.ULKE.map(u => [u.k, u])), KODLAR = V.ULKE.map(u => u.k);
  const ARALIK = 3, GUN = [0, 1, 3, 7, 16, 40], DERS = 6, TEST = 20, TEKRAR = 15;
  const benzer = {}; for (const g of V.BENZER) for (const k of g) benzer[k] = [...new Set([...(benzer[k] || []), ...g.filter(x => x !== k)])];
  const KARISAN = Object.keys(benzer);

  const karistir = l => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const gunSonra = (d, simdi) => { const t = new Date(simdi); t.setHours(0, 0, 0, 0); t.setDate(t.getDate() + d); return t.getTime(); };
  const sayi = (x, ust) => Number.isFinite(x) && x >= 0 ? Math.min(x, ust) : 0;
  function ac(ham) {
    const S = { v: 1, n: 0, b: {}, acik: null, zorluk: 1 }; let o; try { o = JSON.parse(ham); } catch { /* bozuk kayıt: baştan */ }
    if (!o || typeof o !== 'object') return S;
    S.n = sayi(o.n, 1e12); if ([1, 2, 3].includes(o.zorluk)) S.zorluk = o.zorluk;
    if (o.b && typeof o.b === 'object') for (const k of KODLAR) { const x = o.b[k]; if (Array.isArray(x)) { S.b[k] = [Math.floor(sayi(x[0], 5)), sayi(x[1], 1e14), sayi(x[2], 1e12), x[3] ? 1 : 0]; S.n = Math.max(S.n, S.b[k][2]); } }
    const a = o.acik, kod = k => Object.hasOwn(ADIL, k);
    if (a && ['ders', 'tekrar', 'test'].includes(a.tur) && typeof a.ad === 'string' && Array.isArray(a.adim) && Number.isInteger(a.i) && a.i >= 0 && a.i < a.adim.length
      && a.adim.every(x => x && kod(x.k) && ['kart', 'bk', 'kb', 'yz'].includes(x.t) && (!x.sik || (Array.isArray(x.sik) && x.sik.length === 4 && x.sik.every(kod))))) S.acik = a;
    return S;
  }
  const al = (S, k) => S.b[k] || [0, 0, 0, 0], yaz = (S, k) => S.b[k] || (S.b[k] = [0, 0, 0, 0]);
  const goster = (S, k) => { yaz(S, k)[2] = ++S.n; };
  const eskiden = (S, l) => karistir(l).sort((a, b) => al(S, a)[2] - al(S, b)[2]);
  /* En eski görünen n bayrak. İki yarı ayrı karışır: az önce görünen, yeni testin başına gelmez. */
  function sec(S, l, n) { const a = eskiden(S, l).slice(0, n), y = Math.ceil(a.length / 2); return [...karistir(a.slice(0, y)), ...karistir(a.slice(y))]; }

  const ogrenilen = (S, l = KODLAR) => l.filter(k => al(S, k)[0] > 0);
  const bekleyen = (S, simdi = Date.now()) => KODLAR.filter(k => { const [l, z, , y] = al(S, k); return y || (l > 0 && z <= simdi); });
  const tohum = k => { let h = 7; for (const c of k) h = (h * 131 + c.charCodeAt(0)) % 9973; return h * 5003 % 9973; };
  /* Sıradaki yeni bayraklar: önce kolaylar; birbirine benzeyenler aynı derse girmez. */
  function yeniler(S, l = KODLAR) {
    const a = l.filter(k => !al(S, k)[0]).sort((x, y) => ADIL[x].zor - ADIL[y].zor || al(S, x)[2] - al(S, y)[2] || tohum(x) - tohum(y)), r = [];
    for (const k of a) if (r.length < DERS && !r.some(x => benzer[x]?.includes(k))) r.push(k);
    for (const k of a) if (r.length < DERS && !r.includes(k)) r.push(k);
    return r;
  }

  /* i'den sonraki adımlarda aynı bayrak ARALIK'tan yakınsa araya başka bayrak sorusu koyar. */
  function arala(S, adim, i) {
    for (let j = Math.max(i, 1); j < adim.length; j++) {
      while (adim.slice(Math.max(0, j - ARALIK + 1), j).some(x => x.k === adim[j].k)) {
        const yakin = new Set(adim.slice(Math.max(0, j - ARALIK), j + ARALIK + 1).map(x => x.k)), uygun = l => l.filter(k => !yakin.has(k));
        const h = [[...new Set(adim.filter(x => x.t !== 'kart' || adim.indexOf(x) < j).map(x => x.k))].filter(k => adim.findIndex(x => x.k === k) < j), ogrenilen(S), KODLAR.filter(k => ADIL[k].zor === 1)].map(uygun).find(l => l.length);
        adim.splice(j, 0, { t: 'bk', k: eskiden(S, h)[0], ek: 1 }); j++;
      }
    }
    return adim;
  }
  function dersKur(S, l, ad) {
    const y = yeniler(S, l), adim = [], son = [];
    for (let i = 0; i < y.length; i += 3) { const g = y.slice(i, i + 3); g.forEach(k => adim.push({ t: 'kart', k })); g.forEach(k => adim.push({ t: 'bk', k })); son.push(...karistir(g).map(k => ({ t: 'kb', k, son: 1 }))); }
    return { tur: 'ders', ad, i: 0, adim: arala(S, [...adim, ...son], 0) };
  }
  function tekrarKur(S, l, ad) { return { tur: 'tekrar', ad, i: 0, adim: arala(S, sec(S, l, TEKRAR).map((k, i) => ({ t: i % 2 ? 'kb' : 'bk', k })), 0) }; }
  function testKur(S, l, ad, cins, yeniden) { return { tur: 'test', ad, cins, yeniden, i: 0, adim: sec(S, l, TEST).map((k, i) => ({ t: cins === 'karma' || cins === 'zor' ? (i % 2 ? 'kb' : 'bk') : cins, k })) }; }

  /* Üç yanlış şık: önce benzerler, sonra aynı kıta, sonra hepsi. İkiz bayraklar aynı soruda olmaz. */
  function siklar(S, O, a) {
    const k = a.k, yok = new Set([k, V.IKIZ[k]]), r = [], kac = O.cins === 'zor' ? 3 : O.tur === 'test' ? 2 : 1;
    const az = new Set(O.tur === 'ders' ? [] : O.adim.slice(Math.max(0, O.i - 3), O.i).map(x => x.k));
    const ekle = (l, n) => { for (const uygun of [x => !az.has(x), () => true]) for (const x of karistir(l)) if (r.length < n && !yok.has(x) && uygun(x) && !r.includes(V.IKIZ[x])) { yok.add(x); r.push(x); } };
    ekle(benzer[k] || [], kac);
    if (O.tur === 'ders') ekle([...new Set(O.adim.slice(0, O.i).map(x => x.k))], r.length + 1);
    ekle(KODLAR.filter(x => ADIL[x].kita === ADIL[k].kita && ADIL[x].zor <= Math.max(2, ADIL[k].zor)), 3); ekle(KODLAR, 3);
    return karistir([k, ...r]);
  }
  /* Adım ekrana gelirken çağrılır; aynı adım iki kez sayılmaz. */
  function hazirla(S, O) { const a = O.adim[O.i]; if (!a.g) { a.g = 1; goster(S, a.k); if (a.t === 'bk' || a.t === 'kb') a.sik = siklar(S, O, a); } return a; }

  function isle(S, k, dogru, simdi, { son, tkr, ilk } = {}) {
    const b = yaz(S, k);
    if (!dogru) { b[3] = 1; if (b[0]) { b[0] = 1; b[1] = gunSonra(0, simdi); } return; }
    if (ilk && !b[0]) return;                    // derste ilk soru: henüz öğrenildi sayılmaz
    b[3] = 0;
    if (tkr || son || !b[0]) { b[0] = 1; b[1] = gunSonra(1, simdi); }
    else if (b[1] <= simdi) { b[0] = Math.min(5, b[0] + 1); b[1] = gunSonra(GUN[b[0]], simdi); }
  }
  /* Ders ve tekrar: cevap hemen işlenir, yanlış bayrak birkaç soru sonra yeniden gelir. */
  function cevapla(S, O, c, simdi = Date.now()) {
    const a = O.adim[O.i], dogru = c === a.k; a.c = c;
    isle(S, a.k, dogru, simdi, { son: a.son, tkr: a.tkr, ilk: O.tur === 'ders' && !a.son && !a.ek });
    /* Araya giren sorular ve üç kez yeniden sorulan bayrak bir daha eklenmez; ders sonsuza uzamaz, bilinmeyen bayrak sonraki derse kalır. */
    if (!dogru && !a.ek && (a.tkr || 0) < 3) { O.adim.splice(Math.min(O.i + 1 + ARALIK, O.adim.length), 0, { t: a.t, k: a.k, tkr: (a.tkr || 0) + 1, ...(a.son && { son: 1 }) }); arala(S, O.adim, O.i + 1); }
    return dogru;
  }
  function biliyorum(S, O, simdi = Date.now()) {
    const k = O.adim[O.i].k, b = yaz(S, k); b[0] = 2; b[1] = gunSonra(GUN[2], simdi); b[3] = 0;
    O.adim = [...O.adim.slice(0, O.i + 1), ...O.adim.slice(O.i + 1).filter(x => x.k !== k)]; O.adim[O.i].bil = 1;
    while (O.adim.length > O.i + 1 && O.adim.at(-1).ek) O.adim.pop();
    arala(S, O.adim, O.i + 1);
  }
  function testBitir(S, O, simdi = Date.now()) { for (const a of O.adim) { a.d = a.t === 'yz' ? yazimDogru(a.c || '', a.k) : a.c === a.k; if (a.c) isle(S, a.k, a.d, simdi); } return O.adim.filter(a => a.d).length; }

  /* Yazılan ülke adı: büyük küçük harf, Türkçe harf ve küçük yazım hatası önemsenmez; başka bir ülkeye daha yakınsa sayılmaz. */
  const duz = s => s.toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const ADLAR = V.ULKE.map(u => [u.k, [u.ad, ...u.es].map(duz)]);
  function uzaklik(a, b) { let o = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const y = [i]; for (let j = 1; j <= b.length; j++) y[j] = Math.min(o[j] + 1, y[j - 1] + 1, o[j - 1] + (a[i - 1] !== b[j - 1])); o = y; } return o[b.length]; }
  function yazimDogru(s, k) {
    const q = duz(s); if (q.length < 2) return false;
    const u = ADLAR.map(([x, l]) => [x, Math.min(...l.map(a => uzaklik(q, a)))]), hedef = x => x === k || x === V.IKIZ[k];
    const ben = Math.min(...u.filter(x => hedef(x[0])).map(x => x[1])), el = Math.min(...u.filter(x => !hedef(x[0])).map(x => x[1]));
    return ben === 0 || (ben < el && ben <= (q.length >= 9 ? 2 : q.length >= 5 ? 1 : 0));
  }
  return { ADIL, KODLAR, KARISAN, ARALIK, benzer, ac, al, sec, ogrenilen, bekleyen, yeniler, dersKur, tekrarKur, testKur, hazirla, cevapla, biliyorum, testBitir, yazimDogru, duz };
})();
if (typeof module !== 'undefined') module.exports = BAYRAK;
