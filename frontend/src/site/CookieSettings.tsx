import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getConsent, hasGPC, saveConsent } from './consent';

const card = {
  border: '1px solid #E2E8F0', borderRadius: 16, padding: '22px 24px', display: 'flex', justifyContent: 'space-between', gap: 20, alignItems: 'center',
} as const;
const h2 = { margin: '0 0 6px', fontSize: 18, fontWeight: 700 } as const;
const desc = { margin: 0, fontSize: 15, lineHeight: 1.6, color: '#475569' } as const;

const Switch = ({ label, on, onToggle }: { label: string; on: boolean; onToggle: () => void }) => (
  <button
    type="button"
    role="switch"
    aria-checked={on}
    aria-label={label}
    onClick={onToggle}
    style={{
      flexShrink: 0, width: 56, height: 32, borderRadius: 999, border: 0, padding: 3, cursor: 'pointer', display: 'flex',
      background: on ? '#2563EB' : '#94A3B8', justifyContent: on ? 'flex-end' : 'flex-start',
    }}
  >
    <span style={{ width: 26, height: 26, borderRadius: '50%', background: '#FFFFFF', display: 'block' }} />
  </button>
);

const CookieSettingsPage = () => {
  const initial = getConsent();
  const [analytics, setAnalytics] = useState(initial.analytics);
  const [ads, setAds] = useState(initial.ads);
  const [status, setStatus] = useState('');
  const gpc = hasGPC();

  const save = (a: boolean, d: boolean) => {
    setAnalytics(a && !gpc);
    setAds(d && !gpc);
    saveConsent(a, d);
    setStatus('Your choices have been saved.');
  };

  return (
    <div style={{ maxWidth: 820, margin: '0 auto', padding: '40px 24px 64px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 20 }}>
      <nav aria-label="Breadcrumb" style={{ fontSize: 14, color: '#475569' }}>
        <Link to="/">Home</Link> › <span aria-current="page" style={{ color: '#0F172A', fontWeight: 600 }}>Cookie Settings</span>
      </nav>
      <h1 style={{ margin: 0, fontSize: 42, fontWeight: 800, letterSpacing: '-0.02em', color: '#0B1F3A' }}>Cookie settings</h1>
      <p style={{ margin: 0, fontSize: 17, lineHeight: 1.7 }}>
        Choose which cookies Claim IQ can use. You can change this anytime from the "Cookie Settings" link in the footer. Learn more in
        our <Link to="/privacy-policy">Privacy Policy</Link>.
      </p>
      {gpc && (
        <p style={{ margin: 0, background: '#EEF4FF', border: '1px solid #BFDBFE', borderRadius: 10, padding: '12px 16px', fontSize: 15 }}>
          Your browser sends a Global Privacy Control signal, so analytics and advertising cookies stay off.
        </p>
      )}
      <div style={card}>
        <div><h2 style={h2}>Essential</h2><p style={desc}>Needed for the site to work, like remembering this choice. Always on.</p></div>
        <span style={{ fontSize: 14, fontWeight: 700, color: '#15803D', whiteSpace: 'nowrap' }}>Always on</span>
      </div>
      <div style={card}>
        <div><h2 style={h2}>Analytics</h2><p style={desc}>Google Analytics helps us see which pages are useful. Off unless you turn it on.</p></div>
        <Switch label="Analytics" on={analytics} onToggle={() => { setAnalytics(!analytics); setStatus(''); }} />
      </div>
      <div style={card}>
        <div><h2 style={h2}>Advertising</h2><p style={desc}>The Meta Pixel measures our Facebook ads. Off unless you turn it on.</p></div>
        <Switch label="Advertising" on={ads} onToggle={() => { setAds(!ads); setStatus(''); }} />
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
        <button type="button" onClick={() => save(analytics, ads)} style={{ fontFamily: 'inherit', fontWeight: 700, fontSize: 15, background: '#2563EB', color: '#FFFFFF', border: 0, padding: '14px 22px', borderRadius: 10, cursor: 'pointer' }}>
          Save choices
        </button>
        <button type="button" onClick={() => save(false, false)} style={{ fontFamily: 'inherit', fontWeight: 700, fontSize: 15, background: '#FFFFFF', color: '#0B1F3A', border: '1px solid #94A3B8', padding: '13px 21px', borderRadius: 10, cursor: 'pointer' }}>
          Reject all
        </button>
        <span role="status" style={{ fontSize: 15, color: '#15803D', fontWeight: 600 }}>{status}</span>
      </div>
    </div>
  );
};

export default CookieSettingsPage;
