import { useEffect, useRef } from 'react';
import { A } from '../data/assets.js';
import { LINKS } from '../data/content.js';
import Marquee from './Marquee.jsx';
import ParticleField from './ParticleField.jsx';
<<<<<<< HEAD
import HeroPill from './HeroPill.jsx';
=======
<<<<<<< HEAD
import HeroPill from './HeroPill.jsx';
=======
>>>>>>> 7ed6ab91a9987366e0f691433d970597ed041a17
>>>>>>> 2ea89ebbd2963228e44c23b3a6af0e0539384e87
import '../styles/Hero.css';

export default function Hero() {
  const heroRef = useRef(null);
  const visualRef = useRef(null);

  // Mouse parallax: the glow, pill, photo and card drift slightly at different depths (mouse devices only).
  useEffect(() => {
    const hero = heroRef.current;
    const visual = visualRef.current;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0, nx = 0, ny = 0;
    const apply = () => { raf = 0; visual.style.setProperty('--px', nx.toFixed(3)); visual.style.setProperty('--py', ny.toFixed(3)); };
    const onMove = (e) => {
      const r = hero.getBoundingClientRect();
      nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => { nx = 0; ny = 0; if (!raf) raf = requestAnimationFrame(apply); };
    hero.addEventListener('pointermove', onMove, { passive: true });
    hero.addEventListener('pointerleave', onLeave);
    return () => { cancelAnimationFrame(raf); hero.removeEventListener('pointermove', onMove); hero.removeEventListener('pointerleave', onLeave); };
  }, []);

  return (
    <section id="home" className="hero" ref={heroRef}>
      <img className="hero__bg" src={A.heroGradient} alt="" />
      <ParticleField />
      <div className="hero__inner">
        <div className="hero__copy">
          <span className="hero__eyebrow">
            <img src={A.sparklesYellow} alt="" width="24" height="24" />
            Available for Hire
          </span>
          <div className="hero__text">
            <h1>
              Hey, I am kowsalya, a <span className="grad">UI/UX Designer</span>
            </h1>
            <p>I craft meaningful experiences that reflect my journey, growth, and passion for design.</p>
          </div>
          <div className="hero__actions">
            <a href="#projects" className="btn-grad hero__work">View My Work →</a>
            <a href={LINKS.cv} download className="hero__cv">
              Download Cv
              <span className="hero__cv-icon"><img src={A.download} alt="" width="24" height="24" /></span>
            </a>
          </div>
          <div className="hero__follow">
            <span>Follow me :</span>
            <div className="hero__follow-icons">
              <a className="hero__circle" href={LINKS.linkedin} rel="noreferrer" aria-label="LinkedIn">
                <img src={A.linkedin} alt="" width="24" height="24" />
              </a>
              <a className="hero__circle" href={LINKS.behance} rel="noreferrer" aria-label="Behance">
                <img src={A.behance} alt="" width="24" height="24" />
              </a>
            </div>
          </div>
        </div>

        <div className="hero__visual" ref={visualRef}>
          {/* Layer order matches Figma (bottom → top): fades, glass pill, glow, portrait, lower fade, card, arrow */}
          <div className="hero__fade hero__fade--top" />
          <div className="hero__fade hero__fade--left" />
<<<<<<< HEAD
          <HeroPill />
=======
<<<<<<< HEAD
          <HeroPill />
=======
          <div className="hero__pill" />
>>>>>>> 7ed6ab91a9987366e0f691433d970597ed041a17
>>>>>>> 2ea89ebbd2963228e44c23b3a6af0e0539384e87
          <img className="hero__glow" src={A.portraitGlow} alt="" />
          <div className="hero__portrait">
            <img src={A.portrait} alt="Kowsalya R, UI/UX designer" />
          </div>
          <div className="hero__fade hero__fade--bottom" />
          <div className="hero__card">
            <span>1.5</span>
            <p>year of experience</p>
          </div>
          <div className="hero__vector"><img src={A.vector35} alt="" /></div>
        </div>
      </div>
      <div className="hero__marquee"><Marquee /></div>
    </section>
  );
}
