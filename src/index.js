// Raster: kleines Webflow-Framework von Studio Zweidee.
// Jede Funktion wird über ein Data-Attribut eingeschaltet: data-raster="modulname".
import { reveal } from './modules/reveal.js';
import { toggle } from './modules/toggle.js';
import { nav } from './modules/nav.js';
import { slider } from './modules/slider.js';
import { smooth } from './modules/smooth.js';

const VERSION = __VERSION__; // wird beim Build ersetzt
const modules = { reveal, toggle, nav, slider };

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function init(root = document) {
  document.documentElement.classList.add('raster-js');
  const ctx = { reducedMotion: prefersReducedMotion() };

  for (const [name, fn] of Object.entries(modules)) {
    const els = root.querySelectorAll(`[data-raster~="${name}"]`);
    if (els.length) fn(els, ctx);
  }

  // Smooth Scroll ist seitenweit: <body data-raster-smooth>
  if (document.body.hasAttribute('data-raster-smooth') && !ctx.reducedMotion) {
    smooth(document.body.getAttribute('data-raster-smooth'));
  }
}

window.Raster = { version: VERSION, init };

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => init());
} else {
  init();
}
