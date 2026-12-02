import { clients } from '@/data/kprs';
import { BlurText, Eyebrow, Marquee } from '@/components/effects';

export default function HomeClients() {
  const half = Math.ceil(clients.length / 2);
  const rows = [clients.slice(0, half), clients.slice(half)];

  return (
    <section className="section-lg k-clients">
      <div className="container">
        <div className="k-section-head text-center">
          <Eyebrow>Trusted by</Eyebrow>
          <BlurText text="Our Clients" className="k-section-title mt-3" highlight={['Clients']} />
          <p className="k-lead mx-auto">Industries, EPC companies, contractors and developers across India and abroad rely on KPRS.</p>
        </div>
      </div>

      <div className="k-clients-rows">
        {rows.map((row, r) => (
          <Marquee key={r} reverse={r === 1} duration={55}>
            {row.map((client) => (
              <div className="k-client-logo" key={client.src}>
                <img src={client.src} alt={client.alt} loading="lazy" />
              </div>
            ))}
          </Marquee>
        ))}
      </div>
    </section>
  );
}
