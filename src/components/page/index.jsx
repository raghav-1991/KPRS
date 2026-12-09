// Shared building blocks for the KPRS inner pages (same look and motion as the home page).
import { Link } from 'react-router-dom';
import { BlurText, Eyebrow, ShimmerButton } from '@/components/effects';
import { company } from '@/data/kprs';
import { contactPage } from '@/data/pages';
import { useHeroFx } from '@/components/effects/inner';

/**
 * Full-width page banner: photo + light veil, breadcrumb, eyebrow, blur-in title and intro.
 * Desktop: the photo drifts slower than the page (parallax), the text eases out as the banner
 * scrolls away, and a soft glass spotlight follows the cursor.
 */
export function PageHero({ eyebrow, title, highlight = [], text, image, crumb }) {
  const ref = useHeroFx();
  return (
    <section className="k-page-hero" ref={ref}>
      <div className="k-page-hero-bg" aria-hidden="true">
        {/* image = { lg, sm, pos? } – phones download the small version; pos = focus point (object-position) */}
        <img
          src={image.lg}
          srcSet={`${image.sm} 1000w, ${image.lg} 2000w`}
          sizes="100vw"
          alt=""
          width="2000"
          height="1000"
          fetchpriority="high"
          style={image.pos ? { objectPosition: image.pos } : undefined}
        />
      </div>
      <div className="k-page-hero-veil" aria-hidden="true"></div>
      <div className="k-page-hero-spot" aria-hidden="true"></div>
      <div className="container k-page-hero-inner">
        <nav className="k-crumbs" aria-label="Breadcrumb">
          <Link to="/">
            <i className="bi bi-house-door"></i>
            Home
          </Link>
          <i className="bi bi-chevron-right k-crumbs-sep" aria-hidden="true"></i>
          <span aria-current="page">{crumb || title}</span>
        </nav>
        <div className="mt-4">
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
        <BlurText text={title} as="h1" className="k-page-title mt-3" highlight={highlight} />
        {text && <p className="k-page-lead">{text}</p>}
      </div>
    </section>
  );
}

/** Section heading used inside pages. */
export function SectionHead({ eyebrow, title, highlight = [], text, center = false, className = '' }) {
  return (
    <div className={`k-section-head ${center ? 'text-center' : ''} ${className}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <BlurText text={title} className="k-section-title mt-3" highlight={highlight} />
      {text && <p className={`k-lead ${center ? 'mx-auto' : ''}`}>{text}</p>}
    </div>
  );
}

/** Closing call-to-action band (glass panel). */
export function CtaBand({ title = contactPage.quoteTitle, text = contactPage.quoteText }) {
  // second button: the sales email
  const sales = company.contacts.find((c) => c.label === 'Sales') || company.contacts[0];
  return (
    <section className="section-box k-cta-wrap">
      <div className="k-cta k-panel">
        <div className="k-cta-glow" aria-hidden="true"></div>
        <span className="k-cta-ring" aria-hidden="true"></span>
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-12 col-lg-7">
              <h2 className="k-cta-title">{title}</h2>
              <p className="k-lead mb-0">{text}</p>
            </div>
            <div className="col-12 col-lg-5">
              <div className="k-cta-actions">
                <ShimmerButton href="/contact">Send Enquiry</ShimmerButton>
                <a className="k-hs-ghost" href={`mailto:${sales.email}`}>
                  <i className="bi bi-envelope"></i>
                  {sales.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
