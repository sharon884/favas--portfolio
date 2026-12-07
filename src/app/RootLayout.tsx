import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from '@/shared/ui/organisms/Navbar';
import { Footer } from '@/shared/ui/organisms/Footer';
import { MobileBottomNav } from '@/shared/ui/organisms/MobileBottomNav';
import { ScrollProgressBar } from '@/shared/ui/molecules/ScrollProgressBar';
import { useSmoothScroll } from '@/shared/hooks/useSmoothScroll';

/** Shared application shell containing scroll progress, sticky nav, route outlet, mobile dock, and footer. */
export function RootLayout() {
  const { pathname, hash } = useLocation();
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    if (!hash) {
      scrollTo(0, { offset: 0, immediate: true });
    }
  }, [pathname, hash, scrollTo]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-light-on-surface dark:bg-obsidian dark:text-dark-on-surface transition-colors duration-state-change">
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
}
