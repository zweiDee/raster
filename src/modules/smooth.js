// <body data-raster-smooth> oder <body data-raster-smooth="0.1"> (Wert = lerp)
// Lädt Lenis nur bei Bedarf. Anker-Links scrollen weich, mit Abstand für die Navigation.
const LENIS_URL = 'https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js';

export function smooth(value) {
  const lerp = parseFloat(value) || 0.1;
  const s = document.createElement('script');
  s.src = LENIS_URL;
  s.onload = () => {
    if (!window.Lenis) return;
    const lenis = new window.Lenis({ lerp });
    const raf = (t) => {
      lenis.raf(t);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
    window.Raster.lenis = lenis;

    const navH = () => document.querySelector('[data-raster~="nav"]')?.offsetHeight ?? 0;
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        if (id.length < 2) return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        lenis.scrollTo(target, { offset: -navH() });
      });
    });
  };
  document.head.appendChild(s);
}
