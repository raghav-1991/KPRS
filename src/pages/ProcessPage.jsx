import { useEffect, useRef } from 'react';
import GlassPage from '@/components/layout/GlassPage';
import { CtaBand, PageHero } from '@/components/page';
import { processSteps } from '@/data/kprs';
import { banners, processDetails } from '@/data/pages';
import { NumberTicker } from '@/components/effects';
import { useScrollProgress, useScrollSpy } from '@/components/effects/inner';
import HelixType from '@/components/ui/HelixType';

// Content from https://kprs.in/process.php
const slug = (t) =>
  t
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-');
const IDS = processSteps.map((s) => slug(s.title));
// the two ribbons of the timeline's helix spine
const HELIX_A = processSteps.map((s) => s.title.toUpperCase()).join(' · ');
const HELIX_B = 'KPRS TRANSFORMERS · BENGALURU · SINCE 1992 · 100% ROUTINE TESTED';

export default function ProcessPage() {
  // Sticky stage bar highlights the stage in view; the timeline line fills as you scroll.
  const active = useScrollSpy(IDS, 0.5);
  const navRef = useRef(null);
  const [lineRef, progress] = useScrollProgress(0.5);

  // Phones: keep the active chip visible in the horizontally scrolling bar
  useEffect(() => {
    const nav = navRef.current;
    const chip = nav?.children[active];
    if (!chip || nav.scrollWidth <= nav.clientWidth) return;
    nav.scrollTo({ left: chip.offsetLeft - (nav.clientWidth - chip.offsetWidth) / 2, behavior: 'smooth' });
  }, [active]);

  return (
    <GlassPage>
      <PageHero
        eyebrow="Process"
        title="Manufacturing Process"
        highlight={['Process']}
        text={processSteps.map((s) => s.title).join(' · ')}
        image={banners.process}
        crumb="Process"
      />

      {/* Stage chips (sticky while the timeline is on screen) + timeline */}
      <div className="k-process-flow">
        <section className="k-step-nav-wrap">
          <div className="container">
            <nav className="k-step-nav" aria-label="Process stages" ref={navRef}>
              {processSteps.map((s, i) => (
                <a
                  key={s.title}
                  href={`#${slug(s.title)}`}
                  className={`k-step-chip${i === active ? ' is-active' : ''}${i < active ? ' is-done' : ''}`}
                  aria-current={i === active ? 'step' : undefined}
                >
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {s.title}
                </a>
              ))}
            </nav>
          </div>
        </section>

        {/* Timeline */}
        <section className="section-lg">
          <div className="container">
            <div className="k-timeline has-helix" ref={lineRef}>
              <span className="k-tl-fill" aria-hidden="true" style={{ transform: `scaleY(${progress})` }}></span>
              {/* desktop: a double helix of type replaces the centre line; phones keep the line */}
              <HelixType className="k-tl-helix" text={HELIX_A} textB={HELIX_B} progress />
              {processSteps.map((s, i) => (
                <article
                  className={`k-tl-item${i % 2 ? ' is-right' : ''}${i <= active ? ' is-passed' : ''}`}
                  id={slug(s.title)}
                  key={s.title}
                >
                  <span className="k-tl-node" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="k-tl-media" data-cue={i % 2 ? 'slideInRight' : 'slideInLeft'}>
                    <img src={s.image} alt={s.title} loading="lazy" />
                    <span className="k-process-step-tag">
                      Step {i + 1} / {processSteps.length}
                    </span>
                  </div>
                  <div className="k-tl-card" data-cue={i % 2 ? 'slideInLeft' : 'slideInRight'}>
                    <h2 className="k-tl-title">{s.title}</h2>
                    {(processDetails[s.title] || [s.text]).map((p) => (
                      <p key={p.slice(0, 24)}>{p}</p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Testing callout */}
      <section className="section-box">
        <div className="k-quality k-panel">
          <div className="container">
            <div className="row g-4 align-items-center">
              <div className="col-12 col-md-auto">
                <span className="k-quality-badge">
                  <NumberTicker value={100} />
                  <small>%</small>
                </span>
              </div>
              <div className="col-12 col-md">
                <h3>Quality Assurance &amp; Testing</h3>
                <p className="mb-0">
                  Every transformer undergoes 100% routine testing as per <strong>IS 2026</strong> and <strong>IS 1180</strong>, backed by
                  our <strong>ISO 9001</strong>, <strong>BIS</strong> and <strong>IEC</strong> quality credentials. Test reports are shared
                  with customers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </GlassPage>
  );
}
