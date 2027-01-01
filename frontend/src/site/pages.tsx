import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import Html from './Html';
import { trackLead } from './metaPixel';
import { gaLead } from './googleTag';
import home from './content/home';
import services from './content/services';
import about from './content/about';
import contact from './content/contact';
import refer from './content/refer';
import terms from './content/terms';
import privacy from './content/privacy';
import accessibility from './content/accessibility';
import svcBilling from './content/svc-billing';
import svcPosting from './content/svc-posting';
import svcMerchant from './content/svc-merchant';
import ver0 from './content/svc-verification-0';
import ver2 from './content/svc-verification-2';
import svcOralSurgery from './content/svc-oral-surgery';
import svcDso from './content/svc-dso';
import pricingHtml from './content/pricing';
import { BLOG_POSTS, formatDate } from '../utils/blog';

const API = import.meta.env.VITE_API_URL;
const FALLBACK = 'Something went wrong. Please call 943-294-7296 or email info@claimiqconsulting.com.';

// "From the blog" on the home page always shows the two newest posts.
const BLOG_IMAGES: Record<string, [string, string]> = {
  'why-dental-claims-get-denied': ['/images/photo-8171198.jpg', 'Professionals reviewing claim paperwork at a desk'],
  'new-year-dental-insurance-verification-checklist': ['/images/photo-8204396.jpg', 'Smiling front desk specialist with a headset at her computer'],
};
const FALLBACK_IMAGE: [string, string] = ['/images/photo-6914022.jpg', 'Office staff reviewing a report together at a desk'];
const escAttr = (t: string) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const blogCards = BLOG_POSTS.slice(0, 2)
  .map((post) => {
    const [src, alt] = post.image ? [post.image, post.imageAlt || post.title] : BLOG_IMAGES[post.slug] || FALLBACK_IMAGE;
    return `<a href="/blog/${post.slug}" style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 18px; overflow: hidden; display: flex; flex-direction: column; color: #0F172A">
          <img src="${escAttr(src)}" alt="${escAttr(alt)}" style="width: 100%; aspect-ratio: 16 / 7; background: #DCE6F5; object-fit: cover; display: block">
          <div style="padding: 24px; display: flex; flex-direction: column; gap: 10px"><span style="font-size: 13px; color: #475569">${formatDate(post.date)} · ${post.readMinutes} min read</span><h3 style="margin: 0; font-size: 21px; font-weight: 700; line-height: 1.3">${escAttr(post.title)}</h3><span style="font-weight: 700; color: #1D4ED8; font-size: 15px">Read article →</span></div>
        </a>`;
  })
  .join('\n        ');
const homeHtml = home.replace('<!--BLOG_CARDS-->', blogCards);

export const HomePage = () => <Html html={homeHtml} />;
export const OralSurgeryPage = () => <Html html={svcOralSurgery} />;
export const DsoPage = () => <Html html={svcDso} />;
export const PricingPage = () => <Html html={pricingHtml} />;
export const ServicesPage = () => <Html html={services} />;
export const AboutPage = () => <Html html={about} />;
export const BillingPage = () => <Html html={svcBilling} />;
export const PostingPage = () => <Html html={svcPosting} />;
export const MerchantPage = () => <Html html={svcMerchant} />;
export const PrivacyPage = () => <Html html={privacy} />;
export const TermsPage = () => <Html html={terms} />;
export const AccessibilityPage = () => <Html html={accessibility} />;
export { default as CookieSettingsPage } from './CookieSettings';

const val = (fd: FormData, k: string) => String(fd.get(k) ?? '').trim();

// Spam trap: a hidden field people never see or fill in. Bots that fill every
// field get a normal-looking "thank you" but nothing is sent.
const useHoneypot = () =>
  useEffect(() => {
    document.querySelectorAll<HTMLFormElement>('main form').forEach((form) => {
      if (form.querySelector('input[name="website_url"]')) return;
      const wrap = document.createElement('div');
      wrap.setAttribute('aria-hidden', 'true');
      wrap.style.cssText = 'position:absolute;left:-10000px;width:1px;height:1px;overflow:hidden';
      wrap.innerHTML = '<label>Leave this field empty<input type="text" name="website_url" tabindex="-1" autocomplete="off"></label>';
      form.appendChild(wrap);
      form.dataset.openedAt = String(Date.now());
    });
  }, []);

