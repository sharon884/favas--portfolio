import { Download, Printer } from 'lucide-react';
import { CREATOR_PROFILE } from '@/shared/config/creatorProfile';
import {
  CREATIVE_DISCIPLINES,
  EDUCATION_ITEMS,
  EXPERIENCES,
  SOFTWARE_TOOLS,
} from '@/shared/data/portfolioData';
import { ModalDialog } from '@/shared/ui/molecules/ModalDialog';
import { Typography } from '@/shared/ui/atoms/Typography';
import { Button } from '@/shared/ui/atoms/Button';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

/** Interactive resume modal matching Mohammed Favas P's PDF resume with direct download & print. */
export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      eyebrow="Curriculum Vitae · Dubai, UAE"
      title={`${CREATOR_PROFILE.fullName} — Resume`}
      maxWidth="5xl"
      closeLabel="Close resume preview"
    >
      <div className="p-6 lg:p-10 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-light-outline-variant dark:border-dark-outline-variant">
          <div className="flex items-center gap-4">
            <img
              src={CREATOR_PROFILE.images.formalHeadshot}
              alt={`${CREATOR_PROFILE.fullName} formal headshot`}
              className="w-16 h-20 sm:w-20 sm:h-24 object-cover object-top rounded-sm border border-light-outline-variant dark:border-dark-outline-variant shrink-0 bg-white"
            />
            <div>
              <Typography
                as="h4"
                token="headline-md"
                className="text-light-on-surface dark:text-dark-on-surface"
              >
                {CREATOR_PROFILE.fullName}
              </Typography>
              <Typography
                as="p"
                token="body-md"
                className="text-light-primary dark:text-muted-gold"
              >
                {CREATOR_PROFILE.tagline}
              </Typography>
              <Typography
                as="p"
                token="body-sm"
                className="text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1"
              >
                {CREATOR_PROFILE.location} · {CREATOR_PROFILE.email} · {CREATOR_PROFILE.phone}
              </Typography>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button
              href={CREATOR_PROFILE.resumePdfPath}
              download={CREATOR_PROFILE.resumeFileName}
              variant="primary"
              size="md"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download PDF</span>
            </Button>
            <Button variant="secondary" size="md" onClick={handlePrint}>
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>Print</span>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div>
              <Typography
                as="h5"
                token="label-lg"
                className="text-light-primary dark:text-muted-gold mb-2"
              >
                Professional Summary
              </Typography>
              <Typography
                as="p"
                token="body-sm"
                className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
              >
                {CREATOR_PROFILE.heroIntro}
              </Typography>
            </div>

            <div>
              <Typography
                as="h5"
                token="label-lg"
                className="text-light-primary dark:text-muted-gold mb-3"
              >
                Work Experience
              </Typography>
              <div className="flex flex-col gap-5">
                {EXPERIENCES.map((exp) => (
                  <div
                    key={exp.id}
                    className="border-l-2 border-light-primary dark:border-muted-gold pl-4"
                  >
                    <Typography
                      as="span"
                      token="label-sm"
                      className="text-light-primary dark:text-muted-gold block"
                    >
                      {exp.period} · {exp.type}
                    </Typography>
                    <Typography
                      as="h6"
                      token="title-md"
                      className="text-light-on-surface dark:text-dark-on-surface mt-0.5"
                    >
                      {exp.role} — {exp.organization}
                    </Typography>
                    <Typography
                      as="p"
                      token="body-sm"
                      className="text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1"
                    >
                      {exp.summary}
                    </Typography>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-6">
            <div>
              <Typography
                as="h5"
                token="label-lg"
                className="text-light-primary dark:text-muted-gold mb-3"
              >
                Key Skills
              </Typography>
              <ul className="flex flex-wrap gap-1.5">
                {CREATIVE_DISCIPLINES.map((item) => (
                  <li
                    key={item}
                    className="px-2.5 py-1 rounded-sm bg-light-surface-container dark:bg-charcoal border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-sm text-light-on-surface dark:text-dark-on-surface"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <Typography
                as="h5"
                token="label-lg"
                className="text-light-primary dark:text-muted-gold mb-3"
              >
                Software Tools
              </Typography>
              <ul className="flex flex-col gap-2">
                {SOFTWARE_TOOLS.map((tool) => (
                  <li
                    key={tool.name}
                    className="flex justify-between font-body text-body-sm text-light-on-surface dark:text-dark-on-surface border-b border-light-outline-variant dark:border-dark-outline-variant pb-1.5"
                  >
                    <span>{tool.name}</span>
                    <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {tool.specialty}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <Typography
                as="h5"
                token="label-lg"
                className="text-light-primary dark:text-muted-gold mb-3"
              >
                Education &amp; Languages
              </Typography>
              <div className="flex flex-col gap-3">
                {EDUCATION_ITEMS.map((edu) => (
                  <div key={edu.id}>
                    <Typography
                      as="p"
                      token="body-sm"
                      className="font-semibold text-light-on-surface dark:text-dark-on-surface"
                    >
                      {edu.title}
                    </Typography>
                    <Typography
                      as="p"
                      token="body-sm"
                      className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
                    >
                      {edu.institution} · {edu.year}
                    </Typography>
                  </div>
                ))}
                <Typography
                  as="p"
                  token="body-sm"
                  className="text-light-on-surface-variant dark:text-dark-on-surface-variant pt-2 border-t border-light-outline-variant dark:border-dark-outline-variant"
                >
                  {CREATOR_PROFILE.languages.join(' · ')}
                </Typography>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ModalDialog>
  );
}
