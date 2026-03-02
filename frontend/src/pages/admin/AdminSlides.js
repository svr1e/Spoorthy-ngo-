import React, { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, Image as ImageIcon, Save, Loader2 } from 'lucide-react';
import API from '../../utils/api';
import toast from 'react-hot-toast';
import './Admin.css';

export default function AdminSlides() {
  const [slides, setSlides] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: '', subtitle: '', order: 0, active: true });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const load = () => API.get('/slider').then(r => setSlides(r.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const openAdd = () => { setEditing(null); setForm({ title: '', subtitle: '', order: slides.length, active: true }); setFile(null); setPreview(null); setShowModal(true); };
  const openEdit = (s) => { setEditing(s); setForm({ title: s.title, subtitle: s.subtitle, order: s.order, active: s.active }); setPreview(s.image ? (s.image.startsWith('http') ? s.image : `http://localhost:5002${s.image}`) : null); setFile(null); setShowModal(true); };

  const handleFile = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (file) fd.append('image', file);
      
      const config = {
        headers: { 'Content-Type': 'multipart/form-data' }
      };

      if (editing) { 
        await API.put(`/slider/${editing.id}`, fd, config); 
        toast.success('Slide updated!'); 
      } else { 
        await API.post('/slider', fd, config); 
        toast.success('Slide added!'); 
      }
      setShowModal(false);
      load();
    } catch (err) { 
      console.error('Slider error:', err);
      toast.error('Failed to save slide.'); 
    } finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this slide?')) return;
    try {
      await API.delete(`/slider/${id}`);
      toast.success('Slide deleted');
      load();
    } catch {
      toast.error('Delete failed.');
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <h1>Hero Slides</h1>
        <button className="btn btn-primary" onClick={openAdd}><Plus size={18} /> Add Slide</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
        {slides.map(s => (
          <div key={s.id} className="admin-card" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ height: 160, background: 'linear-gradient(135deg, #0f4a2e, #1a7f5a)', position: 'relative', display: 'flex', alignItems: 'flex-end' }}>
              {s.image && <img src={s.image.startsWith('http') ? s.image : `http://localhost:5002${s.image}`} alt={s.title} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />}
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)' }} />
              <div style={{ position: 'relative', padding: '0 16px 16px', color: 'white' }}>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{s.title}</div>
                <div style={{ fontSize: 12, opacity: 0.8 }}>{s.subtitle}</div>
              </div>
              <span className={`badge ${s.active ? 'badge-green' : 'badge-gray'}`} style={{ position: 'absolute', top: 12, right: 12 }}>{s.active ? 'Active' : 'Hidden'}</span>
            </div>
            <div style={{ padding: '14px 16px', display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>Order: {s.order}</span>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="action-btn edit" onClick={() => openEdit(s)}><Pencil size={14} /> Edit</button>
                <button className="action-btn delete" onClick={() => handleDelete(s.id)}><Trash2 size={14} /> Delete</button>
              </div>
            </div>
          </div>
        ))}
        {slides.length === 0 && <div className="empty-state"><div style={{ fontSize: 48, display: 'flex', justifyContent: 'center' }}><ImageIcon size={48} /></div><h3>No slides yet</h3><p>Add your first hero slide</p></div>}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editing ? 'Edit Slide' : 'Add New Slide'}</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Slide Image</label>
                <div style={{ border: '2px dashed var(--border)', borderRadius: 10, padding: 20, textAlign: 'center', cursor: 'pointer', position: 'relative' }} onClick={() => document.getElementById('slide-file').click()}>
                  {preview ? <img src={preview} alt="" style={{ maxHeight: 160, borderRadius: 8, objectFit: 'cover', width: '100%' }} /> : <div style={{ padding: '20px 0', color: 'var(--text-muted)' }}><div style={{ fontSize: 32, marginBottom: 8, display: 'flex', justifyContent: 'center' }}><ImageIcon size={32} /></div><div style={{ fontSize: 14 }}>Click to upload image</div><div style={{ fontSize: 12, marginTop: 4, opacity: 0.7 }}>Recommended: 1920×800px JPG/PNG</div></div>}
                  <input id="slide-file" type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFile} />
                </div>
              </div>
              <div className="form-group"><label>Title *</label><input required className="input" value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="Slide headline" /></div>
              <div className="form-group"><label>Subtitle</label><input className="input" value={form.subtitle} onChange={e => setForm({...form, subtitle: e.target.value})} placeholder="Supporting text" /></div>
              <div className="grid-2">
                <div className="form-group"><label>Display Order</label><input type="number" className="input" value={form.order} onChange={e => setForm({...form, order: e.target.value})} /></div>
                <div className="form-group"><label>Status</label>
                  <select className="input" value={form.active} onChange={e => setForm({...form, active: e.target.value === 'true'})}>
                    <option value="true">Active</option>
                    <option value="false">Hidden</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', display: 'flex', alignItems: 'center', gap: '8px' }} disabled={loading}>{loading ? <><Loader2 className="animate-spin" size={18} /> Saving...</> : <><Save size={18} /> Save Slide</>}</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
