import { lazy, Suspense, type ReactNode } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from '@/app/RootLayout';
import { HomePage } from '@/pages/HomePage';

const ExplorePage = lazy(() =>
  import('@/pages/ExplorePage').then((m) => ({ default: m.ExplorePage }))
);
const PhotographyPage = lazy(() =>
  import('@/pages/PhotographyPage').then((m) => ({ default: m.PhotographyPage }))
);
const VideosPage = lazy(() =>
  import('@/pages/VideosPage').then((m) => ({ default: m.VideosPage }))
);
const ProjectsPage = lazy(() =>
  import('@/pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage }))
);
const ProjectDetailPage = lazy(() =>
  import('@/pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
);
const AboutPage = lazy(() =>
  import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function RouteLoader({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="flex-1 bg-white dark:bg-obsidian flex items-center justify-center py-32">
          <span className="font-label text-label-sm uppercase tracking-widest text-light-primary dark:text-muted-gold animate-pulse">
            Loading Frame…
          </span>
        </div>
      }
    >
      {children}
    </Suspense>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: 'explore',
        element: (
          <RouteLoader>
            <ExplorePage />
          </RouteLoader>
        ),
      },
      {
        path: 'photography',
        element: (
          <RouteLoader>
            <PhotographyPage />
          </RouteLoader>
        ),
      },
      {
        path: 'videos',
        element: (
          <RouteLoader>
            <VideosPage />
          </RouteLoader>
        ),
      },
      {
        path: 'projects',
        element: (
          <RouteLoader>
            <ProjectsPage />
          </RouteLoader>
        ),
      },
      {
        path: 'projects/:slug',
        element: (
          <RouteLoader>
            <ProjectDetailPage />
          </RouteLoader>
        ),
      },
      {
        path: 'about',
        element: (
          <RouteLoader>
            <AboutPage />
          </RouteLoader>
        ),
      },
      {
        path: 'contact',
        element: (
          <RouteLoader>
            <ContactPage />
          </RouteLoader>
        ),
      },
      {
        path: '*',
        element: (
          <RouteLoader>
            <NotFoundPage />
          </RouteLoader>
        ),
      },
    ],
  },
]);
