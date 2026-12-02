import { ClientBox } from '@/components/cards';
import { default as Slider, SwiperSlide } from '@/components/ui/Slider';
import { clients } from '@/data/clients';

export default function ClientsTextSection({ className = 'section-lg pt-0' }) {
  return (
    <div className={className}>
      <div className="container">
        <div className="row g-4 g-lg-5 align-items-center">
          <div className="col-12 col-md-4 col-lg-3">
            <p>We've over 4,000 satisfied clients around the world</p>
          </div>
          <div className="col-12 col-md-8 col-lg-9">
            <Slider variant="clients">
              {clients.map((item) => (
                <SwiperSlide key={item.id}>
                  <ClientBox {...item} />
                </SwiperSlide>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </div>
  );
}
