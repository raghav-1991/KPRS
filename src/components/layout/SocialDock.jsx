import { useEffect, useRef, useState } from 'react';
import { company } from '@/data/kprs';

// brand key per profile (colours in _social-dock.scss)
const BRAND = { Facebook: 'facebook', Twitter: 'x', LinkedIn: 'linkedin', Instagram: 'instagram' };
const NAME = { Twitter: 'X (Twitter)' };

const socials = company.socials.map((s) => ({ ...s, brand: BRAND[s.label] || 'default', name: NAME[s.label] || s.label }));
const whatsapp = { ...company.whatsapp, brand: 'whatsapp', name: 'Chat on WhatsApp' };

function DockLink({ l }) {
  return (
    <a href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`${l.name} (opens in a new tab)`}>
      <i className={`bi ${l.icon}`} aria-hidden="true"></i>
      <span className="k-social-tip" aria-hidden="true">
        {l.name}
      </span>
    </a>
  );
}

/**
 * Sticky social widget: the KPRS profiles from kprs.in plus a WhatsApp chat button.
 * Desktop: a glass strip centred on the right edge; each icon takes its brand colour on hover and shows its name.
 * Phones: only WhatsApp and a share button (bottom right, above back-to-top); the share button opens the other icons.
 */
export default function SocialDock() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // phones: close on a tap outside or Escape
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <nav ref={ref} className={`k-social-dock${open ? ' is-open' : ''}`} aria-label="KPRS on social media">
      <ul id="k-social-list">
        {socials.map((l, i) => (
          <li key={l.brand} className={`is-${l.brand}`} style={{ '--sd-i': socials.length - 1 - i }}>
            <DockLink l={l} />
          </li>
        ))}
        <li className="is-toggle">
          <button
            type="button"
            aria-expanded={open}
            aria-controls="k-social-list"
            aria-label={open ? 'Hide social media links' : 'Show social media links'}
            onClick={() => setOpen((o) => !o)}
          >
            <i className={`bi ${open ? 'bi-x-lg' : 'bi-share'}`} aria-hidden="true"></i>
          </button>
        </li>
        <li className="is-whatsapp">
          <DockLink l={whatsapp} />
        </li>
      </ul>
    </nav>
  );
}
