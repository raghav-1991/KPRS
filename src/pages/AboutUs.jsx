import { clientAvatar, col3Square } from '@/assets/images';
import ClientsSection from '@/components/sections/ClientsSection';
import AwardsSection from '@/components/sections/AwardsSection';
import TeamGridSection from '@/components/sections/TeamGridSection';
import TestimonialSection from '@/components/sections/TestimonialSection';

function HeroSection() {
  return (
    <div className="section-lg">
      <div className="container">
        <div className="row g-xxl-5 align-items-center">
          <div className="col-12 col-lg-10 col-xl-8">
            <h1 className="display-3 fw-normal">Creating the Best Solutions for your Business</h1>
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
            <div className="d-md-flex align-items-center mt-5">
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
              <div className="d-md-inline-block pt-3 pt-md-0 ps-md-4">
                <p>
                  We have over 4,000 clients <br className="d-lg-block" />
                  around the world
                </p>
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

export default function AboutUs() {
  return (
    <>
      <HeroSection />
      <ClientsSection />
      <AwardsSection />
      <TeamGridSection />
      <TestimonialSection />
    </>
  );
}
