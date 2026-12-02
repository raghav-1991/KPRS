import { useEffect } from 'react';

/**
 * Glassmorphism page wrapper (home + KPRS inner pages).
 * Adds `is-glass` to <body> (styles in src/styles/_glass.scss) and renders the light
 * backdrop – soft blue-white base, faint grid and drifting brand-colour patches –
 * that the frosted surfaces blur.
 */
export default function GlassPage({ children }) {
  useEffect(() => {
    document.body.classList.add('is-glass');
    return () => document.body.classList.remove('is-glass');
  }, []);

  return (
    <>
      <div className="k-glass-bg" aria-hidden="true">
        <span className="k-glass-blob k-glass-blob-1"></span>
        <span className="k-glass-blob k-glass-blob-2"></span>
        <span className="k-glass-blob k-glass-blob-3"></span>
        <span className="k-glass-grid"></span>
      </div>
      {children}
    </>
  );
}
