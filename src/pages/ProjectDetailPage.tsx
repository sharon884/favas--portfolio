import { useParams } from 'react-router-dom';
import { PROJECTS } from '@/shared/data/portfolioData';
import { CREATOR_PROFILE } from '@/shared/config/creatorProfile';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { PageTransition } from '@/shared/ui/organisms/PageTransition';
import { Container } from '@/shared/ui/atoms/Container';
import { Typography } from '@/shared/ui/atoms/Typography';
import { Button } from '@/shared/ui/atoms/Button';
import { ProjectDetailContent } from '@/features/projects/components/ProjectDetailContent';

/** Dynamic project case study screen resolved by URL slug. */
export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);

  useDocumentTitle(
    project
      ? `${project.title} — Case Study | ${CREATOR_PROFILE.fullName}`
      : `Project Not Found | ${CREATOR_PROFILE.fullName}`
  );

  if (!project) {
    return (
      <PageTransition>
        <section className="bg-white dark:bg-obsidian py-28 flex-1 border-b border-light-outline-variant dark:border-dark-outline-variant">
          <Container className="flex flex-col items-start gap-5">
            <Typography
              as="span"
              token="label-md"
              className="text-light-primary dark:text-muted-gold"
            >
              Case Study Not Found
            </Typography>
            <Typography
              as="h1"
              token="display-md"
              className="text-light-on-surface dark:text-dark-on-surface"
            >
              This project archive could not be located.
            </Typography>
            <Button to="/projects" variant="primary" size="md">
              Browse All Projects
            </Button>
          </Container>
        </section>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <ProjectDetailContent project={project} />
    </PageTransition>
  );
}
