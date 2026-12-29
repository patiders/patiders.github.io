/*! © 2026 Patiders · https://patiders.github.io · Tüm hakları saklıdır. İzinsiz kopyalanamaz, değiştirilip yayımlanamaz. Ayrıntı: LISANS.txt */
'use strict';
const $ = s => document.querySelector(s);
const depo = { al: k => { try { return localStorage.getItem(k); } catch { return null; } }, koy: (k, v) => { try { localStorage.setItem(k, v); } catch { } } };

/* ---- Tema ---- */
const kok = document.documentElement, temaBtn = $('#tema');
const temaCiz = () => { const koyu = kok.dataset.tema === 'siyah'; temaBtn.textContent = koyu ? 'Beyaz' : 'Siyah'; temaBtn.setAttribute('aria-label', koyu ? 'Beyaz temaya geç' : 'Siyah temaya geç'); };
temaBtn.onclick = () => { kok.dataset.tema = kok.dataset.tema === 'siyah' ? 'beyaz' : 'siyah'; depo.koy('giris-tema', kok.dataset.tema); temaCiz(); };
temaCiz();

/* ---- Kedi ---- */
const kedi = $('#kedi'), bebek = $('#bebek'), balon = $('#balon'), yumak = $('#yumak');
const rastgele = d => d[Math.floor(Math.random() * d.length)];
const azHareket = matchMedia('(prefers-reduced-motion: reduce)');
let sevgi = Math.max(0, parseInt(depo.al('kedi-sevgi'), 10) || 0), oyun = false, uykuZ, soylemeZ, sonSoz = 0;
const zaman = {}, hepSoz = () => $('.kapi.acik')?.dataset.soz || 'Bir kapı seç, geleyim.';
const hal = (ad, ms) => { kedi.classList.add(ad); clearTimeout(zaman[ad]); zaman[ad] = setTimeout(() => kedi.classList.remove(ad), ms); };
const soyle = (m, ms = 3500) => { balon.textContent = m; sonSoz = performance.now(); clearTimeout(soylemeZ); if (ms) soylemeZ = setTimeout(() => { balon.textContent = kedi.classList.contains('uyku') ? 'Zzz…' : hepSoz(); }, ms); };
const sayacCiz = () => { $('#sayac').textContent = sevgi ? `${sevgi} kalp` : ''; };
sayacCiz();

function nokta(e) { const m = kedi.getScreenCTM(); return m ? new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()) : { x: 230, y: 168 }; }
function bak(x, y) { const dx = x - 230, dy = y - 168, u = Math.hypot(dx, dy) || 1, k = Math.min(1, u / 130); bebek.setAttribute('transform', `translate(${(dx / u * 6 * k).toFixed(1)} ${(dy / u * 4 * k).toFixed(1)})`); }

function uyan() {
  const uyuyordu = kedi.classList.contains('uyku'); kedi.classList.remove('uyku'); clearTimeout(uykuZ);
  uykuZ = setTimeout(() => { if (!oyun) { kedi.classList.add('uyku'); soyle('Zzz…', 0); } }, 30000); return uyuyordu;
}
addEventListener('pointermove', e => { if (uyan()) soyle('Hmm? Uyumuyordum.'); if (!oyun && e.pointerType === 'mouse') { const p = nokta(e); bak(p.x, p.y); } }, { passive: true });
addEventListener('keydown', () => { if (uyan()) soyle('Hmm? Uyumuyordum.'); });
uyan();

function kalp(x, y) {
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'), b = .8 + Math.random() * .7;
  p.setAttribute('d', 'M0 8 C-16 -4 -9 -15 0 -7 C9 -15 16 -4 0 8Z'); p.setAttribute('class', 'kalp'); p.setAttribute('transform', `translate(${x + (Math.random() - .5) * 40} ${y - 12}) scale(${b})`);
  $('#kalpler').append(p); setTimeout(() => p.remove(), 1300);
}

