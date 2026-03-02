// Committee.js
import React, { useState, useEffect } from 'react';
import { Mail } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import API from '../utils/api';

export function Committee() {
  const [members, setMembers] = useState([]);
  useEffect(() => { API.get('/committee').then(r => setMembers(Array.isArray(r.data) ? r.data : [])).catch(() => {}); }, []);
  return (
    <div>
      <PageHeader tag="Leadership" title="Committee Members" subtitle="Meet the dedicated team guiding Spoorthy's mission." />
      <section className="page-section">
        <div className="container">
          <div className="grid-4">
            {(Array.isArray(members) && members.length ? members : [{name:'Dr. Suresh Nayak',designation:'President',bio:'Social activist and educator with 20+ years of experience.'},{name:'Mrs. Lakshmi Rao',designation:'Secretary',bio:'Committed to transparent governance.'},{name:'Mr. Arun Patel',designation:'Treasurer',bio:'Chartered accountant ensuring financial integrity.'},{name:'Dr. Meena Hegde',designation:'Program Director',bio:'Public health expert.'}]).map((m, i) => (
              <div key={i} className="card" style={{ padding: 28, textAlign: 'center' }}>
                <div style={{ width: 90, height: 90, background: 'var(--green-pale)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: 32, overflow: 'hidden' }}>
                  {m.photo ? <img src={`http://localhost:5002${m.photo}`} alt={String(m.name || '')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : String(m.name || 'A')[0]}
                </div>
                <h3 style={{ fontSize: '1rem', marginBottom: 4 }}>{String(m.name || '')}</h3>
                <p style={{ color: 'var(--green)', fontWeight: 600, fontSize: 13, marginBottom: 10 }}>{String(m.designation || '')}</p>
                <p style={{ color: 'var(--text-muted)', fontSize: 13, lineHeight: 1.6 }}>{String(m.bio || '')}</p>
                {m.email && (
                  <p style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 10, fontSize: 12, color: 'var(--text-muted)' }}>
                    <Mail size={12} /> {String(m.email || '')}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
export default Committee;
