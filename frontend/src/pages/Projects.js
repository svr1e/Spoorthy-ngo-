import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Hospital, Leaf, MapPin, IndianRupee } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import API from '../utils/api';

const CategoryIcon = ({ category, size = 52 }) => {
  if (category === 'Education') return <BookOpen size={size} style={{ color: 'var(--green)' }} />;
  if (category === 'Healthcare') return <Hospital size={size} style={{ color: 'var(--green)' }} />;
  return <Leaf size={size} style={{ color: 'var(--green)' }} />;
};

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const params = filter !== 'all' ? `?status=${filter}` : '';
    API.get(`/projects${params}`).then(r => setProjects(Array.isArray(r.data) ? r.data : [])).catch(() => setProjects([]));
  }, [filter]);

  return (
    <div>
      <PageHeader tag="Our Programs" title="Projects" subtitle="Ongoing and completed initiatives creating lasting community change." />
      <section className="page-section">
        <div className="container">
          <div style={{ display: 'flex', gap: 10, marginBottom: 36 }}>
            {[['all', 'All Projects'], ['ongoing', 'Ongoing'], ['completed', 'Completed']].map(([v, l]) => (
              <button key={v} onClick={() => setFilter(v)} className={`btn ${filter === v ? 'btn-primary' : 'btn-outline'}`} style={{ padding: '9px 22px', fontSize: 14 }}>{l}</button>
            ))}
          </div>
          <div className="grid-3">
            {projects.map(p => (
              <div key={p.id} className="card">
                <div style={{ height: 190, background: 'linear-gradient(135deg, var(--green-pale), #dbeafe)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                  {p.image ? (
                    <img src={p.image.startsWith('http') ? p.image : `http://localhost:5002${p.image}`} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <CategoryIcon category={p.category} />
                  )}
                  <span className={`badge ${p.status === 'ongoing' ? 'badge-green' : 'badge-blue'}`} style={{ position: 'absolute', top: 12, right: 12 }}>{p.status}</span>
                </div>
                <div style={{ padding: 22 }}>
                  <span className="badge badge-gray" style={{ marginBottom: 10 }}>{String(p.category || '')}</span>
                  <h3 style={{ fontSize: '1.05rem', marginBottom: 10 }}>{String(p.title || '')}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.6, marginBottom: 14 }}>{String(p.objective || '').substring(0, 100)}...</p>
                  <div style={{ display: 'flex', gap: 12, fontSize: 13, color: 'var(--text-muted)', marginBottom: 16, flexWrap: 'wrap' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={14} /> {String(p.location || '')}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><IndianRupee size={14} /> {String(p.budget || '')}</span>
                  </div>
                  <Link to={`/projects/${p.id}`} className="btn btn-primary" style={{ fontSize: 14, padding: '9px 20px' }}>View Details →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
