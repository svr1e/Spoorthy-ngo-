import React from 'react';
import { Link } from 'react-router-dom';
import { Sprout, Facebook, Twitter, Instagram, Youtube, MapPin, Phone, Mail } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <img src="/logo.png" alt="Spoorthy NGO Logo" style={{ height: 48 }} />
              <div>
                <div className="f-name">Spoorthy</div>
                <div className="f-sub">NGO</div>
              </div>
            </div>
            <p>Empowering communities through education, healthcare, and sustainable development since 2015.</p>
            <div className="social-links">
              <a href="#" aria-label="Facebook"><Facebook size={18} /></a>
              <a href="#" aria-label="Twitter"><Twitter size={18} /></a>
              <a href="#" aria-label="Instagram"><Instagram size={18} /></a>
              <a href="#" aria-label="YouTube"><Youtube size={18} /></a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/projects">Projects</Link></li>
              <li><Link to="/activities">Activities</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Get Involved</h4>
            <ul>
              <li><Link to="/donate">Donate Now</Link></li>
              <li><Link to="/volunteer">Become a Volunteer</Link></li>
              <li><Link to="/donors">Donor Wall</Link></li>
              <li><Link to="/reports">Reports</Link></li>
              <li><Link to="/disclosures">Disclosures</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul className="contact-list">
              <li style={{ display: 'flex', alignItems: 'center', gap: 10 }}><MapPin size={16} /> 123, Charity Lane, Bengaluru, Karnataka - 560001</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Phone size={16} /> +91 98765 43210</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Mail size={16} /> info@spoorthy.org</li>
            </ul>
            <div className="reg-info">
              <small>Reg. No: NGO/2015/KA/001234</small><br/>
              <small>80G Certified | FCRA Approved</small>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Spoorthy NGO. All rights reserved.</p>
          <p>Donations are tax exempt under Section 80G of Income Tax Act.</p>
        </div>
      </div>
    </footer>
  );
}
