import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import './Navbar.css';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about', children: [
    { label: 'About Us', path: '/about' },
    { label: 'Committee', path: '/committee' },
  ]},
  { label: 'Projects', path: '/projects' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Reports', path: '/reports', children: [
    { label: 'Project Reports', path: '/reports' },
    { label: 'Official Releases', path: '/disclosures' },
    { label: 'Paper Media', path: '/media' },
  ]},
  { label: 'Donors', path: '/donors' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner container">
        <Link to="/" className="nav-logo">
          <img src="/logo.png" alt="Spoorthy NGO Logo" style={{ height: 40 }} />
          <span className="logo-text">Spoorthy <em>NGO</em></span>
        </Link>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navLinks.map(link => (
            <li key={link.path} className={link.children ? 'has-dropdown' : ''}>
              <Link to={link.path} className={location.pathname === link.path ? 'active' : ''}>
                {link.label} {link.children && <ChevronDown size={14} className="arrow-icon" />}
              </Link>
              {link.children && (
                <ul className="dropdown">
                  {link.children.map(c => (
                    <li key={c.path}><Link to={c.path}>{c.label}</Link></li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <Link to="/donate" className="btn btn-primary">Donate Now</Link>
          <Link to="/volunteer" className="btn btn-secondary" style={{marginLeft:10}}>Volunteer</Link>
        </div>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}
