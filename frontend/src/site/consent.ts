// Cookie consent: analytics and advertising scripts load only after a visitor
// opts in. A Global Privacy Control signal counts as "Reject all".

export type Consent = { analytics: boolean; ads: boolean; decided: boolean };

const KEY = 'ciq-cookie-consent';
const EVENT = 'ciq-consent-change';

const gpc = () => typeof navigator !== 'undefined' && (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;

export function getConsent(): Consent {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && typeof saved === 'object') {
      return { analytics: !!saved.analytics && !gpc(), ads: !!saved.ads && !gpc(), decided: true };
    }
  } catch {
    /* storage unavailable */
  }
  return { analytics: false, ads: false, decided: gpc() };
}

export function saveConsent(analytics: boolean, ads: boolean) {
  const value = { analytics: analytics && !gpc(), ads: ads && !gpc() };
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...value, savedAt: new Date().toISOString() }));
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new CustomEvent(EVENT));
}

export function onConsentChange(fn: () => void) {
  window.addEventListener(EVENT, fn);
  return () => window.removeEventListener(EVENT, fn);
}

export const hasGPC = gpc;
