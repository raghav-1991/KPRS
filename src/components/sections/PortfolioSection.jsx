import { PortfolioBox } from '@/components/cards';
import { default as Slider, SwiperSlide } from '@/components/ui/Slider';
import { projects } from '@/data/portfolio';

export default function PortfolioSection({ className = 'section-box' }) {
  return (
    <div className={className}>
      <div className="section bg-lighter border-radius-1">
        <div className="container">
          <div className="row">
            <div className="col-12 col-md-10 offset-md-1 col-lg-8 offset-lg-2">
              <h6 className="title-heading">Portfolio</h6>
              <h2 className="display-3 fw-medium">Recent Projects</h2>
              <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolorem obcaecati, placeat nemo natus deleniti iusto labore quod
                quisquam quasi iure dolore architecto maxime beatae
              </p>
              {/* Slider Navigation */}
              <div className="mt-4">
                <div className="button-circle button-circle-lg swiper-portfolio-prev">
                  <i className="bi bi-arrow-left"></i>
                </div>
                <div className="button-circle button-circle-lg swiper-portfolio-next">
                  <i className="bi bi-arrow-right"></i>
                </div>
              </div>
            </div>
          </div>
          <Slider variant="portfolio" className="mt-4 mt-lg-5">
            {projects.map((item) => (
              <SwiperSlide key={item.id}>
                <PortfolioBox {...item} />
              </SwiperSlide>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
}
