// Reports.js
import React, { useEffect, useState } from 'react';
import { Folder, FileText, Download } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import API from '../utils/api';

export function Reports() {
  const [reports, setReports] = useState([]);
  const [year, setYear] = useState('All');
  const [type, setType] = useState('All');
  const years = ['All', '2024', '2023', '2022', '2021'];
  const types = ['All', 'Annual Report', 'Project Report', 'Audit Statement', 'Compliance'];

  useEffect(() => {
    const params = new URLSearchParams();
    if (year !== 'All') params.set('year', year);
    if (type !== 'All') params.set('type', type);
    API.get(`/reports?${params}`).then(r => setReports(Array.isArray(r.data) ? r.data : [])).catch(() => setReports([]));
  }, [year, type]);

  return (
    <div>
      <PageHeader tag="Transparency" title="Project Reports" subtitle="Year-wise reports on all our programs and financial utilization." />
      <section className="page-section">
        <div className="container">
          <div style={{ display: 'flex', gap: 16, marginBottom: 32, flexWrap: 'wrap' }}>
            <select value={year} onChange={e => setYear(e.target.value)} className="input" style={{ width: 'auto' }}>
              {years.map(y => <option key={y}>{y}</option>)}
            </select>
            <select value={type} onChange={e => setType(e.target.value)} className="input" style={{ width: 'auto' }}>
              {types.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          {reports.length === 0 ? (
            <div className="empty-state">
              <div style={{ marginBottom: 16, color: 'var(--green)' }}><Folder size={48} /></div>
              <h3>No reports available yet</h3>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {reports.map(r => (
                <div key={r.id} className="card" style={{ padding: 24, display: 'flex', alignItems: 'center', gap: 20 }}>
                  <div style={{ color: 'var(--green)' }}><FileText size={40} /></div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', gap: 8, marginBottom: 6 }}>
                      <span className="badge badge-blue">{String(r.year || '')}</span>
                      <span className="badge badge-gray">{String(r.type || '')}</span>
                    </div>
                    <h3 style={{ fontSize: '1rem', marginBottom: 4 }}>{String(r.title || '')}</h3>
                    {r.description && <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>{String(r.description || '')}</p>}
                  </div>
                  <a href={`http://localhost:5002${r.file}`} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ fontSize: 14, padding: '10px 20px', flexShrink: 0, gap: 8 }}>
                    <Download size={16} /> Download
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
export default Reports;
