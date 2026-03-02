import React, { useState, useEffect } from 'react';
import { Trash2, Save, Loader2, Plus } from 'lucide-react';
import API from '../../utils/api';
import toast from 'react-hot-toast';
import './Admin.css';
export default function AdminCommittee() {
  const [members, setMembers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', designation: '', bio: '', email: '', phone: '', order: 1 });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const load = () => API.get('/committee').then(r => setMembers(r.data)).catch(() => setMembers([]));
  useEffect(() => { load(); }, []);

  const openAdd = () => { setEditing(null); setForm({ name: '', designation: '', bio: '', email: '', phone: '', order: members.length + 1 }); setFile(null); setPreview(null); setShowModal(true); };
  const openEdit = (m) => { setEditing(m); setForm({ name: m.name, designation: m.designation, bio: m.bio, email: m.email || '', phone: m.phone || '', order: m.order }); setPreview(m.photo ? (m.photo.startsWith('http') ? m.photo : `http://localhost:5002${m.photo}`) : null); setFile(null); setShowModal(true); };

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true);
    try {
      let photoUrl = editing?.photo || '';
      if (file) {
        const fd = new FormData();
        fd.append('file', file);
        const uploadRes = await API.post('/committee/upload', fd);
        photoUrl = uploadRes.data.url;
      }

      const memberData = { ...form, photo: photoUrl };
      if (editing) { await API.put(`/committee/${editing.id}`, memberData); toast.success('Updated!'); }
      else { await API.post('/committee', memberData); toast.success('Member added!'); }
      setShowModal(false); load();
    } catch (err) { 
      console.error(err);
      toast.error('Error saving.'); 
    } finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete member?')) return;
    try {
      await API.delete(`/committee/${id}`);
      toast.success('Deleted');
      load();
    } catch {
      toast.error('Delete failed.');
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <h1>Committee Members</h1>
        <button className="btn btn-primary" onClick={openAdd}>
          <Plus size={18} /> Add Member
        </button>
      </div>
      <div className="grid-4">
        {members.map(m => (
          <div key={m.id} className="admin-card" style={{ textAlign: 'center', padding: 24 }}>
            <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--green-pale)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', fontSize: 28, overflow: 'hidden' }}>
              {m.photo ? <img src={m.photo.startsWith('http') ? m.photo : `http://localhost:5002${m.photo}`} alt={m.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : m.name[0]}
            </div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>{m.name}</div>
            <div style={{ color: 'var(--green)', fontSize: 12, marginBottom: 12 }}>{m.designation}</div>
            <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
              <button className="action-btn edit" onClick={() => openEdit(m)}>Edit</button>
              <button className="action-btn delete" onClick={() => handleDelete(m.id)}>
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><h3>{editing ? 'Edit Member' : 'Add Member'}</h3><button className="modal-close" onClick={() => setShowModal(false)}>✕</button></div>
            <form onSubmit={handleSubmit}>
              <div style={{ textAlign: 'center', marginBottom: 16 }}>
                <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--green-pale)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, cursor: 'pointer', overflow: 'hidden' }} onClick={() => document.getElementById('member-photo').click()}>
                  {preview ? <img src={preview} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : '👤'}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>Click to upload photo</div>
                <input id="member-photo" type="file" accept="image/*" style={{ display: 'none' }} onChange={e => { setFile(e.target.files[0]); setPreview(URL.createObjectURL(e.target.files[0])); }} />
              </div>
              <div className="form-group"><label>Full Name *</label><input required className="input" value={form.name} onChange={e => setForm({...form, name: e.target.value})} /></div>
              <div className="form-group"><label>Designation *</label><input required className="input" value={form.designation} onChange={e => setForm({...form, designation: e.target.value})} placeholder="President, Secretary..." /></div>
              <div className="form-group"><label>Short Bio</label><textarea className="input" rows={3} value={form.bio} onChange={e => setForm({...form, bio: e.target.value})} /></div>
              <div className="grid-2">
                <div className="form-group"><label>Email</label><input type="email" className="input" value={form.email} onChange={e => setForm({...form, email: e.target.value})} /></div>
                <div className="form-group"><label>Display Order</label><input type="number" className="input" value={form.order} onChange={e => setForm({...form, order: e.target.value})} /></div>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', display: 'flex', alignItems: 'center', gap: '8px' }} disabled={loading}>
                {loading ? <><Loader2 className="animate-spin" size={18} /> Saving...</> : <><Save size={18} /> Save</>}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