function sev(x, y) { sevgi++; depo.koy('kedi-sevgi', sevgi); sayacCiz(); hal('mutlu', 1400); kalp(x, y); }
const SOZ = {
  bas: ['Miyav!', 'Bugün ne öğreniyoruz?', 'Hadi bir ders seçelim.', 'Mola bitti, derse dönelim mi?', 'Sen çalış, ben buradayım.', 'Her gün biraz, yeter.'],
  burun: ['Hapşu!', 'Çok yaşa de bana.'], pati: ['Çak bir beşlik!', 'Takım olduk!'],
  gobek: ['Mama saati geldi mi?', 'Burası çok rahat.', 'Miyav miyav!'], kuyruk: ['Hey, kuyruğuma basma!', 'O kuyruk bana lazım.']
};
const SOZ_ARASI = 2500; // art arda basınca söz en az bu kadar (ms) ekranda kalır
let sonDokunus = '';
function dokun(yer, x, y) {
  if (yer === 'kuyruk') { hal('kizgin', 1300); }
  else if (yer === 'pati') { hal('pati-kalk', 1000); sev(x, y); }
  else if (yer === 'burun') { sev(x, y); }
  else sev(x, y);
  if (performance.now() - sonSoz < SOZ_ARASI) return;
  let m; do m = rastgele(SOZ[yer]); while (m === sonDokunus); sonDokunus = m; soyle(m);
}
// Basılı tutup sürükleme kalp çıkarır; yalnızca üstünden geçmek bir şey yapmaz. Kısa basış: dokunulan yere göre tepki.
let yol = 0, son = null, surukleme = 0;
kedi.addEventListener('pointerdown', () => { surukleme = 0; });
kedi.addEventListener('mousedown', e => { e.preventDefault(); kedi.blur(); }); // basınca seçim çerçevesi çıkmasın; Tab ile gelene görünür
kedi.addEventListener('pointermove', e => {
  if (!e.buttons) { son = null; yol = 0; return; }
  const yer = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-yer]')?.dataset.yer;
  if (!yer || yer === 'kuyruk') { son = null; return; }
  if (son) { const d = Math.hypot(e.clientX - son.x, e.clientY - son.y); yol += d; surukleme += d; }
  son = { x: e.clientX, y: e.clientY };
  if (yol > 150) { yol = 0; const p = nokta(e); sev(p.x, p.y); }
}, { passive: true });
kedi.addEventListener('pointerleave', () => { son = null; yol = 0; });
kedi.addEventListener('click', e => { if (surukleme > 150) return; const yer = e.target.closest('[data-yer]')?.dataset.yer; const p = nokta(e); if (yer) dokun(yer, p.x, p.y); });
kedi.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!e.repeat) dokun('bas', 230, 100); } });

