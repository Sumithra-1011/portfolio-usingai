import { A } from '../data/assets.js';
import { PROJECTS } from '../data/content.js';
import ProjectArt from './ProjectArt.jsx';
import Reveal from './Reveal.jsx';
import '../styles/Projects.css';

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <img className="projects__glow" src={A.galleryGlow} alt="" />
      <div className="projects__inner">
        <Reveal className="projects__head">
          <h2 className="section-title">My Recent Works</h2>
          <p className="section-sub">
            Explore my recent design projects, showcasing creativity and modern, user-friendly designs.
          </p>
        </Reveal>
        <div className="projects__grid">
          {PROJECTS.map((p, i) => (
            <Reveal as="article" key={p.title} delay={(i % 2) * 0.15} animation="fadeInUpBig" replay className="pcard">
              <a href={p.href} className="pcard__link" aria-label={`Open ${p.title}`}>
                <ProjectArt variant={p.art} />
                <div className="pcard__meta">
                  <div>
                    <span className="pcard__chip">{p.type}</span>
                    <h3>{p.title}</h3>
                  </div>
                  <span className="pcard__go">
                    <span><img src={A.arrow} alt="" /></span>
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
