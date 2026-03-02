import React, { useState, useEffect } from 'react';
import { Trash2, Mail, Phone, Calendar } from 'lucide-react';
import API from '../../utils/api';
import toast from 'react-hot-toast';
import './Admin.css';
export default function AdminVolunteers() {
  const [volunteers, setVolunteers] = useState([]);
  const [filter, setFilter] = useState('all');

  const load = () => {
    const params = filter !== 'all' ? `?status=${filter}` : '';
    API.get(`/volunteers${params}`).then(r => {
      const data = Array.isArray(r.data) ? r.data : [];
      setVolunteers(data);
    }).catch(() => setVolunteers([]));
  };
  useEffect(() => { load(); }, [filter]);

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/volunteers/${id}/status`, { status });
      toast.success(`Application ${status}`);
      load();
    } catch {
      toast.error('Update failed.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete?')) return;
    try {
      await API.delete(`/volunteers/${id}`);
      toast.success('Deleted');
      load();
    } catch {
      toast.error('Delete failed.');
    }
  };

  const exportCSV = () => { window.open('http://localhost:5002/api/volunteers/export/csv'); };

  return (
    <div>
      <div className="admin-page-header">
        <h1>Volunteer Applications</h1>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-outline" onClick={exportCSV}>📥 Export CSV</button>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {[['all', 'All'], ['pending', 'Pending'], ['approved', 'Approved'], ['rejected', 'Rejected']].map(([v, l]) => (
          <button key={v} onClick={() => setFilter(v)} className={`btn ${filter === v ? 'btn-primary' : 'btn-outline'}`} style={{ padding: '7px 16px', fontSize: 13 }}>{l}</button>
        ))}
      </div>
      <div className="admin-card" style={{ padding: 0, overflow: 'auto' }}>
        <table className="admin-table">
          <thead><tr><th>Name</th><th>Email</th><th>City</th><th>Skills</th><th>Availability</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {volunteers.map(v => (
              <tr key={v.id}>
                <td style={{ fontWeight: 500 }}>{v.fullName}</td>
                <td style={{ fontSize: 13, color: 'var(--text-muted)' }}>{v.email}</td>
                <td style={{ fontSize: 13 }}>{v.city}</td>
                <td style={{ fontSize: 13, maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{v.skills}</td>
                <td style={{ fontSize: 13 }}>{v.availability}</td>
                <td><span className={`badge ${v.status === 'approved' ? 'badge-green' : v.status === 'rejected' ? 'badge-orange' : 'badge-gray'}`}>{v.status}</span></td>
                <td>
                  <div style={{ display: 'flex', gap: 4 }}>
                    {v.status !== 'approved' && <button className="action-btn approve" onClick={() => updateStatus(v.id, 'approved')}>✓ Approve</button>}
                    {v.status !== 'rejected' && <button className="action-btn reject" onClick={() => updateStatus(v.id, 'rejected')}>✗ Reject</button>}
                    <button className="action-btn delete" onClick={() => handleDelete(v.id)}><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {volunteers.length === 0 && <div className="empty-state"><h3>No applications found</h3></div>}
      </div>
    </div>
  );
}
