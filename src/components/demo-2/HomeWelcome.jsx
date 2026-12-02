import { welcome } from '@/data/kprs';
import { BlurText, BorderBeam, Eyebrow, NumberTicker, ShimmerButton } from '@/components/effects';

export default function HomeWelcome() {
  return (
    <section className="section-lg k-welcome k-dot-bg">
      <div className="container">
        <div className="row g-5 align-items-center">
          {/* Image */}
          <div className="col-12 col-lg-6" data-cue="slideInLeft">
            <div className="k-welcome-media">
              <div className="k-welcome-frame">
                <img src={welcome.image} alt="KPRS management team in a meeting" />
                <BorderBeam />
              </div>
              <div className="k-floating-badge">
                <span className="k-floating-badge-value">
                  <NumberTicker value={34} suffix="+" />
                </span>
                <span className="k-floating-badge-label">
                  Years of
                  <br />
                  Experience
                </span>
              </div>
              <div className="k-orb k-orb-blue" aria-hidden="true"></div>
              <div className="k-orb k-orb-orange" aria-hidden="true"></div>
            </div>
          </div>

          {/* Text */}
          <div className="col-12 col-lg-6">
            <Eyebrow>{welcome.eyebrow}</Eyebrow>
            <BlurText text={welcome.title} className="k-section-title mt-3" highlight={['Manufacturing']} />
            {welcome.paragraphs.map((p) => (
              <p className="k-lead" key={p.slice(0, 20)} data-cue="fadeIn">
                {p}
              </p>
            ))}
            <ul className="k-checklist" data-cues="fadeIn">
              {welcome.highlights.map((h) => (
                <li key={h}>
                  <i className="bi bi-patch-check-fill"></i>
                  {h}
                </li>
              ))}
            </ul>
            <ShimmerButton className="mt-4">Read More</ShimmerButton>
          </div>
        </div>

        {/* Stats */}
        <div className="k-stats" data-cues="slideInUp">
          {welcome.stats.map((s) => (
            <div className="k-stat" key={s.label}>
              <h3 className="k-stat-value">
                <NumberTicker value={s.value} start={s.start ?? 0} suffix={s.suffix ?? ''} />
              </h3>
              <p className="k-stat-label">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
