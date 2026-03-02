// ProjectDetail.js
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import API from '../utils/api';

export default function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  useEffect(() => { API.get(`/projects/${id}`).then(r => setProject(r.data)).catch(() => {}); }, [id]);
  if (!project) return <div style={{ padding: '200px 0', textAlign: 'center' }}><div className="spinner" /></div>;
  return (
    <div>
      <PageHeader tag={project.category} title={project.title} subtitle={project.location} />
      <section className="page-section">
        <div className="container">
          <div className="grid-2" style={{ gap: 48, alignItems: 'start' }}>
            <div>
              <div className="card" style={{ padding: 28, marginBottom: 24 }}>
                <h3 style={{ marginBottom: 16, fontFamily: "'Lora', serif" }}>Project Overview</h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>{project.objective}</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 20 }}>
                  {[['Status', project.status],['Location', project.location],['Budget', project.budget],['Timeline', project.timeline]].map(([l,v]) => (
                    <div key={l} style={{ background: 'var(--green-pale)', padding: '12px 16px', borderRadius: 10 }}>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 500 }}>{l}</div>
                      <div style={{ fontWeight: 600, color: 'var(--text)', textTransform: 'capitalize' }}>{v}</div>
                    </div>
                  ))}
                </div>
              </div>
              {project.image && (
                <div className="card" style={{ padding: 28 }}>
                  <h3 style={{ marginBottom: 16 }}>Project Image</h3>
                  <img src={project.image.startsWith('http') ? project.image : `http://localhost:5002${project.image}`} alt="" style={{ borderRadius: 8, objectFit: 'cover', width: '100%', maxHeight: 300 }} />
                </div>
              )}
            </div>
            <div>
              <div className="card" style={{ padding: 28, background: 'var(--green)', color: 'white', marginBottom: 20 }}>
                <h3 style={{ marginBottom: 12 }}>Support This Project</h3>
                <p style={{ opacity: 0.85, marginBottom: 20, fontSize: 14 }}>Your donation directly funds this project and creates real impact.</p>
                <Link to="/donate" className="btn btn-white" style={{ width: '100%', justifyContent: 'center' }}>❤️ Donate Now</Link>
              </div>
              <Link to="/projects" style={{ color: 'var(--green)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>← Back to Projects</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
