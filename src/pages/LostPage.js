import React, { useState } from 'react';
import { useData } from '../context/DataContext';

const LOCATIONS = ['All', 'Main Block', 'CSE Block', 'ECE Block', 'Library', 'Canteen', 'Hostel Block A', 'Hostel Block B', 'Ground', 'Parking Area', 'Lab Complex'];
const CATEGORIES = ['All', 'Mobile', 'Laptop', 'Money / Wallet', 'ID Card', 'Keys', 'Bag', 'Earphones', 'Books', 'Other'];

export default function LostPage({ student }) {
  const { foundItems, claims, addClaim } = useData();
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('All');
  const [filterLoc, setFilterLoc] = useState('All');
  const [claimItem, setClaimItem] = useState(null);
  const [claimDesc, setClaimDesc] = useState('');
  const [claimSuccess, setClaimSuccess] = useState(false);

  const available = foundItems.filter(i => i.status === 'available');

  const filtered = available.filter(item => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = filterCat === 'All' || item.category === filterCat;
    const matchLoc = filterLoc === 'All' || item.location === filterLoc;
    return matchSearch && matchCat && matchLoc;
  });

  const alreadyClaimed = (itemId) => claims.some(c => c.itemId === itemId && c.claimedBy === student.roll_num);

  const handleClaim = () => {
    if (!claimDesc.trim()) return;
    addClaim({
      itemId: claimItem.id,
      itemName: claimItem.name,
      claimedBy: student.roll_num,
      claimedByName: student.name,
      dept: student.dept,
      year: student.year,
      section: student.section,
      description: claimDesc,
      date: new Date().toLocaleDateString(),
    });
    setClaimItem(null);
    setClaimDesc('');
    setClaimSuccess(true);
    setTimeout(() => setClaimSuccess(false), 3000);
  };

  return (
    <div>
      {claimSuccess && (
        <div style={{
          background: '#e3f2fd', border: '1px solid #90caf9', borderRadius: '10px',
          padding: '14px 20px', marginBottom: '16px', color: '#1565c0', fontWeight: '600', textAlign: 'center',
        }}>
          🎉 Claim submitted! Waiting for admin approval.
        </div>
      )}

      {/* Search & Filters */}
      <div style={{ background: '#fff', borderRadius: '14px', padding: '20px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)', marginBottom: '16px' }}>
        <input
          placeholder="🔍 Search by item name or description..."
          value={search} onChange={e => setSearch(e.target.value)}
          style={{
            width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1px solid #ddd',
            fontSize: '0.95rem', boxSizing: 'border-box', outline: 'none', marginBottom: '14px',
          }}
        />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: '600', color: '#666', display: 'block', marginBottom: '4px' }}>Filter by Category</label>
            <select value={filterCat} onChange={e => setFilterCat(e.target.value)}
              style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '0.9rem', outline: 'none' }}>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: '600', color: '#666', display: 'block', marginBottom: '4px' }}>Filter by Location</label>
            <select value={filterLoc} onChange={e => setFilterLoc(e.target.value)}
              style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '0.9rem', outline: 'none' }}>
              {LOCATIONS.map(l => <option key={l}>{l}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '48px', color: '#aaa' }}>
          <div style={{ fontSize: '3rem' }}>🔍</div>
          <p style={{ marginTop: '12px', fontSize: '1rem' }}>No items found matching your search.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '14px' }}>
          {filtered.map(item => (
            <div key={item.id} style={{
              background: '#fff', borderRadius: '12px', padding: '16px 20px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.08)', display: 'flex', gap: '16px', alignItems: 'flex-start',
            }}>
              {item.imageUrl ? (
                <img src={item.imageUrl} alt={item.name} style={{ width: '80px', height: '80px', borderRadius: '10px', objectFit: 'cover', flexShrink: 0 }} />
              ) : (
                <div style={{ width: '80px', height: '80px', borderRadius: '10px', background: '#f0f4ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', flexShrink: 0 }}>📦</div>
              )}
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h4 style={{ margin: '0 0 4px', color: '#1a237e', fontSize: '1rem' }}>{item.name}</h4>
                    <span style={{ background: '#e8eaf6', color: '#3949ab', padding: '2px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '600' }}>{item.category}</span>
                  </div>
                  <button
                    onClick={() => alreadyClaimed(item.id) ? null : setClaimItem(item)}
                    disabled={alreadyClaimed(item.id)}
                    style={{
                      padding: '8px 18px', borderRadius: '8px', border: 'none', cursor: alreadyClaimed(item.id) ? 'not-allowed' : 'pointer',
                      background: alreadyClaimed(item.id) ? '#e0e0e0' : 'linear-gradient(135deg, #c62828, #e53935)',
                      color: alreadyClaimed(item.id) ? '#999' : '#fff', fontWeight: '700', fontSize: '0.85rem',
                    }}>
                    {alreadyClaimed(item.id) ? '✓ Claimed' : 'Claim'}
                  </button>
                </div>
                <p style={{ margin: '8px 0 4px', fontSize: '0.85rem', color: '#555' }}>{item.description}</p>
                <p style={{ margin: 0, fontSize: '0.8rem', color: '#888' }}>
                  📍 {item.location} &nbsp;|&nbsp; 📅 {item.date} {item.time} &nbsp;|&nbsp; 👤 Reported by {item.reportedBy}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Claim Modal */}
      {claimItem && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px',
        }}>
          <div style={{ background: '#fff', borderRadius: '16px', padding: '32px', width: '100%', maxWidth: '440px' }}>
            <h3 style={{ margin: '0 0 8px', color: '#1a237e' }}>Claim: {claimItem.name}</h3>
            <p style={{ color: '#888', fontSize: '0.85rem', marginBottom: '20px' }}>
              Describe how this item belongs to you so admin can verify.
            </p>
            <textarea
              placeholder="e.g. It's my black iPhone 13 with a cracked screen protector, my contact is saved as 'Mom'..."
              value={claimDesc} onChange={e => setClaimDesc(e.target.value)} rows={4}
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '0.9rem', boxSizing: 'border-box', outline: 'none', resize: 'vertical' }}
            />
            <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
              <button onClick={() => { setClaimItem(null); setClaimDesc(''); }} style={{
                flex: 1, padding: '11px', borderRadius: '8px', border: '1px solid #ddd',
                background: '#fff', color: '#666', cursor: 'pointer', fontWeight: '600',
              }}>Cancel</button>
              <button onClick={handleClaim} disabled={!claimDesc.trim()} style={{
                flex: 1, padding: '11px', borderRadius: '8px', border: 'none',
                background: claimDesc.trim() ? 'linear-gradient(135deg, #1a237e, #1565c0)' : '#e0e0e0',
                color: claimDesc.trim() ? '#fff' : '#999', cursor: claimDesc.trim() ? 'pointer' : 'not-allowed', fontWeight: '700',
              }}>Submit Claim</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
