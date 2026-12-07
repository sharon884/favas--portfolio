import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { ProjectCaseStudy } from '@/shared/types/portfolio';
import { MediaImage } from '@/shared/ui/atoms/MediaImage';
import { Typography } from '@/shared/ui/atoms/Typography';

interface ProjectCardProps {
  project: ProjectCaseStudy;
  index: number;
  onQuickPreview?: (project: ProjectCaseStudy) => void;
}

/** Theme-adaptive editorial project case study card. */
export function ProjectCard({ project, index, onQuickPreview }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.08, 0.24),
        ease: [0.2, 0, 0, 1],
      }}
      className="group flex flex-col justify-between bg-light-surface-container-low dark:bg-charcoal border border-light-outline-variant dark:border-dark-outline-variant rounded-sm overflow-hidden transition-colors duration-state-change hover:border-light-primary dark:hover:border-muted-gold"
    >
      <div>
        <Link
          to={`/projects/${project.slug}`}
          className="block aspect-[16/10] bg-light-surface-container dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant overflow-hidden"
        >
          <MediaImage
            src={project.cover}
            alt={project.title}
            objectPosition={project.coverPosition}
            className="transition-transform duration-surface-enter ease-surface-enter group-hover:scale-105"
          />
        </Link>

        <div className="p-6 flex flex-col gap-3">
          <Typography
            as="span"
            token="label-sm"
            className="text-light-primary dark:text-muted-gold"
          >
            {project.category} · {project.year}
          </Typography>
          <Link to={`/projects/${project.slug}`}>
            <Typography
              as="h3"
              token="headline-sm"
              className="text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-muted-gold transition-colors duration-state-change"
            >
              {project.title}
            </Typography>
          </Link>
          <Typography
            as="p"
            token="body-sm"
            className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
          >
            <strong className="font-semibold text-light-on-surface dark:text-dark-on-surface">
              Role:
            </strong>{' '}
            {project.role}
          </Typography>
          <Typography
            as="p"
            token="body-md"
            className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
          >
            {project.desc}
          </Typography>
        </div>
      </div>

      <footer className="px-6 py-4 border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-4">
        {onQuickPreview ? (
          <button
            type="button"
            onClick={() => onQuickPreview(project)}
            className="inline-flex items-center gap-2 font-label text-label-lg uppercase tracking-wider text-light-primary hover:text-obsidian dark:text-muted-gold dark:hover:text-dark-on-surface transition-colors duration-state-change"
          >
            <span>Explore Project</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        ) : (
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 font-label text-label-lg uppercase tracking-wider text-light-primary hover:text-obsidian dark:text-muted-gold dark:hover:text-dark-on-surface transition-colors duration-state-change"
          >
            <span>Open Case Study</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        )}

        <Link
          to={`/projects/${project.slug}`}
          className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant hover:text-light-primary dark:text-dark-on-surface-variant dark:hover:text-muted-gold transition-colors"
        >
          Full Page →
        </Link>
      </footer>
    </motion.article>
  );
}
