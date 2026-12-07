import type { ElementType, ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';

type TypographyToken =
  | 'display-lg'
  | 'display-md'
  | 'headline-lg'
  | 'headline-md'
  | 'headline-sm'
  | 'title-lg'
  | 'title-md'
  | 'body-lg'
  | 'body-md'
  | 'body-sm'
  | 'label-lg'
  | 'label-md'
  | 'label-sm';

const TOKEN_CLASSES: Record<TypographyToken, string> = {
  'display-lg': 'font-display text-display-lg-mobile md:text-display-lg',
  'display-md': 'font-display text-display-md-mobile lg:text-display-md',
  'headline-lg': 'font-headline text-headline-lg-mobile lg:text-headline-lg',
  'headline-md': 'font-headline text-headline-md',
  'headline-sm': 'font-headline text-headline-sm',
  'title-lg': 'font-title text-title-lg',
  'title-md': 'font-title text-title-md',
  'body-lg': 'font-body text-body-lg',
  'body-md': 'font-body text-body-md',
  'body-sm': 'font-body text-body-sm',
  'label-lg': 'font-label text-label-lg uppercase tracking-wider',
  'label-md': 'font-label text-label-md uppercase tracking-wider',
  'label-sm': 'font-label text-label-sm uppercase tracking-wider',
};

interface TypographyProps {
  as?: ElementType;
  token: TypographyToken;
  children: ReactNode;
  className?: string;
}

/** Design-token typography primitive mapping Crimson Pro and Recursive scales. */
export function Typography({
  as: Component = 'p',
  token,
  children,
  className,
}: TypographyProps) {
  return <Component className={cn(TOKEN_CLASSES[token], className)}>{children}</Component>;
}
