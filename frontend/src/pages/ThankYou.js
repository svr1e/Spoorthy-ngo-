import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

export default function ThankYou() {
  const { state } = useLocation();
  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '120px 24px 60px' }}>
      <div style={{ textAlign: 'center', maxWidth: 560 }}>
        <div style={{ color: 'var(--green)', marginBottom: 20 }}><Heart size={80} fill="currentColor" /></div>
        <h1 style={{ fontFamily: "'Lora', serif", color: 'var(--green)', marginBottom: 12, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)' }}>Thank You, {state?.name || 'Generous Soul'}!</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: 1.7, marginBottom: 12 }}>
          Your donation of <strong style={{ color: 'var(--green)' }}>₹{state?.amount?.toLocaleString() || ''}</strong> has been received and will be used to create real, lasting change in communities that need it most.
        </p>
        <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 32 }}>A receipt has been sent to your email. This donation qualifies for 80G tax deduction.</p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn-primary">Back to Home</Link>
          <Link to="/projects" className="btn btn-outline">View Our Projects</Link>
        </div>
      </div>
    </div>
  );
}
