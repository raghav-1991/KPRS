import { useMemo, useState } from 'react';
import GlassPage from '@/components/layout/GlassPage';
import { CtaBand, PageHero, SectionHead } from '@/components/page';
import { LightboxGallery } from '@/components/page/more';
import { FilterTabs, ShimmerButton } from '@/components/effects';
import { certificatePage as c, moreBanners } from '@/data/morePages';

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
      <PageHero eyebrow="Company" title="Certificates" highlight={['Certificates']} text={c.intro} image={moreBanners.certificate} crumb="Certificate" />

      <section className="section-lg">
        <div className="container">
          <SectionHead eyebrow="Licences & approvals" title="Certified Quality" highlight={['Quality']} center />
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

          <div className="text-center mt-5">
            <ShimmerButton href={c.pdf} icon="bi-file-earmark-pdf" target="_blank" rel="noopener noreferrer">
              BIS &amp; BEE Approval (PDF)
            </ShimmerButton>
          </div>
        </div>
      </section>

      <CtaBand />
    </GlassPage>
  );
}
