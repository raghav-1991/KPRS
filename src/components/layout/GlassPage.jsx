import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ScrollProgress, useInnerFx } from '@/components/effects/inner';

/**
 * Glassmorphism page wrapper (home + KPRS inner pages).
 * Adds `is-glass` to <body> (styles in src/styles/_glass.scss) and renders the light
 * backdrop – soft blue-white base, faint grid and drifting brand-colour patches –
 * that the frosted surfaces blur.
 * Inner pages (every route except the home page) also get `is-inner` on <body>, the
 * scroll-progress bar and the page-wide effects from components/effects/inner.jsx.
 */
export default function GlassPage({ children }) {
  const { pathname } = useLocation();
  const inner = pathname !== '/';

  useEffect(() => {
    document.body.classList.add('is-glass');
    if (inner) document.body.classList.add('is-inner');
    return () => document.body.classList.remove('is-glass', 'is-inner');
  }, [inner]);

  return (
    <>
      <div className="k-glass-bg" aria-hidden="true">
        <span className="k-glass-blob k-glass-blob-1"></span>
        <span className="k-glass-blob k-glass-blob-2"></span>
        <span className="k-glass-blob k-glass-blob-3"></span>
        <span className="k-glass-grid"></span>
      </div>
      {inner && <InnerFx pathname={pathname} />}
      {children}
    </>
  );
}

function InnerFx({ pathname }) {
  useInnerFx(pathname);
  return <ScrollProgress />;
}
