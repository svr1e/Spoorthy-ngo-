// AdminMedia.js
import React, { useState, useEffect } from 'react';
import { Newspaper, Eye, Trash2, Loader2, Upload, Plus } from 'lucide-react';
import API from '../../utils/api';
import toast from 'react-hot-toast';
import './Admin.css';
export function AdminMedia() {
  const [media, setMedia] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', publication: '', date: '', description: '' });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const load = () => API.get('/media').then(r => setMedia(r.data)).catch(() => setMedia([]));
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) { toast.error('Please select a file'); return; }
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      fd.append('file', file);
      await API.post('/media', fd);
      toast.success('Uploaded!'); setShowModal(false); setFile(null); load();
    } catch { toast.error('Upload failed.'); } finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete?')) return;
    try {
      await API.delete(`/media/${id}`);
      toast.success('Deleted');
      load();
    } catch {
      toast.error('Delete failed.');
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <h1>Paper Media Gallery</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} /> Add Media
        </button>
      </div>
      <div className="grid-3">
        {media.map(m => (
          <div key={m.id} className="admin-card" style={{ padding: 20 }}>
            <div style={{ height: 120, background: 'var(--green-pale)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12, overflow: 'hidden', fontSize: 40 }}>
              {m.type === 'image' ? <img src={m.file && m.file.startsWith('http') ? m.file : `http://localhost:5002${m.file}`} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <Newspaper size={40} />}
            </div>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{m.title}</div>
            {m.publication && <div style={{ color: 'var(--green)', fontSize: 13 }}>{m.publication}</div>}
            {m.date && <div style={{ color: 'var(--text-muted)', fontSize: 12, margin: '4px 0 10px' }}>{m.date}</div>}
            <div style={{ display: 'flex', gap: 8 }}>
              <a href={m.file && m.file.startsWith('http') ? m.file : `http://localhost:5002${m.file}`} target="_blank" rel="noreferrer" className="action-btn edit" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}><Eye size={14} /> View</a>
              <button className="action-btn delete" onClick={() => handleDelete(m.id)}><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
      </div>
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><h3>Add Media Coverage</h3><button className="modal-close" onClick={() => setShowModal(false)}>✕</button></div>
            <form onSubmit={handleSubmit}>
              <div className="form-group"><label>Title *</label><input required className="input" value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="Article headline" /></div>
              <div className="grid-2">
                <div className="form-group"><label>Publication</label><input className="input" value={form.publication} onChange={e => setForm({...form, publication: e.target.value})} placeholder="Times of India" /></div>
                <div className="form-group"><label>Date</label><input type="date" className="input" value={form.date} onChange={e => setForm({...form, date: e.target.value})} /></div>
              </div>
              <div className="form-group">
                <label>Image or PDF *</label>
                <div style={{ border: '2px dashed var(--border)', borderRadius: 10, padding: 20, textAlign: 'center', cursor: 'pointer' }} onClick={() => document.getElementById('media-file').click()}>
                  {file ? <div>{file.name}</div> : <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}><Newspaper size={32} /><div style={{ fontSize: 14 }}>Upload newspaper clipping or PDF</div></div>}
                  <input id="media-file" type="file" accept="image/*,.pdf" style={{ display: 'none' }} onChange={e => setFile(e.target.files[0])} />
                </div>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', display: 'flex', alignItems: 'center', gap: '8px' }} disabled={loading}>{loading ? <><Loader2 className="animate-spin" size={18} /> Uploading...</> : <><Upload size={18} /> Upload</>}</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
export default AdminMedia;
