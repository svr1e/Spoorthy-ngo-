// Disclosures.js
import React from 'react';
import { BarChart, CheckCircle, FileLock, Building, Search, Download } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { Link } from 'react-router-dom';

export function Disclosures() {
  const docs = [
    { title: 'Annual Report 2023-24', type: 'Annual Report', desc: 'Complete annual activity and financial report', icon: <BarChart size={36} /> },
    { title: 'Audit Statement 2023-24', type: 'Audit Statement', desc: 'Audited financial statements by chartered accountant', icon: <CheckCircle size={36} /> },
    { title: 'FCRA Compliance Report', type: 'Compliance', desc: 'Foreign contribution regulation act compliance', icon: <FileLock size={36} /> },
    { title: 'Income Tax Filing 2023-24', type: 'Government Filing', desc: 'Income tax returns and 80G certificates', icon: <Building size={36} /> },
  ];

  return (
    <div>
      <PageHeader tag="Openness & Accountability" title="Official Disclosures" subtitle="We believe in complete transparency. All official documents are publicly available." />
      <section className="page-section">
        <div className="container">
          <div style={{ background: 'var(--green-pale)', borderRadius: 16, padding: 28, marginBottom: 36, display: 'flex', gap: 16, alignItems: 'flex-start' }}>
            <span style={{ color: 'var(--green)' }}><Search size={28} /></span>
            <div>
              <h3 style={{ color: 'var(--green)', marginBottom: 6 }}>Our Commitment to Transparency</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.7 }}>Spoorthy NGO publishes all financial and compliance documents as required by law and as part of our commitment to donor trust. These documents are updated annually.</p>
            </div>
          </div>
          <div className="grid-2">
            {docs.map((d, i) => (
              <div key={i} className="card" style={{ padding: 28, display: 'flex', gap: 16 }}>
                <div style={{ color: 'var(--green)' }}>{d.icon}</div>
                <div style={{ flex: 1 }}>
                  <span className="badge badge-gray" style={{ marginBottom: 8 }}>{d.type}</span>
                  <h3 style={{ fontSize: '1rem', marginBottom: 6 }}>{d.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 14 }}>{d.desc}</p>
                  <Link to="/reports" className="btn btn-outline" style={{ fontSize: 13, padding: '8px 16px', gap: 8 }}>
                    <Download size={14} /> Download
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
export default Disclosures;
