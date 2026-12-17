import GlassPage from '@/components/layout/GlassPage';
import HomeHero from '@/components/home/HomeHero';
import HomeWelcome from '@/components/home/HomeWelcome';
import HomeProducts from '@/components/home/HomeProducts';
import HomeGallery from '@/components/home/HomeGallery';
import HomeProcess from '@/components/home/HomeProcess';
import HomeServices from '@/components/home/HomeServices';
import HomeClients from '@/components/home/HomeClients';
import HomeProjectsMap from '@/components/home/HomeProjectsMap';
import HomeTestimonials from '@/components/home/HomeTestimonials';

/** KPRS home page – same sections as https://kprs.in/ (the footer comes from the layout). */
export default function Home() {
  return (
    <GlassPage>
      <HomeHero />
      <HomeWelcome />
      <HomeProducts />
      <HomeGallery />
      <HomeProcess />
      <HomeServices />
      <HomeClients />
      <HomeProjectsMap />
      <HomeTestimonials />
    </GlassPage>
  );
}
