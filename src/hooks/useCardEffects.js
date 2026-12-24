import { useEffect } from 'react';

const SELECTOR = '.svc, .pcard, .exp__card, .skill__tile';

// One delegated listener for every card: 3D tilt toward the cursor + a light that follows it
// (CSS variables --rx / --ry / --mx / --my, styled in Effects.css). Mouse devices only.
export default function useCardEffects() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let current = null, last = null, raf = 0;

    const reset = (el) => {
      if (!el) return;
      el.classList.remove('is-tilting');
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    };

    const apply = () => {
      raf = 0;
      const { el, x, y } = last;
      const r = el.getBoundingClientRect();
      const px = (x - r.left) / r.width;
      const py = (y - r.top) / r.height;
      const max = el.matches('.pcard') ? 4 : el.matches('.exp__card') ? 3 : el.matches('.skill__tile') ? 10 : 8;
      el.style.setProperty('--mx', `${x - r.left}px`);
      el.style.setProperty('--my', `${y - r.top}px`);
      if (!reduce) {
        el.style.setProperty('--ry', `${(px - 0.5) * 2 * max}deg`);
        el.style.setProperty('--rx', `${-(py - 0.5) * 2 * max}deg`);
      }
    };

    const onMove = (e) => {
      const el = e.target.closest?.(SELECTOR) || null;
      if (el !== current) {
        reset(current);
        current = el;
        if (el) el.classList.add('fx-card', 'is-tilting');
      }
      if (el) {
        last = { el, x: e.clientX, y: e.clientY };
        if (!raf) raf = requestAnimationFrame(apply);
      }
    };
    const onLeave = () => { reset(current); current = null; };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, []);
}
