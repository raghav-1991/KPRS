import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';

/**
 * Lightweight React replacement for Magnific Popup.
 * Renders the same `.mfp-*` markup so the theme's lightbox styles apply.
 */
const LightboxContext = createContext(null);
const REMOVAL_DELAY = 200;

export function toEmbedUrl(url) {
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{6,})/);
  if (yt) return `https://www.youtube.com/embed/${yt[1]}?autoplay=1&rel=0`;
  const vimeo = url.match(/vimeo\.com\/(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1`;
  return url;
}

function LightboxModal({ item, closing, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const ready = closing ? 'mfp-removing' : 'mfp-ready';
  const isVideo = item.type === 'video';

  return createPortal(
    <>
      <div className={`mfp-bg ${ready}`} style={{ position: 'fixed' }}></div>
      <div
        className={`mfp-wrap mfp-close-btn-in mfp-auto-cursor ${ready}`}
        tabIndex={-1}
        style={{ position: 'fixed', overflowX: 'hidden', overflowY: 'auto' }}
        onClick={(e) => {
          // Close when clicking the overlay (or the image itself – closeOnContentClick)
          if (!isVideo || !e.target.closest('.mfp-iframe-scaler')) onClose();
        }}
      >
        <div className={`mfp-container mfp-s-ready ${isVideo ? 'mfp-iframe-holder' : 'mfp-image-holder'}`}>
          <div className="mfp-content">
            {isVideo ? (
              <div className="mfp-iframe-scaler">
                <button title="Close (Esc)" type="button" className="mfp-close" onClick={onClose}>
                  ×
                </button>
                <iframe
                  className="mfp-iframe"
                  src={toEmbedUrl(item.src)}
                  title={item.title || 'Video'}
                  frameBorder="0"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            ) : (
              <div className="mfp-figure">
                <button title="Close (Esc)" type="button" className="mfp-close" onClick={onClose}>
                  ×
                </button>
                <figure>
                  <img className="mfp-img" src={item.src} alt={item.title || ''} />
                  <figcaption>
                    <div className="mfp-bottom-bar">
                      <div className="mfp-title">{item.title}</div>
                    </div>
                  </figcaption>
                </figure>
              </div>
            )}
          </div>
        </div>
      </div>
    </>,
    document.body,
  );
}

export function LightboxProvider({ children }) {
  const [item, setItem] = useState(null);
  const [closing, setClosing] = useState(false);

  const open = useCallback((next) => {
    setClosing(false);
    setItem(next);
  }, []);

  const close = useCallback(() => {
    setClosing(true);
    window.setTimeout(() => {
      setItem(null);
      setClosing(false);
    }, REMOVAL_DELAY);
  }, []);

  const value = useMemo(() => ({ open, close }), [open, close]);

  return (
    <LightboxContext.Provider value={value}>
      {children}
      {item && <LightboxModal item={item} closing={closing} onClose={close} />}
    </LightboxContext.Provider>
  );
}

export function useLightbox() {
  const ctx = useContext(LightboxContext);
  if (!ctx) throw new Error('useLightbox must be used inside <LightboxProvider>');
  return ctx;
}

/** Any link that opens an image or a YouTube/Vimeo video in the lightbox. */
export function LightboxLink({ type = 'image', href, title, children, ...rest }) {
  const { open } = useLightbox();
  return (
    <a
      href={href}
      onClick={(e) => {
        e.preventDefault();
        open({ type, src: href, title });
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

/**
 * `.lightbox-image` / `.lightbox-video` box: a picture with a round button
 * that opens the full image or the video.
 */
export function LightboxBox({
  type = 'image',
  image,
  href,
  alt = '',
  buttonClassName = 'button-circle button-circle-xl button-circle-style-2',
}) {
  const isVideo = type === 'video';
  return (
    <div className={isVideo ? 'lightbox-video' : 'lightbox-image'}>
      <img src={image} alt={alt} />
      <LightboxLink type={type} href={href || image} className={buttonClassName}>
        <i className={`bi ${isVideo ? 'bi-play-fill' : 'bi-arrows-angle-expand'}`}></i>
      </LightboxLink>
    </div>
  );
}
