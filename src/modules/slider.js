// data-raster="slider"
// Einfacher Projekt-Slider mit Zähler «01 / 04» und Namensliste. Aufbau:
//   <div data-raster="slider">
//     <span data-raster-count></span>
//     <div data-raster-slide>…</div>   (mehrere)
//     <a data-raster-slide-link>Name</a> (gleiche Anzahl, optional)
//     <button data-raster-prev></button> <button data-raster-next></button> (optional)
//   </div>
// Das aktive Slide und der aktive Link bekommen .is-active.
// Optionen: data-raster-autoplay="5" (Sekunden)
export function slider(els, ctx) {
  els.forEach((root) => {
    const slides = [...root.querySelectorAll('[data-raster-slide]')];
    const links = [...root.querySelectorAll('[data-raster-slide-link]')];
    const count = root.querySelector('[data-raster-count]');
    if (!slides.length) return;
    let current = 0;
    let timer = null;

    const pad = (n) => String(n).padStart(2, '0');
    const go = (i) => {
      current = (i + slides.length) % slides.length;
      slides.forEach((s, k) => {
        s.classList.toggle('is-active', k === current);
        s.setAttribute('aria-hidden', String(k !== current));
      });
      links.forEach((l, k) => l.classList.toggle('is-active', k === current));
      if (count) count.textContent = `${pad(current + 1)} / ${pad(slides.length)}`;
    };

    links.forEach((l, k) =>
      l.addEventListener('click', (e) => {
        if (l.getAttribute('href') === '#' || !l.getAttribute('href')) e.preventDefault();
        go(k);
        restart();
      })
    );
    root.querySelector('[data-raster-prev]')?.addEventListener('click', () => { go(current - 1); restart(); });
    root.querySelector('[data-raster-next]')?.addEventListener('click', () => { go(current + 1); restart(); });

    // Wischen auf Touch-Geräten
    let x0 = null;
    root.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    root.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) { go(current + (dx < 0 ? 1 : -1)); restart(); }
      x0 = null;
    });

    const auto = parseFloat(root.dataset.rasterAutoplay);
    function restart() {
      if (!auto || ctx.reducedMotion) return;
      clearInterval(timer);
      timer = setInterval(() => go(current + 1), auto * 1000);
    }

    go(0);
    restart();
  });
}
