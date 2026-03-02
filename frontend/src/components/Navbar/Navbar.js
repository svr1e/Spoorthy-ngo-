import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sprout, ChevronDown } from 'lucide-react';
import './Navbar.css';

const links = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about', sub: [{ label: 'Our Story', href: '/about' }, { label: 'Committee', href: '/committee' }] },
  { label: 'Activities', href: '/activities' },
  { label: 'Projects', href: '/projects' },
  { label: 'Gallery', href: '/gallery', sub: [{ label: 'Photo Gallery', href: '/gallery' }, { label: 'Paper Media', href: '/media' }] },
  { label: 'Reports', href: '/reports', sub: [{ label: 'Project Reports', href: '/reports' }, { label: 'Official Disclosures', href: '/disclosures' }] },
  { label: 'Donors', href: '/donors' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => { setOpen(false); }, [location]);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner container">
        <Link to="/" className="nav-logo">
          <img src="/logo.png" alt="Spoorthy NGO Logo" style={{ height: 40 }} />
          <div>
            <div className="logo-name">Spoorthy</div>
            <div className="logo-sub">NGO</div>
          </div>
        </Link>

        <button className="hamburger" onClick={() => setOpen(!open)} aria-label="Menu">
          <span className={open ? 'open' : ''} />
          <span className={open ? 'open' : ''} />
          <span className={open ? 'open' : ''} />
        </button>

        <ul className={`nav-links ${open ? 'mobile-open' : ''}`}>
          {links.map((link) => (
            <li key={link.href} className={link.sub ? 'has-dropdown' : ''}>
              <Link to={link.href} className={location.pathname === link.href ? 'active' : ''}>
                {link.label} {link.sub && <ChevronDown size={14} className="arrow-icon" />}
              </Link>
              {link.sub && (
                <ul className="dropdown">
                  {link.sub.map(s => <li key={s.href}><Link to={s.href}>{s.label}</Link></li>)}
                </ul>
              )}
            </li>
          ))}
          <li><Link to="/volunteer" className="nav-btn-outline">Volunteer</Link></li>
          <li><Link to="/donate" className="nav-btn-primary">Donate Now</Link></li>
        </ul>
      </div>
    </nav>
  );
}
