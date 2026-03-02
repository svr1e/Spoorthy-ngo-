// AdminProjects.js
import React, { useState, useEffect } from 'react';
import API from '../../utils/api';
import toast from 'react-hot-toast';

export function AdminProjects() {
  const [projects, setProjects] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: '', category: '', status: 'ongoing', location: '', budget: '', timeline: '', objective: '', featured: false, image: '' });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const load = () => API.get('/projects').then(r => setProjects(r.data)).catch(() => setProjects([]));
  useEffect(() => { load(); }, []);

  const openAdd = () => { setEditing(null); setForm({ title: '', category: 'Education', status: 'ongoing', location: '', budget: '', timeline: '', objective: '', featured: false, image: '' }); setFile(null); setPreview(null); setShowModal(true); };
  const openEdit = (p) => { setEditing(p); setForm({ title: p.title, category: p.category, status: p.status, location: p.location, budget: p.budget, timeline: p.timeline, objective: p.objective, featured: p.featured, image: p.image || '' }); setPreview(p.image ? (p.image.startsWith('http') ? p.image : `http://localhost:5002${p.image}`) : null); setFile(null); setShowModal(true); };

  const handleFile = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true);
    try {
      let imageUrl = form.image;
      if (file) {
        const fd = new FormData();
        fd.append('file', file);
        
        const config = {
          headers: { 'Content-Type': 'multipart/form-data' }
        };
        
        const uploadRes = await API.post('/projects/upload', fd, config);
        imageUrl = uploadRes.data.url;
      }

      const projectData = { ...form, image: imageUrl };
      if (editing) { await API.put(`/projects/${editing.id}`, projectData); toast.success('Project updated!'); }
      else { await API.post('/projects', projectData); toast.success('Project created!'); }
      setShowModal(false); load();
    } catch (err) { 
      console.error('Project save error:', err);
      toast.error('Error saving project.'); 
    } finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete project?')) return;
    try {
      await API.delete(`/projects/${id}`);
      toast.success('Deleted');
      load();
    } catch {
      toast.error('Delete failed.');
    }
  };

  return (
    <div>
      <div className="admin-page-header"><h1>Projects</h1><button className="btn btn-primary" onClick={openAdd}>+ Add Project</button></div>
      <div className="admin-card" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="admin-table">
          <thead><tr><th>Title</th><th>Category</th><th>Status</th><th>Location</th><th>Budget</th><th>Featured</th><th>Actions</th></tr></thead>
          <tbody>
            {projects.map(p => (
              <tr key={p.id}>
                <td style={{ fontWeight: 500 }}>{p.title}</td>
                <td><span className="badge badge-gray">{p.category}</span></td>
                <td><span className={`badge ${p.status === 'ongoing' ? 'badge-green' : 'badge-blue'}`}>{p.status}</span></td>
                <td style={{ color: 'var(--text-muted)', fontSize: 13 }}>{p.location}</td>
                <td>{p.budget}</td>
                <td>{p.featured ? '⭐ Yes' : '—'}</td>
                <td><div style={{ display: 'flex', gap: 6 }}><button className="action-btn edit" onClick={() => openEdit(p)}>Edit</button><button className="action-btn delete" onClick={() => handleDelete(p.id)}>Delete</button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><h3>{editing ? 'Edit Project' : 'New Project'}</h3><button className="modal-close" onClick={() => setShowModal(false)}>✕</button></div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Project Image</label>
                <div style={{ border: '2px dashed var(--border)', borderRadius: 10, padding: 20, textAlign: 'center', cursor: 'pointer', position: 'relative' }} onClick={() => document.getElementById('project-file').click()}>
                  {preview ? <img src={preview} alt="" style={{ maxHeight: 120, borderRadius: 8, objectFit: 'cover', width: '100%' }} /> : <div style={{ padding: '10px 0', color: 'var(--text-muted)' }}><div style={{ fontSize: 24, marginBottom: 8, display: 'flex', justifyContent: 'center' }}>📷</div><div style={{ fontSize: 13 }}>Click to upload image</div></div>}
                  <input id="project-file" type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFile} />
                </div>
              </div>
              <div className="form-group"><label>Title *</label><input required className="input" value={form.title} onChange={e => setForm({...form, title: e.target.value})} /></div>
              <div className="grid-2">
                <div className="form-group"><label>Category</label><select className="input" value={form.category} onChange={e => setForm({...form, category: e.target.value})}><option>Education</option><option>Healthcare</option><option>Livelihood</option><option>Environment</option></select></div>
                <div className="form-group"><label>Status</label><select className="input" value={form.status} onChange={e => setForm({...form, status: e.target.value})}><option value="ongoing">Ongoing</option><option value="completed">Completed</option></select></div>
                <div className="form-group"><label>Location</label><input className="input" value={form.location} onChange={e => setForm({...form, location: e.target.value})} /></div>
                <div className="form-group"><label>Budget</label><input className="input" value={form.budget} onChange={e => setForm({...form, budget: e.target.value})} placeholder="₹5,00,000" /></div>
              </div>
              <div className="form-group"><label>Timeline</label><input className="input" value={form.timeline} onChange={e => setForm({...form, timeline: e.target.value})} placeholder="Jan 2024 – Dec 2024" /></div>
              <div className="form-group"><label>Objective</label><textarea className="input" rows={3} value={form.objective} onChange={e => setForm({...form, objective: e.target.value})} /></div>
              <label style={{ display: 'flex', gap: 8, marginBottom: 20, cursor: 'pointer', fontSize: 14 }}><input type="checkbox" checked={form.featured} onChange={e => setForm({...form, featured: e.target.checked})} /> Feature on homepage</label>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>{loading ? '⏳...' : '💾 Save'}</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
export default AdminProjects;
