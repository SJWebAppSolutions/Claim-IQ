// Claim IQ "Combo 1" logo: tooth mark with rising bars, wordmark and swoosh.
const Logo = () => (
  <span style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#0B1F3A' }}>
    <svg width="44" height="44" viewBox="0 0 48 48" aria-hidden="true">
      <path
        d="M14 5c-5.5 0-9 4.2-9 10.4 0 6.2 2.3 9.4 3.3 14.4 1.1 6 2.2 13.2 6.4 13.2 3.3 0 3.6-6.4 4.5-10.4.7-3.1 1.9-5.1 4.8-5.1s4.1 2 4.8 5.1c.9 4 1.2 10.4 4.5 10.4 4.2 0 5.3-7.2 6.4-13.2 1-5 3.3-8.2 3.3-14.4C43 9.2 39.5 5 34 5c-4.1 0-6.3 2.2-10 2.2S18.1 5 14 5z"
        fill="none"
        stroke="#2563EB"
        strokeWidth="3"
      />
      <rect x="16" y="18" width="4" height="7" rx="1" fill="#0B1F3A" />
      <rect x="22" y="14.5" width="4" height="10.5" rx="1" fill="#0B1F3A" />
      <rect x="28" y="11" width="4" height="14" rx="1" fill="#F5B83D" />
    </svg>
    <span style={{ display: 'flex', flexDirection: 'column' }}>
      <span style={{ fontSize: 24, lineHeight: 1.05, fontWeight: 800, letterSpacing: '-0.03em' }}>
        Claim <span style={{ color: '#2563EB' }}>IQ</span>
      </span>
      <svg width="104" height="12" viewBox="0 0 150 20" aria-hidden="true">
        <path d="M4 6c30 14 90 14 132 -2" fill="none" stroke="#F5B83D" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M128 1.5l9 2.5-4 8.5" fill="none" stroke="#F5B83D" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span style={{ fontSize: 8.5, fontWeight: 700, letterSpacing: '0.2em', color: '#475569' }}>DENTAL BILLING &amp; RCM</span>
    </span>
  </span>
);

export default Logo;
