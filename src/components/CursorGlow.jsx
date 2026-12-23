import { useEffect, useRef } from 'react';
import '../styles/CursorGlow.css';

// Mouse-following glow + ring + dot (desktop with a mouse only). The ring grows over links, buttons and cards.
export default function CursorGlow() {
  const dot = useRef(null);
  const ring = useRef(null);
  const glow = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return undefined;

    const root = document.documentElement;
    let tx = 0, ty = 0, rx = 0, ry = 0, gx = 0, gy = 0, raf = 0, shown = false;

    const onMove = (e) => {
      tx = e.clientX; ty = e.clientY;
      if (!shown) { shown = true; rx = gx = tx; ry = gy = ty; root.classList.add('has-cursor-fx'); }
      const hot = e.target.closest?.('a, button, input, textarea, .fx-card, .svc, .pcard, .skill__tile');
      ring.current?.classList.toggle('is-active', Boolean(hot));
    };
    const onLeave = () => { shown = false; root.classList.remove('has-cursor-fx'); };
    const loop = () => {
      rx += (tx - rx) * 0.18; ry += (ty - ry) * 0.18;
      gx += (tx - gx) * 0.07; gy += (ty - gy) * 0.07;
      if (dot.current) dot.current.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      if (glow.current) glow.current.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener('pointermove', onMove, { passive: true });
    root.addEventListener('mouseleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      root.removeEventListener('mouseleave', onLeave);
      root.classList.remove('has-cursor-fx');
    };
  }, []);

  return (
    <div aria-hidden="true">
      <div className="cfx cfx--glow" ref={glow} />
      <div className="cfx cfx--ring" ref={ring} />
      <div className="cfx cfx--dot" ref={dot} />
    </div>
  );
}
