import React, { useState, useEffect } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import API from '../utils/api';

export default function Gallery() {
  const [images, setImages] = useState([]);
  const [cat, setCat] = useState('All');
  const [lightbox, setLightbox] = useState(null);
  const cats = ['All', ...new Set((Array.isArray(images) ? images : []).map(i => i.category))];
  
  useEffect(() => {
    const params = cat !== 'All' ? `?category=${cat}` : '';
    API.get(`/gallery${params}`).then(r => setImages(Array.isArray(r.data) ? r.data : [])).catch(() => setImages([]));
  }, [cat]);

  return (
    <div>
      <PageHeader tag="Memories" title="Photo Gallery" subtitle="Glimpses from our programs, events, and community work." />
      <section className="page-section">
        <div className="container">
          <div style={{ display: 'flex', gap: 8, marginBottom: 32, flexWrap: 'wrap' }}>
            {cats.map(c => <button key={String(c)} onClick={() => setCat(String(c))} className={`btn ${cat === String(c) ? 'btn-primary' : 'btn-outline'}`} style={{ padding: '7px 18px', fontSize: 13 }}>{String(c)}</button>)}
          </div>
          {images.length === 0 ? (
            <div className="empty-state">
              <div style={{ marginBottom: 16, color: 'var(--green)' }}><ImageIcon size={48} /></div>
              <h3>Gallery coming soon</h3>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 12 }}>
              {images.map((img, i) => (
                <div key={img.id || i} style={{ borderRadius: 10, overflow: 'hidden', cursor: 'pointer', aspectRatio: '4/3', background: 'var(--green-pale)' }} onClick={() => setLightbox(img)}>
                  <img src={img.url && img.url.startsWith('http') ? img.url : `http://localhost:5002${img.url}`} alt={img.caption || ''} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }} onMouseEnter={e => e.target.style.transform='scale(1.05)'} onMouseLeave={e => e.target.style.transform='scale(1)'} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      {lightbox && (
        <div onClick={() => setLightbox(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999, padding: 20 }}>
          <button onClick={() => setLightbox(null)} style={{ position: 'absolute', top: 20, right: 20, background: 'none', border: 'none', color: 'white', fontSize: 32, cursor: 'pointer' }}>✕</button>
          <img src={lightbox.url && lightbox.url.startsWith('http') ? lightbox.url : `http://localhost:5002${lightbox.url}`} alt="" style={{ maxWidth: '90vw', maxHeight: '85vh', objectFit: 'contain', borderRadius: 12 }} />
          {lightbox.caption && <p style={{ position: 'absolute', bottom: 20, color: 'white', fontSize: 14 }}>{lightbox.caption}</p>}
        </div>
      )}
    </div>
  );
}
