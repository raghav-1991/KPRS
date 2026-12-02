import { PricingBox } from '@/components/cards';
import { LightboxBox } from '@/components/ui/Lightbox';
import Accordion from '@/components/ui/Accordion';
import { faqs } from '@/data/faqs';
import { pricingPlans } from '@/data/pricing';
import { col2 } from '@/assets/images';
import TestimonialSection from '@/components/sections/TestimonialSection';

function PricingSection() {
  return (
    <div className="section-lg">
      <div className="container">
        <div className="row">
          <div className="col-12 col-md-10 offset-md-1 col-lg-8 offset-lg-2">
            <h6 className="title-heading">Our Pricing</h6>
            <h2 className="display-3 fw-medium">Pricing Plans</h2>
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

function AccordionSection() {
  return (
    <div className="section-lg pt-0">
      <div className="container">
        <div className="row g-4 g-xl-5 align-items-center">
          <div className="col-12 col-lg-6">
            <Accordion items={faqs} defaultActive={0} />
          </div>
          <div className="col-12 col-lg-6">
            <LightboxBox type="video" image={col2} href="https://www.youtube.com/watch?v=W-j4QGAgNu8" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Pricing() {
  return (
    <>
      <PricingSection />
      <TestimonialSection />
      <AccordionSection />
    </>
  );
}
