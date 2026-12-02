import { useEffect, useState } from 'react';

/** Floating "back to top" button – appears after 700px of scrolling. */
export default function ScrollToTop({ offset = 700 }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > offset);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [offset]);

  return (
    <div className={`scrolltotop${show ? ' show' : ''}`}>
      <a
        className="button-circle"
        href="#"
        aria-label="Scroll to top"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0 });
        }}
      >
        <i className="bi bi-arrow-up"></i>
      </a>
    </div>
  );
}
