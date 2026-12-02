import { TestimonialBox } from '@/components/cards';
import { default as Slider, SwiperSlide } from '@/components/ui/Slider';
import { testimonials } from '@/data/testimonials';

export default function TestimonialSection({ className = 'section-lg pt-0' }) {
  return (
    <div className={className}>
      <div className="container">
        <Slider variant="testimonial">
          {testimonials.map((item) => (
            <SwiperSlide key={item.id}>
              <TestimonialBox {...item} />
            </SwiperSlide>
          ))}
        </Slider>
      </div>
    </div>
  );
}
