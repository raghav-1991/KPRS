import { ClientBox } from '@/components/cards';
import { default as Slider, SwiperSlide } from '@/components/ui/Slider';
import { clients } from '@/data/clients';

export default function ClientsSection({ className = 'section-lg pt-0' }) {
  return (
    <div className={className}>
      <div className="container">
        <Slider variant="clients">
          {clients.map((item) => (
            <SwiperSlide key={item.id}>
              <ClientBox {...item} />
            </SwiperSlide>
          ))}
        </Slider>
      </div>
    </div>
  );
}
