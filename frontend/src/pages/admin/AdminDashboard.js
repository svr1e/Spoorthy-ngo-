import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Rocket, UserPlus, Award, Camera, 
  Image, Smartphone, FolderOpen, Settings 
} from 'lucide-react';
import API from '../../utils/api';
import './Admin.css';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ projects: 0, volunteers: 0, donors: 0, gallery: 0 });

  useEffect(() => {
    Promise.allSettled([
      API.get('/projects').then(r => r.data.length),
      API.get('/volunteers').then(r => r.data.length),
      API.get('/donors').then(r => r.data.length),
      API.get('/gallery').then(r => r.data.length),
    ]).then(([p, v, d, g]) => setStats({
      projects: p.value || 0, volunteers: v.value || 0,
      donors: d.value || 0, gallery: g.value || 0
    }));
  }, []);

  const cards = [
    { label: 'Total Projects', value: stats.projects, icon: <Rocket />, color: '#d1fae5', link: '/admin/projects' },
    { label: 'Volunteers', value: stats.volunteers, icon: <UserPlus />, color: '#dbeafe', link: '/admin/volunteers' },
    { label: 'Donors', value: stats.donors, icon: <Award />, color: '#fef3c7', link: '/admin/donors' },
    { label: 'Gallery Photos', value: stats.gallery, icon: <Camera />, color: '#fce7f3', link: '/admin/gallery' },
  ];

  const quickLinks = [
    { label: 'Update Hero Slides', icon: <Image />, path: '/admin/slides', desc: 'Edit homepage slideshow images' },
    { label: 'Set Donation QR', icon: <Smartphone />, path: '/admin/settings', desc: 'Upload UPI QR code & ID' },
    { label: 'Add Project', icon: <Rocket />, path: '/admin/projects', desc: 'Publish a new project' },
    { label: 'Upload Report', icon: <FolderOpen />, path: '/admin/reports', desc: 'Add annual or project report' },
    { label: 'View Volunteers', icon: <UserPlus />, path: '/admin/volunteers', desc: 'Review new applications' },
    { label: 'Site Settings', icon: <Settings />, path: '/admin/settings', desc: 'Contact info, social links' },
  ];

  return (
    <div>
      <div className="admin-page-header">
        <h1>Dashboard</h1>
        <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>Welcome back! Here's an overview of your NGO.</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 28 }}>
        {cards.map(c => (
          <Link to={c.link} key={c.label} className="stat-mini" style={{ textDecoration: 'none', transition: 'all 0.2s' }} onMouseEnter={e => e.currentTarget.style.boxShadow='var(--shadow-lg)'} onMouseLeave={e => e.currentTarget.style.boxShadow='none'}>
            <div className="stat-mini-icon" style={{ background: c.color }}>{c.icon}</div>
            <div><div className="stat-mini-val">{c.value}</div><div className="stat-mini-label">{c.label}</div></div>
          </Link>
        ))}
      </div>

      <h2 style={{ fontFamily: "'Lora', serif", fontSize: '1.15rem', marginBottom: 16 }}>Quick Actions</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        {quickLinks.map(q => (
          <Link to={q.path} key={q.label} className="admin-card" style={{ textDecoration: 'none', transition: 'all 0.2s', cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--green)'; e.currentTarget.style.background = 'var(--green-pale)'; }} onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'white'; }}>
            <div style={{ fontSize: 28, marginBottom: 10 }}>{q.icon}</div>
            <div style={{ fontWeight: 600, marginBottom: 4 }}>{q.label}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: 13 }}>{q.desc}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
