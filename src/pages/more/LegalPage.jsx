import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import GlassPage from '@/components/layout/GlassPage';
import { CtaBand, SectionHead } from '@/components/page';
import { company } from '@/data/kprs';
import { legalPages } from '@/data/legalPages';

/** Scroll to a section and keep its id in the address bar. */
function jumpTo(e, id) {
  const el = document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  window.history.replaceState(null, '', `#${id}`);
}

/** Id of the section currently being read (the last heading above the upper third of the screen). */
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.33;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ids]);
  return active;
}

function ContactCard() {
  return (
    <div className="k-legal-contact">
      <p className="k-legal-contact-name">{company.name}</p>
      <p>
        <i className="bi bi-geo-alt"></i>
        <span>{company.address}</span>
      </p>
      {company.contacts.map((c) => (
        <p key={c.label}>
          <i className="bi bi-envelope"></i>
          <span>
            {c.label}: <a href={`mailto:${c.email}`}>{c.email}</a>
            <span className="k-legal-sep">·</span>
            <a href={c.phones[0].href}>+91 {c.phones[0].label}</a>
          </span>
        </p>
      ))}
    </div>
  );
}

/** Privacy Policy / Terms & Conditions: summary cards, sticky contents list and the full text. */
export default function LegalPage({ doc: key }) {
  const doc = legalPages[key];
  const other = legalPages[key === 'privacy' ? 'terms' : 'privacy'];
  const [ids] = useState(() => doc.sections.map((s) => s.id));
  const active = useActiveSection(ids);

  return (
    <GlassPage>
      {/* page title for search engines and screen readers (no visible hero) */}
      <h1 className="visually-hidden">{doc.title}</h1>

      <section className="section-lg k-legal">
        <div className="container">
          <SectionHead title={doc.title} highlight={doc.highlight} text={doc.lead} center />
          <p className="k-legal-updated">
            <i className="bi bi-calendar3"></i> Last updated: {doc.updated}
          </p>

          <div className="row g-3 g-lg-4 k-legal-glance">
            {doc.glance.map((g) => (
              <div className="col-12 col-md-4" key={g.title}>
                <div className="k-legal-glance-card k-panel">
                  <i className={`bi ${g.icon}`}></i>
                  <div>
                    <h3>{g.title}</h3>
                    <p>{g.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="row g-4 g-xl-5 k-legal-body">
            <div className="col-12 col-lg-4 col-xl-3">
              <nav className="k-legal-toc k-panel" aria-label="On this page">
                <span className="k-legal-toc-title">On this page</span>
                <ol>
                  {doc.sections.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className={active === s.id ? 'is-active' : undefined}
                        aria-current={active === s.id ? 'location' : undefined}
                        onClick={(e) => jumpTo(e, s.id)}
                      >
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>

            <div className="col-12 col-lg-8 col-xl-9">
              <article className="k-legal-article k-panel">
                {doc.sections.map((s, i) => (
                  <section id={s.id} key={s.id} className="k-legal-section">
                    <h2>
                      <span className="k-legal-num">{String(i + 1).padStart(2, '0')}</span>
                      {s.title}
                    </h2>
                    {s.body.map((b, j) =>
                      Array.isArray(b) ? (
                        <ul key={j}>
                          {b.map((li) => (
                            <li key={li}>{li}</li>
                          ))}
                        </ul>
                      ) : (
                        <p key={j}>{b}</p>
                      ),
                    )}
                    {s.contact && <ContactCard />}
                  </section>
                ))}

                <p className="k-legal-also">
                  See also our{' '}
                  <Link to={`/${other.slug}`}>
                    {other.title} <i className="bi bi-arrow-right"></i>
                  </Link>
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </GlassPage>
  );
}
