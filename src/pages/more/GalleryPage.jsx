import { useMemo, useState } from 'react';
import GlassPage from '@/components/layout/GlassPage';
import { CtaBand, SectionHead } from '@/components/page';
import { LightboxGallery } from '@/components/page/more';
import { FilterTabs } from '@/components/effects';
import PhotoWheel from '@/components/ui/PhotoWheel';
import { useLightbox } from '@/components/ui/Lightbox';
import { galleryPage as gp, galleryWheel } from '@/data/morePages';

const LABELS = { Projects: 'Projects', Products: 'Products', Works: 'Shop Floor' };

// Images from https://kprs.in/gallery.php (the featured projects have their own page: ProjectsPage)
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
      {/* page title for search engines and screen readers (no visible hero) */}
      <h1 className="visually-hidden">Product Gallery</h1>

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
