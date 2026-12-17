import { useMemo, useState } from 'react';
import GlassPage from '@/components/layout/GlassPage';
import { CtaBand, SectionHead } from '@/components/page';
import { LightboxGallery } from '@/components/page/more';
import { FilterTabs } from '@/components/effects';
import { certificatePage as c } from '@/data/morePages';

// Content and images from https://kprs.in/certificate.php
export default function CertificatePage() {
  const [group, setGroup] = useState('All');
  const tabs = useMemo(
    () => [
      { value: 'All', label: 'All', count: c.items.length },
      ...c.groups.map((gr) => ({ value: gr, label: gr, count: c.items.filter((i) => i.group === gr).length })),
    ],
    [],
  );
  const items = group === 'All' ? c.items : c.items.filter((i) => i.group === group);

  return (
    <GlassPage>
      {/* page title for search engines and screen readers (no visible hero) */}
      <h1 className="visually-hidden">Certificates</h1>

      <section className="section-lg">
        <div className="container">
          <SectionHead title="Certified Quality" highlight={['Quality']} center />
          <div className="k-cert-badges" data-cues="slideInUp">
            {[
              { icon: 'bi-patch-check', title: 'BIS / ISI Licensed' },
              { icon: 'bi-award', title: 'ISO 9001 Certified' },
              { icon: 'bi-stars', title: 'BEE Star Rated' },
              { icon: 'bi-building-check', title: 'BESCOM · MESCOM · CHESCOM Approved' },
            ].map((b) => (
              <div className="k-cert-badge" key={b.title}>
                <i className={`bi ${b.icon}`}></i>
                <span>{b.title}</span>
              </div>
            ))}
          </div>

          <div className="k-filter-bar">
            <FilterTabs tabs={tabs} value={group} onChange={setGroup} />
          </div>
          <LightboxGallery key={group} items={items} ratio="3 / 4" className="is-cert" />
        </div>
      </section>

      <CtaBand />
    </GlassPage>
  );
}
