import React, { useEffect, useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Image, Rocket, Pin, Camera, UserPlus, 
  Award, FolderOpen, Newspaper, Users, Settings, 
  Globe, LogOut 
} from 'lucide-react';
import API from '../../utils/api';
import './Admin.css';

const NAV = [
  { path: '/admin', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
  { path: '/admin/slides', label: 'Hero Slides', icon: <Image size={18} /> },
  { path: '/admin/projects', label: 'Projects', icon: <Rocket size={18} /> },
  { path: '/admin/gallery', label: 'Gallery', icon: <Camera size={18} /> },
  { path: '/admin/volunteers', label: 'Volunteers', icon: <UserPlus size={18} /> },
  { path: '/admin/donors', label: 'Donors', icon: <Award size={18} /> },
  { path: '/admin/reports', label: 'Reports', icon: <FolderOpen size={18} /> },
  { path: '/admin/media', label: 'Paper Media', icon: <Newspaper size={18} /> },
  { path: '/admin/committee', label: 'Committee', icon: <Users size={18} /> },
  { path: '/admin/settings', label: 'Settings', icon: <Settings size={18} /> },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const admin = JSON.parse(localStorage.getItem('spoorthy_admin') || '{}');

  useEffect(() => {
    const token = localStorage.getItem('spoorthy_token');
    if (!token) { navigate('/admin/login'); return; }
    API.post('/auth/verify').catch(() => { localStorage.removeItem('spoorthy_token'); navigate('/admin/login'); });
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem('spoorthy_token');
    localStorage.removeItem('spoorthy_admin');
    navigate('/admin/login');
  };

  return (
    <div className="admin-layout">
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <img src="/logo.png" alt="Logo" style={{ height: 32 }} />
          <div>
            <div className="sidebar-title">Spoorthy</div>
            <div className="sidebar-sub">Admin Panel</div>
          </div>
        </div>
        <nav className="sidebar-nav">
          {NAV.map(n => (
            <Link key={n.path} to={n.path} className={`sidebar-link ${location.pathname === n.path ? 'active' : ''}`} onClick={() => setSidebarOpen(false)}>
              <span className="nav-icon">{n.icon}</span> {n.label}
            </Link>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="admin-user">
            <div className="user-avatar">{(admin.name || 'A')[0]}</div>
            <div><div style={{ fontWeight: 600, fontSize: 13 }}>{admin.name || 'Admin'}</div><div style={{ fontSize: 11, opacity: 0.7 }}>{admin.email}</div></div>
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <Link to="/" target="_blank" className="sidebar-btn" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Globe size={14} /> Site</Link>
            <button onClick={logout} className="sidebar-btn danger" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><LogOut size={14} /> Logout</button>
          </div>
        </div>
      </aside>
      <div className="admin-main">
        <header className="admin-topbar">
          <button className="hamburger" onClick={() => setSidebarOpen(!sidebarOpen)} style={{ display: 'flex', flexDirection: 'column', gap: 4, background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
            <span style={{ display: 'block', width: 22, height: 2, background: 'var(--text)', borderRadius: 2 }} />
            <span style={{ display: 'block', width: 22, height: 2, background: 'var(--text)', borderRadius: 2 }} />
            <span style={{ display: 'block', width: 22, height: 2, background: 'var(--text)', borderRadius: 2 }} />
          </button>
          <h2 style={{ fontFamily: "'Lora', serif", fontSize: '1.2rem' }}>
            {NAV.find(n => n.path === location.pathname)?.label || 'Admin Panel'}
          </h2>
          <Link to="/donate" target="_blank" className="btn btn-primary" style={{ fontSize: 13, padding: '8px 18px', display: 'flex', alignItems: 'center', gap: '6px' }}><Globe size={16} /> View Site</Link>
        </header>
        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
