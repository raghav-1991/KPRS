import GlassPage from '@/components/layout/GlassPage';
import { CtaBand, PageHero, SectionHead } from '@/components/page';
import { StatTiles } from '@/components/page/more';
import { Marquee } from '@/components/effects';
import { clients } from '@/data/kprs';
import { clientsPage as cp, moreBanners } from '@/data/morePages';

// Logos from https://kprs.in/clients.php (already in the project as WebP)
export default function ClientsPage() {
  const half = Math.ceil(clients.length / 2);
  return (
    <GlassPage>
      <PageHero eyebrow="Our customers" title="Clients" highlight={['Clients']} text={cp.intro} image={moreBanners.clients} />

      {/* Marquee rows */}
      <section className="section-lg pb-0">
        <div className="container">
          <SectionHead eyebrow="Trusted by" title="Powering Our Clients" highlight={['Clients']} center />
          <StatTiles stats={cp.stats} className="is-3 mb-5" />
        </div>
        <div className="k-client-marquee">
          <Marquee duration={45}>
            {clients.slice(0, half).map((c) => (
              <span className="k-client-chip" key={c.src}>
                <img src={c.src} alt={c.alt} loading="lazy" />
              </span>
            ))}
          </Marquee>
          <Marquee duration={50} reverse>
            {clients.slice(half).map((c) => (
              <span className="k-client-chip" key={c.src}>
                <img src={c.src} alt={c.alt} loading="lazy" />
              </span>
            ))}
          </Marquee>
        </div>
      </section>

      {/* Full logo wall */}
      <section className="section-lg">
        <div className="container">
          <SectionHead eyebrow="All clients" title="Client Wall" highlight={['Wall']} center />
          <div className="k-logo-wall" data-cues="fadeIn">
            {clients.map((c) => (
              <div className="k-logo-cell" key={c.src}>
                <img src={c.src} alt={c.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Become our next client" />
    </GlassPage>
  );
}
