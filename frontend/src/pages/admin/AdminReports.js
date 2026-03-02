// AdminReports.js
import React, { useState, useEffect } from 'react';
import { FolderOpen, Eye, Trash2, Loader2, Upload, Plus } from 'lucide-react';
import API from '../../utils/api';
import toast from 'react-hot-toast';
import './Admin.css';
export function AdminReports() {
  const [reports, setReports] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', year: new Date().getFullYear().toString(), type: 'Annual Report', description: '' });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const load = () => API.get('/reports').then(r => setReports(r.data)).catch(() => setReports([]));
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) { toast.error('Please select a PDF file'); return; }
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      
      const config = {
        headers: { 'Content-Type': 'multipart/form-data' }
      };
      
      const uploadRes = await API.post('/reports/upload', fd, config);
      const fileUrl = uploadRes.data.url;

      const reportData = { ...form, file: fileUrl };
      await API.post('/reports', reportData);
      
      toast.success('Report uploaded!'); 
      setShowModal(false); 
      setFile(null); 
      load();
    } catch (err) { 
      console.error('Report upload error:', err);
      toast.error('Upload failed.'); 
    } finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete report?')) return;
    try {
      await API.delete(`/reports/${id}`);
      toast.success('Deleted');
      load();
    } catch {
      toast.error('Delete failed.');
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <h1>Project Reports</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} /> Upload Report
        </button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {reports.map(r => (
          <div key={r.id} className="admin-card" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 24px' }}>
            <div style={{ fontSize: 32, display: 'flex', alignItems: 'center' }}><FolderOpen size={32} /></div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', gap: 8, marginBottom: 4 }}><span className="badge badge-blue">{r.year}</span><span className="badge badge-gray">{r.type}</span></div>
              <div style={{ fontWeight: 600 }}>{r.title}</div>
              {r.description && <div style={{ color: 'var(--text-muted)', fontSize: 13 }}>{r.description}</div>}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <a href={r.file && r.file.startsWith('http') ? r.file : `http://localhost:5002${r.file}`} target="_blank" rel="noreferrer" className="action-btn edit" style={{ textDecoration: 'none', padding: '6px 14px', display: 'flex', alignItems: 'center', gap: '4px' }}><Eye size={14} /> View</a>
              <button className="action-btn delete" onClick={() => handleDelete(r.id)}><Trash2 size={14} /> Delete</button>
            </div>
          </div>
        ))}
        {reports.length === 0 && <div className="empty-state admin-card"><div style={{ fontSize: 48, display: 'flex', justifyContent: 'center' }}><FolderOpen size={48} /></div><h3>No reports uploaded</h3></div>}
      </div>
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><h3>Upload Report</h3><button className="modal-close" onClick={() => setShowModal(false)}>✕</button></div>
            <form onSubmit={handleSubmit}>
              <div className="form-group"><label>Report Title *</label><input required className="input" value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="Annual Report 2023-24" /></div>
              <div className="grid-2">
                <div className="form-group"><label>Year *</label><input required className="input" value={form.year} onChange={e => setForm({...form, year: e.target.value})} /></div>
                <div className="form-group"><label>Type</label><select className="input" value={form.type} onChange={e => setForm({...form, type: e.target.value})}><option>Annual Report</option><option>Project Report</option><option>Audit Statement</option><option>Compliance</option></select></div>
              </div>
              <div className="form-group"><label>Description</label><textarea className="input" rows={2} value={form.description} onChange={e => setForm({...form, description: e.target.value})} /></div>
              <div className="form-group">
                <label>PDF File *</label>
                <div style={{ border: '2px dashed var(--border)', borderRadius: 10, padding: 20, textAlign: 'center', cursor: 'pointer' }} onClick={() => document.getElementById('report-file').click()}>
                  {file ? <div>📄 {file.name}</div> : <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}><FolderOpen size={32} /><div style={{ fontSize: 14 }}>Click to select PDF</div></div>}
                  <input id="report-file" type="file" accept=".pdf" style={{ display: 'none' }} onChange={e => setFile(e.target.files[0])} />
                </div>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', display: 'flex', alignItems: 'center', gap: '8px' }} disabled={loading}>{loading ? <><Loader2 className="animate-spin" size={18} /> Uploading...</> : <><Upload size={18} /> Upload Report</>}</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
export default AdminReports;
