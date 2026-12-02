// Demo 2 – a duplicate of the home page at /demo-2.
// Uses its own copies of the sections (src/components/demo-2), so it can be changed
// without affecting the main home page. Styles are shared (src/styles/_kprs.scss).
import HomeHero from '@/components/demo-2/HomeHero';
import HomeWelcome from '@/components/demo-2/HomeWelcome';
import HomeProducts from '@/components/demo-2/HomeProducts';
import HomeProcess from '@/components/demo-2/HomeProcess';
import HomeServices from '@/components/demo-2/HomeServices';
import HomeClients from '@/components/demo-2/HomeClients';
import HomeTestimonials from '@/components/demo-2/HomeTestimonials';

export default function Demo2() {
  return (
    <>
      <HomeHero />
      <HomeWelcome />
      <HomeProducts />
      <HomeProcess />
      <HomeServices />
      <HomeClients />
      <HomeTestimonials />
    </>
  );
}
