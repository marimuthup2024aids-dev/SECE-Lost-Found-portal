import React, { useState } from 'react';
import FoundPage from './FoundPage';
import LostPage from './LostPage';

export default function Dashboard({ student, onLogout }) {
  const [tab, setTab] = useState('found');

  return (
    <div style={{ minHeight: '100vh', background: '#f5f6fa' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #1a237e, #1565c0)',
        padding: '14px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
      }}>
        <div>
          <h3 style={{ margin: 0, color: '#fff', fontSize: '1rem', fontWeight: '700' }}>
            🎓 SECE Lost &amp; Found
          </h3>
          <p style={{ margin: 0, color: '#90caf9', fontSize: '0.75rem' }}>
            {student.name} | {student.roll_num} | {student.dept} - {student.year} - Sec {student.section}
          </p>
        </div>
        <button onClick={onLogout} style={{
          background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)',
          color: '#fff', padding: '6px 16px', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem',
        }}>Logout</button>
      </div>

      {/* Tab Switcher */}
      <div style={{ display: 'flex', maxWidth: '900px', margin: '24px auto 0', padding: '0 16px', gap: '12px' }}>
        <button onClick={() => setTab('found')} style={{
          flex: 1, padding: '16px', borderRadius: '12px', border: 'none', cursor: 'pointer',
          background: tab === 'found' ? 'linear-gradient(135deg, #2e7d32, #43a047)' : '#fff',
          color: tab === 'found' ? '#fff' : '#333',
          fontWeight: '700', fontSize: '1rem',
          boxShadow: tab === 'found' ? '0 4px 16px rgba(46,125,50,0.4)' : '0 2px 8px rgba(0,0,0,0.08)',
          transition: 'all 0.2s',
        }}>
          ✅ Found Things
          <p style={{ margin: '4px 0 0', fontSize: '0.78rem', fontWeight: '400', opacity: 0.85 }}>
            Report an item you found
          </p>
        </button>
        <button onClick={() => setTab('lost')} style={{
          flex: 1, padding: '16px', borderRadius: '12px', border: 'none', cursor: 'pointer',
          background: tab === 'lost' ? 'linear-gradient(135deg, #c62828, #e53935)' : '#fff',
          color: tab === 'lost' ? '#fff' : '#333',
          fontWeight: '700', fontSize: '1rem',
          boxShadow: tab === 'lost' ? '0 4px 16px rgba(198,40,40,0.4)' : '0 2px 8px rgba(0,0,0,0.08)',
          transition: 'all 0.2s',
        }}>
          🔍 Lost Things
          <p style={{ margin: '4px 0 0', fontSize: '0.78rem', fontWeight: '400', opacity: 0.85 }}>
            Search &amp; claim your lost item
          </p>
        </button>
      </div>

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '16px' }}>
        {tab === 'found' ? <FoundPage student={student} /> : <LostPage student={student} />}
      </div>
    </div>
  );
}
