import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, MapPin, Phone, Mail } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top container">
        <div className="footer-brand">
          <div className="footer-logo" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <img src="/logo.png" alt="Spoorthy NGO Logo" style={{ height: 40 }} /> Spoorthy NGO
          </div>
          <p>Empowering communities through education, healthcare, and sustainable development across India.</p>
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
            <li><Link to="/committee">Committee</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Support</h4>
          <ul>
            <li><Link to="/donate">Donate Now</Link></li>
            <li><Link to="/volunteer">Volunteer</Link></li>
            <li><Link to="/donors">Donor Wall</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/media">Paper Media</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Transparency</h4>
          <ul>
            <li><Link to="/reports">Project Reports</Link></li>
            <li><Link to="/disclosures">Official Releases</Link></li>
          </ul>
          <h4 style={{marginTop:20}}>Contact</h4>
          <ul className="contact-info">
            <li style={{ display: 'flex', alignItems: 'center', gap: 10 }}><MapPin size={16} /> Uppal, Hyderabad, TS</li>
            <li style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Phone size={16} /> +91 98765 43210</li>
            <li style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Mail size={16} /> contact@spoorthyngo.org</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>© {new Date().getFullYear()} Spoorthy NGO. Registered under Societies Registration Act. All rights reserved.</p>
          <p>Reg. No: AP/2015/0234 | 80G: AABCS1234D</p>
        </div>
      </div>
    </footer>
  );
}