const looksLikeSpam = (form: HTMLFormElement) => {
  const trap = form.querySelector<HTMLInputElement>('input[name="website_url"]');
  const openedAt = Number(form.dataset.openedAt || 0);
  return Boolean(trap?.value) || (openedAt > 0 && Date.now() - openedAt < 3000);
};

async function send(form: HTMLFormElement, url: string, body: Record<string, string>, formName: string) {
  if (looksLikeSpam(form)) {
    toast.success('Thank you! Your message was sent. We will be in touch soon.');
    form.reset();
    return;
  }
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  if (button) button.disabled = true;
  try {
    const res = await axios.post(url, body);
    if (res.data?.success) {
      trackLead(formName);
      gaLead(formName);
      toast.success('Thank you! Your message was sent. We will be in touch soon.');
      form.reset();
    } else {
      toast.error(FALLBACK);
    }
  } catch (error) {
    const msg = axios.isAxiosError(error) ? error.response?.data?.message : undefined;
    toast.error(msg || FALLBACK);
  } finally {
    if (button) button.disabled = false;
  }
}

export const ContactPage = () => {
  useHoneypot();
  const onSubmit = (e: React.FormEvent<HTMLElement>) => {
    const form = e.target as HTMLFormElement;
    if (form.tagName !== 'FORM') return;
    e.preventDefault();
    const fd = new FormData(form);
    const services = fd.getAll('svc').map(String);
    const details = [
      val(fd, 'practice') && `Practice: ${val(fd, 'practice')}`,
      val(fd, 'type') && `Practice type: ${val(fd, 'type')}`,
      services.length ? `Services of interest: ${services.join(', ')}` : '',
      `Text message consent: ${fd.get('smsConsent') ? 'Yes' : 'No'}`,
    ].filter(Boolean);
    send(form, `${API}/api/contact/message`, {
      firstName: val(fd, 'firstName'),
      lastName: val(fd, 'lastName'),
      email: val(fd, 'email'),
      telephone: val(fd, 'phone'),
      message: `${val(fd, 'message')}\n\n${details.join('\n')}`,
    }, 'Contact form');
  };
  return <Html html={contact} onSubmit={onSubmit} />;
};

export const ReferPage = () => {
  useHoneypot();
  const onSubmit = (e: React.FormEvent<HTMLElement>) => {
    const form = e.target as HTMLFormElement;
    if (form.tagName !== 'FORM') return;
    e.preventDefault();
    const fd = new FormData(form);
    const keys = ['yourName', 'yourEmail', 'yourPhone', 'practiceName', 'contactPersonName', 'theirEmail', 'theirPhone', 'notes'];
    send(form, `${API}/api/referral/message`, Object.fromEntries(keys.map((k) => [k, val(fd, k)])), 'Referral form');
  };
  return <Html html={refer} onSubmit={onSubmit} />;
};

