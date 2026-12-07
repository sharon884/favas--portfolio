import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PROJECTS } from '@/shared/data/portfolioData';
import type { ProjectCaseStudy } from '@/shared/types/portfolio';
import { Container } from '@/shared/ui/atoms/Container';
import { Typography } from '@/shared/ui/atoms/Typography';
import { MediaImage } from '@/shared/ui/atoms/MediaImage';
import { InfoMetaBlock } from '@/shared/ui/molecules/InfoMetaBlock';
import { RevealSection } from '@/shared/ui/organisms/RevealSection';

interface ProjectDetailContentProps {
  project: ProjectCaseStudy;
}

/** Theme-adaptive full-page editorial case study breakdown. */
export function ProjectDetailContent({ project }: ProjectDetailContentProps) {
  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <article className="bg-white text-light-on-surface dark:bg-obsidian dark:text-dark-on-surface transition-colors duration-state-change">
      <div className="py-12 lg:py-16 border-b border-light-outline-variant dark:border-dark-outline-variant">
        <Container className="flex flex-col gap-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 w-fit font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant hover:text-light-primary dark:text-dark-on-surface-variant dark:hover:text-muted-gold transition-colors"
          >
            <ArrowLeft
              className="w-4 h-4 text-light-primary dark:text-muted-gold"
              aria-hidden="true"
            />
            <span>All Case Studies</span>
          </Link>

          <div className="flex flex-col gap-4 max-w-4xl">
            <Typography
              as="span"
              token="label-md"
              className="text-light-primary dark:text-muted-gold tracking-widest"
            >
              {project.category} · {project.year}
            </Typography>
            <Typography
              as="h1"
              token="display-lg"
              className="text-light-on-surface dark:text-dark-on-surface text-balance"
            >
              {project.title}
            </Typography>
            <Typography
              as="p"
              token="body-lg"
              className="text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose"
            >
              {project.desc}
            </Typography>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-6 border-t border-light-outline-variant dark:border-dark-outline-variant">
            <InfoMetaBlock label="Client" value={project.client} />
            <InfoMetaBlock label="Role" value={project.role} />
            <InfoMetaBlock label="Location" value={project.location} />
            <InfoMetaBlock label="Year" value={project.year} />
          </div>
        </Container>
      </div>

      <div className="py-12 lg:py-20 border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-charcoal">
        <Container className="flex flex-col gap-14">
          <RevealSection>
            <div className="aspect-[16/9] bg-light-surface-container dark:bg-obsidian border border-light-outline-variant dark:border-dark-outline-variant rounded-sm overflow-hidden">
              <MediaImage
                src={project.cover}
                alt={project.title}
                objectPosition={project.coverPosition}
                loading="eager"
              />
            </div>
          </RevealSection>

          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 flex flex-col gap-3">
              <Typography
                as="span"
                token="label-md"
                className="text-light-primary dark:text-muted-gold"
              >
                01 / The Brief &amp; Challenge
              </Typography>
              <Typography
                as="h2"
                token="headline-md"
                className="text-light-on-surface dark:text-dark-on-surface"
              >
                Creative Direction
              </Typography>
            </div>
            <div className="lg:col-span-8 flex flex-col gap-6">
              <Typography
                as="p"
                token="body-lg"
                className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
              >
                {project.challenge}
              </Typography>
              <div className="p-6 bg-white dark:bg-obsidian border border-light-outline-variant dark:border-dark-outline-variant rounded-sm">
                <Typography
                  as="span"
                  token="label-sm"
                  className="text-light-primary dark:text-muted-gold block mb-2"
                >
                  On-Set Approach &amp; Edit Pipeline
                </Typography>
                <Typography
                  as="p"
                  token="body-md"
                  className="text-light-on-surface dark:text-dark-on-surface"
                >
                  {project.approach}
                </Typography>
              </div>
            </div>
          </RevealSection>

          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8 border-t border-light-outline-variant dark:border-dark-outline-variant">
            <div className="lg:col-span-4 flex flex-col gap-2">
              <Typography
                as="span"
                token="label-md"
                className="text-light-primary dark:text-muted-gold"
              >
                02 / Deliverables
              </Typography>
              <Typography
                as="h2"
                token="headline-sm"
                className="text-light-on-surface dark:text-dark-on-surface"
              >
                Production Output
              </Typography>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.deliverables.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 p-4 bg-white dark:bg-obsidian border border-light-outline-variant dark:border-dark-outline-variant rounded-sm"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-light-primary dark:text-muted-gold shrink-0"
                    aria-hidden="true"
                  />
                  <Typography
                    as="span"
                    token="title-md"
                    className="text-light-on-surface dark:text-dark-on-surface"
                  >
                    {item}
                  </Typography>
                </div>
              ))}
            </div>
          </RevealSection>

          <RevealSection className="flex flex-col gap-6 pt-8 border-t border-light-outline-variant dark:border-dark-outline-variant">
            <div>
              <Typography
                as="span"
                token="label-md"
                className="text-light-primary dark:text-muted-gold"
              >
                03 / Visual Contact Sheet
              </Typography>
              <Typography
                as="h2"
                token="headline-md"
                className="text-light-on-surface dark:text-dark-on-surface mt-1"
              >
                Selected Production Frames
              </Typography>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {project.galleryImgs.map((frame) => (
                <figure
                  key={frame.caption}
                  className="flex flex-col border border-light-outline-variant dark:border-dark-outline-variant rounded-sm overflow-hidden bg-white dark:bg-obsidian"
                >
                  <div className="aspect-[4/3] bg-light-surface-container dark:bg-charcoal overflow-hidden">
                    <MediaImage
                      src={frame.src}
                      alt={frame.caption}
                      objectPosition={frame.objectPosition}
                    />
                  </div>
                  <figcaption className="p-4 border-t border-light-outline-variant dark:border-dark-outline-variant font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {frame.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </RevealSection>
        </Container>
      </div>

      <div className="bg-warm-alabaster dark:bg-obsidian text-light-on-surface dark:text-dark-on-surface py-14 border-b border-light-outline-variant dark:border-dark-outline-variant">
        <Container className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <Typography
              as="span"
              token="label-sm"
              className="text-light-primary dark:text-muted-gold block"
            >
              Next Case Study
            </Typography>
            <Typography
              as="h3"
              token="headline-lg"
              className="text-light-on-surface dark:text-dark-on-surface mt-1"
            >
              {nextProject.title}
            </Typography>
          </div>

          <Link
            to={`/projects/${nextProject.slug}`}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-obsidian text-white hover:bg-light-primary dark:bg-muted-gold dark:text-obsidian dark:hover:bg-dark-primary font-label text-label-lg uppercase tracking-wider transition-colors"
          >
            <span>View Project</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </Container>
      </div>
    </article>
  );
}
