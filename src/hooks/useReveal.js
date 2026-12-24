import { useEffect, useRef } from 'react';

// Scroll reveal.
//  - Plain use: adds `is-visible` once the element scrolls into view (CSS handles the fade-up).
//  - animation="backInUp": plays that Animate.css entrance (classes `animated` + `backInUp`) as the element
//    enters the screen. When it finishes the classes are removed and `is-visible` is added, so the hover /
//    tilt effects can take over the element's transform.
//  - replay: when you scroll back up past the element it resets, so it plays again on the next scroll down.
export default function useReveal({ animation = '', replay = false } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!('IntersectionObserver' in window)) { el.classList.add('is-visible'); return undefined; }

    const classes = animation ? ['animated', animation] : [];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let safety = 0;

    const onEnd = (e) => { if (e.target === el) finish(); }; // ignore animations bubbling up from children
    function cleanup() {
      clearTimeout(safety);
      el.removeEventListener('animationend', onEnd);
    }
    function finish() {
      cleanup();
      el.classList.remove(...classes);
      el.classList.add('is-visible');
    }
    const play = () => {
      if (el.classList.contains('is-visible') || el.classList.contains('animated')) return;
      if (!classes.length || reduceMotion) { el.classList.add('is-visible'); return; }
      el.classList.add(...classes);
      el.addEventListener('animationend', onEnd);
      safety = setTimeout(finish, 5000); // in case animationend never fires (e.g. tab in background)
    };
    const reset = () => {
      cleanup();
      el.classList.remove('is-visible', ...classes);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        // While the animation plays the card sits ~1200px below its slot (clipped by its section), so the
        // observer would wrongly report "off screen" and reset it in a loop. Ignore it until it has landed.
        if (el.classList.contains('animated')) return;
        if (entry.intersectionRatio >= 0.12) {
          play();
          if (!replay) io.disconnect();
        } else if (replay && !entry.isIntersecting && entry.boundingClientRect.top > 0) {
          reset(); // left through the bottom of the screen = scrolled back up
        }
      },
      { threshold: [0, 0.12], rootMargin: '0px 0px -40px 0px' },
    );
    io.observe(el);
    return () => { io.disconnect(); cleanup(); };
  }, [animation, replay]);

  return ref;
}
