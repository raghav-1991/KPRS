import { Swiper } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';

/**
 * Slider presets – the same Swiper settings as assets/js/functions.js.
 * Navigation buttons are regular elements placed anywhere on the page,
 * found by their class name (e.g. `.swiper-portfolio-next`).
 */
const presets = {
  portfolio: {
    className: 'portfolio-slider',
    slidesPerView: 1,
    spaceBetween: 24,
    breakpoints: {
      640: { slidesPerView: 1, spaceBetween: 24 },
      768: { slidesPerView: 2, spaceBetween: 24 },
      992: { slidesPerView: 2, spaceBetween: 30 },
      1200: { slidesPerView: 2, spaceBetween: 40 },
      1400: { slidesPerView: 2, spaceBetween: 50 },
    },
    navigation: { nextEl: '.swiper-portfolio-next', prevEl: '.swiper-portfolio-prev' },
  },
  blog: {
    className: 'blog-slider',
    slidesPerView: 1,
    spaceBetween: 30,
    breakpoints: {
      640: { slidesPerView: 1, spaceBetween: 24 },
      768: { slidesPerView: 2, spaceBetween: 24 },
      992: { slidesPerView: 2, spaceBetween: 30 },
      1200: { slidesPerView: 2, spaceBetween: 40 },
      1400: { slidesPerView: 2, spaceBetween: 50 },
    },
    navigation: { nextEl: '.swiper-blog-next', prevEl: '.swiper-blog-prev' },
  },
  clients: {
    className: 'clients-slider',
    slidesPerView: 2,
    spaceBetween: 30,
    breakpoints: {
      640: { slidesPerView: 3, spaceBetween: 30 },
      768: { slidesPerView: 4, spaceBetween: 40 },
      998: { slidesPerView: 5, spaceBetween: 60 },
    },
  },
  testimonial: {
    className: 'testimonial-slider',
    slidesPerView: 1,
    spaceBetween: 40,
    autoplay: { delay: 2500, disableOnInteraction: true },
    navigation: { nextEl: '.swiper-testimonial-next', prevEl: '.swiper-testimonial-prev' },
    pagination: { el: '.swiper-testimonial-pagination' },
  },
};

export default function Slider({ variant, className = '', children, ...overrides }) {
  const { className: presetClass, ...preset } = presets[variant] || {};
  const hasPagination = Boolean(preset.pagination);

  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      className={[presetClass, className].filter(Boolean).join(' ')}
      {...preset}
      {...overrides}
    >
      {children}
      {hasPagination && <div className="swiper-testimonial-pagination" slot="container-end"></div>}
    </Swiper>
  );
}

export { SwiperSlide } from 'swiper/react';
