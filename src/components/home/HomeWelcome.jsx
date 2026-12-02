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
                <img
                  src={welcome.homeImage}
                  srcSet={`${welcome.homeImageSm} 800w, ${welcome.homeImage} 1400w`}
                  sizes="(max-width: 991px) 92vw, 600px"
                  alt="Power transformer built at the KPRS factory, Bengaluru"
                  width="1400"
                  height="933"
                  loading="lazy"
                  style={{ objectPosition: '56% 55%' }}
                />
                <BorderBeam />
              </div>
              <div className="k-floating-badge">
                <span className="k-floating-badge-value">
                  <NumberTicker value={50} />
                  <small>MVA</small>
                </span>
                <span className="k-floating-badge-label">
                  Maximum
                  <br />
                  Capacity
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
            <ShimmerButton className="mt-3">Read More</ShimmerButton>
          </div>
        </div>

        {/* Stats */}
        <div className="k-stats" data-cues="slideInUp">
          {welcome.homeStats.map((s) => (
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
