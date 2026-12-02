import { OrderBox, ProgressBox } from '@/components/cards';
import { services } from '@/data/services';
import { skills } from '@/data/skills';
import { clientAvatar, col3Square } from '@/assets/images';
import ClientsSection from '@/components/sections/ClientsSection';
import PortfolioSection from '@/components/sections/PortfolioSection';
import PricingSection from '@/components/sections/PricingSection';
import TestimonialSection from '@/components/sections/TestimonialSection';

function HeroSection() {
  return (
    <div className="section-lg">
      <div className="container">
        <div className="row">
          <div className="col-12 col-xl-10 offset-xl-1 text-center">
            <h1 className="hero-text display-1 fw-medium">
              Digital <span className="d-inline-block fw-semi-bold stroke-text">Marketing</span>{' '}
              <span className="d-inline-block fw-semi-bold stroke-text">Service</span> Agency
            </h1>
            <div className="d-md-flex align-items-center justify-content-center mt-5">
              <ul className="avatar-group">
                <li>
                  <img src={clientAvatar} alt="" />
                </li>
                <li>
                  <img src={clientAvatar} alt="" />
                </li>
                <li>
                  <img src={clientAvatar} alt="" />
                </li>
                <li>
                  <img src={clientAvatar} alt="" />
                </li>
                <li>
                  <img src={clientAvatar} alt="" />
                </li>
              </ul>
              <div className="d-md-inline-block pt-3 pt-md-0 ps-md-4 text-md-start">
                <p>
                  We have over 4,000 clients <br className="d-lg-block" />
                  around the world
                </p>
              </div>
            </div>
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
        <div className="row g-4 g-xxl-5 icon-3xl align-items-center">
          <div className="col-12 col-lg-6">
            <div className="row g-4">
              {skills.map((item) => (
                <div key={item.id} className="col-12">
                  <ProgressBox {...item} />
                </div>
              ))}
            </div>
          </div>
          {services.slice(0, 3).map((item) => (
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
    <div className="section-lg pt-0">
      <div className="container">
        <div className="row g-xxl-5 align-items-center">
          <div className="col-12 col-lg-10 col-xl-8" data-cues="fadeIn">
            <h1 className="display-5 fw-normal">We're a team of marketing specialists with innovative thinking</h1>
            <div className="row g-2 g-md-3 mt-3">
              <div className="col-12 col-md-6">
                <ul className="list-unstyled">
                  <li>
                    <i className="bi bi-check pe-2"></i>Lorem ipsum dolor sit amet, consectetuer
                  </li>
                  <li>
                    <i className="bi bi-check pe-2"></i>Aenean commodo ligula eget dolor
                  </li>
                  <li>
                    <i className="bi bi-check pe-2"></i>Cum sociis natoque penatibus et magnis
                  </li>
                </ul>
              </div>
              <div className="col-12 col-md-6">
                <ul className="list-unstyled">
                  <li>
                    <i className="bi bi-check pe-2"></i>Aenean commodo ligula eget dolor
                  </li>
                  <li>
                    <i className="bi bi-check pe-2"></i>Lorem ipsum dolor sit amet, consectetuer
                  </li>
                  <li>
                    <i className="bi bi-check pe-2"></i>Cum sociis natoque penatibus
                  </li>
                </ul>
              </div>
            </div>
            <a className="button button-lg mt-4 mt-lg-5" href="#">
              Meet Our Team
            </a>
          </div>
          <div className="col-12 col-xxl-4 text-xxl-end d-none d-xxl-block" data-cue="fadeIn">
            <img className="img-mask-1" src={col3Square} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MarketingHome() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <ClientsSection />
      <PortfolioSection />
      <PricingSection />
      <TestimonialSection />
    </>
  );
}
