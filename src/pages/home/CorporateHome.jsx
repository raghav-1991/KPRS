import SmartLink from '@/components/ui/SmartLink';
import { BlogPostBox } from '@/components/cards';
import { LightboxBox } from '@/components/ui/Lightbox';
import Accordion from '@/components/ui/Accordion';
import Counter from '@/components/ui/Counter';
import { default as Slider, SwiperSlide } from '@/components/ui/Slider';
import { blogPosts } from '@/data/blog';
import { faqs } from '@/data/faqs';
import { background, col2, col3Square } from '@/assets/images';
import ClientsTextSection from '@/components/sections/ClientsTextSection';
import ServicesSection from '@/components/sections/ServicesSection';
import TestimonialSection from '@/components/sections/TestimonialSection';

function HeroSection() {
  return (
    <div className="section-box">
      <div className="bg-image border-radius-1" style={{ backgroundImage: `url(${background})` }}>
        <div className="bg-dark-05 section">
          <div className="container">
            <div className="row">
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
                <SmartLink className="button button-lg button-font-2 mt-4 mt-lg-5">
                  Learn More
                </SmartLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AboutSection() {
  return (
    <div className="section-lg">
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
                    <h1 className="fw-medium display-4 letter-spacing-1">
                      <Counter value={34} />
                    </h1>
                  </div>
                </div>
              </div>
              <div className="col-6">
                <div className="d-flex align-items-center mb-3">
                  <div className="d-inline-block">
                    <h1 className="fw-medium display-4 letter-spacing-1">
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
            <h2 className="display-6 fw-normal mb-3">Lorem ipsum dolor sit amet, consectetur adipisicing</h2>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae modi dicta ea autem harum commodi quo obcaecati accusantium
            </p>
            <SmartLink className="button button-lg button-font-2 mt-4">
              Learn More
            </SmartLink>
          </div>
        </div>
      </div>
    </div>
  );
}

function BlogSection() {
  return (
    <div className="section-box">
      <div className="section bg-lighter border-radius-1">
        <div className="container">
          <div className="row">
            <div className="col-12 col-md-10 offset-md-1 col-lg-8 offset-lg-2">
              <h6 className="title-heading">Journal</h6>
              <h2 className="display-3 fw-medium">Our Recent News</h2>
              <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolorem obcaecati, placeat nemo natus deleniti iusto labore quod
                quisquam quasi iure dolore architecto maxime beatae
              </p>
              {/* Blog Slider Navigation */}
              <div className="mt-4">
                <div className="button-circle button-circle-lg swiper-blog-prev">
                  <i className="bi bi-arrow-left"></i>
                </div>
                <div className="button-circle button-circle-lg swiper-blog-next">
                  <i className="bi bi-arrow-right"></i>
                </div>
              </div>
            </div>
          </div>
          <Slider variant="blog" className="mt-4 mt-lg-5">
            {blogPosts.map((item) => (
              <SwiperSlide key={item.id}>
                <BlogPostBox {...item} />
              </SwiperSlide>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
}

function AccordionSection() {
  return (
    <div className="section-lg pt-0">
      <div className="container">
        <div className="row g-4 g-xl-5 align-items-center">
          <div className="col-12 col-lg-6">
            <Accordion items={faqs} defaultActive={0} />
          </div>
          <div className="col-12 col-lg-6" data-cue="fadeIn">
            <LightboxBox type="video" image={col2} href="https://www.youtube.com/watch?v=W-j4QGAgNu8" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CorporateHome() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ClientsTextSection />
      <ServicesSection className="section-lg pt-0" />
      <BlogSection />
      <TestimonialSection className="section-lg" />
      <AccordionSection />
    </>
  );
}
