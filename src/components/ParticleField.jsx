import { useEffect, useRef } from 'react';
import '../styles/ParticleField.css';

// Floating particles behind the hero. They drift on their own, link up with nearby particles,
// and scatter away from the mouse (or a finger) like the interactive particle section on the reference site.
export default function ParticleField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas.parentElement;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const RADIUS = 130;
    const LINK = 105;
    const mouse = { x: -9999, y: -9999 };
    let w = 0, h = 0, particles = [], raf = 0, running = false;

    const build = () => {
      const r = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(90, Math.round((w * h) / 14000));
      particles = Array.from({ length: count }, () => {
        const bx = (Math.random() - 0.5) * 0.3, by = (Math.random() - 0.5) * 0.3;
        return { x: Math.random() * w, y: Math.random() * h, vx: bx, vy: by, bx, by, r: Math.random() * 1.6 + 0.7, a: Math.random() * 0.5 + 0.25 };
      });
      draw();
    };

    const step = () => {
      for (const p of particles) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const d = Math.hypot(dx, dy);
        if (d < RADIUS && d > 0.01) {
          const force = (1 - d / RADIUS) ** 2 * 2.2; // scatter away from the cursor
          p.vx += (dx / d) * force; p.vy += (dy / d) * force;
        }
        p.vx = p.vx * 0.93 + p.bx * 0.07; p.vy = p.vy * 0.93 + p.by * 0.07; // ease back to drifting
        p.x += p.vx; p.y += p.vy;
        if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10; else if (p.y > h + 10) p.y = -10;
      }
    };

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < LINK) {
            ctx.strokeStyle = `rgba(162, 113, 255, ${(1 - d / LINK) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (md < RADIUS * 1.4) {
          ctx.strokeStyle = `rgba(250, 247, 255, ${(1 - md / (RADIUS * 1.4)) * 0.35})`;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
        ctx.fillStyle = `rgba(200, 175, 255, ${p.a})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
    }

    const loop = () => { step(); draw(); raf = requestAnimationFrame(loop); };
    const start = () => { if (!running && !reduce) { running = true; raf = requestAnimationFrame(loop); } };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    };
    const onLeave = () => { mouse.x = mouse.y = -9999; };

    build();
    const ro = new ResizeObserver(build);
    ro.observe(host);
    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    io.observe(host);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    window.addEventListener('pointerup', onLeave);

    return () => {
      stop(); ro.disconnect(); io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('pointerup', onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="particles" aria-hidden="true" />;
}
