import { A } from '../data/assets.js';
import { SKILLS } from '../data/content.js';
import Reveal from './Reveal.jsx';
import useMarquee from '../hooks/useMarquee.js';
import '../styles/Skills.css';

function Tile({ skill }) {
  return (
    <li className="skill">
      <span className="skill__tile">
        {skill.glow ? (
          <span className="skill__stack">
            <img src={A.skillGlow} alt="" />
            <img className="skill__canva" src={A.skillCanva} alt="" />
          </span>
        ) : (
          <img src={A[skill.icon]} alt="" width="156" height="136" />
        )}
      </span>
      <span className="skill__label">{skill.label}</span>
    </li>
  );
}

export default function Skills() {
  const { wrapRef, groupRef, copies, duration } = useMarquee(50);
  return (
    <section id="skills" className="skills">
      <Reveal className="skills__head">
        <h2 className="section-title">My Skills</h2>
        <p>The tools, skills, and creative methods I use to design intuitive, engaging, and user-friendly digital experiences.</p>
      </Reveal>
      <div className="skills__marquee" ref={wrapRef}>
        <div className="skills__track" style={{ '--copies': copies, '--dur': `${duration}s` }}>
          {Array.from({ length: copies }, (_, g) => (
            <ul className="skills__group" key={g} ref={g === 0 ? groupRef : null} aria-hidden={g > 0}>
              {SKILLS.map((s) => <Tile key={s.label} skill={s} />)}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
