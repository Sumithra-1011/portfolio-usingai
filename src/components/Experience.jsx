import { A } from '../data/assets.js';
import { EXPERIENCE, EDUCATION } from '../data/content.js';
import Reveal from './Reveal.jsx';
import '../styles/Experience.css';

function Column({ title, icon, items, delay }) {
  return (
    <Reveal delay={delay} className="exp__col">
      <div className="exp__head">
        <img src={icon} alt="" width="43" height="43" />
        <h2 className="section-title">{title}</h2>
      </div>
      {items.map((it) => (
        <article className="exp__card" key={it.place}>
          <p className="exp__role">{it.role}</p>
          <p className="exp__place">{it.place}</p>
          <p className="exp__period">{it.period}</p>
        </article>
      ))}
    </Reveal>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="exp">
      <div className="exp__grid">
        <Column title="My Education" icon={A.gradCap} items={EDUCATION} />
        <div className="exp__divider" aria-hidden="true"><img src={A.line403} alt="" /></div>
        <Column title="My Experience" icon={A.briefcase} items={EXPERIENCE} delay={0.12} />
      </div>
    </section>
  );
}
