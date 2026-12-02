import { Link } from 'react-router-dom';
import { AwardBox, BlogPostBox, PricingBox, ProgressBox, TeamBox } from '@/components/cards';
import { LightboxLink } from '@/components/ui/Lightbox';
import Counter from '@/components/ui/Counter';
import { default as Slider, SwiperSlide } from '@/components/ui/Slider';
import { useTheme } from '@/context/ThemeContext';
import { awards } from '@/data/awards';
import { blogPosts } from '@/data/blog';
import { pricingPlans } from '@/data/pricing';
import { skills } from '@/data/skills';
import { teamMembers } from '@/data/team';
import { background, clientAvatar, col3Square } from '@/assets/images';
import ClientsSection from '@/components/sections/ClientsSection';
import PortfolioSection from '@/components/sections/PortfolioSection';
import TestimonialSection from '@/components/sections/TestimonialSection';
import ServicesSection from '@/components/sections/ServicesSection';

function HeroSection() {
  const { isLight } = useTheme();
  return (
    <div className="section-box">
      <div className="bg-image border-radius-1" style={{ backgroundImage: `url(${background})` }}>
        <div className={isLight ? 'section-lg bg-dark-06' : 'section-lg bg-dark-08'}>
          <div className="container">
            <div className="row g-4 align-items-center">
              <div className="col-12 col-md-10 col-lg-9 col-xl-8 col-xxl-7">
                <h1 className="display-5 fw-normal">We help innovators to successfully bring their business to life</h1>
                <p className="mt-3 mt-lg-4">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Animi architecto beatae doloribus odio nulla vero impedit quam
                  omnis amet est! Ex ratione
                </p>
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
              <div className="col-12 col-md-2 col-lg-3 col-xl-4 col-xxl-5 text-center">
                <LightboxLink type="video" href="https://www.youtube.com/watch?v=W-j4QGAgNu8" className="hero-play-btn">
                  <span>
                    <i className="bi bi-play-fill"></i>
                  </span>
                </LightboxLink>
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
    <div className="section-lg pt-0">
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
            <h6 className="title-heading mb-3">About Us</h6>
            <h2 className="display-6 fw-normal mb-3">Lorem ipsum dolor sit amet, consectetur adipisicing</h2>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae modi dicta ea autem harum commodi quo obcaecati accusantium
            </p>
            <Link to="/about-us" className="button button-lg button-font-2 mt-4">
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function AwardsSection() {
  return (
    <div className="section-lg pt-0">
      <div className="container">
        <div className="row g-4 g-xxl-5 align-items-center">
          <div className="col-12 col-lg-4">
            <div className="row g-4">
              {skills.map((item) => (
                <div key={item.id} className="col-12">
                  <ProgressBox {...item} />
                </div>
              ))}
            </div>
          </div>
          {awards.slice(0, 2).map((item) => (
            <div key={item.id} className="col-12 col-lg-4" data-cue="fadeIn">
              <AwardBox {...item} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PricingSection() {
  return (
    <div className="section-lg">
      <div className="container">
        <div className="row">
          <div className="col-12 col-md-10 offset-md-1 col-lg-8 offset-lg-2">
            <h6 className="title-heading">Pricing Table</h6>
            <h2 className="display-3 fw-medium">Pricing Table</h2>
            <p>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolorem obcaecati, placeat nemo natus deleniti iusto labore quod
              quisquam quasi iure dolore architecto maxime beatae
            </p>
          </div>
        </div>
        <div className="row g-4 g-xxl-5 mt-4">
          {pricingPlans.map((item) => (
            <div key={item.id} className="col-12 col-lg-4" data-cue="fadeIn">
              <PricingBox {...item} />
            </div>
          ))}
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
              <h6 className="title-heading">Blog Posts</h6>
              <h2 className="display-3 fw-medium">Recent Blog Posts</h2>
              <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolorem obcaecati, placeat nemo natus deleniti iusto labore quod
                quisquam quasi iure dolore architecto maxime beatae
              </p>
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

function TeamSection() {
  return (
    <div className="section-lg pt-0">
      <div className="container">
        <div className="row">
          <div className="col-12 col-md-10 offset-md-1 col-lg-8 offset-lg-2">
            <h6 className="title-heading">Team Members</h6>
            <h2 className="display-3 fw-medium">Meet Our Team</h2>
            <p>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolorem obcaecati, placeat nemo natus deleniti iusto labore quod
              quisquam quasi iure dolore architecto maxime beatae
            </p>
          </div>
        </div>
        <div className="row g-4 g-xxl-5 mt-4">
          {teamMembers.slice(0, 3).map((item) => (
            <div key={item.id} className="col-12 col-sm-6 col-lg-4" data-cue="fadeIn">
              <TeamBox {...item} />
            </div>
          ))}
        </div>
        <div className="text-center mt-4">
          <Link to="/team" className="button button-lg button-font-2" data-cue="fadeIn">
            View All Members
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function BusinessHome() {
  return (
    <>
      <HeroSection />
      <ClientsSection className="section-lg" />
      <AboutSection />
      <AwardsSection />
      <PortfolioSection />
      <PricingSection />
      <TestimonialSection />
      <BlogSection />
      <ServicesSection />
      <TeamSection />
    </>
  );
}
