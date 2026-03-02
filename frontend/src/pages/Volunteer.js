import React, { useState } from 'react';
import { PartyPopper, Loader2, UserPlus } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import API from '../utils/api';
import toast from 'react-hot-toast';

export default function Volunteer() {
  const [form, setForm] = useState({ fullName: '', phone: '', email: '', city: '', skills: '', availability: '', reason: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post('/volunteers/register', form);
      setSubmitted(true);
      toast.success('Registration submitted!');
    } catch { toast.error('Something went wrong. Try again.'); }
    finally { setLoading(false); }
  };

  return (
    <div>
      <PageHeader tag="Join Us" title="Become a Volunteer" subtitle="Your time and skills can transform lives. Join our growing family of changemakers." />
      <section className="page-section">
        <div className="container" style={{ maxWidth: 800 }}>
          {submitted ? (
            <div className="card" style={{ padding: 60, textAlign: 'center' }}>
              <div style={{ color: 'var(--green)', marginBottom: 16 }}><PartyPopper size={64} /></div>
              <h2 style={{ color: 'var(--green)', marginBottom: 12 }}>Thank You for Volunteering!</h2>
              <p style={{ color: 'var(--text-muted)' }}>We've received your application. Our team will contact you within 3-5 working days.</p>
            </div>
          ) : (
            <div className="card" style={{ padding: 40 }}>
              <h3 style={{ marginBottom: 28, fontFamily: "'Lora', serif" }}>Volunteer Registration Form</h3>
              <form onSubmit={handleSubmit}>
                <div className="grid-2">
                  <div className="form-group"><label>Full Name *</label><input required className="input" value={form.fullName} onChange={e => setForm({...form, fullName: e.target.value})} placeholder="Your full name" /></div>
                  <div className="form-group"><label>Phone *</label><input required className="input" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="+91 98765 43210" /></div>
                  <div className="form-group"><label>Email *</label><input required type="email" className="input" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="your@email.com" /></div>
                  <div className="form-group"><label>City</label><input className="input" value={form.city} onChange={e => setForm({...form, city: e.target.value})} placeholder="Your city" /></div>
                </div>
                <div className="form-group"><label>Skills</label><input className="input" value={form.skills} onChange={e => setForm({...form, skills: e.target.value})} placeholder="e.g., Teaching, Medical, IT, Event Management" /></div>
                <div className="form-group">
                  <label>Availability</label>
                  <select className="input" value={form.availability} onChange={e => setForm({...form, availability: e.target.value})}>
                    <option value="">Select availability</option>
                    <option>Weekdays</option><option>Weekends</option><option>Both</option><option>Full-time</option>
                  </select>
                </div>
                <div className="form-group"><label>Why do you want to join?</label><textarea className="input" rows={4} value={form.reason} onChange={e => setForm({...form, reason: e.target.value})} placeholder="Tell us your motivation..." /></div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', gap: 8 }} disabled={loading}>
                  {loading ? (
                    <><Loader2 size={18} className="animate-spin" /> Submitting...</>
                  ) : (
                    <><UserPlus size={18} /> Submit Application</>
                  )}
                </button>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
