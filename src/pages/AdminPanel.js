import React, { useState } from 'react';
import { useData } from '../context/DataContext';

export default function AdminPanel({ onLogout }) {
  const { foundItems, claims, updateClaimStatus } = useData();
  const [tab, setTab] = useState('dashboard');

  const pending = claims.filter(c => c.status === 'pending');
  const approved = claims.filter(c => c.status === 'approved');
  const rejected = claims.filter(c => c.status === 'rejected');
  const available = foundItems.filter(i => i.status === 'available');
  const claimed = foundItems.filter(i => i.status === 'claimed');

  const StatCard = ({ icon, label, value, color }) => (
    <div style={{
      background: '#fff', borderRadius: '12px', padding: '20px 24px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.08)', borderLeft: `4px solid ${color}`,
    }}>
      <div style={{ fontSize: '1.8rem' }}>{icon}</div>
      <div style={{ fontSize: '2rem', fontWeight: '800', color, marginTop: '4px' }}>{value}</div>
      <div style={{ color: '#888', fontSize: '0.85rem', marginTop: '2px' }}>{label}</div>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', background: '#f5f6fa' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #1a237e, #283593)',
        padding: '14px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
      }}>
        <div>
          <h3 style={{ margin: 0, color: '#fff', fontSize: '1rem', fontWeight: '700' }}>🛡️ Admin Panel</h3>
          <p style={{ margin: 0, color: '#90caf9', fontSize: '0.75rem' }}>Sri Eshwar College – Lost &amp; Found</p>
        </div>
        <button onClick={onLogout} style={{
          background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)',
          color: '#fff', padding: '6px 16px', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem',
        }}>Logout</button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', padding: '20px 24px 0', maxWidth: '1000px', margin: '0 auto' }}>
        {[
          { key: 'dashboard', label: '📊 Dashboard' },
          { key: 'claims', label: `📋 Claims ${pending.length > 0 ? `(${pending.length} pending)` : ''}` },
          { key: 'items', label: '📦 All Items' },
        ].map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} style={{
            padding: '9px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer',
            background: tab === t.key ? '#1a237e' : '#fff',
            color: tab === t.key ? '#fff' : '#555',
            fontWeight: '600', fontSize: '0.9rem',
            boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
          }}>{t.label}</button>
        ))}
      </div>

      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px 24px' }}>

        {/* Dashboard Tab */}
        {tab === 'dashboard' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '28px' }}>
              <StatCard icon="📦" label="Total Found Items" value={foundItems.length} color="#1565c0" />
              <StatCard icon="✅" label="Available Items" value={available.length} color="#2e7d32" />
              <StatCard icon="🏷️" label="Claimed Items" value={claimed.length} color="#6a1b9a" />
              <StatCard icon="⏳" label="Pending Claims" value={pending.length} color="#e65100" />
              <StatCard icon="✔️" label="Approved Claims" value={approved.length} color="#00838f" />
            </div>

            {/* Recent Claims */}
            <div style={{ background: '#fff', borderRadius: '14px', padding: '20px', boxShadow: '0 2px 10px rgba(0,0,0,0.07)' }}>
              <h4 style={{ margin: '0 0 16px', color: '#1a237e' }}>Recent Claim Activity</h4>
              {claims.length === 0 ? (
                <p style={{ color: '#aaa', textAlign: 'center', padding: '20px' }}>No claims yet.</p>
              ) : (
                claims.slice(-5).reverse().map(c => (
                  <div key={c.id} style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '10px 0', borderBottom: '1px solid #f0f0f0',
                  }}>
                    <div>
                      <strong style={{ fontSize: '0.9rem' }}>{c.itemName}</strong>
                      <p style={{ margin: '2px 0 0', fontSize: '0.8rem', color: '#888' }}>by {c.claimedByName} ({c.claimedBy}) — {c.date}</p>
                    </div>
                    <span style={{
                      padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '700',
                      background: c.status === 'approved' ? '#e8f5e9' : c.status === 'rejected' ? '#ffebee' : '#fff3e0',
                      color: c.status === 'approved' ? '#2e7d32' : c.status === 'rejected' ? '#c62828' : '#e65100',
                    }}>
                      {c.status.charAt(0).toUpperCase() + c.status.slice(1)}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Claims Tab */}
        {tab === 'claims' && (
          <div>
            <h4 style={{ color: '#1a237e', marginBottom: '16px' }}>All Claims</h4>
            {claims.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '48px', color: '#aaa', background: '#fff', borderRadius: '14px' }}>
                <div style={{ fontSize: '3rem' }}>📋</div>
                <p>No claims submitted yet.</p>
              </div>
            ) : (
              <div style={{ display: 'grid', gap: '14px' }}>
                {claims.map(c => (
                  <div key={c.id} style={{
                    background: '#fff', borderRadius: '12px', padding: '18px 20px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
                    borderLeft: `4px solid ${c.status === 'approved' ? '#2e7d32' : c.status === 'rejected' ? '#c62828' : '#e65100'}`,
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px' }}>
                      <div>
                        <h4 style={{ margin: '0 0 4px', color: '#1a237e' }}>Item: {c.itemName}</h4>
                        <p style={{ margin: '0 0 4px', fontSize: '0.85rem', color: '#555' }}>
                          <strong>Claimed by:</strong> {c.claimedByName} ({c.claimedBy}) | {c.dept} - {c.year} - Sec {c.section}
                        </p>
                        <p style={{ margin: '0 0 8px', fontSize: '0.85rem', color: '#555' }}>
                          <strong>Claim reason:</strong> {c.description}
                        </p>
                        <p style={{ margin: 0, fontSize: '0.78rem', color: '#aaa' }}>Submitted: {c.date}</p>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-end' }}>
                        <span style={{
                          padding: '4px 14px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: '700',
                          background: c.status === 'approved' ? '#e8f5e9' : c.status === 'rejected' ? '#ffebee' : '#fff3e0',
                          color: c.status === 'approved' ? '#2e7d32' : c.status === 'rejected' ? '#c62828' : '#e65100',
                        }}>
                          {c.status.charAt(0).toUpperCase() + c.status.slice(1)}
                        </span>
                        {c.status === 'pending' && (
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <button onClick={() => updateClaimStatus(c.id, 'approved')} style={{
                              padding: '7px 16px', borderRadius: '7px', border: 'none',
                              background: '#2e7d32', color: '#fff', cursor: 'pointer', fontWeight: '700', fontSize: '0.82rem',
                            }}>✅ Approve</button>
                            <button onClick={() => updateClaimStatus(c.id, 'rejected')} style={{
                              padding: '7px 16px', borderRadius: '7px', border: 'none',
                              background: '#c62828', color: '#fff', cursor: 'pointer', fontWeight: '700', fontSize: '0.82rem',
                            }}>❌ Reject</button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* All Items Tab */}
        {tab === 'items' && (
          <div>
            <h4 style={{ color: '#1a237e', marginBottom: '16px' }}>All Found Items ({foundItems.length})</h4>
            {foundItems.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '48px', color: '#aaa', background: '#fff', borderRadius: '14px' }}>
                <div style={{ fontSize: '3rem' }}>📦</div>
                <p>No items reported yet.</p>
              </div>
            ) : (
              <div style={{ display: 'grid', gap: '12px' }}>
                {foundItems.map(item => (
                  <div key={item.id} style={{
                    background: '#fff', borderRadius: '12px', padding: '14px 18px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.07)', display: 'flex', gap: '14px', alignItems: 'center',
                  }}>
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt={item.name} style={{ width: '64px', height: '64px', borderRadius: '8px', objectFit: 'cover', flexShrink: 0 }} />
                    ) : (
                      <div style={{ width: '64px', height: '64px', borderRadius: '8px', background: '#f0f4ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', flexShrink: 0 }}>📦</div>
                    )}
                    <div style={{ flex: 1 }}>
                      <strong>{item.name}</strong> <span style={{ color: '#888', fontSize: '0.8rem' }}>({item.category})</span>
                      <p style={{ margin: '2px 0', fontSize: '0.82rem', color: '#666' }}>{item.description}</p>
                      <p style={{ margin: 0, fontSize: '0.78rem', color: '#aaa' }}>📍 {item.location} | 📅 {item.date} {item.time} | 👤 {item.reportedBy} ({item.roll})</p>
                    </div>
                    <span style={{
                      padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '700', flexShrink: 0,
                      background: item.status === 'claimed' ? '#e8f5e9' : '#fff3e0',
                      color: item.status === 'claimed' ? '#2e7d32' : '#e65100',
                    }}>
                      {item.status === 'claimed' ? '✅ Claimed' : '⏳ Available'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
