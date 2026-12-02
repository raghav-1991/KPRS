import { Link } from 'react-router-dom';
import { PortfolioBox } from '@/components/cards';
import { LightboxBox } from '@/components/ui/Lightbox';
import { default as Slider, SwiperSlide } from '@/components/ui/Slider';
import { useTheme } from '@/context/ThemeContext';
import { projects } from '@/data/portfolio';
import { col3, col32, col3Square } from '@/assets/images';
import TestimonialSection from '@/components/sections/TestimonialSection';
import ServicesSection from '@/components/sections/ServicesSection';
import ClientsSection from '@/components/sections/ClientsSection';
import TeamSection from '@/components/sections/TeamSection';

function HeroSection() {
  return (
    <div className="section">
      <div className="container">
        <div className="row g-3 g-xl-5 align-items-center">
          <div className="col-12 col-xl-6">
            <h1 className="display-5 mb-0">Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis quaerat</h1>
          </div>
          <div className="col-12 col-xl-6">
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. In minus quasi eos doloribus soluta animi incidunt molestiae
              inventore minima mollitia vel quos aut, obcaecati officiis error. Fugiat aliquam cupiditate enim.
            </p>
            <Link to="/about-us" className="button button-lg mt-4">
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function MediaSection() {
  const { isLight } = useTheme();
  return (
    <div className="section pt-0">
      <div className="container">
        <div className="row g-4 g-xxl-5 align-items-center">
          <div className="col-12 col-md-4">
            <img className="img-mask-1" src={col3} alt="" />
          </div>
          <div className="col-12 col-md-4">
            <LightboxBox
              type="video"
              image={col3Square}
              href="https://www.youtube.com/watch?v=W-j4QGAgNu8"
              buttonClassName={isLight ? 'button-circle button-circle-xl button-circle-style-2' : 'button-circle button-circle-xl'}
            />
          </div>
          <div className="col-12 col-md-4">
            <img className="img-mask-2" src={col32} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
}

function PortfolioSection() {
  return (
    <div className="section-box">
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
              <div className="mt-4" data-cue="fadeIn">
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

export default function StartupHome() {
  return (
    <>
      <HeroSection />
      <MediaSection />
      <TestimonialSection />
      <PortfolioSection />
      <ServicesSection />
      <ClientsSection />
      <TeamSection className="section-lg pt-0" />
    </>
  );
}
