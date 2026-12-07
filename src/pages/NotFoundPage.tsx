import { CREATOR_PROFILE } from '@/shared/config/creatorProfile';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { PageTransition } from '@/shared/ui/organisms/PageTransition';
import { Container } from '@/shared/ui/atoms/Container';
import { Typography } from '@/shared/ui/atoms/Typography';
import { Button } from '@/shared/ui/atoms/Button';

/** Theme-adaptive 404 screen. */
export function NotFoundPage() {
  useDocumentTitle(`Page Not Found — ${CREATOR_PROFILE.fullName}`);

  return (
    <PageTransition>
      <section className="bg-white dark:bg-obsidian py-28 lg:py-36 flex-1 border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center">
        <Container className="flex flex-col items-start gap-6 max-w-2xl">
          <Typography
            as="span"
            token="label-md"
            className="text-light-primary dark:text-muted-gold tracking-widest"
          >
            404 · Frame Out of Bounds
          </Typography>
          <Typography
            as="h1"
            token="display-lg"
            className="text-light-on-surface dark:text-dark-on-surface"
          >
            This page does not exist in the archive.
          </Typography>
          <Typography
            as="p"
            token="body-lg"
            className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
          >
            Return to the main portfolio showcase or browse the visual archive to explore
            available photography, reels, and case studies.
          </Typography>
          <div className="flex flex-wrap gap-4 pt-2">
            <Button to="/" variant="primary" size="lg">
              Back to Home
            </Button>
            <Button to="/explore" variant="secondary" size="lg">
              Open Archive
            </Button>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}
