import { motion } from 'framer-motion';
import { CREATIVE_DISCIPLINES, SOFTWARE_TOOLS } from '@/shared/data/portfolioData';
import { Container } from '@/shared/ui/atoms/Container';
import { Typography } from '@/shared/ui/atoms/Typography';
import { SectionHeader } from '@/shared/ui/molecules/SectionHeader';
import { RevealSection } from '@/shared/ui/organisms/RevealSection';

/** Theme-adaptive Skills & Creative Expertise section. */
export function SkillsSection() {
  return (
    <section
      id="skills"
      className="bg-warm-alabaster dark:bg-obsidian py-12 sm:py-16 lg:py-28 border-b border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change"
    >
      <Container>
        <RevealSection className="flex flex-col gap-12">
          <SectionHeader
            eyebrow="Capabilities"
            title="Skills & Creative Expertise"
            description="End-to-end short-form production from on-site mobile shooting and client coordination to beat-sync editing, color grading, and cover design."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="flex flex-col gap-5">
              <Typography
                as="h3"
                token="label-lg"
                className="text-light-primary dark:text-muted-gold border-b border-light-outline-variant dark:border-dark-outline-variant pb-3"
              >
                Creative Disciplines
              </Typography>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-light-on-surface dark:text-dark-on-surface font-body text-body-md">
                {CREATIVE_DISCIPLINES.map((discipline) => (
                  <li key={discipline} className="flex items-center gap-2.5">
                    <span
                      className="w-1.5 h-1.5 bg-light-primary dark:bg-muted-gold rounded-full shrink-0"
                      aria-hidden="true"
                    />
                    <span>{discipline}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-5">
              <Typography
                as="h3"
                token="label-lg"
                className="text-light-primary dark:text-muted-gold border-b border-light-outline-variant dark:border-dark-outline-variant pb-3"
              >
                Software &amp; Editing Tools
              </Typography>
              <ul className="flex flex-col gap-4">
                {SOFTWARE_TOOLS.map((tool) => (
                  <li
                    key={tool.name}
                    className="flex flex-col gap-2 py-2 border-b border-light-outline-variant/80 dark:border-dark-outline-variant/60"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <Typography
                        as="span"
                        token="title-md"
                        className="text-light-on-surface dark:text-dark-on-surface"
                      >
                        {tool.name}
                      </Typography>
                      <Typography
                        as="span"
                        token="label-sm"
                        className="text-light-on-surface-variant dark:text-dark-on-surface-variant text-right"
                      >
                        {tool.specialty}
                      </Typography>
                    </div>
                    <div className="h-[2px] w-full bg-light-outline-variant/60 dark:bg-dark-outline-variant/50 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: tool.proficiency }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.75, ease: [0.2, 0, 0, 1] }}
                        className="h-full bg-light-primary dark:bg-muted-gold"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </RevealSection>
      </Container>
    </section>
  );
}
