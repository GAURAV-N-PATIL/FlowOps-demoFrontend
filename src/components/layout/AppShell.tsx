import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { isPreviewSlug, previewLabels } from '../../data/navigation';
import { AmbientBackground } from '../../app/AmbientBackground';
import { MobileNavigation } from './MobileNavigation';
import { SidebarRail } from './SidebarRail';
import { TopBar } from './TopBar';

gsap.registerPlugin(useGSAP);

/** Per-route document title, including the branded preview and 404 destinations. */
function routeTitle(pathname: string): string {
  if (pathname === '/') return 'FlowOps · Automation Center';
  const previewMatch = /^\/preview\/([^/]+)\/?$/.exec(pathname);
  const slug = previewMatch?.[1];
  if (slug && isPreviewSlug(slug)) return `FlowOps · ${previewLabels[slug]} preview`;
  return 'FlowOps · Page not found';
}

/**
 * App canvas: ambient background behind; top bar, rail and routed content in front; bottom navigation
 * on phones; and a root element for overlays. The document scrolls; the shell adds no second scroller.
 */
export function AppShell() {
  const shellRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const previousPathname = useRef(location.pathname);

  useEffect(() => {
    document.title = routeTitle(location.pathname);
  }, [location.pathname]);

  // Move keyboard/screen-reader focus to the new page after client-side navigation. The initial
  // mount is left alone so the user starts at the top of the document and can reach the skip link.
  useEffect(() => {
    if (previousPathname.current === location.pathname) return;
    previousPathname.current = location.pathname;
    document.getElementById('main-content')?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.pathname]);

  // Shell chrome fades in once; the dashboard owns the content entrance timeline.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const scope = shellRef.current;
        if (!scope) return;

        const topbarItems = scope.querySelectorAll('.topbar > *');
        const railItems = scope.querySelectorAll('.rail__list > li');
        const mobileNav = scope.querySelector('.mobile-nav');
        const timeline = gsap.timeline({ defaults: { ease: 'power2.out', duration: 0.4 } });

        if (topbarItems.length > 0) {
          timeline.from(topbarItems, { autoAlpha: 0, y: -8, stagger: 0.05 }, 0);
        }
        if (railItems.length > 0) {
          timeline.from(railItems, { autoAlpha: 0, x: -8, stagger: 0.035 }, 0.05);
        }
        if (mobileNav) {
          timeline.from(mobileNav, { autoAlpha: 0, y: 10, duration: 0.35 }, 0.08);
        }

        // Drop the entrance transforms so they cannot leave long-lived stacking contexts behind.
        timeline.set(topbarItems, { clearProps: 'transform' });
        timeline.set(railItems, { clearProps: 'transform' });
        if (mobileNav) timeline.set(mobileNav, { clearProps: 'transform' });

        return () => {
          timeline.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: shellRef },
  );

  return (
    <div ref={shellRef} className="app-shell min-h-app">
      <AmbientBackground />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-toast focus:rounded-pill focus:border focus:border-flow-border-strong focus:bg-flow-surface-raised focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-flow-text"
      >
        Skip to main content
      </a>
      <div className="app-frame">
        <TopBar />
        <SidebarRail />
        <div className="app-frame__main">
          <Outlet />
        </div>
      </div>
      <MobileNavigation />
      <p className="demo-disclosure">Frontend demo · Sample data</p>
      <div id="overlay-root" />
    </div>
  );
}
