import { Link } from 'react-router-dom';
import { OrderBox, ProgressBox } from '@/components/cards';
import Counter from '@/components/ui/Counter';
import { services } from '@/data/services';
import { col3Square } from '@/assets/images';
import ClientsSection from '@/components/sections/ClientsSection';
import PortfolioSection from '@/components/sections/PortfolioSection';
import PricingSection from '@/components/sections/PricingSection';
import TeamSection from '@/components/sections/TeamSection';
import TestimonialSection from '@/components/sections/TestimonialSection';

const skills = [
  { id: 1, title: 'Progress bar', value: 94 },
  { id: 2, title: 'Progress bar', value: 90 },
];

function HeroSection() {
  return (
    <div className="section-lg">
      <div className="container">
        <div className="row g-5">
          <div className="col-12 col-xl-10 col-xxl-8">
            <h1 className="hero-text">
              <span>Digital Agency</span>
              <span className="stroke-text">Stroke Text Here</span>
            </h1>
            <div className="row g-4 mt-md-1 mt-lg-2">
              <div className="col-12 col-md">
                <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Debitis ullam voluptatem</p>
              </div>
              <div className="col-12 col-md">
                <Link to="/contact" className="button button-lg">
                  Let's Talk
                </Link>
              </div>
            </div>
          </div>
          <div className="col-12 col-xxl-4 text-xxl-end d-none d-xxl-block">
            <img className="img-mask-1" src={col3Square} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ServicesSection() {
  return (
    <div className="section-lg pt-0">
      <div className="container">
        <div className="row g-4 g-xxl-5 icon-3xl">
          {services.slice(0, 2).map((item) => (
            <div key={item.id} className="col-12 col-lg-6">
              <OrderBox {...item} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AboutSection() {
  return (
    <div className="section-box">
      <div className="section bg-lighter border-radius-1">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-12 col-lg-6">
              <div className="row">
                <div className="col-6 text-end">
                  <img className="img-mask-2" src={col3Square} alt="" />
                  <div className="d-flex align-items-center justify-content-end mt-3">
                    <div className="d-inline-block pe-2">
                      <h4 className="line-height-100 fw-normal mb-0">+</h4>
                      <p className="sm-heading">Fact Title</p>
                    </div>
                    <div className="d-inline-block">
                      <h1 className="fw-semi-bold stroke-text display-4 letter-spacing-1">
                        <Counter value={34} />
                      </h1>
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="d-flex align-items-center mb-3">
                    <div className="d-inline-block">
                      <h1 className="fw-semi-bold stroke-text display-4 letter-spacing-1">
                        <Counter value={12} />
                      </h1>
                    </div>
                    <div className="d-inline-block ps-2">
                      <h4 className="line-height-100 fw-normal mb-0">+</h4>
                      <p className="sm-heading">Fact Title</p>
                    </div>
                  </div>
                  <img className="img-mask-2" src={col3Square} alt="" />
                </div>
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <h6 className="title-heading mb-3">About Us</h6>
              <h2 className="display-6 fw-normal mb-4">Lorem ipsum dolor sit amet, consectetur adipisicing</h2>
              <div className="row g-4 mb-4">
                {skills.map((item) => (
                  <div key={item.id} className="col-12 col-md-6">
                    <ProgressBox {...item} />
                  </div>
                ))}
              </div>
              <p className="mt-1">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum maiores necessitatibus deleniti dolore, enim inventore
              </p>
              <Link to="/about-us" className="button button-lg mt-4">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AgencyHome() {
  return (
    <>
      <HeroSection />
      <ClientsSection />
      <ServicesSection />
      <PortfolioSection />
      <PricingSection />
      <AboutSection />
      <TeamSection />
      <TestimonialSection />
    </>
  );
}
