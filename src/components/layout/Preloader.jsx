import { useEffect } from 'react';
import site from '@/config/site';

/**
 * Page preloader. The theme CSS fades `.preloader` out once <body> gets
 * the `loaded` class, which we add when the window has finished loading.
 */
export default function Preloader() {
  useEffect(() => {
    const done = () => document.body.classList.add('loaded');
    if (document.readyState === 'complete') {
      done();
      return undefined;
    }
    window.addEventListener('load', done);
    return () => window.removeEventListener('load', done);
  }, []);

  if (!site.preloader) return null;
  return (
    <div className="preloader">
      <div>
        <span></span>
      </div>
    </div>
  );
}
