import { useEffect, useState } from 'react';
import useInView from '@/hooks/useInView';

const swing = (p) => 0.5 - Math.cos(p * Math.PI) / 2; // jQuery "swing" easing

/** Number that counts up from 0 when it scrolls into view. */
export default function Counter({ value, duration = 2500, className = 'counter' }) {
  const [ref, inView] = useInView();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      setCurrent(Math.ceil(swing(progress) * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, duration]);

  return (
    <span ref={ref} className={className}>
      {current}
    </span>
  );
}
