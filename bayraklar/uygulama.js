/*! © 2026 Patiders · https://patiders.github.io · Tüm hakları saklıdır. İzinsiz kopyalanamaz, değiştirilip yayımlanamaz. Ayrıntı: LISANS.txt */
'use strict';
(() => {
  const B = BAYRAK, U = B.ADIL, K = 'bayraklar', $ = s => document.querySelector(s), m = $('#m'), dt = $('#detay');
  let ham = null; try { ham = localStorage.getItem(K); } catch { /* kayıt kapalıysa da çalışır */ }
  const S = B.ac(ham), kaydet = () => { try { localStorage.setItem(K, JSON.stringify(S)); } catch { /* yer yok */ } };
  let biten = null;
  const kac = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const res = (k, alt = '', sinif = '', tembel) => `<img class="b ${sinif}" src="b/${k}.svg" alt="${alt}" width="640" height="480"${tembel ? ' loading="lazy"' : ''} draggable="false">`;
  const git = h => { if (location.hash === h) ciz(); else location.hash = h; };
  const kitaKod = x => B.KODLAR.filter(k => U[k].kita === x), havuz = () => B.KODLAR.filter(k => U[k].zor <= S.zorluk);
  const basla = O => { S.acik = O; biten = null; kaydet(); git('#calis'); };
  const oran = (n, t, ad) => `<progress value="${n}" max="${t}" aria-label="${ad}"></progress>`;

  const TEST = {
    bk: ['Bayrak → ülke', 'Bayrağı gör, ülkeyi seç'], kb: ['Ülke → bayrak', 'Ülkeyi oku, bayrağı bul'],
    zor: ['Karışanlar', 'Birbirine benzeyen bayraklar'], yz: ['Yazarak', 'Şık yok, ülkeyi sen yaz']
  };
  const testAc = (cins, kita) => basla(kita ? B.testKur(S, kitaKod(kita), KITA[kita][0] + ' testi', 'karma', [cins, kita]) : B.testKur(S, cins === 'zor' ? B.KARISAN : havuz(), TEST[cins][0], cins, [cins]));

  /* ---- Sayfalar ---- */
  function anaSayfa() {
    const o = B.ogrenilen(S).length, y = B.yeniler(S), t = B.bekleyen(S).length, a = S.acik, T = B.KODLAR.length;
    m.innerHTML = `<h1 tabindex="-1">Dünyanın bütün bayrakları</h1><p class="soft">Altışar altışar öğren, unutmadan tekrar et, testlerle kendini dene.</p>
    <div class="ilerle"><p><b>${o}</b> / ${T} bayrak öğrendin</p>${oran(o, T, 'Öğrenilen bayraklar')}</div>
    ${a ? `<div class="kart yarim"><div><b>${kac(a.ad)}</b><span class="soft">Yarım kaldı: ${a.i + 1}. adımdasın, toplam ${a.adim.length}</span></div><button class="btn" data-is="surdur">Devam et</button></div>` : ''}
    ${y.length ? `<div class="kart sonraki"><div class="dizi" aria-hidden="true">${y.map(k => res(k)).join('')}</div><div class="alt"><div><b>Sıradaki ${y.length} bayrak</b><span class="soft">Önce tanı, sonra soruları çöz. Yaklaşık 3 dakika</span></div><button class="btn${a ? ' iki' : ''}" data-is="ders">Öğrenmeye başla</button></div></div>` : `<div class="kart"><b>Bütün bayrakları öğrendin!</b><p class="soft">Unutmamak için tekrarları ve testleri sürdür.</p></div>`}
    ${t ? `<button class="sat tek" data-is="tekrar"><span><b>Tekrar et</b><small>${t} bayrak seni bekliyor</small></span><i>${t}</i></button>` : ''}
    <div class="bas"><h2>Testler</h2><div class="hap" role="group" aria-label="Zorluk">${['Kolay', 'Orta', 'Hepsi'].map((x, i) => `<button data-is="zorluk" data-v="${i + 1}" aria-pressed="${S.zorluk === i + 1}">${x}</button>`).join('')}</div></div>
    <div class="tests">${Object.entries(TEST).map(([c, [ad, ac]]) => `<button class="tab" data-is="test" data-v="${c}"><b>${ad}</b><span>${ac}</span></button>`).join('')}</div>
    <p class="soft kucuk">Her testte 20 soru var, sonuçlar en sonda. Karışanlar testi zorluk ayarına bakmaz.</p>
    <h2>Kıtalar</h2><div class="liste">${Object.entries(KITA).map(([x, [ad, yol]]) => { const l = kitaKod(x), n = B.ogrenilen(S, l).length; return `<a class="sat" href="#${yol}"><span><b>${ad}</b><small>${n} / ${l.length}</small></span>${oran(n, l.length, ad)}</a>`; }).join('')}
    <a class="sat" href="#hepsi"><span><b>Bütün bayraklar</b><small>Ülke ya da başkent ara</small></span></a></div>`;
  }
  const kareler = l => `<div class="kareler">${l.map(k => `<button data-is="detay" data-v="${k}">${res(k, '', '', 1)}<span>${U[k].ad}</span>${B.al(S, k)[0] ? '<em>öğrendin</em>' : ''}</button>`).join('')}</div>`;
  const adaGore = l => [...l].sort((a, b) => U[a].ad.localeCompare(U[b].ad, 'tr'));
  function kitaSayfa(x) {
    const l = kitaKod(x), n = B.ogrenilen(S, l).length, y = B.yeniler(S, l).length;
    m.innerHTML = `<a class="geri" href="#">← Bayraklar</a><h1 tabindex="-1">${KITA[x][0]}</h1><div class="ilerle"><p><b>${n}</b> / ${l.length} bayrak öğrendin</p>${oran(n, l.length, KITA[x][0])}</div>
    <div class="sira">${y ? `<button class="btn" data-is="ders" data-v="${x}">Yeni ${y} bayrak öğren</button>` : ''}<button class="btn${y ? ' iki' : ''}" data-is="kitatest" data-v="${x}">${Math.min(20, l.length)} soruluk test</button></div>${kareler(adaGore(l))}`;
  }
  function hepsi() {
    m.innerHTML = `<a class="geri" href="#">← Bayraklar</a><h1 tabindex="-1">Bütün bayraklar</h1><input id="ara" type="search" placeholder="Ülke ya da başkent ara" aria-label="Ülke ya da başkent ara" autocomplete="off"><div id="bul"></div>`;
    const c = () => { const q = B.duz($('#ara').value), l = adaGore(B.KODLAR.filter(k => !q || [U[k].ad, U[k].bas, ...U[k].es].some(s => B.duz(s).split(' ').some((_, i, p) => p.slice(i).join(' ').startsWith(q))))); $('#bul').innerHTML = l.length ? kareler(l) : '<p class="soft">Böyle bir ülke bulamadım. Daha kısa yazmayı dene.</p>'; };
    $('#ara').oninput = c; c();
  }
  function detayAc(k) {
    const u = U[k], z = B.benzer[k] || [];
    dt.innerHTML = `<button class="kapat" data-is="kapat" aria-label="Kapat">×</button>${res(k, u.ad + ' bayrağı', 'buyuk')}<h2>${u.ad}</h2>${kunye(u)}<p>${u.ipucu}</p>${z.length ? `<p class="soft kucuk">Bunlarla karışabilir</p><div class="karis">${z.map(x => `<button data-is="detay" data-v="${x}">${res(x)}<span>${U[x].ad}</span></button>`).join('')}</div>` : ''}`;
    if (!dt.open) dt.showModal(); dt.scrollTop = 0;
  }
  const kunye = u => `<p class="kunye">Başkent: ${u.bas}<br>${KITA[u.kita][0]}</p>`;

  /* ---- Çalışma ---- */
  function calis() {
    const O = S.acik; if (!O) { location.replace('#'); return; }
    const a = B.hazirla(S, O), u = U[a.k], test = O.tur === 'test', T = O.adim.length, bitti = !test && a.c !== undefined; kaydet();
    const sonra = O.adim[O.i + 1]; if (sonra) new Image().src = `b/${sonra.k}.svg`;
    const ust = `<div class="ust"><button data-is="cik">← Bırak</button><span>${test ? `Soru ${O.i + 1} / ${T}` : kac(O.ad)}</span></div>${oran(O.i + (bitti ? 1 : 0), T, 'İlerleme')}`;
    if (a.t === 'kart') {
      m.innerHTML = `${ust}<div class="tanit">${res(a.k, u.ad + ' bayrağı', 'buyuk')}<h1 tabindex="-1">${u.ad}</h1>${kunye(u)}<p class="ipucu">${u.ipucu}</p></div><div class="sira orta"><button class="btn" data-is="ileri">Tamam, sıradaki</button><button class="btn iki" data-is="bil">Bunu zaten biliyorum</button></div>`;
    } else {
      const sinif = x => bitti ? (x === a.k ? ' d' : x === a.c ? ' y' : ' sol') : a.c === x ? ' sec' : '', dis = bitti ? ' disabled' : '';
      const soru = a.t === 'kb' ? `<h1 class="soru" tabindex="-1"><small>Hangisinin bayrağı?</small>${u.ad}</h1><div class="fsik">${a.sik.map((x, i) => `<button class="${sinif(x)}" data-is="sik" data-v="${x}"${dis}${test ? ` aria-pressed="${a.c === x}"` : ''}>${res(x, `${i + 1}. bayrak`)}<span>${bitti ? U[x].ad : i + 1}</span></button>`).join('')}</div>`
        : `<h1 class="soru gizli" tabindex="-1">Bu hangi ülkenin bayrağı?</h1>${res(a.k, 'Sorulan bayrak', 'buyuk')}` + (a.t === 'yz' ? `<form id="yaz"><label for="cvp">Bu hangi ülke?</label><input id="cvp" maxlength="60" autocomplete="off" autocapitalize="words" spellcheck="false" value="${kac(a.c || '')}"><p class="soft kucuk">Küçük yazım hataları sayılmaz.</p></form>`
          : `<div class="siklar">${a.sik.map((x, i) => `<button class="sik${sinif(x)}" data-is="sik" data-v="${x}"${dis}${test ? ` aria-pressed="${a.c === x}"` : ''}><b>${i + 1}</b><span>${U[x].ad}</span></button>`).join('')}</div>`);
      const d = a.c === a.k;
      m.innerHTML = ust + soru + (test ? `<div class="sira"><button class="btn iki" data-is="onceki"${O.i ? '' : ' disabled'}>Önceki</button><button class="btn" data-is="ileri" id="ileri">${O.i === T - 1 ? 'Testi bitir' : a.c ? 'Sonraki' : 'Boş geç'}</button></div>`
        : `<div role="status">${bitti ? `<div class="son${d ? '' : ' y'}"><p><b>${d ? 'Doğru!' : `Bu ${a.t === 'kb' ? `${U[a.c].ad} bayrağı` : `${u.ad}`}.`}</b>${d ? '' : O.adim.slice(O.i + 1).some(x => x.k === a.k) ? ' Birazdan yeniden soracağım.' : ' Sonra yine karşına çıkacak.'}</p><p>${u.ad}: ${u.ipucu}</p>${!d && a.t === 'bk' ? `<p>${U[a.c].ad} bayrağı ise bu: ${res(a.c, '', 'mini')}</p>` : ''}</div>` : ''}</div>${bitti ? '<div class="sira"><button class="btn" data-is="ileri" id="ileri">Devam</button></div>' : ''}`);
    }
    if (a.t === 'yz') { const g = $('#cvp'); g.oninput = () => { a.c = g.value.trim() ? g.value : undefined; kaydet(); dugme(O, a); }; $('#yaz').onsubmit = e => { e.preventDefault(); ileri(); }; g.focus({ preventScroll: true }); }
    else if (bitti) { const b = $('#ileri'); b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' }); }
    else m.querySelector('h1').focus({ preventScroll: true });
    /* Yeni soruda sayfa tepeye zıplamaz; en fazla soru çubuğunun hizasına çıkar. */
    if (!bitti) { const y = m.querySelector('.ust').getBoundingClientRect().top + scrollY - 6; if (scrollY > y) scrollTo(0, y); }
  }
  /* Testte yalnızca işaret değişir, sayfa yeniden çizilmez. */
  function testSec(O, a) { m.querySelectorAll('[data-is=sik]').forEach(b => { const s = b.dataset.v === a.c; b.classList.toggle('sec', s); b.setAttribute('aria-pressed', s); }); dugme(O, a); }
  const dugme = (O, a) => { $('#ileri').textContent = O.i === O.adim.length - 1 ? 'Testi bitir' : a.c ? 'Sonraki' : 'Boş geç'; };
  function sikSec(x) {
    const O = S.acik, a = O?.adim[O.i]; if (!a?.sik?.includes(x)) return;
    if (O.tur === 'test') { a.c = a.c === x ? undefined : x; kaydet(); testSec(O, a); } else if (a.c === undefined) { B.cevapla(S, O, x); calis(); }
  }
  function ileri() {
    const O = S.acik; if (!O) return; const a = O.adim[O.i]; if (O.tur !== 'test' && a.t !== 'kart' && a.c === undefined) return;
    if (O.i < O.adim.length - 1) { O.i++; calis(); return; }
    if (O.tur === 'test') { const bos = O.adim.filter(x => !x.c).length; if (bos && !confirm(`${bos} soru boş. Testi yine de bitireyim mi?`)) return; O.puan = B.testBitir(S, O); }
    biten = O; S.acik = null; kaydet(); location.replace('#sonuc');
  }
  function sonuc() {
    const O = biten; if (!O) { location.replace('#'); return; }
    if (O.tur !== 'test') {
      const l = [...new Set(O.adim.filter(x => !x.ek).map(x => x.k))], y = new Set(O.adim.filter(x => x.c && x.c !== x.k).map(x => x.k)), v = B.yeniler(S).length, og = l.filter(k => B.al(S, k)[0]).length;
      m.innerHTML = `<h1 tabindex="-1">${O.tur === 'ders' ? og ? `${og} bayrak daha öğrendin` : 'Ders bitti' : 'Tekrar bitti'}</h1><p class="soft">${y.size ? `${y.size} bayrakta zorlandın, onları yeniden soracağım.` : 'Hiç yanlışın yok.'} ${O.tur === 'ders' ? 'Yarın kısa bir tekrar yaparsan aklında kalır.' : ''}</p>${kareler(l)}<div class="sira">${v ? '<button class="btn" data-is="ders">Sıradaki bayraklar</button>' : ''}<button class="btn iki" data-is="ana">Ana sayfa</button></div>`;
      return;
    }
    const T = O.adim.length, y = O.adim.map((a, i) => ({ a, i })).filter(x => !x.a.d), p = O.puan / T;
    m.innerHTML = `<p class="soft">${kac(O.ad)}</p><h1 class="puan" tabindex="-1">${O.puan} / ${T}</h1><p>${p === 1 ? 'Hepsi doğru, tertemiz!' : p >= .8 ? 'Çok iyi. Birkaç bayrak kalmış.' : p >= .5 ? 'Yarıdan fazlası tamam. Aşağıdakilere bir göz at.' : 'Zor bir testti. Yanlışlarını çalışınca hızla artar.'}</p>
    <div class="nolar">${O.adim.map((a, i) => `<button class="no ${a.d ? 'd' : a.c ? 'y' : 'bo'}" data-is="detay" data-v="${a.k}" aria-label="Soru ${i + 1}: ${U[a.k].ad}, ${a.d ? 'doğru' : a.c ? 'yanlış' : 'boş'}">${i + 1}</button>`).join('')}</div>
    <div class="sira">${y.length ? '<button class="btn" data-is="yanlis">Yanlışlarımı çalış</button>' : ''}<button class="btn${y.length ? ' iki' : ''}" data-is="yeniden">Yeni test</button><button class="btn iki" data-is="ana">Ana sayfa</button></div>
    ${y.length ? `<h2>Yanlışların</h2><div class="yanlislar">${y.map(({ a, i }) => `<div>${res(a.k, U[a.k].ad + ' bayrağı')}<div><b>${i + 1}. ${U[a.k].ad}</b><p class="sen">${!a.c ? 'Boş bıraktın' : a.t === 'yz' ? `Sen “${kac(a.c)}” yazdın` : `Sen ${U[a.c].ad} dedin ${res(a.c, '', 'mini')}`}</p><p class="soft">${U[a.k].ipucu}</p></div></div>`).join('')}</div>` : ''}`;
  }

  const IS = {
    ders: v => basla(v ? B.dersKur(S, kitaKod(v), KITA[v][0]) : B.dersKur(S, undefined, 'Yeni bayraklar')),
    tekrar: () => basla(B.tekrarKur(S, B.bekleyen(S), 'Tekrar')), test: v => testAc(v), kitatest: v => testAc('karma', v),
    yeniden: () => testAc(...biten.yeniden), yanlis: () => basla(B.tekrarKur(S, biten.adim.filter(a => !a.d).map(a => a.k), 'Yanlışların')),
    surdur: () => git('#calis'), zorluk: v => { S.zorluk = +v; kaydet(); document.querySelectorAll('[data-is=zorluk]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v)); },
    detay: detayAc, kapat: () => dt.close(), sik: sikSec, ileri, onceki: () => { if (S.acik?.i) { S.acik.i--; calis(); } }, cik: () => git('#'), ana: () => git('#'),
    bil: () => { B.biliyorum(S, S.acik); ileri(); }
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-is]'); if (b && !b.disabled) IS[b.dataset.is](b.dataset.v); else if (e.target === dt) dt.close(); });
  addEventListener('keydown', e => {
    if (location.hash !== '#calis' || dt.open || e.ctrlKey || e.altKey || e.metaKey || e.repeat || e.target.tagName === 'INPUT') return;
    const a = S.acik?.adim[S.acik.i]; if (a?.sik && /^[1-4]$/.test(e.key)) { e.preventDefault(); sikSec(a.sik[e.key - 1]); }
    else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON' && e.target.tagName !== 'A') { e.preventDefault(); if (a?.t === 'kart' || a?.c !== undefined) ileri(); }
  });
  function ciz() {
    if (dt.open) dt.close(); const h = location.hash.slice(1), x = Object.keys(KITA).find(k => KITA[k][1] === h);
    if (h === 'calis') { calis(); return; }
    if (h === 'sonuc') sonuc(); else if (h === 'hepsi') hepsi(); else if (x) kitaSayfa(x); else anaSayfa();
    scrollTo(0, 0); if (ciz.once) m.querySelector('h1')?.focus({ preventScroll: true }); ciz.once = 1;
  }
  addEventListener('hashchange', ciz); ciz();
})();
