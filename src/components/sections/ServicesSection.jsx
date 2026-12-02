import { OrderBox } from '@/components/cards';
import { services } from '@/data/services';

export default function ServicesSection({ className = 'section-lg' }) {
  return (
    <div className={className}>
      <div className="container">
        <div className="row g-4 g-xxl-5 icon-3xl">
          {services.map((item) => (
            <div key={item.id} className="col-12 col-lg-6" data-cue="fadeIn">
              <OrderBox {...item} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
