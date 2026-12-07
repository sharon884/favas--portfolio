import { CREATOR_PROFILE } from '@/shared/config/creatorProfile';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { PageTransition } from '@/shared/ui/organisms/PageTransition';
import { PageHeroBanner } from '@/shared/ui/organisms/PageHeroBanner';
import { ContactSection } from '@/features/contact/components/ContactSection';

/** Dedicated Contact & Commission Inquiry screen. */
export function ContactPage() {
  useDocumentTitle(`Contact — ${CREATOR_PROFILE.fullName}`);

  return (
    <PageTransition>
      <PageHeroBanner
        eyebrow="Commissions & Roles"
        title="Have a Vision? Let's Bring It to Life."
        description="Based in Al Qiyadah, Dubai on Visit Visa — available to join immediately for full-time creative roles and brand collaborations."
        surface="white"
      />
      <ContactSection hideSectionHeader />
    </PageTransition>
  );
}
