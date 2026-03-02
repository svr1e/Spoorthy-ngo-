import React, { useState, useEffect } from 'react';
import { 
  Settings, Smartphone, Loader2, 
  Upload, Scale, Save 
} from 'lucide-react';
import API from '../../utils/api';
import toast from 'react-hot-toast';
import './Admin.css';

export default function AdminSettings() {
  const [settings, setSettings] = useState({ upiId: '', upiName: 'Spoorthy NGO', razorpayKeyId: '', orgName: 'Spoorthy NGO', phone: '', email: '', address: '' });
  const [qrFile, setQrFile] = useState(null);
  const [qrPreview, setQrPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [qrLoading, setQrLoading] = useState(false);

  useEffect(() => {
    API.get('/settings').then(r => {
      setSettings(prev => ({ ...prev, ...r.data }));
      const qr = r.data.donationQR || r.data.qrCodeUrl;
      if (qr) setQrPreview(qr.startsWith('http') ? qr : `http://localhost:5002${qr}`);
    }).catch(() => {});
  }, []);

  const handleQR = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setQrFile(f);
    setQrPreview(URL.createObjectURL(f));
  };

  const uploadQR = async () => {
    if (!qrFile) return;
    setQrLoading(true);
    try {
      const fd = new FormData();
      fd.append('donationQR', qrFile);
      const r = await API.post('/settings/upload-qr', fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('QR Code uploaded!');
      const newUrl = r.data.url || r.data.donationQR;
      setQrPreview(newUrl.startsWith('http') ? newUrl : `http://localhost:5002${newUrl}`);
      setSettings(prev => ({ ...prev, donationQR: newUrl, qrCodeUrl: newUrl }));
      setQrFile(null);
    } catch (err) { 
      console.error('QR upload error:', err);
      toast.error('QR upload failed'); 
    }
    finally { setQrLoading(false); }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.put('/settings', settings);
      toast.success('Settings saved!');
    } catch { toast.error('Failed to save settings.'); }
    finally { setLoading(false); }
  };

  const set = (key, val) => setSettings(prev => ({ ...prev, [key]: val }));

  return (
    <div>
      <div className="admin-page-header">
        <h1 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><Settings size={28} /> Site Settings</h1>
      </div>
      <form onSubmit={handleSave}>
        <div style={{ display: 'grid', gap: 24 }}>

          {/* Donation Settings */}
          <div className="admin-card">
            <h3 style={{ marginBottom: 20, paddingBottom: 12, borderBottom: '1px solid var(--border)', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Smartphone size={20} /> Donation & Payment Settings
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
              <div>
                <div className="form-group"><label>UPI ID</label><input value={settings.upiId || ''} onChange={e => set('upiId', e.target.value)} placeholder="yourorg@upi" /></div>
                <div className="form-group"><label>UPI Display Name</label><input value={settings.upiName || ''} onChange={e => set('upiName', e.target.value)} placeholder="Spoorthy NGO" /></div>
                <div className="form-group"><label>Razorpay Key ID (optional)</label><input value={settings.razorpayKeyId || ''} onChange={e => set('razorpayKeyId', e.target.value)} placeholder="rzp_live_xxxx" /></div>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 500, fontSize: 14 }}>Donation QR Code</label>
                <div style={{ border: '2px dashed var(--border)', borderRadius: 12, padding: 20, textAlign: 'center', cursor: 'pointer', background: 'var(--bg-soft)' }} onClick={() => document.getElementById('qr-upload').click()}>
                  {qrPreview ? (
                    <><img src={qrPreview} alt="QR" style={{ width: 160, height: 160, objectFit: 'contain', borderRadius: 8 }} />
                    <p style={{ fontSize: 12, color: '#888', marginTop: 8 }}>Click to change</p></>
                  ) : (
                    <div style={{ padding: '24px 0' }}>
                      <div style={{ fontSize: 40, marginBottom: 8, display: 'flex', justifyContent: 'center' }}><Smartphone size={40} /></div>
                      <div style={{ fontSize: 14, fontWeight: 500 }}>Upload Donation QR Code</div>
                      <div style={{ fontSize: 12, color: '#888', marginTop: 4 }}>PNG/JPG of your UPI QR</div>
                    </div>
                  )}
                  <input id="qr-upload" type="file" accept="image/*" style={{ display: 'none' }} onChange={handleQR} />
                </div>
                {qrFile && (
                  <button type="button" className="btn btn-primary" style={{ marginTop: 12, width: '100%', justifyContent: 'center', display: 'flex', alignItems: 'center', gap: '8px' }} onClick={uploadQR} disabled={qrLoading}>
                    {qrLoading ? <><Loader2 className="animate-spin" size={18} /> Uploading...</> : <><Upload size={18} /> Upload QR Code</>}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Organization Info */}
          <div className="admin-card">
            <h3 style={{ marginBottom: 20, paddingBottom: 12, borderBottom: '1px solid var(--border)', color: 'var(--primary)' }}>🏢 Organization Info</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div className="form-group"><label>Org Name</label><input value={settings.orgName || ''} onChange={e => set('orgName', e.target.value)} /></div>
              <div className="form-group"><label>Phone</label><input value={settings.phone || ''} onChange={e => set('phone', e.target.value)} /></div>
              <div className="form-group"><label>Email</label><input value={settings.email || ''} onChange={e => set('email', e.target.value)} /></div>
            </div>
            <div className="form-group"><label>Address</label><textarea rows={2} value={settings.address || ''} onChange={e => set('address', e.target.value)} /></div>
          </div>

          {/* Legal */}
          <div className="admin-card">
            <h3 style={{ marginBottom: 20, paddingBottom: 12, borderBottom: '1px solid var(--border)', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Scale size={20} /> Legal Registration Details
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {[['regNumber','Registration No.'],['panNumber','PAN Number'],['fcraNumber','FCRA Number'],['sec80GNumber','80G Certificate No.']].map(([k,l]) => (
                <div className="form-group" key={k}><label>{l}</label><input value={settings[k] || ''} onChange={e => set(k, e.target.value)} /></div>
              ))}
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ padding: '14px 40px', display: 'flex', alignItems: 'center', gap: '8px' }} disabled={loading}>
            {loading ? <><Loader2 className="animate-spin" size={20} /> Saving...</> : <><Save size={20} /> Save All Settings</>}
          </button>
        </div>
      </form>
    </div>
  );
}
