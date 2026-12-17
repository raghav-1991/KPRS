import { useEffect } from 'react';

const IDLE_MS = 180;

/**
 * Adds `is-scrolling` to <html> while the page is being scrolled and removes it shortly after.
 * _scroll-perf.scss uses it to pause the decorative looping animations that repaint every frame
 * (gradient text, foil, border beams, rings), so scrolling gets the whole frame budget.
 */
export default function useScrollingClass() {
  useEffect(() => {
    const root = document.documentElement;
    let timer = 0;
    let on = false;
    const onScroll = () => {
      if (!on) {
        on = true;
        root.classList.add('is-scrolling');
      }
      clearTimeout(timer);
      timer = setTimeout(() => {
        on = false;
        root.classList.remove('is-scrolling');
      }, IDLE_MS);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearTimeout(timer);
      root.classList.remove('is-scrolling');
    };
  }, []);
}
