import { useState } from 'react';
import { processSteps } from '@/data/kprs';
import useInView from '@/hooks/useInView';
import { BlurText, Eyebrow, ShimmerButton } from '@/components/effects';

const DELAY = 5000;

/** Seven-step manufacturing process: auto-advancing step list with a progress bar + crossfading detail panel. */
export default function HomeProcess() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ref, inView] = useInView({ threshold: 0.25 });
  const step = processSteps[active];
  // Autoplay: the active step's progress bar is a CSS animation; when it ends we move on.
  // It is paused (via the is-paused class) on hover and until the section scrolls into view.
  const next = () => setActive((a) => (a + 1) % processSteps.length);

  return (
    <section className="section-lg k-process" ref={ref}>
      <div className="container">
        <div className="k-section-head text-center">
          <Eyebrow>How we build</Eyebrow>
          <BlurText text="Manufacturing Process" className="k-section-title mt-3" highlight={['Process']} />
          <p className="k-lead mx-auto">From core assembly to dispatch – every KPRS transformer goes through seven carefully controlled stages.</p>
        </div>

        <div
          className={`row g-4 g-xl-5 align-items-stretch${paused || !inView ? ' is-paused' : ''}`}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Steps */}
          <div className="col-12 col-lg-5">
            <ol className="k-steps" role="tablist" aria-label="Manufacturing process steps">
              {processSteps.map((s, i) => (
                <li key={s.title}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={i === active}
                    className={`k-step${i === active ? ' is-active' : ''}${i < active ? ' is-done' : ''}`}
                    onClick={() => setActive(i)}
                  >
                    <span className="k-step-num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="k-step-title">{s.title}</span>
                    <i className="bi bi-chevron-right k-step-arrow"></i>
                    {i === active && (
                      <span className="k-step-progress" style={{ animationDuration: `${DELAY}ms` }} onAnimationEnd={next}></span>
                    )}
                  </button>
                </li>
              ))}
            </ol>
          </div>

          {/* Detail */}
          <div className="col-12 col-lg-7">
            <div className="k-process-detail" role="tabpanel">
              <div className="k-process-media">
                {processSteps.map((s, i) => (
                  <img key={s.title} src={s.image} alt={s.title} loading="lazy" className={i === active ? 'is-active' : ''} />
                ))}
                <span className="k-process-step-tag">
                  Step {active + 1} / {processSteps.length}
                </span>
              </div>
              <div className="k-process-text" key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                <ShimmerButton size="sm">Read More</ShimmerButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
