import React, { useState, useEffect } from 'react';
import { Trash2, Download, Plus, Save, Loader2 } from 'lucide-react';
import API from '../../utils/api';
import toast from 'react-hot-toast';
import './Admin.css';

export function AdminDonors() {
  const [donors, setDonors] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', amount: '', year: new Date().getFullYear().toString(), message: '', transactionId: '', anonymous: false });

  const load = () => API.get('/donors/all').then(r => setDonors(Array.isArray(r.data) ? r.data : [])).catch(() => setDonors([]));
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post('/donors', { ...form, amount: Number(form.amount) });
      toast.success('Donor added successfully!');
      setShowModal(false);
      setForm({ name: '', amount: '', year: new Date().getFullYear().toString(), message: '', transactionId: '', anonymous: false });
      load();
    } catch (err) {
      toast.error('Failed to add donor');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete?')) return;
    try {
      await API.delete(`/donors/${id}`);
      toast.success('Deleted');
      load();
    } catch {
      toast.error('Delete failed.');
    }
  };

  const total = donors.reduce((s, d) => s + (Number(d.amount) || 0), 0);
  const exportCSV = () => window.open('http://localhost:5002/api/donors/export/csv');

  return (
    <div>
      <div className="admin-page-header">
        <h1>Donors ({donors.length})</h1>
        <div style={{ display: 'flex', gap: 12 }}>
          <button className="btn btn-outline" onClick={exportCSV}>📥 Export CSV</button>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={18} /> Add Donor</button>
        </div>
      </div>

      <div style={{ background: 'var(--green)', color: 'white', borderRadius: 12, padding: '16px 24px', marginBottom: 20, display: 'inline-block' }}>
        <div style={{ fontSize: 12, opacity: 0.8 }}>Total Received</div>
        <div style={{ fontSize: 28, fontWeight: 700 }}>₹{total.toLocaleString()}</div>
      </div>

      <div className="admin-card" style={{ padding: 0, overflow: 'auto' }}>
        <table className="admin-table">
          <thead><tr><th>Name</th><th>Amount</th><th>Year</th><th>Transaction ID</th><th>Message</th><th>Actions</th></tr></thead>
          <tbody>
            {donors.map(d => (
              <tr key={d.id}>
                <td style={{ fontWeight: 500 }}>{d.name} {d.anonymous && <span className="badge badge-gray">Anon</span>}</td>
                <td style={{ fontWeight: 700, color: 'var(--green)' }}>₹{Number(d.amount || 0).toLocaleString()}</td>
                <td>{d.year}</td>
                <td style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'monospace' }}>{d.transactionId || '—'}</td>
                <td style={{ fontSize: 13, color: 'var(--text-muted)', maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis' }}>{d.message || '—'}</td>
                <td><button className="action-btn delete" onClick={() => handleDelete(d.id)}><Trash2 size={14} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add Manual Donor</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Donor Name *</label>
                <input required className="input" value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Full Name" />
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label>Amount (₹) *</label>
                  <input required type="number" className="input" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} placeholder="5000" />
                </div>
                <div className="form-group">
                  <label>Year</label>
                  <input className="input" value={form.year} onChange={e => setForm({...form, year: e.target.value})} placeholder="2024" />
                </div>
              </div>
              <div className="form-group">
                <label>Transaction ID / Reference (optional)</label>
                <input className="input" value={form.transactionId} onChange={e => setForm({...form, transactionId: e.target.value})} placeholder="UPI Ref / Bank Txn" />
              </div>
              <div className="form-group">
                <label>Message (optional)</label>
                <textarea className="input" rows={2} value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Donor's note" />
              </div>
              <div className="form-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                  <input type="checkbox" checked={form.anonymous} onChange={e => setForm({...form, anonymous: e.target.checked})} />
                  Display as Anonymous
                </label>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', display: 'flex', alignItems: 'center', gap: '8px' }} disabled={loading}>
                {loading ? <><Loader2 className="animate-spin" size={18} /> Saving...</> : <><Save size={18} /> Add Donor</>}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
export default AdminDonors;
