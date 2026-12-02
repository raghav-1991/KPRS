import { Suspense, useEffect } from 'react';
import { Outlet, useLocation, useMatches } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/layout/ScrollToTop';
import Preloader from '@/components/layout/Preloader';
import useScrollCue from '@/hooks/useScrollCue';
import useDocumentTitle from '@/hooks/useDocumentTitle';

/** Shared page chrome: header, footer, back-to-top. */
export default function MainLayout() {
  const { pathname } = useLocation();
  const matches = useMatches();
  const handle = [...matches].reverse().find((m) => m.handle)?.handle ?? {};
  const { title, headerPlaceholder = true } = handle;

  useDocumentTitle(title);
  useScrollCue([pathname]);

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
      <ScrollToTop />
    </>
  );
}
