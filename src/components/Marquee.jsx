import { A } from '../data/assets.js';
import { MARQUEE } from '../data/content.js';
import useMarquee from '../hooks/useMarquee.js';
import '../styles/Marquee.css';

export default function Marquee() {
  const { wrapRef, groupRef, copies, duration } = useMarquee(45);
  return (
    <div className="marquee" ref={wrapRef} aria-label="Skills strip">
      <div className="marquee__track" style={{ '--copies': copies, '--dur': `${duration}s` }}>
        {Array.from({ length: copies }, (_, g) => (
          <ul className="marquee__group" key={g} ref={g === 0 ? groupRef : null} aria-hidden={g > 0}>
            {MARQUEE.map((label) => (
              <li key={label}>
                <img src={A.sparklesWhite} alt="" width="24" height="24" />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
