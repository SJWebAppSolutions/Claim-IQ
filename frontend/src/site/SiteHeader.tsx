import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo';

const SERVICES = [
  { to: '/services/insurance-verification', label: 'Insurance Verification' },
  { to: '/services/dental-insurance-billing', label: 'Dental Insurance Billing' },
  { to: '/services/claims-posting', label: 'Claims Posting' },
  { to: '/services/merchant-processing', label: 'Merchant Processing' },
  { to: '/services/oral-surgery-billing', label: 'Oral Surgery Billing' },
  { to: '/services/dso-group-practices', label: 'DSO & Group Practices' },
];

const LINKS_AFTER = [
  { to: '/pricing', label: 'Pricing' },
  { to: '/blog', label: 'Blog' },
  { to: '/refer-practice', label: 'Refer a Practice' },
  { to: '/contact-us', label: 'Contact' },
];

// Open the list on hover only with a mouse on wide screens; phones use the arrow button.
const canHover = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (min-width: 1081px)').matches;

const SiteHeader = () => {
  const [open, setOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);
  const { pathname } = useLocation();
  const svcRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
    setSvcOpen(false);
  }, [pathname]);

  // Close the Services list when clicking elsewhere or pressing Escape.
  useEffect(() => {
    if (!svcOpen) return;
    const onDown = (e: MouseEvent) => {
      if (svcRef.current && !svcRef.current.contains(e.target as Node)) setSvcOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSvcOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [svcOpen]);

  const navClass = ({ isActive }: { isActive: boolean }) => (isActive ? 'is-active' : undefined);
  const svcActive = pathname.startsWith('/services');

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
            <NavLink to="/" end className={navClass}>Home</NavLink>
            <NavLink to="/about-us" className={navClass}>About</NavLink>
            <div
              ref={svcRef}
              className={`ciq-dd${svcOpen ? ' is-open' : ''}`}
              onMouseEnter={() => canHover() && setSvcOpen(true)}
              onMouseLeave={() => canHover() && setSvcOpen(false)}
            >
              <div className="ciq-dd-top">
                <NavLink to="/services" end className={() => (svcActive ? 'is-active' : undefined)}>Services</NavLink>
                <button
                  type="button"
                  className="ciq-dd-btn"
                  aria-expanded={svcOpen}
                  aria-controls="ciq-svc-menu"
                  onClick={() => setSvcOpen((v) => !v)}
                >
                  <span className="ciq-sr">{svcOpen ? 'Hide services' : 'Show services'}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
                </button>
              </div>
              <ul id="ciq-svc-menu" className="ciq-dd-menu">
                <li><NavLink to="/services" end className={navClass}>All services</NavLink></li>
                {SERVICES.map((l) => (
                  <li key={l.to}><NavLink to={l.to} className={navClass}>{l.label}</NavLink></li>
                ))}
              </ul>
            </div>
            {LINKS_AFTER.map((l) => (
              <NavLink key={l.to} to={l.to} className={navClass}>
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
