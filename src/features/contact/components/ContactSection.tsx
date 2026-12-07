import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Download, FileText, Send } from 'lucide-react';
import { CREATOR_PROFILE } from '@/shared/config/creatorProfile';
import { Container } from '@/shared/ui/atoms/Container';
import { Typography } from '@/shared/ui/atoms/Typography';
import { Button } from '@/shared/ui/atoms/Button';
import { Input } from '@/shared/ui/atoms/Input';
import { Textarea } from '@/shared/ui/atoms/Textarea';
import { SectionHeader } from '@/shared/ui/molecules/SectionHeader';
import { RevealSection } from '@/shared/ui/organisms/RevealSection';
import { useContactForm } from '@/features/contact/hooks/useContactForm';
import { ResumeModal } from '@/features/contact/components/ResumeModal';

interface ContactSectionProps {
  hideSectionHeader?: boolean;
}

/** Mobile-first contact & commission section with formal creator profile card and PDF download. */
export function ContactSection({ hideSectionHeader = false }: ContactSectionProps) {
  const [resumeOpen, setResumeOpen] = useState(false);
  const { values, submitted, updateField, handleSubmit, mailtoDraftHref } = useContactForm();

  return (
    <section
      id="contact"
      className="bg-light-surface-container-low dark:bg-obsidian py-12 sm:py-16 lg:py-28 border-b border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change"
    >
      <Container>
        <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5 flex flex-col gap-6 sm:gap-8">
            {!hideSectionHeader && (
              <SectionHeader
                eyebrow="Contact"
                title="Have a Vision? Let's Bring It to Life."
                description="Currently in Al Qiyadah, Dubai on Visit Visa — available to join immediately for full-time content creation roles, agency shoots, and brand reels."
              />
            )}

            <div className="flex items-center gap-4 p-4 rounded-sm bg-white dark:bg-charcoal border border-light-outline-variant dark:border-dark-outline-variant">
              <img
                src={CREATOR_PROFILE.images.formalHeadshot}
                alt={`${CREATOR_PROFILE.fullName} formal portrait`}
                className="w-16 h-20 object-cover object-top rounded-sm border border-light-outline-variant dark:border-dark-outline-variant shrink-0 bg-white"
              />
              <div className="min-w-0">
                <Typography
                  as="p"
                  token="title-md"
                  className="text-light-on-surface dark:text-dark-on-surface truncate"
                >
                  {CREATOR_PROFILE.fullName}
                </Typography>
                <Typography
                  as="p"
                  token="body-sm"
                  className="text-light-primary dark:text-muted-gold truncate"
                >
                  {CREATOR_PROFILE.tagline}
                </Typography>
                <Typography
                  as="p"
                  token="body-sm"
                  className="text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5"
                >
                  {CREATOR_PROFILE.availabilityShort}
                </Typography>
              </div>
            </div>

            <div className="flex flex-col gap-4 border-t border-light-outline-variant dark:border-dark-outline-variant pt-5">
              <div className="flex flex-col gap-1">
                <Typography
                  as="span"
                  token="label-sm"
                  className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
                >
                  Email
                </Typography>
                <a
                  href={CREATOR_PROFILE.emailHref}
                  className="font-title text-title-md text-light-on-surface hover:text-light-primary dark:text-dark-on-surface dark:hover:text-muted-gold transition-colors duration-state-change w-fit break-all"
                >
                  {CREATOR_PROFILE.email}
                </a>
              </div>

              <div className="flex flex-col gap-1">
                <Typography
                  as="span"
                  token="label-sm"
                  className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
                >
                  Phone &amp; WhatsApp
                </Typography>
                <a
                  href={CREATOR_PROFILE.phoneHref}
                  className="font-title text-title-md text-light-on-surface hover:text-light-primary dark:text-dark-on-surface dark:hover:text-muted-gold transition-colors duration-state-change w-fit"
                >
                  {CREATOR_PROFILE.phone}
                </a>
              </div>

              <div className="flex flex-col gap-1">
                <Typography
                  as="span"
                  token="label-sm"
                  className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
                >
                  Location
                </Typography>
                <Typography
                  as="span"
                  token="title-md"
                  className="text-light-on-surface dark:text-dark-on-surface"
                >
                  {CREATOR_PROFILE.fullLocation}
                </Typography>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 sm:gap-3">
              {CREATOR_PROFILE.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="px-3.5 py-2.5 rounded-sm border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary hover:text-light-primary dark:border-dark-outline-variant dark:text-dark-on-surface-variant dark:hover:border-muted-gold dark:hover:text-muted-gold font-label text-label-sm uppercase tracking-wider transition-colors duration-state-change"
                >
                  {social.label}
                </a>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              <Button
                href={CREATOR_PROFILE.resumePdfPath}
                download={CREATOR_PROFILE.resumeFileName}
                variant="surface"
                size="lg"
                className="w-full sm:w-auto min-h-[48px]"
              >
                <Download
                  className="w-4 h-4 text-light-primary dark:text-muted-gold"
                  aria-hidden="true"
                />
                <span>Download CV (PDF)</span>
              </Button>

              <Button
                variant="ghost"
                size="lg"
                onClick={() => setResumeOpen(true)}
                className="w-full sm:w-auto min-h-[48px]"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Preview CV</span>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="p-5 sm:p-8 lg:p-10 bg-white dark:bg-charcoal border border-light-outline-variant dark:border-dark-outline-variant rounded-sm flex flex-col gap-5 sm:gap-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                <label className="flex flex-col gap-2">
                  <Typography
                    as="span"
                    token="label-md"
                    className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
                  >
                    Name
                  </Typography>
                  <Input
                    type="text"
                    required
                    surface="primary"
                    placeholder="Your full name"
                    value={values.name}
                    onChange={(e) => updateField('name', e.target.value)}
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <Typography
                    as="span"
                    token="label-md"
                    className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
                  >
                    Email
                  </Typography>
                  <Input
                    type="email"
                    required
                    surface="primary"
                    placeholder="you@company.ae"
                    value={values.email}
                    onChange={(e) => updateField('email', e.target.value)}
                  />
                </label>
              </div>

              <label className="flex flex-col gap-2">
                <Typography
                  as="span"
                  token="label-md"
                  className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
                >
                  Subject
                </Typography>
                <Input
                  type="text"
                  required
                  surface="primary"
                  placeholder="Full-time role, Reels shoot, or commercial project"
                  value={values.subject}
                  onChange={(e) => updateField('subject', e.target.value)}
                />
              </label>

              <label className="flex flex-col gap-2">
                <Typography
                  as="span"
                  token="label-md"
                  className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
                >
                  Message
                </Typography>
                <Textarea
                  rows={5}
                  required
                  surface="primary"
                  placeholder="Share your role details, shoot schedule, or project brief..."
                  value={values.message}
                  onChange={(e) => updateField('message', e.target.value)}
                />
              </label>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-4 pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto min-h-[48px]"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </Button>

                <AnimatePresence>
                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-wrap items-center gap-3"
                    >
                      <span className="inline-flex items-center gap-1.5 font-body text-body-sm text-light-primary dark:text-muted-gold">
                        <CheckCircle2 className="w-4 h-4 text-success" aria-hidden="true" />
                        Inquiry prepared. Thank you for reaching out.
                      </span>
                      <a
                        href={mailtoDraftHref}
                        className="font-label text-label-sm uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface underline hover:text-light-primary dark:hover:text-muted-gold"
                      >
                        Open in Mail App →
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </div>
        </RevealSection>
      </Container>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
