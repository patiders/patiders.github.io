/*! © 2026 Patiders · https://patiders.github.io · Tüm hakları saklıdır. İzinsiz kopyalanamaz, değiştirilip yayımlanamaz. Ayrıntı: LISANS.txt */
'use strict';
/* Odak süresi ve kitap günlüğü. Pencereler giriş sayfasındadır, kayıt bu tarayıcıda durur. */
(() => {
  const al = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, koy = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
  document.addEventListener('click', e => { const b = e.target.closest('[data-pencere]'); if (b) { b.dataset.pencere === 'gunluk' ? gCiz() : tik(); $('#' + b.dataset.pencere).showModal(); } });

  /* Odak: { dk, son: bitiş zamanı, kalan: duraklatıldıysa ms, gun, tur, top } */
  const OK = 'giris-odak', BUGUN = () => new Date().toDateString(), sayi = v => typeof v === 'number' && isFinite(v) && v >= 0;
  let O; const oku = () => {
    const x = al(OK) || {}; O = { dk: [15, 25, 50].includes(x.dk) ? x.dk : 25, son: sayi(x.son) ? x.son : 0, kalan: sayi(x.kalan) ? Math.min(x.kalan, 3e6) : 0, gun: BUGUN(), tur: 0, top: 0 };
    if (O.son > Date.now() + 3e6) O.son = 0; if (x.gun === O.gun && sayi(x.tur) && sayi(x.top)) { O.tur = x.tur; O.top = x.top; }
  };
  const yaz = () => koy(OK, O), bicim = ms => { const s = Math.ceil(ms / 1000); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  const baslik = document.title; let ses = null;
  const zil = () => { try { [660, 880].forEach((f, i) => { const o = ses.createOscillator(), g = ses.createGain(), t = ses.currentTime + i * .25; o.frequency.value = f; o.connect(g).connect(ses.destination); g.gain.setValueAtTime(.2, t); g.gain.exponentialRampToValueAtTime(.001, t + .6); o.start(t); o.stop(t + .6); }); } catch { } };
  function tik() {
    if (O.gun !== BUGUN()) { O.gun = BUGUN(); O.tur = O.top = 0; }
    if (O.son && O.son <= Date.now()) {
      const taze = Date.now() - O.son < 60000; O.son = 0; O.tur++; O.top += O.dk; yaz();
      if (taze) { zil(); hal('mutlu', 3000); for (let i = 0; i < 5; i++) setTimeout(() => kalp(160 + i * 35, 110), i * 130); soyle('Süre doldu, helal! Şimdi mola.', 9000); }
    }
    const isler = !!O.son, ms = isler ? O.son - Date.now() : O.kalan || O.dk * 6e4;
    $('#odakSaat').textContent = bicim(ms); $('#odakBas').textContent = isler ? 'Duraklat' : O.kalan ? 'Devam et' : 'Başlat'; $('#odakBit').hidden = !isler && !O.kalan; $('#odakSec').hidden = isler || !!O.kalan;
    document.querySelectorAll('[data-dk]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.dk === O.dk));
    $('#odakYazi').textContent = O.tur ? `Bugün ${O.tur} tur, ${O.top} dakika odaklandın.` : 'Süre bitince kısa bir zil çalar. Pencereyi kapatıp ders çalışabilirsin.';
    $('#odakOzet').textContent = O.tur ? `Bugün ${O.tur} tur, ${O.top} dakika` : 'Süre tut, telefonu bırak, mola ver';
    const h = $('#odakHap'); h.hidden = !isler && !O.kalan; h.textContent = bicim(ms); h.setAttribute('aria-label', 'Odak süresi, kalan ' + bicim(ms)); document.title = isler ? bicim(ms) + ' Patiders' : baslik;
  }
  $('#odakBas').onclick = () => {
    if (O.son) { O.kalan = Math.max(1000, O.son - Date.now()); O.son = 0; }
    else { try { ses ??= new AudioContext(); ses.resume(); } catch { } O.son = Date.now() + (O.kalan || O.dk * 6e4); O.kalan = 0; soyle('Sen çalış, ben buradayım.', 5000); }
    yaz(); tik();
  };
  $('#odakBit').onclick = () => { O.son = O.kalan = 0; yaz(); tik(); };
  $('#odakSec').onclick = e => { const d = +e.target.dataset.dk; if (d) { O.dk = d; yaz(); tik(); } };
  oku(); tik(); setInterval(tik, 500);

  /* Kitap günlüğü: [{ ad, not, t }] */
  const GK = 'kitap-gunlugu', gOku = () => { const l = al(GK); return Array.isArray(l) ? l.filter(x => x && typeof x.ad === 'string' && sayi(x.t)).slice(0, 300) : []; };
  const el = (ad, metin) => { const e = document.createElement(ad); e.textContent = metin; return e; };
  function gCiz() {
    const l = gOku(); $('#gunlukOzet').textContent = l.length ? `${l.length} kitap, son: ${l[0].ad}` : 'Okuduklarını ve aklında kalanları yaz';
    $('#gunlukListe').replaceChildren(...l.map(x => {
      const li = document.createElement('li'), b = el('button', 'Sil'), u = document.createElement('span'); b.type = 'button'; b.setAttribute('aria-label', 'Sil: ' + x.ad);
      b.onclick = () => { if (b.dataset.emin) { koy(GK, gOku().filter(z => z.t !== x.t)); gCiz(); $('#gunlukDurum').textContent = 'Silindi.'; } else { b.dataset.emin = 1; b.textContent = 'Emin misin?'; } };
      u.append(el('b', x.ad), document.createElement('br'), el('small', new Date(x.t).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }))); li.append(u, b); if (x.not) li.append(el('p', x.not)); return li;
    }));
  }
  $('#gunlukForm').onsubmit = e => {
    e.preventDefault(); const f = e.target, ad = f.elements.ad.value.trim(); if (!ad) return;
    if (!koy(GK, [{ ad: ad.slice(0, 80), not: f.elements.not.value.trim().slice(0, 600), t: Date.now() }, ...gOku()])) { $('#gunlukDurum').textContent = 'Kaydedilemedi. Tarayıcının depolaması kapalı ya da dolu.'; return; }
    f.reset(); gCiz(); $('#gunlukDurum').textContent = 'Eklendi.'; hal('mutlu', 1400); f.elements.ad.focus();
  };
  gCiz();
  addEventListener('storage', e => { if (e.key === OK || e.key === null) { oku(); tik(); } if (e.key === GK || e.key === null) gCiz(); });
  addEventListener('yedek-yuklendi', () => { oku(); tik(); gCiz(); sonCiz(); sevgi = Math.max(0, parseInt(depo.al('kedi-sevgi'), 10) || 0); sayacCiz(); });
})();
