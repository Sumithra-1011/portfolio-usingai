import { Fragment, useCallback, useState } from 'react';
import { SERVICES } from '../data/content.js';
import Reveal from './Reveal.jsx';
import ServiceIcon from './ServiceIcon.jsx';
import ServiceModal from './ServiceModal.jsx';
import '../styles/Services.css';

export default function Services() {
  const [active, setActive] = useState(null);
  const close = useCallback(() => setActive(null), []);

  // "Start a project": close the popup, tell the contact form which service was picked, then scroll to it.
  const start = useCallback((service) => {
    setActive(null);
    window.dispatchEvent(new CustomEvent('contact:prefill', { detail: { subject: `I’m interested in ${service.title}` } }));
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => document.querySelector('#contact textarea')?.focus({ preventScroll: true }), 700);
    }, 60);
  }, []);

  return (
    <section id="services" className="services">
      <Reveal className="services__head">
        <h2 className="section-title">Service I Offer</h2>
        <p className="section-sub">
          We offer creative UI/UX design and web development services to turn your ideas into unique, user-friendly digital experiences.
        </p>
      </Reveal>
      <div className="services__grid">
        {SERVICES.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.12} animation="backInUp" replay as="article" className={`svc ${s.featured ? 'svc--featured' : ''}`}>
            <span className="svc__icon"><ServiceIcon name={s.icon} /></span>
            <h3>{s.title}</h3>
            <p>{s.text.split('\n').map((line, n, all) => <Fragment key={line}>{line}{n < all.length - 1 && <br />}</Fragment>)}</p>
            <button type="button" className="svc__more" onClick={() => setActive(s)} aria-haspopup="dialog">
              Learn More <span className={s.featured ? 'svc__arrow svc__arrow--tilt' : 'svc__arrow'}>→</span>
            </button>
          </Reveal>
        ))}
      </div>
      {active && <ServiceModal service={active} onClose={close} onStart={start} />}
    </section>
  );
}
