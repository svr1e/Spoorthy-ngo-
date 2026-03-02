import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { Heart, HandHelping, Sprout, BookOpen, Hospital, Leaf, MapPin, IndianRupee, Folder } from 'lucide-react';
import API from '../utils/api';
import './Home.css';

const CategoryIcon = ({ category, size = 48 }) => {
  if (category === 'Education') return <BookOpen size={size} />;
  if (category === 'Healthcare') return <Hospital size={size} />;
  return <Leaf size={size} />;
};

function HeroSlider({ slides }) {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    if (slides.length < 2) return;
    const t = setInterval(() => setCurrent(c => (c + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [slides.length]);

  const colors = ['#1a4a30', '#1a3a5a', '#3a1a5a', '#5a3a1a'];
  const slide = slides[current] || {};

  return (
    <section className="hero" style={{ background: colors[current % colors.length] }}>
      {slide.image && (
        <img 
          src={slide.image && slide.image.startsWith('http') ? slide.image : `http://localhost:5002${slide.image}`} 
          alt={slide.title} 
          className="hero-bg" 
          style={{ objectFit: 'cover', width: '100%', height: '100%' }}
        />
      )}
      {!slide.image && (
        <div className="hero-bg hero-pattern" />
      )}
      <div className="hero-overlay" />
      <div className="container hero-content">
        <div className="hero-tag fade-up" style={{ animationDelay: '0.1s' }}>Together We Make a Difference</div>
        <h1 className="hero-title fade-up" style={{ animationDelay: '0.2s' }}>
          {typeof slide.title === 'string' ? slide.title : 'Empowering Communities,'}
          <br /><span className="hero-accent">{typeof slide.subtitle === 'string' ? slide.subtitle : 'Transforming Lives'}</span>
        </h1>
        {typeof slide.subtitle === 'string' && slide.subtitle !== '' && <p className="hero-subtitle fade-up" style={{ animationDelay: '0.3s' }}>{slide.subtitle}</p>}
        <div className="hero-actions fade-up" style={{ animationDelay: '0.4s' }}>
          <Link to="/donate" className="btn btn-white"><Heart size={18} fill="currentColor" /> Donate Now</Link>
          <Link to="/volunteer" className="btn btn-outline-white"><HandHelping size={18} /> Become a Volunteer</Link>
        </div>
      </div>
      {slides.length > 1 && (
        <div className="hero-dots">
          {slides.map((_, i) => (
            <button key={i} className={`dot ${i === current ? 'active' : ''}`} onClick={() => setCurrent(i)} />
          ))}
        </div>
      )}
    </section>
  );
}

function StatCard({ value, label, prefix, suffix }) {
  const { ref, inView } = useInView({ triggerOnce: true });
  return (
    <div className="stat-card" ref={ref}>
      <div className="stat-value">
        {prefix}{inView ? <CountUp end={value} duration={2.5} separator="," /> : 0}{suffix}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function Home() {
  const [slides, setSlides] = useState([]);
  const [projects, setProjects] = useState([]);
  const [settings, setSettings] = useState({});

  useEffect(() => {
    API.get('/slider').then(r => setSlides(Array.isArray(r.data) ? r.data : [])).catch(() => setSlides([{ title: 'Empowering Communities', subtitle: 'Together we build a better tomorrow' }]));
    API.get('/projects?featured=true').then(r => {
      const data = Array.isArray(r.data) ? r.data : [];
      setProjects(data.slice(0, 3));
    }).catch(() => {});
    API.get('/settings').then(r => setSettings(r.data || {})).catch(() => {});
  }, []);

  return (
    <div className="home">
      <HeroSlider slides={slides} />

      {/* About Preview */}
      <section className="page-section about-preview">
        <div className="container about-grid">
          <div className="about-visual">
            <div className="about-img-placeholder">
              <div className="about-badge">Est. 2015</div>
              <div className="about-img-content"><Sprout size={48} /></div>
            </div>
          </div>
          <div className="about-text">
            <span className="tag">Who We Are</span>
            <h2 className="section-title">A Decade of <em>Meaningful Change</em></h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 16, lineHeight: 1.8 }}>
              Spoorthy NGO is a registered charitable organization committed to uplifting marginalized communities through education, healthcare, livelihood, and environmental sustainability.
            </p>
            <p style={{ color: 'var(--text-muted)', marginBottom: 28, lineHeight: 1.8 }}>
              Since 2015, we have touched over 50,000 lives across Karnataka, working in close partnership with communities, government bodies, and global supporters.
            </p>
            <div className="about-highlights">
              {['80G Tax Exemption', 'FCRA Registered', 'ISO Certified'].map(h => (
                <span key={h} className="highlight-pill">✓ {h}</span>
              ))}
            </div>
            <Link to="/about" className="btn btn-primary" style={{ marginTop: 28 }}>Learn More →</Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <StatCard value={50} label="Projects Completed" suffix="+" />
            <StatCard value={500} label="Active Volunteers" suffix="+" />
            <StatCard value={50000} label="Lives Impacted" suffix="+" />
            <StatCard value={1} label="Crore Funds Raised" prefix="₹" suffix="+" />
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="page-section">
        <div className="container">
          <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <span className="tag">What We Do</span>
              <h2 className="section-title">Featured Projects</h2>
            </div>
            <Link to="/projects" className="btn btn-outline">View All Projects</Link>
          </div>
          <div className="grid-3">
            {projects.length > 0 ? projects.map(p => (
              <div key={p.id} className="project-card card">
                <div className="project-img-placeholder">
                  <span className="project-category-icon"><CategoryIcon category={p.category} /></span>
                </div>
                <div className="project-body">
                  <span className={`badge ${p.status === 'ongoing' ? 'badge-green' : 'badge-blue'}`}>{String(p.status || '')}</span>
                  <h3>{String(p.title || '')}</h3>
                  <p>{String(p.objective || '').substring(0, 100)}...</p>
                  <div className="project-meta">
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={14} /> {String(p.location || '')}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><IndianRupee size={14} /> {String(p.budget || '')}</span>
                  </div>
                  <Link to={`/projects/${p.id}`} className="btn btn-primary" style={{ marginTop: 16, padding: '9px 20px', fontSize: 14 }}>View Details</Link>
                </div>
              </div>
            )) : [1,2,3].map(i => (
              <div key={i} className="project-card card">
                <div className="project-img-placeholder">
                  <span className="project-category-icon">
                    {[<BookOpen size={48} />, <Hospital size={48} />, <Leaf size={48} />][i-1]}
                  </span>
                </div>
                <div className="project-body">
                  <span className="badge badge-green">ongoing</span>
                  <h3>{['Digital Literacy', 'Clean Water', 'Women Empowerment'][i-1]}</h3>
                  <p>Transforming lives through focused community programs and partnerships.</p>
                  <Link to="/projects" className="btn btn-primary" style={{ marginTop: 16, padding: '9px 20px', fontSize: 14 }}>View Details</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="container">
          <h2>Every Contribution Matters</h2>
          <p>Your support enables us to reach more communities and create lasting change.</p>
          <div className="cta-actions">
            <Link to="/donate" className="btn btn-white"><Heart size={18} fill="currentColor" /> Donate Now</Link>
            <Link to="/reports" className="btn btn-outline-white"><Folder size={18} /> View Reports</Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="page-section">
        <div className="container">
          <div className="section-header" style={{ textAlign: 'center' }}>
            <span className="tag">Voices of Impact</span>
            <h2 className="section-title">What People Say</h2>
          </div>
          <div className="grid-3">
            {[
              { name: 'Kavitha R.', role: 'Beneficiary', text: 'The scholarship from Spoorthy changed my life. I am now a software engineer thanks to their support.' },
              { name: 'Dr. Mohan K.', role: 'Medical Volunteer', text: 'Volunteering with Spoorthy is deeply fulfilling. Their team is dedicated and the impact is real.' },
              { name: 'Anjali S.', role: 'Donor', text: 'Transparent reporting and real impact. I trust Spoorthy completely with my donations.' },
            ].map((t, i) => (
              <div key={i} className="testimonial-card card">
                <div className="testimonial-quote">"</div>
                <p>{t.text}</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{t.name[0]}</div>
                  <div><strong>{t.name}</strong><br /><small>{t.role}</small></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
