import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Smartphone, CreditCard, CheckCircle, Lock, Loader2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import API from '../utils/api';
import toast from 'react-hot-toast';
import './Donate.css';

const AMOUNTS = [500, 1000, 2500, 5000, 10000];

export default function Donate() {
  const [settings, setSettings] = useState({});
  const [amount, setAmount] = useState(1000);
  const [custom, setCustom] = useState('');
  const [method, setMethod] = useState('upi');
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '', anonymous: false });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    API.get('/settings').then(r => setSettings(r.data || {})).catch(() => {});
  }, []);

  const finalAmount = custom ? parseInt(custom) : amount;

  const handleUPISubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone) return toast.error('Please fill required fields');
    if (!finalAmount || finalAmount < 10) return toast.error('Minimum donation is ₹10');
    setLoading(true);
    try {
      await API.post('/donations/verify', {
        name: form.name, email: form.email, amount: finalAmount,
        anonymous: form.anonymous, message: form.message,
        paymentId: `UPI-${Date.now()}`, orderId: `UPI-ORDER-${Date.now()}`
      });
      navigate('/thank-you', { state: { name: form.name, amount: finalAmount } });
    } catch {
      toast.error('Something went wrong. Please try again.');
    } finally { setLoading(false); }
  };

  const handleRazorpay = async () => {
    if (!form.name || !form.email) return toast.error('Please fill your name and email first');
    if (!finalAmount || finalAmount < 10) return toast.error('Minimum donation is ₹10');
    setLoading(true);
    try {
      const { data } = await API.post('/donations/create-order', { amount: finalAmount, ...form });
      const options = {
        key: data.keyId || 'rzp_test_xxxxx',
        amount: finalAmount * 100,
        currency: 'INR',
        name: 'Spoorthy NGO',
        description: 'Donation',
        order_id: data.orderId,
        handler: async (response) => {
          await API.post('/donations/verify', {
            ...form, amount: finalAmount,
            paymentId: response.razorpay_payment_id,
            orderId: response.razorpay_order_id,
          });
          navigate('/thank-you', { state: { name: form.name, amount: finalAmount } });
        },
        prefill: { name: form.name, email: form.email, contact: form.phone },
        theme: { color: '#1a7f5a' }
      };
      if (window.Razorpay) {
        new window.Razorpay(options).open();
      } else {
        toast.error('Razorpay not loaded. Please use UPI method.');
      }
    } catch { toast.error('Failed to initiate payment.'); }
    finally { setLoading(false); }
  };

  return (
    <div>
      <PageHeader tag="Make a Difference" title="Donate to Spoorthy" subtitle="Your generosity directly impacts lives. All donations are 80G tax exempt." />
      <section className="page-section">
        <div className="container donate-layout" style={{ gap: 'var(--space-2xl)' }}>
          {/* Left: Form */}
          <div className="donate-form-card card" style={{ padding: 'var(--space-2xl)' }}>
            <h3 style={{ marginBottom: 'var(--space-xl)', fontFamily: "'Lora', serif" }}>Choose Donation Amount</h3>
            <div className="amount-grid" style={{ gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
              {AMOUNTS.map(a => (
                <button key={a} className={`amount-btn ${!custom && amount === a ? 'active' : ''}`}
                  onClick={() => { setAmount(a); setCustom(''); }}>
                  ₹{a.toLocaleString()}
                </button>
              ))}
            </div>
            <div className="form-group">
              <label>Custom Amount (₹)</label>
              <input className="input" type="number" min="10" placeholder="Enter custom amount"
                value={custom} onChange={e => { setCustom(e.target.value); }} />
            </div>

            <div className="donation-total" style={{ margin: 'var(--space-xl) 0', padding: 'var(--space-lg)', borderRadius: 12 }}>
              <span style={{ fontSize: '1.1rem' }}>Donation Amount:</span>
              <strong style={{ fontSize: '1.8rem' }}>₹{(finalAmount || 0).toLocaleString()}</strong>
            </div>

            <hr style={{ margin: 'var(--space-2xl) 0', border: 'none', borderTop: '1px solid var(--border)' }} />

            <h3 style={{ marginBottom: 'var(--space-lg)', fontFamily: "'Lora', serif" }}>Payment Method</h3>
            <div className="method-tabs" style={{ gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
              <button className={`method-tab ${method === 'upi' ? 'active' : ''}`} onClick={() => setMethod('upi')}>
                <Smartphone size={18} /> UPI / QR
              </button>
              <button className={`method-tab ${method === 'card' ? 'active' : ''}`} onClick={() => setMethod('card')}>
                <CreditCard size={18} /> Card (Razorpay)
              </button>
            </div>

            {method === 'upi' && (
              <div className="upi-section" style={{ padding: 'var(--space-lg)', borderRadius: 16 }}>
                {(settings?.donationQR || settings?.qrCodeUrl) && (
                  <div className="qr-wrap" style={{ marginBottom: 'var(--space-lg)' }}>
                    <img 
                      src={String(settings.donationQR || settings.qrCodeUrl).startsWith('http') 
                        ? (settings.donationQR || settings.qrCodeUrl) 
                        : `http://localhost:5002${settings.donationQR || settings.qrCodeUrl}`} 
                      alt="QR Code" 
                      className="qr-img" 
                    />
                    <p className="qr-label" style={{ marginTop: 'var(--space-sm)' }}>Scan to Pay</p>
                  </div>
                )}
                <div className="upi-id-box" style={{ padding: 'var(--space-md)', borderRadius: 10 }}>
                  <strong>UPI ID:</strong> <span>{String(settings?.upiId || 'spoorthy@upi')}</span>
                  <button onClick={() => { navigator.clipboard.writeText(String(settings?.upiId || 'spoorthy@upi')); toast.success('UPI ID copied!'); }} className="copy-btn">Copy</button>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 'var(--space-md)' }}>Pay via any UPI app and fill the form below to confirm your donation.</p>
              </div>
            )}

            <hr style={{ margin: 'var(--space-2xl) 0', border: 'none', borderTop: '1px solid var(--border)' }} />

            <h3 style={{ marginBottom: 'var(--space-lg)', fontFamily: "'Lora', serif" }}>Your Details</h3>
            <form onSubmit={method === 'upi' ? handleUPISubmit : e => { e.preventDefault(); handleRazorpay(); }}>
              <div className="grid-2" style={{ gap: 'var(--space-lg)' }}>
                <div className="form-group">
                  <label>Full Name *</label>
                  <input className="input" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Your name" />
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input className="input" type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="your@email.com" />
                </div>
              </div>
              <div className="form-group">
                <label>Phone *</label>
                <input className="input" required value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="+91 98765 43210" />
              </div>
              <div className="form-group">
                <label>Message (optional)</label>
                <textarea className="input" rows={3} value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Share why you're donating..." />
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-xl)', cursor: 'pointer', fontSize: 14 }}>
                <input type="checkbox" checked={form.anonymous} onChange={e => setForm({...form, anonymous: e.target.checked})} />
                Make my donation anonymous
              </label>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '16px' }} disabled={loading}>
                {loading ? (
                  <><Loader2 size={20} className="animate-spin" /> Processing...</>
                ) : method === 'upi' ? (
                  <><CheckCircle size={20} /> Confirm UPI Donation</>
                ) : (
                  <><CreditCard size={20} /> Pay with Razorpay</>
                )}
              </button>
            </form>
          </div>

          {/* Right: Info */}
          <div className="donate-sidebar" style={{ gap: 'var(--space-xl)' }}>
            <div className="card" style={{ padding: 'var(--space-xl)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-md)', color: 'var(--green)' }}>
                <Lock size={22} />
                <h4 style={{ margin: 0, fontSize: '1.1rem' }}>100% Secure & Transparent</h4>
              </div>
              <ul style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 2, paddingLeft: 20 }}>
                <li>SSL encrypted transactions</li>
                <li>80G tax exemption certificate</li>
                <li>Instant email receipt</li>
                <li>Funds used 100% for programs</li>
              </ul>
            </div>
            <div className="card" style={{ padding: 'var(--space-xl)' }}>
              <h4 style={{ marginBottom: 'var(--space-lg)', color: 'var(--green)', fontSize: '1.1rem' }}>Your Impact</h4>
              {[['₹500', 'Provides books for 2 children'], ['₹1,000', 'Funds a health checkup for a family'], ['₹5,000', 'Supports a scholarship for a year'], ['₹10,000', 'Builds a small water purification unit']].map(([a, d]) => (
                <div key={a} style={{ display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-md)', fontSize: 14 }}>
                  <span style={{ fontWeight: 700, color: 'var(--green)', minWidth: 65 }}>{a}</span>
                  <span style={{ color: 'var(--text-muted)', lineHeight: 1.5 }}>{d}</span>
                </div>
              ))}
            </div>
            <div className="card" style={{ padding: 'var(--space-xl)', background: 'var(--green)', color: 'white', borderRadius: 20 }}>
              <h4 style={{ marginBottom: 'var(--space-md)', fontSize: '1.1rem' }}>Bank Transfer</h4>
              <div style={{ fontSize: 14, lineHeight: 2.2, opacity: 0.95 }}>
                <div><strong>Account:</strong> Spoorthy NGO</div>
                <div><strong>Bank:</strong> State Bank of India</div>
                <div><strong>A/C No:</strong> 1234567890</div>
                <div><strong>IFSC:</strong> SBIN0012345</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