$('#yumakAt').onclick = () => {
  if (oyun) return; oyun = true; uyan(); soyle('Yumak! Yakalayacağım!'); const b = $('#yumakAt'); b.disabled = true; yumak.classList.remove('gizli');
  const bas = performance.now(), SURE = azHareket.matches ? 1200 : 4200; let vurdu = 0;
  requestAnimationFrame(function kare(t) {
    const s = Math.min(1, Math.max(0, (t - bas) / SURE)), f = s * 2 % 2, x = azHareket.matches ? 300 : 60 + 300 * (f < 1 ? f : 2 - f), y = 284 - (azHareket.matches ? 0 : Math.abs(Math.sin(s * Math.PI * 6)) * 80 * (1 - s * .5));
    yumak.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${Math.round(x * 3)})`); bak(x, y);
    if (x > 235 && x < 330 && t - vurdu > 1100) { vurdu = t; hal('pati-kalk', 380); }
    if (s < 1) return requestAnimationFrame(kare);
    oyun = false; b.disabled = false; yumak.classList.add('gizli'); bak(230, 168); hal('mutlu', 1500); soyle('Bu turu ben kazandım.');
  });
};
document.querySelectorAll('.uyg [data-soz]').forEach(a => { a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') soyle(a.dataset.soz, 6000); }); a.addEventListener('focus', () => { if (a.matches(':focus-visible')) soyle(a.dataset.soz, 6000); }); });

/* ---- Kapılar ---- */
const kapilar = [...document.querySelectorAll('.kapi')], kapiAlan = $('#kapilar'), kediYer = $('#kediYer');
let acik = null;
// Kedi, açık kapının sağ üst köşesine yürür; kapı yoksa en sağda oturur
function kediYuru() {
  const i = kapilar.findIndex(k => k.dataset.acik), g = kapiAlan.clientWidth, b = 12, n = kapilar.length, en = kediYer.offsetWidth;
  const k = (g - b * (n - 1)) / (1 + .27 * (n - 1)), sag = i < 0 ? g - 24 : i * (k * .27 + b) + k - 24;
  kediYer.style.translate = (sag - en) + 'px'; kediYer.classList.toggle('sag', i === 0);
}
function kapiAc(id, sessiz) {
  acik = acik === id ? null : id;
  for (const k of kapilar) { const o = k.id === 'k-' + acik; k.classList.toggle('acik', o); if (o) k.dataset.acik = 1; else delete k.dataset.acik; k.querySelector('.ac-btn').setAttribute('aria-expanded', o); k.querySelector('.ic').hidden = !o; }
  kapiAlan.classList.toggle('secili', !!acik); history.replaceState(null, '', acik ? '#' + acik : location.pathname + location.search);
  kediYuru(); if (!sessiz) { uyan(); soyle(hepSoz(), 0); if (acik && innerWidth <= 900) $('.kapi.acik').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
}
kapilar.forEach(k => { k.querySelector('.ac-btn').onclick = () => kapiAc(k.id.slice(2)); });
addEventListener('resize', kediYuru);

/* ---- TYT ve AYT ---- */
const MAT = ['Matematik', 40, 'matematik/index.html'], EA = [['Türk dili ve edebiyatı', 24], ['Tarih 1', 10], ['Coğrafya 1', 6]];
const SINAV = { TYT: [['Türkçe', 40], MAT, ['Fizik', 7], ['Kimya', 7], ['Biyoloji', 6], ['Tarih', 5], ['Coğrafya', 5], ['Felsefe', 5], ['Din kültürü', 5]], AYT: { 'Sayısal': [MAT, ['Fizik', 14], ['Kimya', 13], ['Biyoloji', 13]], 'Eşit ağırlık': [MAT, ...EA], 'Sözel': [...EA, ['Tarih 2', 11], ['Coğrafya 2', 11], ['Felsefe grubu', 12], ['Din kültürü', 6]] } };
let sinavTur = 'TYT', alan = 'Sayısal';
function sinavCiz(odak) {
  const l = sinavTur === 'TYT' ? SINAV.TYT : SINAV.AYT[alan], dg = (ad, v, s) => `<button type="button" data-${ad}="${v}" aria-pressed="${v === s}">${v}</button>`;
  $('#sinav').innerHTML = `<div class="sec"><div class="ikili" role="group" aria-label="Sınav">${['TYT', 'AYT'].map(x => dg('sv', x, sinavTur)).join('')}</div>${sinavTur === 'AYT' ? `<div class="alan" role="group" aria-label="Alan">${Object.keys(SINAV.AYT).map(x => dg('al', x, alan)).join('')}</div>` : ''}</div>
  <ul class="ders">${l.map(([a, n, k]) => `<li>${k ? `<a href="${k}" data-ad="matematik"><b><u>${a}</u><small>Sıfırdan Zirveye, 282 kısa ders</small></b>` : `<div><b>${a}<small>Yakında</small></b>`}<span class="s">${n} soru</span>${k ? '</a>' : '</div>'}</li>`).join('')}</ul><p class="dip">Soru sayıları, dersin sınavdaki ağırlığını gösterir.</p>`;
  if (odak) $(odak).focus({ preventScroll: true });
}
$('#sinav').addEventListener('click', e => { const d = e.target.closest('button')?.dataset; if (!d) return; if (d.sv) { sinavTur = d.sv; sinavCiz(`[data-sv="${d.sv}"]`); } else if (d.al) { alan = d.al; sinavCiz(`[data-al="${d.al}"]`); } });
sinavCiz();

/* ---- Arama ---- */
const kucuk = s => s.toLocaleLowerCase('tr'), ara = $('#ara'), sonuc = $('#sonuc');
// Matematik yalnızca TYT & AYT'de görünür; arama ve "Kaldığın yer" için satırı #aramaMat şablonunda durur.
const KATALOG = kapilar.flatMap(k => [...k.querySelectorAll('.uyg > li'), ...(k.querySelector('template')?.content.children || [])].map(li => ({ li, m: kucuk(li.textContent + ' ' + k.querySelector('.ac-btn b').textContent) })));
const YAKINDA = [...new Set([...SINAV.TYT, ...Object.values(SINAV.AYT).flat()].filter(x => !x[2]).map(x => x[0]))];
function kopyala(li) { const y = li.cloneNode(true); y.querySelectorAll('[id]').forEach(x => x.removeAttribute('id')); y.querySelectorAll('.secti').forEach(x => x.classList.remove('secti')); return y; }
ara.oninput = () => {
  const q = kucuk(ara.value.trim()), v = q.length > 1; sonuc.hidden = !v; $('.sahne').hidden = v; if (!v) { kediYuru(); return; }
  const ul = document.createElement('ul'); ul.className = 'uyg disi'; ul.append(...KATALOG.filter(x => x.m.includes(q)).map(x => kopyala(x.li)));
  for (const a of YAKINDA) if (kucuk(a + ' tyt ayt').includes(q)) { const li = document.createElement('li'); li.innerHTML = `<div class="yok"><span class="bos"></span><span><b>${a}</b><small>Yakında. TYT ve AYT dersi</small></span></div>`; ul.append(li); }
  const p = document.createElement('p'); p.textContent = 'Buna uyan bir ders yok. Daha kısa bir kelime dene.'; sonuc.replaceChildren(ul.children.length ? ul : p);
};
addEventListener('keydown', e => {
  if (document.querySelector('dialog[open]')) return;
  if (e.key === 'Escape') { if (ara.value) { ara.value = ''; ara.oninput(); } else if (acik) kapiAc(acik); }
  else if (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) { e.preventDefault(); ara.focus(); }
});

/* ---- Kaldığın yer ve kedi seçsin ---- */
const sonOku = () => { try { const l = JSON.parse(depo.al('son-acilan')); return Array.isArray(l) ? l.filter(x => typeof x === 'string') : []; } catch { return []; } };
function sonCiz() {
  const l = sonOku().map(a => KATALOG.find(x => x.li.querySelector('a')?.dataset.ad === a)).filter(Boolean).slice(0, 2);
  $('#sonAcilan').hidden = !l.length; $('#sonAcilan ul').className = 'uyg disi'; $('#sonAcilan ul').replaceChildren(...l.map(x => kopyala(x.li)));
}
document.addEventListener('click', e => { const a = e.target.closest('a[data-ad]'); if (a) depo.koy('son-acilan', JSON.stringify([a.dataset.ad, ...sonOku().filter(x => x !== a.dataset.ad)].slice(0, 4))); });
$('#banaSec').onclick = () => {
  if (ara.value) { ara.value = ''; ara.oninput(); }
  const once = $('.secti'), l = [...document.querySelectorAll('.kapi .uyg a')].filter(a => a !== once), a = rastgele(l), id = a.closest('.kapi').id.slice(2);
  once?.classList.remove('secti'); if (acik !== id) kapiAc(id, true); a.classList.add('secti'); setTimeout(() => a.classList.remove('secti'), 5000);
  hal('pati-kalk', 900); uyan(); soyle('Bugün ' + a.querySelector('b').textContent + ' olsun!', 6000); if (innerWidth <= 900) a.scrollIntoView({ block: 'center', behavior: 'smooth' });
};
sonCiz(); addEventListener('pageshow', e => { if (e.persisted) sonCiz(); });
if (kapilar.some(k => '#' + k.id.slice(2) === location.hash)) kapiAc(location.hash.slice(1), true);
kediYuru(); soyle(hepSoz(), 0);

/* ---- Yardım ve puan ---- */
const kutu = $('#destek'), form = $('#destekForm'), durum = $('#destekDurum'), yildizlar = [...document.querySelectorAll('.yildiz label')];
const boya = n => yildizlar.forEach((l, i) => l.classList.toggle('dolu', i < n)), puan = () => +(new FormData(form).get('puan') || 0);
$('#destekAc').onclick = () => { durum.textContent = ''; kutu.showModal(); };
$('#destekKapat').onclick = () => kutu.close();
document.querySelectorAll('dialog').forEach(d => {
  d.querySelectorAll('[data-kapat]').forEach(b => { b.onclick = () => d.close(); });
  d.addEventListener('click', e => { if (e.target !== d) return; const r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close(); });
});
yildizlar.forEach((l, i) => { l.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') boya(i + 1); }); });
$('.yildiz').addEventListener('pointerleave', () => boya(puan()));
form.addEventListener('change', () => boya(puan()));
form.addEventListener('submit', async e => {
  e.preventDefault(); const v = new FormData(form), mesaj = v.get('mesaj').trim(), eposta = v.get('eposta').trim(), p = puan();
  if (!p && !mesaj) { durum.textContent = 'Yıldız ver ya da bir mesaj yaz.'; return; }
  if (!form.elements.eposta.checkValidity()) { durum.textContent = 'E-posta adresi eksik görünüyor.'; form.elements.eposta.focus(); return; }
  if (Date.now() - (+depo.al('destek-son') || 0) < 60000) { durum.textContent = 'Az önce gönderdin. Bir dakika sonra yeniden yazabilirsin.'; return; }
  const anahtar = window.AYAR?.mesajAnahtari;
  if (!anahtar) { durum.textContent = 'Mesaj kutusu henüz açılmadı, bu yüzden gönderilemedi.'; return; }
  const b = form.querySelector('.gonder'); b.disabled = true; b.textContent = 'Gönderiliyor…'; durum.textContent = '';
  try {
    const y = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, signal: AbortSignal.timeout(15000),
      body: JSON.stringify({ access_key: anahtar, subject: `Site mesajı: ${v.get('konu')}${p ? ` (${p}/5)` : ''}`, puan: p ? `${p}/5` : 'verilmedi', konu: v.get('konu'), mesaj: mesaj || '(mesaj yok)', ...(eposta && { email: eposta }), botcheck: v.has('botcheck') }) });
    const j = await y.json().catch(() => ({})); if (!y.ok || !j.success) throw Error();
    depo.koy('destek-son', Date.now()); form.reset(); boya(0); durum.textContent = 'Gönderildi, teşekkürler!'; hal('mutlu', 2500); soyle('Teşekkür ederim!');
  } catch { durum.textContent = 'Gönderilemedi. İnternetini kontrol edip yeniden dene; yazdıkların duruyor.'; }
  b.disabled = false; b.textContent = 'Gönder';
});
