import GlassPage from '@/components/layout/GlassPage';
import { CtaBand, SectionHead } from '@/components/page';
import { LightboxGallery } from '@/components/page/more';
import { SpotlightCard } from '@/components/effects';
import { galleryPage as gp } from '@/data/morePages';

// Featured projects (moved here from the gallery page); photos from https://kprs.in/gallery.php
export default function ProjectsPage() {
  return (
    <GlassPage>
      {/* page title for search engines and screen readers (no visible hero) */}
      <h1 className="visually-hidden">Projects</h1>

      <section className="section-lg">
        <div className="container">
          <SectionHead title="Recent Projects" highlight={['Projects']} center />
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

      <CtaBand />
    </GlassPage>
  );
}
