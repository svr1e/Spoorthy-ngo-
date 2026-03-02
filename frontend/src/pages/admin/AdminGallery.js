// AdminGallery.js
import React, { useState, useEffect } from 'react';
import { Camera, Trash2, Loader2, Upload, Plus } from 'lucide-react';
import API from '../../utils/api';
import toast from 'react-hot-toast';
import './Admin.css';
export function AdminGallery() {
  const [images, setImages] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ category: 'General', caption: '' });
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = () => API.get('/gallery').then(r => setImages(r.data)).catch(() => setImages([]));
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true);
    try {
      const config = {
        headers: { 'Content-Type': 'multipart/form-data' }
      };

      for (const file of files) {
        const fd = new FormData();
        fd.append('file', file);
        const uploadRes = await API.post('/gallery/upload', fd, config);
        
        await API.post('/gallery', {
          url: uploadRes.data.url,
          category: form.category,
          caption: form.caption
        });
      }
      toast.success('Images uploaded!');
      setShowModal(false); setFiles([]); load();
    } catch (err) { 
      console.error('Gallery upload error:', err);
      toast.error('Upload failed.'); 
    } finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete image?')) return;
    try {
      await API.delete(`/gallery/${id}`);
      toast.success('Deleted');
      load();
    } catch {
      toast.error('Delete failed.');
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <h1>Photo Gallery</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} /> Upload Photos
        </button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 12 }}>
        {images.map(img => (
          <div key={img.id} style={{ position: 'relative', borderRadius: 10, overflow: 'hidden', aspectRatio: '1', background: 'var(--green-pale)' }}>
            <img src={img.url && img.url.startsWith('http') ? img.url : `http://localhost:5002${img.url}`} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0)', transition: '0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onMouseEnter={e => e.currentTarget.style.background='rgba(0,0,0,0.5)'} onMouseLeave={e => e.currentTarget.style.background='rgba(0,0,0,0)'}>
              <button onClick={() => handleDelete(img.id)} className="action-btn delete" style={{ opacity: 0, display: 'flex', alignItems: 'center', gap: '4px' }} onMouseEnter={e => { e.currentTarget.style.opacity = 1; e.currentTarget.parentNode.style.background='rgba(0,0,0,0.5)'; }} onMouseLeave={e => e.currentTarget.style.opacity=0}><Trash2 size={14} /> Delete</button>
            </div>
            <span style={{ position: 'absolute', bottom: 6, left: 6, background: 'rgba(0,0,0,0.6)', color: 'white', fontSize: 10, padding: '2px 7px', borderRadius: 10 }}>{img.category}</span>
          </div>
        ))}
      </div>
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><h3>Upload Gallery Photos</h3><button className="modal-close" onClick={() => setShowModal(false)}>✕</button></div>
            <form onSubmit={handleSubmit}>
              <div className="form-group"><label>Category</label><select className="input" value={form.category} onChange={e => setForm({...form, category: e.target.value})}><option>General</option><option>Education</option><option>Healthcare</option><option>Events</option><option>Environment</option></select></div>
              <div className="form-group"><label>Caption (optional)</label><input className="input" value={form.caption} onChange={e => setForm({...form, caption: e.target.value})} /></div>
              <div className="form-group">
                <label>Select Images (multiple)</label>
                <div style={{ border: '2px dashed var(--border)', borderRadius: 10, padding: 24, textAlign: 'center', cursor: 'pointer' }} onClick={() => document.getElementById('gallery-files').click()}>
                  {files.length > 0 ? <div>{files.length} file(s) selected</div> : <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}><Camera size={32} /><div style={{ fontSize: 14 }}>Click to select images</div></div>}
                  <input id="gallery-files" type="file" accept="image/*" multiple style={{ display: 'none' }} onChange={e => setFiles(Array.from(e.target.files))} />
                </div>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', display: 'flex', alignItems: 'center', gap: '8px' }} disabled={loading || !files.length}>{loading ? <><Loader2 className="animate-spin" size={18} /> Uploading...</> : <><Upload size={18} /> Upload</>}</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
export default AdminGallery;
