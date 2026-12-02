// data-raster="toggle"
// Für FAQ, Info-Pills, Akkordeons. Aufbau:
//   <div data-raster="toggle">
//     <button data-raster-trigger>Frage</button>
//     <div data-raster-content>Antwort</div>
//   </div>
// Optionen auf dem Elternelement: data-raster-group (nur eines offen pro Gruppe)
// Auf dem Toggle: data-raster-open (startet geöffnet)
export function toggle(els) {
  els.forEach((item, idx) => {
    const trigger = item.querySelector('[data-raster-trigger]');
    const content = item.querySelector('[data-raster-content]');
    if (!trigger || !content) return;

    const id = content.id || `raster-toggle-${idx}`;
    content.id = id;
    if (trigger.tagName !== 'BUTTON') {
      trigger.setAttribute('role', 'button');
      trigger.setAttribute('tabindex', '0');
    }
    trigger.setAttribute('aria-controls', id);

    const set = (open) => {
      item.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', String(open));
      content.style.maxHeight = open ? `${content.scrollHeight}px` : '0px';
    };

    set(item.hasAttribute('data-raster-open'));

    const flip = () => {
      const open = !item.classList.contains('is-open');
      const group = item.closest('[data-raster-group]');
      if (open && group) {
        group.querySelectorAll('[data-raster~="toggle"].is-open').forEach((other) => {
          if (other !== item) other.querySelector('[data-raster-trigger]')?.click();
        });
      }
      set(open);
    };

    trigger.addEventListener('click', flip);
    trigger.addEventListener('keydown', (e) => {
      if (trigger.tagName !== 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        flip();
      }
    });

    window.addEventListener('resize', () => {
      if (item.classList.contains('is-open')) content.style.maxHeight = `${content.scrollHeight}px`;
    });
  });
}
