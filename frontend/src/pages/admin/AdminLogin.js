import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../utils/api';
import toast from 'react-hot-toast';
import { Sprout, Lock, Loader2 } from 'lucide-react';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await API.post('/auth/login', { username, password });
      localStorage.setItem('spoorthy_token', data.token);
      localStorage.setItem('spoorthy_admin', JSON.stringify({ name: data.username }));
      toast.success('Welcome back!');
      navigate('/admin');
    } catch (err) {
      if (err?.response?.status === 401) toast.error('Invalid credentials');
      else toast.error('Login failed: server unreachable');
    }
    finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0f4a2e, #1a7f5a)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div style={{ background: 'white', borderRadius: 20, padding: 48, width: '100%', maxWidth: 420, boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div style={{ fontSize: 48, marginBottom: 8, color: '#1a7f5a', display: 'flex', justifyContent: 'center' }}><Sprout size={48} /></div>
          <h1 style={{ color: '#1a7f5a', fontSize: '1.8rem', fontFamily: 'Poppins', fontWeight: 700 }}>Spoorthy Admin</h1>
          <p style={{ color: '#888', fontSize: 14, marginTop: 6 }}>Sign in to manage your NGO website</p>
        </div>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Username</label>
            <input type="text" required value={username} onChange={e => setUsername(e.target.value)} placeholder="admin" />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 8, padding: '13px', display: 'flex', alignItems: 'center', gap: '8px' }} disabled={loading}>
            {loading ? <><Loader2 className="animate-spin" size={20} /> Signing in...</> : <><Lock size={20} /> Sign In</>}
          </button>
        </form>
        <p style={{ textAlign: 'center', marginTop: 20, fontSize: 13, color: '#aaa' }}>
          Default: <code>admin</code> / <code>spoorthy@2024</code>
        </p>
      </div>
    </div>
  );
}
