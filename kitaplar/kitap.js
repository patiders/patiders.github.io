/*! © 2026 Patiders · https://patiders.github.io · Tüm hakları saklıdır. İzinsiz kopyalanamaz, değiştirilip yayımlanamaz. Ayrıntı: LISANS.txt */
'use strict';
/* Ortak okuma sayfası: İngilizce, Almanca ve İspanyolca kursları buraya bağlanır. Adres: boş (dil seçimi), #en, #de, #es, #en/umbrella/0 (bölüm), #en/umbrella/son */
const KITAP = {};
const KITAPLIK = () => {
  const $ = s => document.querySelector(s), E = $('#e'), AN = 'kitaplar';
  const DIL = { en: { ad: 'İngilizce', kurs: 'İngilizce Yolu', url: '../ingilizce/index.html', bcp: 'en-GB' }, de: { ad: 'Almanca', kurs: 'Almanca Yolu', url: '../almanca/index.html', bcp: 'de-DE' }, es: { ad: 'İspanyolca', kurs: 'İspanyolca Yolu', url: '../ispanyolca/index.html', bcp: 'es-ES' } };
  const SV = [, ['Giriş', 'A1–A2', 'Kısa cümleler. Her paragrafın Türkçesi var.'], ['Orta', 'B1', 'Daha uzun hikâyeler. Takılınca Türkçesine bak.'], ['İleri', 'B2 ve üstü', 'Tam çeviri yok, zor kelimelerin anlamı var.']];
  const kac = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // Kayıt: { en: { id: { b: son bölüm, d: doğru sayısı, t: zaman } }, yazi, hiz }
  let D; const bos = () => ({ en: {}, de: {}, es: {}, yazi: 1, hiz: .9 });
  const oku = () => {
    D = bos(); let x = null; try { x = JSON.parse(localStorage.getItem(AN)); } catch { }
    if (!x || typeof x !== 'object') return;
    for (const d of ['en', 'de', 'es']) for (const k of KITAP[d]) { const o = x[d] && Object.prototype.hasOwnProperty.call(x[d], k.id) ? x[d][k.id] : null; if (o && Number.isInteger(o.b) && o.b >= 0) D[d][k.id] = { b: Math.min(o.b, k.b.length - 1), t: +o.t || 0, ...(Number.isInteger(o.d) && o.d >= 0 && o.d <= 3 ? { d: o.d } : {}) }; }
    if ([0, 1, 2].includes(x.yazi)) D.yazi = x.yazi; if ([.7, .9, 1.05].includes(x.hiz)) D.hiz = x.hiz;
  };
  const yaz = () => { try { localStorage.setItem(AN, JSON.stringify(D)); } catch { } };
  oku(); addEventListener('storage', e => { if (e.key === AN || e.key === null) oku(); }); addEventListener('pageshow', e => { if (e.persisted) { oku(); ciz(); } });
  const IK = { geri: '<path d="M15 5l-7 7 7 7"/>', cal: '<path d="M8 5l11 7-11 7z"/>', dur: '<path d="M8 5v14M16 5v14"/>', tik: '<path d="M5 12.5l4.5 4.5L19 7.5"/>' }, ik = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${IK[n]}</svg>`;
  // Kapak desenleri
  const tek = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const DESEN = {
    yagmur: () => tek(26, i => `<path d="M${(i * 37) % 100} ${60 + (i * 23) % 80}l-5 12"/>`), pencere: () => tek(15, i => `<rect x="${8 + i % 5 * 18}" y="${76 + Math.floor(i / 5) * 21}" width="11" height="14" ${i % 4 === 1 ? 'class="d"' : ''}/>`),
    tepe: () => '<path class="d" d="M0 110q26-34 54-8t46-14v52H0z"/><path d="M0 92q22-26 48-6t52-22"/>', dalga: () => tek(5, i => `<path d="M-4 ${78 + i * 13}q13-11 26 0t26 0 26 0 26 0 26 0"/>`), gunes: () => '<circle class="d" cx="70" cy="110" r="21"/>' + tek(12, i => { const a = i * Math.PI / 6; return `<path d="M${70 + Math.cos(a) * 28} ${110 + Math.sin(a) * 28}L${70 + Math.cos(a) * 38} ${110 + Math.sin(a) * 38}"/>`; }),
    yay: () => tek(5, i => `<path d="M${10 + i * 7} 140a${40 - i * 7} ${40 - i * 7} 0 0 1 ${80 - i * 14} 0"/>`), nokta: () => tek(24, i => `<circle ${i % 5 === 2 ? 'class="d"' : ''} cx="${10 + i % 6 * 16}" cy="${80 + Math.floor(i / 6) * 16}" r="4.5"/>`), serit: () => tek(7, i => `<path d="M${-10 + i * 20} 140L${16 + i * 20} 72"/>`),
    basamak: () => '<path d="M4 140v-14h18v-14h18V98h18V84h18V70h28"/><path d="M22 140v-14h18v-14h18V98h18V84h28"/>', ay: () => '<path class="d" d="M76 74a27 27 0 1 0 14 42 23 23 0 0 1-14-42z"/>' + [[16, 84], [30, 122], [24, 104], [92, 84], [12, 132]].map(p => `<circle class="d" cx="${p[0]}" cy="${p[1]}" r="1.8"/>`).join(''), isin: () => tek(9, i => { const a = Math.PI + i * Math.PI / 8; return `<path d="M50 142L${50 + Math.cos(a) * 74} ${142 + Math.sin(a) * 74}"/>`; })
  };
  const kapak = (k, i) => `<span class="kp r${i % 7}"><svg viewBox="0 0 100 140" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${DESEN[k.de]()}</svg><b>${kac(k.ad)}</b></span>`;
  const sure = k => Math.max(2, Math.round(k.w / [0, 90, 110, 130][k.s]));
  const metin = p => kac(p).replace(/\[([^\]=]+)=([^\]]+)\]/g, (m, a, b) => `<button class="kl" data-a="${b}">${a}</button>`).replace(/\*(.+?)\*/g, '<i>$1</i>');
  const duz = p => p.replace(/\[([^\]=]+)=[^\]]+\]/g, '$1').replace(/\*/g, '');

  // Ses: paragraf cümle cümle okunur (uzun metin bazı tarayıcılarda yarıda kesiliyor)
  const SS = window.speechSynthesis; let no = 0, bekci = 0;
  const sesVar = d => SS ? SS.getVoices().filter(v => v.lang.toLowerCase().replace('_', '-').startsWith(d)) : [];
  const ses = d => { const p = v => (/natural|neural|premium|enhanced/i.test(v.name) ? 4 : 0) + (/google/i.test(v.name) ? 3 : 0) + (v.lang.replace('_', '-') === DIL[d].bcp ? 2 : 0); return sesVar(d).sort((a, b) => p(b) - p(a))[0]; };
  const sus = () => { no++; clearTimeout(bekci); SS?.cancel(); document.querySelectorAll('.pr.on').forEach(x => x.classList.remove('on')); };
  function soyle(d, t, bit) {
    sus(); if (!sesVar(d).length) { ipucu(`Bu tarayıcıda ${DIL[d].ad} ses yok. Chrome ya da Edge ile dene.`); return false; }
    const ben = no, C = t.match(/[^.!?]+[.!?]*[”“"]*\s*/g) || [t]; let i = 0;
    const sira = () => { if (ben !== no) return; if (i >= C.length) return bit?.(); const u = new SpeechSynthesisUtterance(C[i++].trim()); let bitti = false; const son = () => { if (bitti) return; bitti = true; clearTimeout(bekci); sira(); }; u.lang = DIL[d].bcp; u.voice = ses(d); u.rate = D.hiz; u.onend = son; u.onerror = son; window._u = u; bekci = setTimeout(son, 5000 + u.text.length * 200); SS.speak(u); };
    sira(); return true;
  }
  let ipZ; const ipucu = (m, sn = 4) => { const a = $('#acik'); a.innerHTML = m; a.hidden = false; clearTimeout(ipZ); ipZ = setTimeout(() => a.hidden = true, sn * 1000); };

  // Ekranlar
  const SIM = { en: 'ingilizce.png', de: 'almanca.png', es: 'ispanyolca.svg' };
  function diller() {
    document.title = 'Kitaplık'; E.className = 'raf';
    E.innerHTML = `<a class="don" href="../index.html#dil">${ik('geri')}Ana sayfa</a><h1>Kitaplık</h1><p class="alt">Hangi dilde okumak istersin?</p><ul class="dl">${Object.keys(DIL).map(d => { const K = KITAP[d], bt = K.filter(k => D[d][k.id]?.d !== undefined).length; return `<li><a href="#${d}" class="dl-${d}"><img src="../simgeler/${SIM[d]}" alt="" width="64" height="64"><b>${DIL[d].ad}</b><small>${K.length} kitap${bt ? `, ${bt} tanesi bitti` : ''}</small></a></li>`; }).join('')}</ul>`;
  }
  function raf(d) {
    const L = DIL[d], K = KITAP[d], O = D[d], son = K.filter(k => O[k.id] && O[k.id].d === undefined).sort((a, b) => O[b.id].t - O[a.id].t)[0], bt = K.filter(k => O[k.id]?.d !== undefined).length;
    document.title = L.ad + ' kitaplar';
    E.className = 'raf'; E.innerHTML = `<div class="yol"><a class="don" href="#">${ik('geri')}Bütün diller</a><a class="don" href="${L.url}">${L.kurs}</a></div><h1>${L.ad} kitaplar</h1><p class="alt">Seviyeni seç, okumaya başla. Altı çizili kelimeye dokununca anlamı çıkar.${bt ? ` ${K.length} kitaptan ${bt} tanesini bitirdin.` : ''}</p>
    ${son ? `<a class="surdur" href="#${d}/${son.id}/${O[son.id].b}">${kapak(son, K.indexOf(son))}<span><small>Kaldığın yerden devam et</small><b lang="${d}">${kac(son.ad)}</b><small>${O[son.id].b + 1}. bölüm / ${son.b.length}</small></span></a>` : ''}
    <nav class="atla" aria-label="Seviyeler">${[1, 2, 3].map(s => `<button data-s="${s}">${SV[s][0]} <small>${SV[s][1]}</small></button>`).join('')}</nav>
    ${[1, 2, 3].map(s => `<section id="s${s}"><h2>${SV[s][0]} <small>${SV[s][1]}</small></h2><p class="alt">${SV[s][2]}</p><ul>${K.map((k, i) => k.s !== s ? '' : `<li><a href="#${d}/${k.id}/${O[k.id] && O[k.id].d === undefined ? O[k.id].b : 0}"><span lang="${d}">${kapak(k, i)}</span><b>${kac(k.tr)}</b><small>${O[k.id]?.d !== undefined ? `<i class="ok">${ik('tik')}</i>Bitti, ${O[k.id].d} / 3 doğru` : O[k.id] ? `${O[k.id].b + 1}. bölümdesin` : sure(k) + ' dakika'}</small></a></li>`).join('')}</ul></section>`).join('')}`;
    E.querySelectorAll('[data-s]').forEach(b => b.onclick = () => $('#s' + b.dataset.s).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }));
  }
  const ustC = (d, k, b) => `<div class="uc"><a class="don" href="#${d}">${ik('geri')}Kitaplar</a><div class="il" role="img" aria-label="${k.b.length} bölümden ${Math.min(b + 1, k.b.length)}.">${k.b.map((_, i) => `<i class="${i <= b ? 'v' : ''}"></i>`).join('')}</div><button class="yz" id="yz" aria-label="Yazı boyutu">Aa</button><button class="yz" id="hz" aria-label="Okuma hızı"></button></div>`;
  function ustBag() { const h = () => $('#hz').textContent = { .7: 'Yavaş', .9: 'Normal', 1.05: 'Hızlı' }[D.hiz]; h(); $('#hz').onclick = () => { D.hiz = { .7: .9, .9: 1.05, 1.05: .7 }[D.hiz]; h(); yaz(); }; $('#yz').onclick = () => { D.yazi = (D.yazi + 1) % 3; E.dataset.yazi = D.yazi; yaz(); }; }
  function bolum(d, k, b) {
    const B = k.b[b], eski = D[d][k.id], i = KITAP[d].indexOf(k); D[d][k.id] = { ...(eski || {}), b, t: Date.now() }; yaz(); document.title = k.ad;
    E.className = 'oku'; E.dataset.yazi = D.yazi;
    E.innerHTML = ustC(d, k, b) + (b ? '' : `<div class="kim"><span lang="${d}">${kapak(k, i)}</span><div><p class="alt">${SV[k.s][0]}, ${SV[k.s][1]}</p><h1 lang="${d}">${kac(k.ad)}</h1><p>${kac(k.oz)}</p><p class="alt">${k.b.length} bölüm, ${sure(k)} dakika, sonunda 3 soru</p></div></div>`) + `<h2 lang="${d}">${kac(B.t)}</h2><button class="din" id="din">${ik('cal')}<span>Bölümü dinle</span></button>
    <div class="mt">${B.p.map((p, j) => `<div class="pr" data-j="${j}"><p lang="${d}">${metin(p[0])}</p><div class="ar"><button data-c="${j}" aria-label="Paragrafı dinle">${ik('cal')}</button>${p[1] ? `<button data-t="${j}" aria-expanded="false">Türkçesi</button>` : ''}</div>${p[1] ? `<p class="tr" hidden>${kac(p[1])}</p>` : ''}</div>`).join('')}</div>
    <div class="ay">${b ? `<a class="dg i" href="#${d}/${k.id}/${b - 1}">Önceki bölüm</a>` : ''}<a class="dg" href="#${d}/${k.id}/${b + 1 < k.b.length ? b + 1 : 'son'}">${b + 1 < k.b.length ? 'Sonraki bölüm' : 'Soruları çöz'}</a></div>`;
    ustBag(); const P = [...E.querySelectorAll('.pr')], din = $('#din'); let cal = false;
    const dug = a => { cal = a; din.innerHTML = ik(a ? 'dur' : 'cal') + `<span>${a ? 'Durdur' : 'Bölümü dinle'}</span>`; };
    const cl = (j, hepsi) => { if (j >= P.length) { sus(); return dug(false); } const ok = soyle(d, duz(B.p[j][0]), () => hepsi ? cl(j + 1, true) : (sus(), dug(false))); if (!ok) return dug(false); P[j].classList.add('on'); if (hepsi) { dug(true); P[j].scrollIntoView({ block: 'center', behavior: 'smooth' }); } };
    din.onclick = () => { if (cal) { sus(); dug(false); } else cl(0, true); };
    E.querySelector('.mt').onclick = e => {
      const x = e.target.closest('button'); if (!x) return;
      if (x.dataset.a) { E.querySelectorAll('.kl.on').forEach(y => y.classList.remove('on')); x.classList.add('on'); ipucu(`<b lang="${d}">${kac(x.textContent)}</b> ${kac(x.dataset.a)}`, 6); if (!cal && sesVar(d).length) soyle(d, x.textContent); }
      else if (x.dataset.c) { const ac = P[+x.dataset.c].classList.contains('on'); sus(); dug(false); if (!ac) cl(+x.dataset.c, false); }
      else if (x.dataset.t) { const t = P[+x.dataset.t].querySelector('.tr'); t.hidden = !t.hidden; x.setAttribute('aria-expanded', !t.hidden); x.textContent = t.hidden ? 'Türkçesi' : 'Türkçesini gizle'; }
    };
  }
  function sorular(d, k) {
    let dog = 0, kalan = k.q.length; document.title = k.ad; E.className = 'oku'; E.dataset.yazi = D.yazi;
    const Q = k.q.map(q => ({ s: q[0], c: q[1], o: q.slice(1).map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]) }));
    E.innerHTML = ustC(d, k, k.b.length) + `<h1>Ne anladın?</h1><p class="alt">Üç kısa soru. Emin değilsen geri dönüp bakabilirsin.</p>${Q.map((q, i) => `<fieldset data-q="${i}"><legend lang="${d}">${kac(q.s)}</legend>${q.o.map((o, j) => `<button data-o="${j}" lang="${d}">${kac(o)}</button>`).join('')}</fieldset>`).join('')}<div id="sn" role="status"></div><div class="ay"><a class="dg i" href="#${d}/${k.id}/${k.b.length - 1}">Son bölüme dön</a></div>`;
    ustBag();
    E.querySelectorAll('fieldset').forEach(f => f.onclick = e => {
      const x = e.target.closest('[data-o]'); if (!x || f.dataset.b) return; f.dataset.b = 1; const q = Q[+f.dataset.q], ok = q.o[+x.dataset.o] === q.c; if (ok) dog++; else x.classList.add('y');
      f.querySelectorAll('[data-o]').forEach(z => { z.setAttribute('aria-disabled', 'true'); if (q.o[+z.dataset.o] === q.c) z.classList.add('d'); });
      if (--kalan) return; const o = D[d][k.id] || { b: k.b.length - 1 }; D[d][k.id] = { b: k.b.length - 1, d: Math.max(dog, o.d ?? 0), t: Date.now() }; yaz();
      const s = KITAP[d].find(z => z.s === k.s && D[d][z.id]?.d === undefined) || KITAP[d].find(z => z.s > k.s && D[d][z.id]?.d === undefined), i = s && KITAP[d].indexOf(s);
      $('#sn').innerHTML = `<h2>${dog === 3 ? 'Hepsi doğru!' : dog ? `3 sorunun ${dog} tanesi doğru` : 'Bu kitap biraz zor geldi'}</h2><p>${dog < 2 ? 'Bir kez daha okursan çok daha kolay gelecek. Bu kez önce dinleyerek dene.' : 'Kitabı bitirdin.'}</p>${s ? `<a class="surdur" href="#${d}/${s.id}/0">${kapak(s, i)}<span><small>Sıradaki kitap</small><b lang="${d}">${kac(s.ad)}</b><small>${kac(s.oz)}</small></span></a>` : `<a class="dg" href="#${d}">Kitaplara dön</a>`}`; $('#sn').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  }
  let onceki = '', kay = {};
  function ciz() {
    sus(); $('#acik').hidden = true; if (/^#(en|de|es)$/.test(onceki)) kay[onceki] = kayY;
    const [d0, id, b] = location.hash.slice(1).split('/'), d = Object.hasOwn(DIL, d0) ? d0 : '', k = d && KITAP[d].find(x => x.id === id); document.documentElement.dataset.dil = d;
    if (!d) diller(); else if (!k) raf(d); else if (b === 'son') sorular(d, k); else bolum(d, k, /^\d+$/.test(b) ? Math.min(+b, k.b.length - 1) : 0);
    onceki = location.hash; scrollTo(0, k ? 0 : kay['#' + d] || 0);
  }
  let kayY = 0; addEventListener('scroll', () => { if (E.className === 'raf') kayY = scrollY; }, { passive: true }); try { history.scrollRestoration = 'manual'; } catch { }
  addEventListener('hashchange', ciz); addEventListener('pagehide', sus); SS?.getVoices(); ciz();
};
