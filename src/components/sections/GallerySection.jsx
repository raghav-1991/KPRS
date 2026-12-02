import { LightboxBox } from '@/components/ui/Lightbox';
import { col2 } from '@/assets/images';

export default function GallerySection({ className = 'section pt-0' }) {
  return (
    <div className={className}>
      <div className="container">
        <div className="row g-4">
          <div className="col-12 col-lg-4">
            <img className="border-radius-1" src={col2} alt="" />
          </div>
          <div className="col-12 col-lg-4">
            <img className="border-radius-1" src={col2} alt="" />
          </div>
          <div className="col-12 col-lg-4">
            <img className="border-radius-1" src={col2} alt="" />
          </div>
        </div>
        <div className="row mt-5">
          <div className="col-12 col-lg-10 offset-lg-1 col-xl-8 offset-xl-2">
            <p>
              Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque
              penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium
              quis, sem.
            </p>
            <div className="row mt-4">
              <div className="col-12 col-lg-6">
                <h4>Heading</h4>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt fugit odit eum itaque, fugiat illo dolores molestias
                  obcaecati culpa
                </p>
              </div>
              <div className="col-12 col-lg-6">
                <h4>Heading</h4>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt fugit odit eum itaque, fugiat illo dolores molestias
                  obcaecati culpa
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="row g-4 mt-4">
          <div className="col-12 col-lg-6">
            <LightboxBox type="image" image={col2} />
          </div>
          <div className="col-12 col-lg-6">
            <LightboxBox type="video" image={col2} href="https://www.youtube.com/watch?v=W-j4QGAgNu8" />
          </div>
        </div>
      </div>
    </div>
  );
}
