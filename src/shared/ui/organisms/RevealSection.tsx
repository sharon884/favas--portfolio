import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/shared/lib/cn';

interface RevealSectionProps {
  children: ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}

/** Viewport-triggered scroll reveal wrapper using Framer Motion editorial easing. */
export function RevealSection({
  children,
  delay = 0,
  yOffset = 22,
  className,
}: RevealSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.2, 0, 0, 1],
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
