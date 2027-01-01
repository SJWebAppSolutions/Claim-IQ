import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo';

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/services', label: 'Services' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/about-us', label: 'About' },
  { to: '/blog', label: 'Blog' },
  { to: '/refer-practice', label: 'Refer a Practice' },
  { to: '/contact-us', label: 'Contact' },
];

const SiteHeader = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="ciq-header">
      <a href="#main" className="ciq-skip">Skip to main content</a>
      <div className="ciq-header-inner">
        <Link to="/" aria-label="Claim IQ, dental billing and RCM, home" className="ciq-logo-link">
          <Logo />
        </Link>
        <button
          type="button"
          className="ciq-menu-btn"
          aria-expanded={open}
          aria-controls="ciq-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="ciq-sr">{open ? 'Close menu' : 'Open menu'}</span>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#0B1F3A" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
        <div id="ciq-nav" className={`ciq-nav-wrap${open ? ' is-open' : ''}`}>
          <nav aria-label="Main" className="ciq-nav">
            {LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => (isActive ? 'is-active' : undefined)}>
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div className="ciq-header-cta">
            <a href="tel:+19432947296" className="ciq-phone">943-294-7296</a>
            <Link to="/contact-us" className="ciq-btn">Free consultation</Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default SiteHeader;