const FORMS: Record<string, [string, string, [string, string][]]> = {
  gd: ['General', 'General Dentistry long form', [
    ['Exam (D0120/D0150)', ''], ['FMX or Pano (D0210/D0330)', 'Shared frequency?'], ['Bitewings (D0270–D0274)', ''], ['Prophy (D1110/D1120)', ''], ['Fluoride (D1206/D1208)', 'Age limit?'], ['SRP (D4341/D4342)', 'Quads per visit?'], ['Posterior composites', 'Downgrade?'], ['Single crown (D2740/D2750)', ''], ['Implant (D6010)', 'Missing tooth clause?']]],
  pedo: ['Pediatric', 'Pediatric long form', [
    ['Periodic exam (D0120)', 'Shares with D0140?'], ['Comp exam under 3 (D0145)', ''], ['Bitewings (D0270/D0272/D0274)', ''], ['Prophy (D1110/D1120)', ''], ['Fluoride (D1206)', 'Age limit?'], ['Sealant (D1351)', 'Age limit?'], ['SDF (D1354)', ''], ['Space maintainer (D1510/D1516)', ''], ['Porcelain crown (D2929)', 'Downgrade to D2930?']]],
  os: ['Oral Surgery', 'Oral Surgery long form', [
    ['Limited exam (D0140)', ''], ['Consultation (D9310)', ''], ['FMX or Pano (D0210/D0330)', 'Shared frequency?'], ['Cone beam (D0367)', ''], ['Extraction (D7140/D7210)', ''], ['Impactions (D7220–D7241)', ''], ['Alveoloplasty (D7311)', ''], ['Exposure (D7280)', ''], ['Apicoectomy (D3410–D3425)', '']]],
  perio: ['Perio', 'Periodontics long form', [
    ['Comp perio exam (D0180)', ''], ['FMX (D0210)', ''], ['Full mouth debridement (D4355)', ''], ['SRP (D4341/D4342)', ''], ['Perio maintenance (D4910)', 'Alternates with prophy?'], ['Gingivectomy (D4211)', ''], ['Osseous surgery (D4260/D4261)', ''], ['Bone graft (D4263)', ''], ['Implant (D6010)', '']]],
  ortho: ['Ortho', 'Orthodontics long form', [
    ['Comprehensive orthodontics', 'Lifetime maximum?'], ['Limited orthodontics', ''], ['Phase I / Phase II treatment', ''], ['Clear aligners', ''], ['Retainers / replacement', ''], ['Adult orthodontics', 'Age limit?'], ['Payment schedule', 'Lump sum or monthly?'], ['Coverage if employer changes', ''], ['Coverage if plan terminates', '']]],
};

export const VerificationPage = () => {
  const [tab, setTab] = useState('gd');
  const [, title, rows] = FORMS[tab];
  const tabStyle = (on: boolean): React.CSSProperties => ({
    fontFamily: 'inherit', fontSize: 15, fontWeight: 700, padding: '11px 18px', borderRadius: 999, cursor: 'pointer',
    background: on ? '#0B1F3A' : '#FFFFFF', color: on ? '#FFFFFF' : '#0B1F3A', border: `1px solid ${on ? '#0B1F3A' : '#CBD5E1'}`,
  });
  return (
    <>
      <Html html={ver0} />
      <section>
        <div className="wrap" style={{ paddingTop: 48, paddingBottom: 88, display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <h2 style={{ margin: 0, fontSize: 30, fontWeight: 800, letterSpacing: '-0.02em', color: '#0B1F3A' }}>Forms built for your specialty</h2>
              <p style={{ margin: 0, fontSize: 16, color: '#475569' }}>A preview of the frequencies section of our long form. Choose a specialty:</p>
            </div>
            <div role="tablist" aria-label="Specialty" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {Object.entries(FORMS).map(([id, [label]]) => (
                <button key={id} type="button" role="tab" aria-selected={id === tab} onClick={() => setTab(id)} style={tabStyle(id === tab)}>
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div style={{ border: '1px solid #CBD5E1', borderRadius: 16, overflow: 'hidden' }}>
            <div style={{ background: '#0B1F3A', color: '#FFFFFF', padding: '14px 20px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, fontSize: 14 }}>
              <span style={{ fontWeight: 700 }}>{title} · Frequencies &amp; Limitations</span>
              <span style={{ color: '#CBD5E1' }}>Blank template, no patient data</span>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 15, minWidth: 640 }}>
                <thead>
                  <tr style={{ background: '#F1F5F9', textAlign: 'left' }}>
                    <th scope="col" style={{ padding: '12px 20px', fontWeight: 700 }}>Procedure (CDT)</th>
                    <th scope="col" style={{ padding: '12px 16px', fontWeight: 700, width: 90 }}>%</th>
                    <th scope="col" style={{ padding: '12px 16px', fontWeight: 700, width: 140 }}>Frequency</th>
                    <th scope="col" style={{ padding: '12px 20px', fontWeight: 700 }}>Remarks</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(([name, note]) => (
                    <tr key={name} style={{ borderTop: '1px solid #E2E8F0' }}>
                      <td style={{ padding: '12px 20px' }}>{name}</td>
                      <td style={{ padding: '12px 16px', color: '#94A3B8' }}>__</td>
                      <td style={{ padding: '12px 16px', color: '#94A3B8' }}>__</td>
                      <td style={{ padding: '12px 20px', color: '#475569' }}>{note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
      <Html html={ver2} />
    </>
  );
};
