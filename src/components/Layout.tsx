import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { BottomPillNav } from './BottomPillNav';
import { Footer } from './Footer';
import { PageTransition, RouteBlackLoader } from './PageTransition';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Mudassir — Website & Full-Stack Developer | Elkhalida Studios',
  '/about': 'About & Skills — Mudassir | Elkhalida Studios',
  '/projects': 'Projects & Case Studies — Mudassir | Elkhalida Studios',
  '/achievements': 'Achievements & Proof — Mudassir | Elkhalida Studios',
  '/contact': 'Contact — Mudassir | Elkhalida Studios',
};

export function Layout() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const matchedTitle = ROUTE_TITLES[location.pathname];
    if (matchedTitle) {
      document.title = matchedTitle;
    }
  }, [location.pathname]);

  const hideFooter =
    location.pathname === '/' ||
    location.pathname === '/about' ||
    location.pathname === '/projects' ||
    location.pathname === '/achievements' ||
    location.pathname === '/contact';

  return (
    <div className="flex min-h-dvh flex-col bg-white text-[#0A0A0A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-zinc-950 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <RouteBlackLoader routeKey={location.pathname} />

      <main id="main-content" className="flex-1">
        <PageTransition routeKey={location.pathname}>
          <Outlet />
        </PageTransition>
      </main>

      {!hideFooter && <Footer />}
      <BottomPillNav />
    </div>
  );
}
