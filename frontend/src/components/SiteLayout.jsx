import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/why-choose-us', label: 'Why choose me' },
  { to: '/contact', label: 'Contact' },
];

export default function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>Manufacturing insight. Practical improvement.</span>
          <span className="topbar-experience">30 years of industry experience</span>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <Link className="brand" to="/" onClick={closeMenu} aria-label="Manufacturing Excellence Advisory home">
            <span className="brand-mark" aria-hidden="true">M</span>
            <span className="brand-copy">
              <strong>MANUFACTURING</strong>
              <small>EXCELLENCE ADVISORY</small>
            </span>
          </Link>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={closeMenu}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
            <Link className="button button-small nav-cta" to="/contact" onClick={closeMenu}>
              Book a consultation <span aria-hidden="true">↗</span>
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container footer-top">
          <div className="footer-brand-block">
            <Link className="brand brand-light" to="/">
              <span className="brand-mark" aria-hidden="true">M</span>
              <span className="brand-copy">
                <strong>MANUFACTURING</strong>
                <small>EXCELLENCE ADVISORY</small>
              </span>
            </Link>
            <p>Practical guidance for better processes, higher productivity and consistent quality.</p>
          </div>
          <div className="footer-links">
            <h3>Explore</h3>
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/why-choose-us">Why choose me</Link>
          </div>
          <div className="footer-links">
            <h3>Get in touch</h3>
            <Link to="/contact">Book a consultation</Link>
            <span>bickyrai6@gmail.com</span>
            <span>+91 9870108461</span>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Manufacturing Excellence Advisory. All rights reserved.</span>
          <span>Better processes. Higher productivity. Consistent quality.</span>
        </div>
      </footer>
    </>
  );
}
