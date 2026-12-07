import { MotionConfig } from 'framer-motion';
import { RouterProvider } from 'react-router-dom';
import { ThemeProvider } from '@/app/providers/ThemeProvider';
import { SmoothScrollProvider } from '@/app/providers/SmoothScrollProvider';
import { router } from '@/app/router';

/** Root application component composing theme, motion accessibility, smooth scroll, and routing. */
export function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <SmoothScrollProvider>
          <RouterProvider router={router} />
        </SmoothScrollProvider>
      </MotionConfig>
    </ThemeProvider>
  );
}
