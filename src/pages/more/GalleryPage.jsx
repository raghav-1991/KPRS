import { useMemo, useState } from 'react';
import GlassPage from '@/components/layout/GlassPage';
import { CtaBand, PageHero, SectionHead } from '@/components/page';
import { LightboxGallery } from '@/components/page/more';
import { Eyebrow, FilterTabs, SpotlightCard } from '@/components/effects';
import PhotoWheel from '@/components/ui/PhotoWheel';
import { useLightbox } from '@/components/ui/Lightbox';
import { galleryPage as gp, galleryWheel, moreBanners } from '@/data/morePages';

const LABELS = { Projects: 'Projects', Products: 'Products', Works: 'Shop Floor' };

// Images from https://kprs.in/gallery.php
export default function GalleryPage() {
  const [group, setGroup] = useState('All');
  const lightbox = useLightbox();
  const tabs = useMemo(
    () => [
      { value: 'All', label: 'All', count: gp.items.length },
      ...gp.groups.map((gr) => ({ value: gr, label: LABELS[gr], count: gp.items.filter((i) => i.group === gr).length })),
    ],
    [],
  );
  const items = group === 'All' ? gp.items : gp.items.filter((i) => i.group === group);

  return (
    <GlassPage>
      <PageHero eyebrow="Gallery" title="Product Gallery" highlight={['Gallery']} text={gp.intro} image={moreBanners.gallery} />

      {/* Featured projects */}
      <section className="section-lg pb-0">
        <div className="container">
          <SectionHead eyebrow="Featured" title="Recent Projects" highlight={['Projects']} center />
          <div className="k-projects">
            {gp.projects.map((p, i) => (
              <div className="row g-4 align-items-stretch k-project-row" key={p.name} data-cue="slideInUp">
                <div className="col-12 col-lg-4">
                  <SpotlightCard className="k-project-card">
                    <span className="k-project-num">{String(i + 1).padStart(2, '0')}</span>
                    <h3>
                      <small>Project</small>
                      {p.name}
                    </h3>
                    <span className="k-tag k-tag-feature">{p.rating}</span>
                    <span className="k-project-count">
                      <i className="bi bi-images"></i> {p.items.length} photos
                    </span>
                  </SpotlightCard>
                </div>
                <div className="col-12 col-lg-8">
                  <LightboxGallery items={p.items} className={`is-project is-${p.items.length}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-lg">
        <div className="container">
          <div className="k-filter-bar">
            <FilterTabs tabs={tabs} value={group} onChange={setGroup} />
          </div>
          <LightboxGallery key={group} items={items} />
        </div>
      </section>

      {/* A glimpse: a slowly turning wheel of photos, below the full gallery grid */}
      <div className="k-wheel-wrap">
        <PhotoWheel
          items={galleryWheel}
          onOpen={(it) => lightbox.open({ type: 'image', src: it.full, title: it.title })}
          label="A glimpse of KPRS: photos turning on a wheel">
          <header className="container k-wheel-head">
            <Eyebrow>A Glimpse</Eyebrow>
            <h2>
              <span>Inside KPRS Transformers.</span>
              <span>Built in Bengaluru since 1992.</span>
            </h2>
            <p>From the shop floor to substations in India and abroad. Scroll on to turn the wheel; click a photo to view it.</p>
          </header>
        </PhotoWheel>
      </div>

      <CtaBand />
    </GlassPage>
  );
}
