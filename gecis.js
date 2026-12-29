/*! © 2026 Patiders · https://patiders.github.io · Tüm hakları saklıdır. İzinsiz kopyalanamaz, değiştirilip yayımlanamaz. Ayrıntı: LISANS.txt */
// Siyah/beyaz değişince eski görünüm yeni görünüme yumuşakça karışır. Bütün sayfalarda ortaktır.
(() => {
  const kok = document.documentElement, SURE = 450, az = matchMedia('(prefers-reduced-motion: reduce)');
  const stil = metin => { try { const s = new CSSStyleSheet(); s.replaceSync(metin); document.adoptedStyleSheets = [...document.adoptedStyleSheets, s]; return s; } catch { return null; } };
  if (document.startViewTransition) stil(`:root.tema-gecis::view-transition{pointer-events:none}:root.tema-gecis::view-transition-old(root),:root.tema-gecis::view-transition-new(root){animation-duration:${SURE}ms;animation-timing-function:ease-in-out}`);
  let sonNo = 0;
  // eski(): önceki görünüme döndürür, yeni(): seçileni uygular. İkisi de ekrana çizilmeden çalışır.
  const gecis = (eski, yeni) => {
    if (az.matches || document.hidden || document.readyState !== 'complete') return;
    requestAnimationFrame(() => {
      const no = ++sonNo, bitir = () => { if (no === sonNo) kok.classList.remove('tema-gecis'); };
      if (document.startViewTransition) {
        eski(); kok.classList.add('tema-gecis');
        try { const g = document.startViewTransition(yeni); g.ready.catch(() => {}); g.finished.then(bitir, bitir); } catch { yeni(); bitir(); }
      } else {
        const s = stil(`*,*::before,*::after{transition:background-color ${SURE}ms ease,border-color ${SURE}ms ease,fill ${SURE}ms ease,stroke ${SURE}ms ease!important}`);
        if (!s) return; eski(); getComputedStyle(document.body).backgroundColor; yeni();
        setTimeout(() => { document.adoptedStyleSheets = document.adoptedStyleSheets.filter(x => x !== s); }, SURE + 50);
      }
    });
  };
  window.TEMA_GECIS = gecis;
  const AD = ['data-tema', 'data-theme', 'data-t'];
  const goz = new MutationObserver(l => {
    const r = l.find(x => x.oldValue !== null); if (!r) return;
    const ad = r.attributeName, once = r.oldValue, sonra = kok.getAttribute(ad); if (sonra === null || once === sonra) return;
    const koy = v => { kok.setAttribute(ad, v); goz.takeRecords(); };
    gecis(() => koy(once), () => koy(sonra));
  });
  goz.observe(kok, { attributes: true, attributeFilter: AD, attributeOldValue: true });
})();
