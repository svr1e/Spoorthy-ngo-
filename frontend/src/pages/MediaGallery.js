// MediaGallery.js
import React, { useEffect, useState } from 'react';
import { Newspaper, Calendar, FileText, Image, Download } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import API from '../utils/api';

export function MediaGallery() {
  const [media, setMedia] = useState([]);
  useEffect(() => { API.get('/media').then(r => setMedia(Array.isArray(r.data) ? r.data : [])).catch(() => setMedia([])); }, []);
  return (
    <div>
      <PageHeader tag="In The News" title="Paper Media Gallery" subtitle="Our work as covered by leading newspapers and media houses." />
      <section className="page-section">
        <div className="container">
          {media.length === 0 ? (
            <div className="empty-state">
              <div style={{ marginBottom: 16, color: 'var(--green)' }}><Newspaper size={48} /></div>
              <h3>No media coverage yet</h3>
            </div>
          ) : (
            <div className="grid-3">
              {media.map(m => (
                <div key={m.id} className="card" style={{ padding: 24 }}>
                  <div style={{ height: 160, background: 'var(--green-pale)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, overflow: 'hidden' }}>
                    {m.type === 'image' ? (
                      <img src={`http://localhost:5002${m.file}`} alt={m.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <Newspaper size={48} style={{ color: 'var(--green)' }} />
                    )}
                  </div>
                  <h3 style={{ fontSize: '0.95rem', marginBottom: 8 }}>{String(m.title || '')}</h3>
                  {m.publication && <p style={{ color: 'var(--green)', fontWeight: 600, fontSize: 13 }}>{String(m.publication || '')}</p>}
                  {m.date && (
                    <p style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)', fontSize: 13, margin: '4px 0 12px' }}>
                      <Calendar size={14} /> {String(m.date || '')}
                    </p>
                  )}
                  <a href={`http://localhost:5002${m.file}`} target="_blank" rel="noreferrer" className="btn btn-outline" style={{ fontSize: 13, padding: '8px 16px', gap: 6 }}>
                    {m.type === 'pdf' ? <><FileText size={14} /> View PDF</> : <><Image size={14} /> View</>}
                    <Download size={14} style={{ marginLeft: 4 }} />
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
export default MediaGallery;
