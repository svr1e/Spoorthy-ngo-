import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Facebook, Twitter, Instagram, Youtube, Loader2, CheckCircle } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import API from '../utils/api';
import toast from 'react-hot-toast';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post('/contact', form);
      setSubmitted(true);
      toast.success('Message sent successfully!');
    } catch (err) {
      console.error('Contact error:', err);
      toast.error('Failed to send message. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    { 
      icon: <Phone size={24} />, 
      title: 'Call Us', 
      details: '+91 98765 43210', 
      sub: 'Mon - Fri, 9:00 AM - 6:00 PM' 
    },
    { 
      icon: <Mail size={24} />, 
      title: 'Email Us', 
      details: 'contact@spoorthyngo.org', 
      sub: 'We usually reply within 24 hours' 
    },
    { 
      icon: <MapPin size={24} />, 
      title: 'Visit Us', 
      details: 'SPOORTHY ORGANIZATION, Uppal', 
      sub: 'Hyderabad, Telangana - 500039' 
    }
  ];

  return (
    <div>
      <PageHeader 
        tag="Get In Touch" 
        title="Contact Us" 
        subtitle="Have questions or want to collaborate? We'd love to hear from you. Reach out via the form or our contact details below." 
      />

      <section className="page-section">
        <div className="container">
          <div className="grid-2" style={{ gap: 'var(--space-4xl)', alignItems: 'start' }}>
            
            {/* Left: Contact Form */}
            <div className="card" style={{ padding: 'var(--space-3xl)' }}>
              {submitted ? (
                <div style={{ textAlign: 'center', padding: 'var(--space-2xl) 0' }}>
                  <div style={{ color: 'var(--green)', marginBottom: 'var(--space-md)' }}>
                    <CheckCircle size={64} />
                  </div>
                  <h2 style={{ marginBottom: 'var(--space-sm)' }}>Message Sent!</h2>
                  <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                    Thank you for reaching out. Our team has received your message and will get back to you shortly.
                  </p>
                  <button 
                    className="btn btn-primary" 
                    style={{ marginTop: 'var(--space-xl)' }}
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <h3 style={{ marginBottom: 'var(--space-xl)', fontFamily: "'Lora', serif" }}>Send us a Message</h3>
                  <form onSubmit={handleSubmit}>
                    <div className="grid-2" style={{ gap: 'var(--space-lg)' }}>
                      <div className="form-group">
                        <label>Full Name *</label>
                        <input 
                          required 
                          className="input" 
                          value={form.name} 
                          onChange={e => setForm({...form, name: e.target.value})} 
                          placeholder="Your name" 
                        />
                      </div>
                      <div className="form-group">
                        <label>Email Address *</label>
                        <input 
                          required 
                          type="email" 
                          className="input" 
                          value={form.email} 
                          onChange={e => setForm({...form, email: e.target.value})} 
                          placeholder="your@email.com" 
                        />
                      </div>
                    </div>
                    <div className="grid-2" style={{ gap: 'var(--space-lg)' }}>
                      <div className="form-group">
                        <label>Phone Number</label>
                        <input 
                          className="input" 
                          value={form.phone} 
                          onChange={e => setForm({...form, phone: e.target.value})} 
                          placeholder="+91 98765 43210" 
                        />
                      </div>
                      <div className="form-group">
                        <label>Subject *</label>
                        <input 
                          required 
                          className="input" 
                          value={form.subject} 
                          onChange={e => setForm({...form, subject: e.target.value})} 
                          placeholder="How can we help?" 
                        />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Your Message *</label>
                      <textarea 
                        required 
                        className="input" 
                        rows={5} 
                        value={form.message} 
                        onChange={e => setForm({...form, message: e.target.value})} 
                        placeholder="Type your message here..." 
                      />
                    </div>
                    <button 
                      type="submit" 
                      className="btn btn-primary" 
                      style={{ width: '100%', justifyContent: 'center', padding: '16px' }} 
                      disabled={loading}
                    >
                      {loading ? (
                        <><Loader2 size={20} className="animate-spin" /> Sending...</>
                      ) : (
                        <><Send size={20} /> Send Message</>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>

            {/* Right: Info & Map */}
            <div>
              <div style={{ marginBottom: 'var(--space-3xl)' }}>
                <h3 style={{ marginBottom: 'var(--space-xl)', fontFamily: "'Lora', serif" }}>Contact Information</h3>
                <div style={{ display: 'grid', gap: 'var(--space-xl)' }}>
                  {contactInfo.map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', gap: 'var(--space-lg)', alignItems: 'start' }}>
                      <div style={{ 
                        width: 48, 
                        height: 48, 
                        borderRadius: 12, 
                        background: 'var(--green-pale)', 
                        color: 'var(--green)', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        flexShrink: 0
                      }}>
                        {item.icon}
                      </div>
                      <div>
                        <h4 style={{ margin: '0 0 4px 0', fontSize: '1.1rem' }}>{item.title}</h4>
                        <div style={{ fontWeight: 600, color: 'var(--text)', marginBottom: 2 }}>{item.details}</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{item.sub}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: 'var(--space-3xl)' }}>
                <h3 style={{ marginBottom: 'var(--space-xl)', fontFamily: "'Lora', serif" }}>Follow Us</h3>
                <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                  {[
                    { icon: <Facebook size={20} />, link: '#' },
                    { icon: <Twitter size={20} />, link: '#' },
                    { icon: <Instagram size={20} />, link: '#' },
                    { icon: <Youtube size={20} />, link: '#' }
                  ].map((social, i) => (
                    <a 
                      key={i} 
                      href={social.link} 
                      style={{ 
                        width: 40, 
                        height: 40, 
                        borderRadius: 10, 
                        background: 'var(--text)', 
                        color: 'white', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseOver={e => e.currentTarget.style.background = 'var(--primary)'}
                      onMouseOut={e => e.currentTarget.style.background = 'var(--text)'}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>

              {/* Google Maps View */}
              <div className="card" style={{ height: 300, background: 'var(--bg-soft)', overflow: 'hidden', position: 'relative', border: 'none' }}>
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.226126963689!2d78.68393!3d17.448887799999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb77370677e789%3A0x4ff32a740bfdf3d4!2sSPOORTHY%20ORGANIZATION!5e0!3m2!1sen!2sin!4v1772463620879!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Spoorthy Organization Location"
                ></iframe>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ Preview or Secondary CTA */}
      <section className="page-section section-alt" style={{ textAlign: 'center' }}>
        <div className="container">
          <h2 className="section-title">Want to Join our Team?</h2>
          <p className="section-subtitle">
            We're always looking for passionate volunteers and professionals to help us grow.
          </p>
          <div style={{ marginTop: 'var(--space-2xl)', display: 'flex', gap: 'var(--space-lg)', justifyContent: 'center' }}>
            <a href="/volunteer" className="btn btn-primary">Join as Volunteer</a>
            <a href="/about" className="btn btn-secondary">Learn More</a>
          </div>
        </div>
      </section>
    </div>
  );
}
