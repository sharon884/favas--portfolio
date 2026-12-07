import { ExternalLink } from 'lucide-react';
import { CREATOR_PROFILE } from '@/shared/config/creatorProfile';
import { Container } from '@/shared/ui/atoms/Container';
import { Typography } from '@/shared/ui/atoms/Typography';
import { MediaImage } from '@/shared/ui/atoms/MediaImage';
import { InfoMetaBlock } from '@/shared/ui/molecules/InfoMetaBlock';
import { RevealSection } from '@/shared/ui/organisms/RevealSection';

/** Mobile-first About Me story section displaying Mohammed Favas P's casual editorial bench portrait. */
export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-light-surface-container-low dark:bg-charcoal text-light-on-surface dark:text-dark-on-surface py-12 sm:py-16 lg:py-28 border-b border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
          <RevealSection className="lg:col-span-5">
            <div className="aspect-[4/5] max-h-[440px] sm:max-h-[520px] lg:max-h-none bg-light-surface-container dark:bg-obsidian border border-light-outline-variant dark:border-dark-outline-variant rounded-sm overflow-hidden">
              <MediaImage
                src={CREATOR_PROFILE.images.aboutCasual}
                alt={`Casual outdoor portrait of ${CREATOR_PROFILE.fullName}`}
                objectPosition="top"
              />
            </div>
          </RevealSection>

          <RevealSection delay={0.1} className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <Typography
                as="span"
                token="label-md"
                className="tracking-widest text-light-primary dark:text-muted-gold"
              >
                About Me
              </Typography>
              <span
                className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
                aria-hidden="true"
              >
                /
              </span>
              <Typography
                as="span"
                token="label-md"
                className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
              >
                {CREATOR_PROFILE.location} · {CREATOR_PROFILE.availabilityLabel}
              </Typography>
            </div>

            <Typography
              as="h2"
              token="display-md"
              className="text-light-on-surface dark:text-dark-on-surface text-balance"
            >
              {CREATOR_PROFILE.aboutHeadline}
            </Typography>

            <Typography
              as="p"
              token="headline-sm"
              className="text-light-on-surface dark:text-dark-on-surface"
            >
              {CREATOR_PROFILE.aboutLead}
            </Typography>

            <div className="flex flex-col gap-4 max-w-prose text-light-on-surface-variant dark:text-dark-on-surface-variant font-body text-body-md text-pretty">
              {CREATOR_PROFILE.aboutStory.map((paragraph) => (
                <Typography key={paragraph} as="p" token="body-md">
                  {paragraph}
                </Typography>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6 pt-5 sm:pt-6 border-t border-light-outline-variant dark:border-dark-outline-variant">
              <InfoMetaBlock label="Location" value={CREATOR_PROFILE.location} />
              <InfoMetaBlock label="Visa &amp; Status" value={CREATOR_PROFILE.availabilityShort} />
              <InfoMetaBlock label="Focus" value={CREATOR_PROFILE.focus} />
            </div>

            <div className="pt-1">
              <a
                href={CREATOR_PROFILE.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-label text-label-md uppercase tracking-wider text-light-primary dark:text-muted-gold hover:underline"
              >
                <span>View Reels Portfolio on Instagram ({CREATOR_PROFILE.instagramHandle})</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </RevealSection>
        </div>
      </Container>
    </section>
  );
}
