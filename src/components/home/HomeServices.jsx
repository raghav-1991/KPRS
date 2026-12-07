import { services } from '@/data/kprs';
import { BlurText, Eyebrow, ShimmerButton, Tags } from '@/components/effects';
import CollapsingCards from '@/components/ui/CollapsingCards';

/*
 * Our Services – collapsing cards accordion (21st.dev / Cue "Collapsing Cards Accordion").
 * Hover, click or focus a card to open it: photo, tags, title, description and "Send Enquiry".
 * The other cards collapse to vertical labels (service.short). On phones the cards stack.
 * (The earlier 3-card grid version is in git history.)
 */

const items = services.map((s) => ({
  id: s.title,
  wordmark: s.short || s.title,
  title: s.title,
  image: s.photo || s.image, // the full photo, filling the card edge to edge
  imagePosition: s.photoPosition,
  content: (
    <>
      <Tags tags={s.tags} />
      <p>{s.text}</p>
      <ShimmerButton size="sm" href="/contact">
        Send Enquiry<span className="visually-hidden"> about {s.title}</span>
      </ShimmerButton>
    </>
  ),
}));

export default function HomeServices() {
  return (
    <section className="section-box">
      <div className="section-lg k-panel">
        <div className="container">
          <div className="row g-4 align-items-end k-section-head">
            <div className="col-12 col-lg-6">
              <Eyebrow>What we offer</Eyebrow>
              <BlurText text="Our Services" className="k-section-title mt-3 mb-0" highlight={['Services']} />
            </div>
            <div className="col-12 col-lg-6">
              <p className="k-lead mb-0">
                Our commitment does not end with delivery – long-term partnerships built on dependable servicing, maintenance, repairs and responsive
                technical support.
              </p>
            </div>
          </div>

          <CollapsingCards items={items} className="k-services-cc" />

          <div className="k-deck-toggle">
            <ShimmerButton href="/services">View All Services</ShimmerButton>
          </div>
        </div>
      </div>
    </section>
  );
}
