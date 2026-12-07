import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { cn } from '@/shared/lib/cn';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'ghost'
  | 'surface'
  | 'icon'
  | 'icon-dark'
  | 'icon-light';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2 font-label uppercase tracking-wider transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold disabled:opacity-50 disabled:pointer-events-none select-none';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'rounded-sm bg-obsidian text-white hover:bg-light-primary dark:bg-muted-gold dark:text-obsidian dark:hover:bg-dark-primary active:scale-[0.98]',
  secondary:
    'rounded-sm border border-light-outline text-light-on-surface hover:border-light-primary hover:text-light-primary dark:border-dark-outline dark:text-dark-on-surface dark:hover:border-muted-gold dark:hover:text-muted-gold active:scale-[0.98]',
  ghost:
    'rounded-sm text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container dark:text-dark-on-surface-variant dark:hover:text-dark-on-surface dark:hover:bg-charcoal',
  surface:
    'rounded-sm bg-white border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary dark:bg-charcoal dark:border-dark-outline-variant dark:text-dark-on-surface dark:hover:border-muted-gold dark:hover:text-muted-gold active:scale-[0.98]',
  icon:
    'rounded-full border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary dark:border-dark-outline-variant dark:text-dark-on-surface dark:hover:border-muted-gold dark:hover:text-muted-gold',
  'icon-dark':
    'rounded-full border border-dark-outline-variant text-dark-on-surface hover:border-muted-gold hover:text-muted-gold',
  'icon-light':
    'rounded-full border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 text-label-sm',
  md: 'px-5 py-2.5 text-label-md',
  lg: 'px-6 py-3.5 text-label-lg',
  icon: 'w-10 h-10 p-0',
};

interface SharedButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type NativeButtonProps = SharedButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
    to?: undefined;
  };

type AnchorButtonProps = SharedButtonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    to?: undefined;
  };

type RouterLinkButtonProps = SharedButtonProps &
  Omit<LinkProps, 'className' | 'children'> & {
    to: string;
    href?: undefined;
  };

export type ButtonProps = NativeButtonProps | AnchorButtonProps | RouterLinkButtonProps;

/** Theme-adaptive polymorphic button atom supporting button, anchor, and router links. */
export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(BASE_CLASSES, VARIANT_CLASSES[variant], SIZE_CLASSES[size], className);

  if ('to' in props && props.to !== undefined) {
    const { to, ...linkRest } = props;
    return (
      <Link to={to} className={classes} {...linkRest}>
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    const { href, ...anchorRest } = props;
    return (
      <a href={href} className={classes} {...anchorRest}>
        {children}
      </a>
    );
  }

  const buttonRest = props as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonRest.type ?? 'button'} className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
