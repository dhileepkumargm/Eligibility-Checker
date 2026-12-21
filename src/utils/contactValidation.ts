import type { AppView } from '../types/scheme';

export interface ContactFormInput {
  name: string;
  email: string;
  topic: string;
  schemeName: string;
  details: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: {
    name?: 'nameRequired';
    email?: 'invalidEmail';
    details?: 'detailsTooShort';
  };
}

const VALID_VIEWS: readonly AppView[] = [
  'checker',
  'guides',
  'report',
  'about',
  'contact',
  'disclaimer',
  'privacy',
  'terms',
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidAppView(value: string): value is AppView {
  return (VALID_VIEWS as readonly string[]).includes(value);
}

export function parseViewFromHash(hash: string): AppView {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase();
  return isValidAppView(cleaned) ? cleaned : 'checker';
}

export function validateContactForm(
  input: ContactFormInput
): ContactValidationResult {
  const errors: ContactValidationResult['errors'] = {};

  if (input.name.trim().length === 0) {
    errors.name = 'nameRequired';
  }

  const trimmedEmail = input.email.trim();
  if (trimmedEmail.length > 0 && !EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'invalidEmail';
  }

  if (input.details.trim().length < 10) {
    errors.details = 'detailsTooShort';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createSubmissionRefId(now: Date = new Date()): string {
  const year = now.getUTCFullYear();
  const month = String(now.getUTCMonth() + 1).padStart(2, '0');
  const day = String(now.getUTCDate()).padStart(2, '0');
  const suffix = String(now.getUTCMilliseconds()).padStart(3, '0');
  return `SM-${year}${month}${day}-${suffix}`;
}
