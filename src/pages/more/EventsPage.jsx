import GlassPage from '@/components/layout/GlassPage';
import { CtaBand } from '@/components/page';
import { LightboxGallery } from '@/components/page/more';
import { ScrollTimeline } from '@/components/effects';
import { eventsPage as ev } from '@/data/morePages';

// Events and photos from https://kprs.in/events.php
export default function EventsPage() {
  return (
    <GlassPage>
      {/* page title for search engines and screen readers (no visible hero) */}
      <h1 className="visually-hidden">Events</h1>

      <section className="section-lg">
        <div className="container">
          <ScrollTimeline>
            {ev.events.map((e) => (
              <article className="k-stl-item" key={e.title}>
                <div className="k-stl-side">
                  <span className="k-stl-dot" aria-hidden="true"></span>
                  <span className="k-stl-year">{e.year}</span>
                </div>
                <div className="k-stl-body" data-cue="fadeIn">
                  <span className="k-tag k-tag-improvement">{e.tag}</span>
                  <h2 className="k-stl-title">{e.title}</h2>
                  <p className="k-lead">{e.text}</p>
                  <LightboxGallery
                    items={e.images.map((src) => ({ src, full: src, title: e.title }))}
                    className={`is-event is-${e.images.length}`}
                  />
                </div>
              </article>
            ))}
          </ScrollTimeline>
        </div>
      </section>

      <CtaBand />
    </GlassPage>
  );
}
