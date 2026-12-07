import { useState } from 'react';
import { PROJECTS } from '@/shared/data/portfolioData';
import type { ProjectCaseStudy } from '@/shared/types/portfolio';
import { Container } from '@/shared/ui/atoms/Container';
import { SectionHeader } from '@/shared/ui/molecules/SectionHeader';
import { RevealSection } from '@/shared/ui/organisms/RevealSection';
import { ProjectCard } from '@/features/projects/components/ProjectCard';
import { ProjectPreviewModal } from '@/features/projects/components/ProjectPreviewModal';

interface ProjectsSectionProps {
  hideSectionHeader?: boolean;
}

/** Featured creative projects showcase adapting between white (light) and obsidian (dark). */
export function ProjectsSection({ hideSectionHeader = false }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  return (
    <section
      id="projects"
      className="bg-white dark:bg-obsidian text-light-on-surface dark:text-dark-on-surface py-12 sm:py-16 lg:py-28 border-b border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change"
    >
      <Container>
        {!hideSectionHeader && (
          <RevealSection className="mb-14">
            <SectionHeader
              eyebrow="Editorial Case Studies"
              title="Featured Creative Projects"
              description="In-depth visual productions combining mobile videography, short-form editing, and retouching. Select any project to explore its gallery and production notes."
            />
          </RevealSection>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onQuickPreview={setSelectedProject}
            />
          ))}
        </div>
      </Container>

      <ProjectPreviewModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
