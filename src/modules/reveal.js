// data-raster="reveal"
// Element blendet beim Scrollen ein. Geschwister bekommen eine kleine Verzögerung.
// Optionen: data-raster-delay="0.2" (Sekunden), data-raster-stagger="0.08"
export function reveal(els, ctx) {
  if (ctx.reducedMotion || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-in'));
    return;
  }

  els.forEach((el) => {
    const delay = parseFloat(el.dataset.rasterDelay);
    if (!Number.isNaN(delay)) {
      el.style.transitionDelay = `${delay}s`;
      return;
    }
    const stagger = parseFloat(el.parentElement?.dataset.rasterStagger ?? '0.08');
    const siblings = [...(el.parentElement?.children ?? [])].filter((c) =>
      c.matches('[data-raster~="reveal"]')
    );
    const i = siblings.indexOf(el);
    if (i > 0) el.style.transitionDelay = `${(i * stagger).toFixed(2)}s`;
  });

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  );
  els.forEach((el) => io.observe(el));

  // Sicherheitsnetz: nach vier Sekunden ist alles sichtbar.
  setTimeout(() => els.forEach((el) => el.classList.add('is-in')), 4000);
}
