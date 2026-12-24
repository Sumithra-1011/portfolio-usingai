import useReveal from '../hooks/useReveal.js';

// animation: an Animate.css entrance name, e.g. "backInUp" (see hooks/useReveal.js). replay: play it on every scroll down.
export default function Reveal({ as: Tag = 'div', delay = 0, animation = '', replay = false, className = '', children, ...rest }) {
  const ref = useReveal({ animation, replay });
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ '--d': `${delay}s` }} {...rest}>
      {children}
    </Tag>
  );
}
