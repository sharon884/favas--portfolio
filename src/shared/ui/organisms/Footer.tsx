import { Link } from 'react-router-dom';
import { CREATOR_PROFILE } from '@/shared/config/creatorProfile';
import { Container } from '@/shared/ui/atoms/Container';
import { Typography } from '@/shared/ui/atoms/Typography';
import { BackToTopButton } from '@/shared/ui/molecules/BackToTopButton';

const FOOTER_LINKS = [
  { to: '/explore', label: 'Explore' },
  { to: '/photography', label: 'Photography' },
  { to: '/videos', label: 'Videos' },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

/** Mobile-first footer with safe clearance above the mobile bottom navigation dock. */
export function Footer() {
  return (
    <footer className="bg-white dark:bg-obsidian pt-10 pb-24 lg:py-12 border-t border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change">
      <Container className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 sm:gap-8">
        <div className="flex flex-col gap-1">
          <Typography
            as="span"
            token="headline-sm"
            className="text-light-on-surface dark:text-dark-on-surface"
          >
            {CREATOR_PROFILE.fullName}
          </Typography>
          <Typography
            as="span"
            token="body-sm"
            className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
          >
            {CREATOR_PROFILE.tagline} · {CREATOR_PROFILE.location}
          </Typography>
          <a
            href={CREATOR_PROFILE.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="font-label text-label-sm uppercase tracking-wider text-light-primary dark:text-muted-gold hover:underline w-fit mt-1"
          >
            Instagram {CREATOR_PROFILE.instagramHandle}
          </a>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-5 gap-y-3">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant hover:text-light-primary dark:text-dark-on-surface-variant dark:hover:text-muted-gold transition-colors duration-state-change"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-between w-full md:w-auto gap-6 pt-4 md:pt-0 border-t md:border-t-0 border-light-outline-variant dark:border-dark-outline-variant">
          <Typography
            as="span"
            token="body-sm"
            className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
          >
            © {CREATOR_PROFILE.copyrightYear} {CREATOR_PROFILE.fullName}.
          </Typography>
          <BackToTopButton />
        </div>
      </Container>
    </footer>
  );
}
