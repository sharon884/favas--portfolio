import {
  EDUCATION_ITEMS,
  EXPERIENCES,
  RECOGNITION_ITEMS,
} from '@/shared/data/portfolioData';
import { Container } from '@/shared/ui/atoms/Container';
import { Typography } from '@/shared/ui/atoms/Typography';
import { SectionHeader } from '@/shared/ui/molecules/SectionHeader';
import { RevealSection } from '@/shared/ui/organisms/RevealSection';

/** Theme-adaptive Experience, Education & Credentials timeline. */
export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="bg-white dark:bg-charcoal text-light-on-surface dark:text-dark-on-surface py-12 sm:py-16 lg:py-28 border-b border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change"
    >
      <Container>
        <RevealSection>
          <SectionHeader
            eyebrow="Background & Credentials"
            title="Experience & Journey"
            description="Four years of freelance short-form video creation and editing alongside client-facing sales and marketing experience."
            className="mb-14"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 flex flex-col divide-y divide-light-outline-variant dark:divide-dark-outline-variant border-t border-b border-light-outline-variant dark:border-dark-outline-variant">
              {EXPERIENCES.map((exp) => (
                <article key={exp.id} className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-4 flex flex-col gap-1">
                    <Typography
                      as="span"
                      token="label-sm"
                      className="text-light-primary dark:text-muted-gold"
                    >
                      {exp.period}
                    </Typography>
                    <Typography
                      as="span"
                      token="body-sm"
                      className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
                    >
                      {exp.type}
                    </Typography>
                  </div>
                  <div className="md:col-span-8 flex flex-col gap-2">
                    <Typography
                      as="h3"
                      token="headline-sm"
                      className="text-light-on-surface dark:text-dark-on-surface"
                    >
                      {exp.role} — {exp.organization}
                    </Typography>
                    <Typography
                      as="p"
                      token="body-md"
                      className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
                    >
                      {exp.summary}
                    </Typography>
                  </div>
                </article>
              ))}
            </div>

            <div className="lg:col-span-4 flex flex-col gap-8">
              <div className="p-6 bg-light-surface-container-low dark:bg-obsidian border border-light-outline-variant dark:border-dark-outline-variant rounded-sm flex flex-col gap-4">
                <Typography
                  as="h3"
                  token="label-lg"
                  className="text-light-primary dark:text-muted-gold"
                >
                  Education &amp; Portfolio
                </Typography>
                <div className="flex flex-col gap-4">
                  {EDUCATION_ITEMS.map((edu, index) => (
                    <div
                      key={edu.id}
                      className={
                        index > 0
                          ? 'pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant'
                          : ''
                      }
                    >
                      {edu.href ? (
                        <a
                          href={edu.href}
                          target="_blank"
                          rel="noreferrer"
                          className="font-title text-title-md text-light-primary dark:text-muted-gold hover:underline inline-block"
                        >
                          {edu.title}
                        </a>
                      ) : (
                        <Typography
                          as="p"
                          token="title-md"
                          className="text-light-on-surface dark:text-dark-on-surface"
                        >
                          {edu.title}
                        </Typography>
                      )}
                      <Typography
                        as="p"
                        token="body-sm"
                        className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
                      >
                        {edu.institution} · {edu.year}
                      </Typography>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-light-surface-container-low dark:bg-obsidian border border-light-outline-variant dark:border-dark-outline-variant rounded-sm flex flex-col gap-4">
                <Typography
                  as="h3"
                  token="label-lg"
                  className="text-light-primary dark:text-muted-gold"
                >
                  Credentials &amp; Languages
                </Typography>
                <ul className="flex flex-col gap-2.5 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {RECOGNITION_ITEMS.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </RevealSection>
      </Container>
    </section>
  );
}
