import { Suspense, useEffect } from 'react';
import { Outlet, useLocation, useMatches } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/layout/ScrollToTop';
import SocialDock from '@/components/layout/SocialDock';
import Preloader from '@/components/layout/Preloader';
import useScrollCue from '@/hooks/useScrollCue';
import useScrollingClass from '@/hooks/useScrollingClass';
import useDocumentTitle from '@/hooks/useDocumentTitle';

/** Shared page chrome: header, footer, social widget, back-to-top. */
export default function MainLayout() {
  const { pathname } = useLocation();
  const matches = useMatches();
  const handle = [...matches].reverse().find((m) => m.handle)?.handle ?? {};
  const { title, headerPlaceholder = true } = handle;

  useDocumentTitle(title);
  useScrollCue([pathname]);
  useScrollingClass();

  // Start every new page at the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Preloader />
      <Header withPlaceholder={headerPlaceholder} />
      <main>
        <Suspense fallback={<div className="route-loading" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <SocialDock />
      <ScrollToTop />
    </>
  );
}
