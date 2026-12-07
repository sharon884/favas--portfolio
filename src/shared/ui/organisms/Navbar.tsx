import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { CREATOR_PROFILE } from '@/shared/config/creatorProfile';
import { Container } from '@/shared/ui/atoms/Container';
import { StatusDot } from '@/shared/ui/atoms/StatusDot';
import { Button } from '@/shared/ui/atoms/Button';
import { ThemeToggle } from '@/shared/ui/molecules/ThemeToggle';
import { MobileDrawer, type NavItem } from '@/shared/ui/organisms/MobileDrawer';
import { useSmoothScroll } from '@/shared/hooks/useSmoothScroll';
import { cn } from '@/shared/lib/cn';

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore', mobileLabel: 'Explore Archive' },
  { to: '/photography', label: 'Photography' },
  { to: '/videos', label: 'Videos' },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

/** Mobile-first sticky navigation header adapting between white (default) and dark obsidian themes. */
export function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pathname } = useLocation();
  const { scrollTo } = useSmoothScroll();

  const handleHireMeClick = () => {
    if (pathname === '/') {
      scrollTo('#contact');
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-obsidian/95 backdrop-blur-md border-b border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change">
        <Container className="h-16 lg:h-20 flex items-center justify-between gap-3 sm:gap-6">
          <Link
            to="/"
            onClick={() => pathname === '/' && scrollTo(0, { offset: 0 })}
            className="flex items-center gap-2.5 sm:gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold rounded-sm min-w-0"
          >
            <StatusDot tone="gold" />
            <span className="font-headline text-[19px] sm:text-headline-sm text-light-on-surface dark:text-dark-on-surface tracking-tight group-hover:text-light-primary dark:group-hover:text-muted-gold transition-colors duration-state-change truncate">
              {CREATOR_PROFILE.brandName}
            </span>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
            {PRIMARY_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'relative py-1 font-label text-label-md uppercase tracking-wider transition-colors duration-state-change',
                    isActive
                      ? 'text-light-primary dark:text-muted-gold'
                      : 'text-light-on-surface-variant hover:text-light-primary dark:text-dark-on-surface-variant dark:hover:text-muted-gold'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-light-primary dark:bg-muted-gold"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <ThemeToggle />

            {pathname === '/' ? (
              <Button
                variant="primary"
                size="sm"
                onClick={handleHireMeClick}
                className="px-3 py-2 sm:px-5 sm:py-2.5 sm:text-label-md min-h-[38px]"
              >
                Hire Me
              </Button>
            ) : (
              <Button
                to="/contact"
                variant="primary"
                size="sm"
                className="px-3 py-2 sm:px-5 sm:py-2.5 sm:text-label-md min-h-[38px]"
              >
                Hire Me
              </Button>
            )}

            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-sm border border-light-outline-variant text-light-on-surface hover:border-light-primary dark:border-dark-outline-variant dark:text-dark-on-surface dark:hover:border-muted-gold transition-colors duration-state-change"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        navItems={PRIMARY_NAV_ITEMS}
      />
    </>
  );
}
