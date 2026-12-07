import { NavLink } from 'react-router-dom';
import { Compass, Film, Home, Mail, User } from 'lucide-react';
import { cn } from '@/shared/lib/cn';

const MOBILE_NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/explore', label: 'Explore', icon: Compass, end: false },
  { to: '/videos', label: 'Reels', icon: Film, end: false },
  { to: '/about', label: 'About', icon: User, end: false },
  { to: '/contact', label: 'Contact', icon: Mail, end: false },
] as const;

/** Fixed thumb-zone bottom navigation bar visible exclusively on mobile and tablet screens. */
export function MobileBottomNav() {
  return (
    <nav
      aria-label="Mobile Quick Navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-obsidian/95 backdrop-blur-md border-t border-light-outline-variant dark:border-dark-outline-variant pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="grid grid-cols-5 h-16">
        {MOBILE_NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  'h-full w-full flex flex-col items-center justify-center gap-1 transition-colors duration-state-change',
                  isActive
                    ? 'text-light-primary dark:text-muted-gold'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                )
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={cn('w-4 h-4', isActive && 'scale-110 transition-transform')}
                    aria-hidden="true"
                  />
                  <span className="font-label text-[10px] uppercase tracking-wider font-medium">
                    {label}
                  </span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
