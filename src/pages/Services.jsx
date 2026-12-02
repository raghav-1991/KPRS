import { Link } from 'react-router-dom';
import { OrderBox } from '@/components/cards';
import Counter from '@/components/ui/Counter';
import { col3Square } from '@/assets/images';
import ClientsTextSection from '@/components/sections/ClientsTextSection';
import TestimonialSection from '@/components/sections/TestimonialSection';

const services = [
  {
    id: 1,
    number: '01',
    title: 'Process Title',
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Non tempore earum molestiae corrupti',
  },
  {
    id: 2,
    number: '02',
    title: 'Process Title',
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Non tempore earum molestiae corrupti',
  },
  {
    id: 3,
    number: '03',
    title: 'Process Title',
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Non tempore earum molestiae corrupti',
  },
  {
    id: 4,
    number: '04',
    title: 'Process Title',
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Non tempore earum molestiae corrupti',
  },
];

function ServicesSection() {
  return (
    <div className="section-lg">
      <div className="container">
        <div className="row">
          <div className="col-12 col-md-10 offset-md-1 col-lg-8 offset-lg-2">
            <h6 className="title-heading">Services</h6>
            <h2 className="display-3 fw-medium">What We Do</h2>
            <p>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolorem obcaecati, placeat nemo natus deleniti iusto labore quod
              quisquam quasi iure dolore architecto maxime beatae
            </p>
          </div>
        </div>
        <div className="row g-4 g-xxl-5 icon-xl text-center mt-4">
          <div className="col-12 col-lg-4">
            <div className="fancy-box">
              <div className="icon-box icon-box-lg mb-3">
                <i className="bi bi-brush"></i>
              </div>
              <h4 className="mb-3">UX & UX Design</h4>
              <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolorem obcaecati, placeat nemo natus</p>
            </div>
          </div>
          <div className="col-12 col-lg-4">
            <div className="fancy-box">
              <div className="icon-box icon-box-lg mb-3">
                <i className="bi bi-star"></i>
              </div>
              <h4 className="mb-3">Social Marketing</h4>
              <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolorem obcaecati, placeat nemo natus</p>
            </div>
          </div>
          <div className="col-12 col-lg-4">
            <div className="fancy-box">
              <div className="icon-box icon-box-lg mb-3">
                <i className="bi bi-camera-reels"></i>
              </div>
              <h4 className="mb-3">Video Production</h4>
              <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolorem obcaecati, placeat nemo natus</p>
            </div>
          </div>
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
                  <img className="img-mask-1" src={col3Square} alt="" />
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
              <h1 className="display-5 fw-normal">Creating the Best Solutions for your Business</h1>
              <ul className="list-unstyled mt-4">
                <li>
                  <i className="bi bi-check pe-2"></i>Lorem ipsum dolor sit amet, consectetuer
                </li>
                <li>
                  <i className="bi bi-check pe-2"></i>Aenean commodo ligula eget dolor
                </li>
                <li>
                  <i className="bi bi-check pe-2"></i>Cum sociis natoque penatibus et magnis
                </li>
                <li>
                  <i className="bi bi-check pe-2"></i>Lorem ipsum dolor sit amet, consectetuer
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProcessSection() {
  return (
    <div className="section-lg pt-0">
      <div className="container">
        <div className="row g-4 g-xxl-5 icon-3xl">
          {services.map((item) => (
            <div key={item.id} className="col-12 col-lg-6">
              <OrderBox {...item} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CallToActionSection() {
  return (
    <div className="section-lg pt-0">
      <div className="container text-center">
        <div className="row">
          <div className="col-12 col-md-10 offset-md-1 col-lg-8 offset-lg-2">
            <h2 className="display-4 fw-normal">We're ready to help you level up your business</h2>
            <Link to="/contact" className="button button-lg mt-4">
              Let's Talk
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <>
      <ServicesSection />
      <ClientsTextSection />
      <AboutSection />
      <TestimonialSection className="section-lg" />
      <ProcessSection />
      <CallToActionSection />
    </>
  );
}
