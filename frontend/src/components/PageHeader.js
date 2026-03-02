import React from 'react';

export default function PageHeader({ tag, title, subtitle }) {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #0f4a2e, #1a7f5a)',
      color: 'white',
      padding: '100px 0 60px',
      marginBottom: 0,
    }}>
      <div className="container">
        {tag && <span style={{ display: 'inline-block', background: 'rgba(255,255,255,0.15)', padding: '4px 16px', borderRadius: 50, fontSize: 13, marginBottom: 12 }}>{tag}</span>}
        <h1 style={{ fontFamily: "'Lora', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, marginBottom: 12 }}>{title}</h1>
        {subtitle && <p style={{ opacity: 0.8, fontSize: '1.05rem', maxWidth: 600 }}>{subtitle}</p>}
      </div>
    </div>
  );
}
