// DonorsWall.js
import React, { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import API from '../utils/api';

export function DonorsWall() {
  const [donors, setDonors] = useState([]);
  const [year, setYear] = useState('All');
  const years = ['All', '2024', '2023', '2022'];
  
  useEffect(() => {
    const params = year !== 'All' ? `?year=${year}` : '';
    API.get(`/donors${params}`).then(r => setDonors(Array.isArray(r.data) ? r.data : [])).catch(() => setDonors([]));
  }, [year]);

  const total = (Array.isArray(donors) ? donors : []).reduce((s, d) => s + (d.amount || 0), 0);

  return (
    <div>
      <PageHeader tag="Our Heroes" title="Donor Recognition Wall" subtitle="Celebrating the generous hearts who make our work possible." />
      <section className="page-section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
            <div style={{ background: 'var(--green)', color: 'white', padding: '16px 28px', borderRadius: 12, fontFamily: "'Lora', serif" }}>
              <div style={{ fontSize: 12, opacity: 0.8 }}>Total Donations Received</div>
              <div style={{ fontSize: 28, fontWeight: 700 }}>₹{total.toLocaleString()}</div>
            </div>
            <select value={year} onChange={e => setYear(e.target.value)} className="input" style={{ width: 'auto' }}>
              {years.map(y => <option key={y}>{y}</option>)}
            </select>
          </div>
          <div className="grid-4">
            {donors.map((d, i) => (
              <div key={i} className="card" style={{ padding: 20, textAlign: 'center' }}>
                <div style={{ width: 56, height: 56, background: 'var(--green-pale)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', fontSize: 22, fontWeight: 700, color: 'var(--green)' }}>{d.name[0]}</div>
                <div style={{ fontWeight: 600, marginBottom: 4 }}>{d.name}</div>
                <div style={{ color: 'var(--green)', fontWeight: 700, fontSize: 18 }}>₹{d.amount?.toLocaleString()}</div>
                {d.message && <p style={{ color: 'var(--text-muted)', fontSize: 12, marginTop: 8, fontStyle: 'italic' }}>"{d.message}"</p>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
export default DonorsWall;
