import React from 'react';
import { BookOpen, Hospital, Briefcase, Sprout, Users, Search, Folder, Scroll } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div>
      <PageHeader tag="Our Story" title="About Spoorthy NGO" subtitle="Dedicated to transforming lives through compassion, transparency, and action." />

      <section className="page-section" style={{ background: 'white' }}>
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div>
              <span className="tag">Our Mission</span>
              <h2 className="section-title">Why We Exist</h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: 'var(--space-md)' }}>
                To empower marginalized communities through sustainable development programs in education, health, and livelihood, ensuring that every individual has the opportunity to live with dignity and purpose.
              </p>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                Founded in 2015 by a group of social activists in Bengaluru, Spoorthy has grown into a trusted organization serving communities across Karnataka and beyond.
              </p>
            </div>
            <div>
              <div style={{ background: 'linear-gradient(135deg, var(--green-pale), #dbeafe)', borderRadius: 24, padding: 'var(--space-2xl)' }}>
                <h3 style={{ color: 'var(--green)', marginBottom: 'var(--space-md)', fontFamily: "'Lora', serif" }}>Our Vision</h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, fontStyle: 'italic', fontSize: '1.1rem' }}>
                  "A world where every individual has access to quality education, healthcare, and livelihood opportunities regardless of their background or circumstance."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-header" style={{ textAlign: 'center' }}>
            <span className="tag">What We Stand For</span>
            <h2 className="section-title">Our Objectives</h2>
          </div>
          <div className="grid-3">
            {[
              { icon: <BookOpen size={44} />, title: 'Education', desc: 'Providing scholarships, digital literacy, and school infrastructure support to underserved children.' },
              { icon: <Hospital size={44} />, title: 'Healthcare', desc: 'Running free health camps, clean water initiatives, and awareness programs in rural communities.' },
              { icon: <Briefcase size={44} />, title: 'Livelihood', desc: 'Skill training, micro-finance, and entrepreneurship support especially for women and youth.' },
              { icon: <Sprout size={44} />, title: 'Environment', desc: 'Tree plantation drives, waste management, and sustainable agriculture advocacy.' },
              { icon: <Users size={44} />, title: 'Social Equity', desc: 'Advocating for rights of marginalized groups and building inclusive communities.' },
              { icon: <Search size={44} />, title: 'Transparency', desc: 'Publishing all financial reports, audit statements, and project outcomes publicly.' },
            ].map((o, i) => (
              <div key={i} className="card" style={{ padding: 'var(--space-xl)' }}>
                <div style={{ color: 'var(--green)', marginBottom: 'var(--space-md)' }}>{o.icon}</div>
                <h3 style={{ marginBottom: 'var(--space-sm)' }}>{o.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: 15, lineHeight: 1.7 }}>{o.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section" style={{ background: 'white' }}>
        <div className="container">
          <div className="section-header">
            <span className="tag">Legal Information</span>
            <h2 className="section-title">Registration & Compliance</h2>
          </div>
          <div className="grid-2" style={{ gap: 'var(--space-lg)' }}>
            {[
              ['Registration Number', 'NGO/2015/KA/001234'],
              ['PAN Number', 'AAAAS1234A'],
              ['FCRA Registration', 'FCRA/2016/001234'],
              ['80G Certificate No.', 'NGO/80G/2015/001'],
              ['Year of Establishment', '2015'],
              ['Registered State', 'Karnataka, India'],
            ].map(([label, val]) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '18px 24px', background: 'var(--green-pale)', borderRadius: 12 }}>
                <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>{label}</span>
                <span style={{ color: 'var(--green)', fontWeight: 700 }}>{val}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section" style={{ background: 'var(--green)', color: 'white', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontFamily: "'Lora', serif", fontSize: 'clamp(2rem,4vw,2.8rem)', marginBottom: 'var(--space-md)' }}>Transparency Statement</h2>
          <p style={{ opacity: 0.9, maxWidth: 800, margin: '0 auto var(--space-2xl)', lineHeight: 1.8, fontSize: '1.1rem' }}>
            Spoorthy NGO is committed to full financial transparency. All donations are used exclusively for charitable purposes. We publish annual reports, audit statements, and project-wise expenditure reports accessible to all stakeholders.
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-xl)', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/reports" className="btn btn-white"><Folder size={20} /> View Reports</Link>
            <Link to="/disclosures" className="btn btn-outline-white"><Scroll size={20} /> Disclosures</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
