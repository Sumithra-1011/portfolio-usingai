// The striped "glass" oval behind the portrait. Figma builds it with a WebGPU shader (pattern refraction);
// this draws the same look as plain SVG: slanted, leaf-shaped purple stripes clipped to the 318×405 pill.
const W = 318;
const H = 405;
const ANGLE = 41;   // stripe slope (degrees)
const PITCH = 51;   // distance between stripes
const LENGTH = 400; // stripe length (tip to tip)
const THICK = 36;   // stripe thickness at the middle

const rows = Array.from({ length: 13 }, (_, i) => i - 6); // enough stripes to cover the rotated pill

export default function HeroPill() {
  const x0 = W / 2 - LENGTH / 2;
  const x1 = W / 2 + LENGTH / 2;
  return (
    <svg className="hero__pill" viewBox={`0 0 ${W} ${H}`} width={W} height={H} aria-hidden="true">
      <defs>
        <clipPath id="hero-pill-clip">
          <rect width={W} height={H} rx={W / 2} ry={W / 2} />
        </clipPath>
        <linearGradient id="hero-pill-fill" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5a31a8" />
          <stop offset="0.55" stopColor="#7c58c8" />
          <stop offset="1" stopColor="#a58dd9" />
        </linearGradient>
      </defs>
      <g clipPath="url(#hero-pill-clip)">
        <g transform={`rotate(${ANGLE} ${W / 2} ${H / 2})`}>
          {rows.map((k) => {
            const y = H / 2 + k * PITCH;
            return (
              <g key={k}>
                <path
                  d={`M${x0} ${y} Q${W / 2} ${y - THICK} ${x1} ${y} Q${W / 2} ${y + THICK} ${x0} ${y}Z`}
                  fill="url(#hero-pill-fill)" stroke="#6f56e6" strokeOpacity="0.8" strokeWidth="0.8"
                />
                {/* thin line between stripes, like the refraction seams in Figma */}
                <line x1={-200} x2={W + 200} y1={y + PITCH / 2} y2={y + PITCH / 2} stroke="#8a6ad6" strokeOpacity="0.4" strokeWidth="1" />
              </g>
            );
          })}
        </g>
      </g>
    </svg>
  );
}
