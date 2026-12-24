import { useEffect, useRef, useState } from 'react';

// Keeps a looping strip seamless on any screen width. It measures one copy of the content and the visible
// width, renders enough copies to always cover the screen plus one spare, and gives the CSS the loop
// distance (--copies) and a duration that keeps the speed constant (px per second).
export default function useMarquee(speed = 45) {
  const wrapRef = useRef(null);  // clipping container
  const groupRef = useRef(null); // first copy of the content
  const [state, setState] = useState({ copies: 4, duration: 30 });

  useEffect(() => {
    const wrap = wrapRef.current;
    const group = groupRef.current;
    if (!wrap || !group) return undefined;

    const update = () => {
      const g = group.getBoundingClientRect().width;
      const w = wrap.getBoundingClientRect().width;
      if (!g) return;
      const next = { copies: Math.max(2, Math.ceil(w / g) + 1), duration: Math.round((g / speed) * 10) / 10 };
      setState((prev) => (prev.copies === next.copies && prev.duration === next.duration ? prev : next));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(wrap);
    ro.observe(group);
    window.addEventListener('load', update); // icons/fonts finishing loading change the copy's width
    return () => { ro.disconnect(); window.removeEventListener('load', update); };
  }, [speed]);

  return { wrapRef, groupRef, ...state };
}
