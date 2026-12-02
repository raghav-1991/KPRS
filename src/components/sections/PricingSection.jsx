import { PricingBox } from '@/components/cards';
import { pricingPlans } from '@/data/pricing';

export default function PricingSection({ className = 'section-lg' }) {
  return (
    <div className={className}>
      <div className="container">
        <div className="row">
          <div className="col-12 col-md-10 offset-md-1 col-lg-8 offset-lg-2">
            <h6 className="title-heading">Our Pricing</h6>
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
