// Google tag: Google Analytics 4 (stream "Claim IQ") and Google Ads (account
// 828-591-6090). Nothing loads until a visitor opts in on the cookie banner
// (see consent.ts), the same rule the banner and Privacy Policy describe:
//  - "Analytics" turns on Google Analytics page views and a "generate_lead"
//    event when a contact or referral form is sent successfully.
//  - "Advertising" turns on Google Ads, which counts a "Submit lead form"
//    conversion when one of those forms is sent successfully.
// Google Consent Mode is set from the same choices, so Google Ads cookies are
// only used when advertising is allowed. No form contents are ever sent.
import { getConsent } from './consent';

export const GA_MEASUREMENT_ID = 'G-2KFCV8F48X';
export const GOOGLE_ADS_ID = 'AW-18666987651';
const GOOGLE_ADS_LEAD_CONVERSION = 'AW-18666987651/szO2COyrqtodEIPBjsVF';

declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }
}

let loaded = false;
let gaOn = false;
let adsOn = false;

const consentState = (analytics: boolean, ads: boolean) => ({
  analytics_storage: analytics ? 'granted' : 'denied',
  ad_storage: ads ? 'granted' : 'denied',
  ad_user_data: ads ? 'granted' : 'denied',
  ad_personalization: ads ? 'granted' : 'denied',
});

export function startGoogleTag() {
  if (typeof window === 'undefined') return;
  const { analytics, ads } = getConsent();
  if (!analytics && !ads) return;

  if (!loaded) {
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // gtag.js expects the arguments object itself.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag('consent', 'default', consentState(analytics, ads));
    window.gtag('js', new Date());
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${analytics ? GA_MEASUREMENT_ID : GOOGLE_ADS_ID}`;
    document.head.appendChild(script);
  } else {
    window.gtag!('consent', 'update', consentState(analytics, ads));
  }

  if (analytics && !gaOn) {
    gaOn = true;
    window.gtag!('config', GA_MEASUREMENT_ID, { anonymize_ip: true });
  }
  if (ads && !adsOn) {
    adsOn = true;
    window.gtag!('config', GOOGLE_ADS_ID);
  }
}

export function gaPageView(path: string) {
  if (gaOn && window.gtag) window.gtag('event', 'page_view', { send_to: GA_MEASUREMENT_ID, page_path: path, page_location: window.location.href, page_title: document.title });
}

export function gaLead(formName: string) {
  if (!window.gtag) return;
  if (gaOn) window.gtag('event', 'generate_lead', { send_to: GA_MEASUREMENT_ID, form_name: formName });
  if (adsOn) window.gtag('event', 'conversion', { send_to: GOOGLE_ADS_LEAD_CONVERSION, value: 1.0, currency: 'USD' });
}
