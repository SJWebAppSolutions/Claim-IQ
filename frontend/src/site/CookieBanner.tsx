import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getConsent, onConsentChange, saveConsent } from './consent';

const btn = { fontFamily: 'inherit', fontWeight: 700, fontSize: 15, borderRadius: 10, cursor: 'pointer' } as const;

const CookieBanner = () => {
  const [show, setShow] = useState(() => typeof window !== 'undefined' && !getConsent().decided);
  const { pathname } = useLocation();

  useEffect(() => onConsentChange(() => setShow(!getConsent().decided)), []);

  if (!show || pathname === '/cookie-settings') return null;

  return (
    <div
      role="region"
      aria-label="Cookie notice"
      style={{
        position: 'fixed', left: 16, right: 16, bottom: 96, zIndex: 1000, maxWidth: 1200, margin: '0 auto',
        background: '#FFFFFF', border: '1px solid #CBD5E1', borderRadius: 18, boxShadow: '0 12px 40px rgba(11, 31, 58, 0.15)',
        padding: '20px 24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16,
      }}
    >
      <p style={{ margin: 0, flex: '1 1 480px', fontSize: 15, lineHeight: 1.6 }}>
        We use essential cookies to run this site. With your OK, we'd also like to use analytics and advertising cookies to
        understand visits and measure our ads. <Link to="/privacy-policy">Privacy Policy</Link>
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
        <Link to="/cookie-settings" style={{ fontWeight: 700, fontSize: 15, padding: '13px 16px' }}>Customize</Link>
        <button type="button" onClick={() => saveConsent(false, false)} style={{ ...btn, background: '#FFFFFF', color: '#0B1F3A', border: '1px solid #94A3B8', padding: '12px 20px' }}>
          Reject all
        </button>
        <button type="button" onClick={() => saveConsent(true, true)} style={{ ...btn, background: '#2563EB', color: '#FFFFFF', border: 0, padding: '13px 21px' }}>
          Accept all
        </button>
      </div>
    </div>
  );
};

export default CookieBanner;
