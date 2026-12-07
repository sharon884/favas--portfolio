import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ProjectCaseStudy } from '@/shared/types/portfolio';
import { ModalDialog } from '@/shared/ui/molecules/ModalDialog';
import { Typography } from '@/shared/ui/atoms/Typography';
import { MediaImage } from '@/shared/ui/atoms/MediaImage';

interface ProjectPreviewModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

/** Theme-adaptive modal preview for featured creative projects. */
export function ProjectPreviewModal({ project, onClose }: ProjectPreviewModalProps) {
  return (
    <ModalDialog
      open={Boolean(project)}
      onClose={onClose}
      eyebrow={project?.category}
      title={project?.title ?? 'Project'}
      maxWidth="5xl"
      closeLabel="Close project detail"
    >
      {project && (
        <div className="p-6 lg:p-8 flex flex-col gap-6">
          <div className="aspect-[16/9] bg-light-surface-container dark:bg-charcoal border border-light-outline-variant dark:border-dark-outline-variant rounded-sm overflow-hidden">
            <MediaImage src={project.cover} alt={project.title} loading="eager" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 border-b border-light-outline-variant dark:border-dark-outline-variant pb-6">
            <div className="md:col-span-4">
              <Typography
                as="span"
                token="label-sm"
                className="text-light-on-surface-variant dark:text-dark-on-surface-variant block"
              >
                Creative Role &amp; Contribution
              </Typography>
              <Typography
                as="p"
                token="title-md"
                className="text-light-on-surface dark:text-dark-on-surface mt-1"
              >
                {project.role}
              </Typography>
            </div>
            <div className="md:col-span-8">
              <Typography
                as="span"
                token="label-sm"
                className="text-light-on-surface-variant dark:text-dark-on-surface-variant block"
              >
                Editorial Overview
              </Typography>
              <Typography
                as="p"
                token="body-md"
                className="text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1"
              >
                {project.desc}
              </Typography>
            </div>
          </div>

          <div>
            <Typography
              as="span"
              token="label-sm"
              className="text-light-on-surface-variant dark:text-dark-on-surface-variant block mb-3"
            >
              Project Image &amp; Production Gallery
            </Typography>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {project.galleryImgs.map((frame, i) => (
                <div
                  key={frame.caption}
                  className="aspect-[4/3] bg-light-surface-container dark:bg-charcoal border border-light-outline-variant dark:border-dark-outline-variant rounded-sm overflow-hidden"
                >
                  <MediaImage src={frame.src} alt={`${project.title} frame ${i + 1}`} />
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <Link
              to={`/projects/${project.slug}`}
              onClick={onClose}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-obsidian text-white hover:bg-light-primary dark:bg-muted-gold dark:text-obsidian dark:hover:bg-dark-primary font-label text-label-md uppercase tracking-wider transition-colors duration-state-change"
            >
              <span>Read Full Case Study</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </ModalDialog>
  );
}
