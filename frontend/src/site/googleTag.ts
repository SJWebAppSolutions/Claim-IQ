// Google tag (Google Analytics 4, stream "Claim IQ", ID below). It loads only
// after a visitor allows analytics cookies (see consent.ts), the same rule the
// cookie banner and Privacy Policy describe. It records page views and a
// "generate_lead" event when a contact or referral form is sent successfully.
// No form contents are sent.
import { getConsent } from './consent';

export const GA_MEASUREMENT_ID = 'G-2KFCV8F48X';

declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }
}

let started = false;

export function startGoogleTag() {
  if (started || typeof window === 'undefined' || !GA_MEASUREMENT_ID || !getConsent().analytics) return;
  started = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js expects the arguments object itself.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);
}

export function gaPageView(path: string) {
  if (started && window.gtag) window.gtag('event', 'page_view', { page_path: path, page_location: window.location.href, page_title: document.title });
}

export function gaLead(formName: string) {
  if (started && window.gtag) window.gtag('event', 'generate_lead', { form_name: formName });
}
