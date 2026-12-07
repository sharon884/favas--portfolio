import { useCallback, useState, type FormEvent } from 'react';
import { CREATOR_PROFILE } from '@/shared/config/creatorProfile';

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

/** Handles contact inquiry form state, submission feedback, and draft mailto composition. */
export function useContactForm() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [submitted, setSubmitted] = useState(false);

  const updateField = useCallback(
    (field: keyof ContactFormValues, value: string) => {
      setValues((prev) => ({ ...prev, [field]: value }));
      if (submitted) setSubmitted(false);
    },
    [submitted]
  );

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (!values.name.trim() || !values.email.trim() || !values.message.trim()) {
        return;
      }
      setSubmitted(true);
    },
    [values]
  );

  const resetForm = useCallback(() => {
    setValues(INITIAL_VALUES);
    setSubmitted(false);
  }, []);

  const mailtoDraftHref = `mailto:${CREATOR_PROFILE.email}?subject=${encodeURIComponent(
    values.subject || 'Creative Collaboration Inquiry'
  )}&body=${encodeURIComponent(
    `Hi ${CREATOR_PROFILE.fullName},\n\n${values.message}\n\nBest,\n${values.name} (${values.email})`
  )}`;

  return {
    values,
    submitted,
    updateField,
    handleSubmit,
    resetForm,
    mailtoDraftHref,
  };
}
