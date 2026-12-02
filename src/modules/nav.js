// data-raster="nav"
// Setzt Klassen auf die Navigation, damit sie beim Scrollen ihre Form wechselt.
//   .is-scrolled  sobald gescrollt wurde (Schwelle: data-raster-offset, Standard 24 px)
//   .is-compact   sobald das Element aus data-raster-after den Bildschirm verlassen hat
//                 z. B. data-raster-after="#hero" → Button erscheint erst nach dem Hero
//   .is-hidden    beim Runterscrollen, wenn data-raster-hide gesetzt ist
export function nav(els) {
  els.forEach((navEl) => {
    const offset = parseInt(navEl.dataset.rasterOffset ?? '24', 10);
    const hideOnDown = navEl.hasAttribute('data-raster-hide');
    const afterSel = navEl.dataset.rasterAfter;
    const after = afterSel ? document.querySelector(afterSel) : null;
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      navEl.classList.toggle('is-scrolled', y > offset);
      if (hideOnDown) navEl.classList.toggle('is-hidden', y > lastY && y > 200);
      lastY = y;
      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
    update();

    if (after && 'IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => {
        navEl.classList.toggle('is-compact', !e.isIntersecting);
      }).observe(after);
    }
  });
}
