import Endless from '@/components/ui/Endless';
import { useLightbox } from '@/components/ui/Lightbox';
import { BlurText, Eyebrow, ShimmerButton } from '@/components/effects';
import { homeGallery } from '@/data/morePages';

/**
 * Home page "Gallery" – section head + a full-width frosted glass panel (50 px side margins)
 * holding the 3D endless corridor of photos from the Gallery page (/gallery).
 * Click a photo to open it in the lightbox. Styles: src/styles/_endless.scss
 */
export default function HomeGallery() {
  const { open } = useLightbox();

  return (
    <section className="section-lg k-home-gallery">
      <div className="container">
        <div className="k-section-head text-center">
          <Eyebrow>Gallery</Eyebrow>
          <BlurText text="Our Transformers at Work" className="k-section-title mt-3" highlight={['Work']} />
          <p className="k-lead mx-auto">A look at KPRS transformers on our shop floor and at customer sites in India and abroad.</p>
        </div>
      </div>

      <div className="k-home-gallery-wide">
        <Endless
          as="div"
          images={homeGallery}
          aspect={428 / 295}
          label="KPRS gallery photos"
          className="k-endless-glass"
          onImageClick={(img) => open({ type: 'image', src: img.full || img.src, title: img.title })}
        >
          <div className="k-endless-card">
            <span className="k-endless-count">
              Gallery
              <small>Projects · Products · Shop Floor</small>
            </span>
            <ShimmerButton href="/gallery" size="sm">
              View Gallery
            </ShimmerButton>
          </div>
        </Endless>
      </div>
    </section>
  );
}
