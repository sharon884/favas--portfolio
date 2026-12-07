import { ArrowUp } from 'lucide-react';
import { Button } from '@/shared/ui/atoms/Button';
import { useSmoothScroll } from '@/shared/hooks/useSmoothScroll';

/** Smooth back-to-top button using the active Lenis scroll engine. */
export function BackToTopButton() {
  const { scrollTo } = useSmoothScroll();

  return (
    <Button
      variant="icon"
      size="icon"
      aria-label="Back to top"
      onClick={() => scrollTo(0, { offset: 0 })}
    >
      <ArrowUp className="w-4 h-4" aria-hidden="true" />
    </Button>
  );
}
