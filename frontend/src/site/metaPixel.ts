// Meta Pixel (dataset "website", ID below). It loads only after a visitor turns
// on advertising cookies in the cookie banner or Cookie Settings, and never
// when the browser sends a Global Privacy Control signal (see consent.ts).
// No form contents are sent to Meta: only page views and a "Lead" event when a
// contact or referral form is submitted successfully.
import { getConsent } from './consent';

export const META_PIXEL_ID = '1074594679011535';

type Fbq = ((...args: unknown[]) => void) & { callMethod?: (...a: unknown[]) => void; queue: unknown[][]; loaded: boolean; version: string; push: Fbq };
declare global {
  interface Window { fbq?: Fbq; _fbq?: Fbq }
}

let started = false;

export function startMetaPixel() {
  if (started || typeof window === 'undefined' || !META_PIXEL_ID || !getConsent().ads) return;
  started = true;
  if (!window.fbq) {
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue.push(args);
    } as Fbq;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = '2.0';
    fbq.queue = [];
    window.fbq = fbq;
    window._fbq = fbq;
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);
  }
  window.fbq!('init', META_PIXEL_ID);
  window.fbq!('track', 'PageView');
}

export function trackPageView() {
  if (started && window.fbq) window.fbq('track', 'PageView');
}

export function trackLead(formName: string) {
  if (started && window.fbq) window.fbq('track', 'Lead', { content_name: formName });
}

export const metaPixelStarted = () => started;
