import React, { useState } from 'react';

export default function AdminLogin({ onSuccess, onBack }) {
  const [creds, setCreds] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (creds.username === 'admin' && creds.password === 'admin123') {
      onSuccess();
    } else {
      setError('Invalid credentials. Try admin / admin123');
    }
  };

  return (
    <div style={{
      minHeight: '100vh', background: 'linear-gradient(135deg, #1a237e, #283593)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div style={{
        background: '#fff', borderRadius: '16px', padding: '40px',
        width: '100%', maxWidth: '380px', boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{
            fontSize: '2.5rem', marginBottom: '10px',
          }}>🔐</div>
          <h2 style={{ margin: 0, color: '#1a237e' }}>Admin Login</h2>
          <p style={{ color: '#888', fontSize: '0.85rem', marginTop: '4px' }}>Sri Eshwar College Portal</p>
        </div>

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#444' }}>Username</label>
            <input type="text" placeholder="admin" value={creds.username}
              onChange={e => { setCreds(p => ({ ...p, username: e.target.value })); setError(''); }}
              style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '0.95rem', marginTop: '4px', boxSizing: 'border-box', outline: 'none' }} />
          </div>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#444' }}>Password</label>
            <input type="password" placeholder="••••••••" value={creds.password}
              onChange={e => { setCreds(p => ({ ...p, password: e.target.value })); setError(''); }}
              style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '0.95rem', marginTop: '4px', boxSizing: 'border-box', outline: 'none' }} />
          </div>
          {error && <p style={{ color: '#e53935', fontSize: '0.8rem', marginBottom: '12px', textAlign: 'center' }}>{error}</p>}
          <button type="submit" style={{
            width: '100%', padding: '12px', borderRadius: '8px', border: 'none',
            background: 'linear-gradient(135deg, #1a237e, #1565c0)', color: '#fff',
            fontSize: '1rem', fontWeight: '700', cursor: 'pointer',
          }}>Login</button>
        </form>

        <button onClick={onBack} style={{
          width: '100%', marginTop: '12px', padding: '10px', borderRadius: '8px',
          border: '1px solid #ddd', background: 'none', color: '#666', cursor: 'pointer', fontSize: '0.9rem',
        }}>← Back</button>
      </div>
    </div>
  );
}
