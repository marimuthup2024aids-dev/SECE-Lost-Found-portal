import React, { useState } from 'react';
import { useData } from '../context/DataContext';

const LOCATIONS = ['Main Block', 'CSE Block', 'ECE Block', 'Library', 'Canteen', 'Hostel Block A', 'Hostel Block B', 'Ground', 'Parking Area', 'Lab Complex'];
const CATEGORIES = ['Mobile', 'Laptop', 'Money / Wallet', 'ID Card', 'Keys', 'Bag', 'Earphones', 'Books', 'Other'];

const inputStyle = {
  width: '100%', padding: '10px 14px', borderRadius: '8px',
  border: '1px solid #ddd', fontSize: '0.9rem', boxSizing: 'border-box', outline: 'none',
};

export default function FoundPage({ student }) {
  const { addFoundItem, foundItems } = useData();
  const [form, setForm] = useState({ name: '', category: '', description: '', location: '', date: '', time: '', other: '' });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const set = (k, v) => { setForm(p => ({ ...p, [k]: v })); setErrors(p => ({ ...p, [k]: '' })); };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Required';
    if (!form.category) e.category = 'Required';
    if (!form.description.trim()) e.description = 'Required';
    if (!form.location) e.location = 'Required';
    if (!form.date) e.date = 'Required';
    if (!form.time) e.time = 'Required';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    addFoundItem({ ...form, imageUrl: preview, reportedBy: student.name, roll: student.roll_num });
    setSubmitted(true);
    setForm({ name: '', category: '', description: '', location: '', date: '', time: '', other: '' });
    setImage(null); setPreview(null);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const myItems = foundItems.filter(i => i.roll === student.roll_num);

  return (
    <div>
      {submitted && (
        <div style={{
          background: '#e8f5e9', border: '1px solid #a5d6a7', borderRadius: '10px',
          padding: '14px 20px', marginBottom: '16px', color: '#2e7d32', fontWeight: '600', textAlign: 'center',
        }}>
          ✅ Item reported successfully! Thank you for helping.
        </div>
      )}

      <div style={{ background: '#fff', borderRadius: '14px', padding: '28px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}>
        <h3 style={{ margin: '0 0 20px', color: '#2e7d32', fontSize: '1.1rem' }}>📦 Report a Found Item</h3>

        <form onSubmit={handleSubmit}>
          {/* Image Upload */}
          <div style={{ marginBottom: '18px' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#444', display: 'block', marginBottom: '8px' }}>
              Upload Image
            </label>
            <div style={{
              border: '2px dashed #90caf9', borderRadius: '10px', padding: '20px',
              textAlign: 'center', cursor: 'pointer', background: '#f8f9ff',
              position: 'relative',
            }}>
              {preview ? (
                <img src={preview} alt="preview" style={{ maxHeight: '160px', borderRadius: '8px', objectFit: 'cover' }} />
              ) : (
                <div>
                  <div style={{ fontSize: '2rem' }}>📷</div>
                  <p style={{ margin: '6px 0 0', color: '#888', fontSize: '0.85rem' }}>Click to upload image</p>
                </div>
              )}
              <input type="file" accept="image/*" onChange={handleImage}
                style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '14px' }}>
            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#444' }}>Item Name *</label>
              <input placeholder="e.g. Black iPhone 13" value={form.name} onChange={e => set('name', e.target.value)}
                style={{ ...inputStyle, marginTop: '4px', borderColor: errors.name ? '#e53935' : '#ddd' }} />
              {errors.name && <span style={{ color: '#e53935', fontSize: '0.75rem' }}>{errors.name}</span>}
            </div>
            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#444' }}>Category *</label>
              <select value={form.category} onChange={e => set('category', e.target.value)}
                style={{ ...inputStyle, marginTop: '4px', borderColor: errors.category ? '#e53935' : '#ddd' }}>
                <option value="">Select</option>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
              {errors.category && <span style={{ color: '#e53935', fontSize: '0.75rem' }}>{errors.category}</span>}
            </div>
          </div>

          <div style={{ marginBottom: '14px' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#444' }}>Description *</label>
            <textarea placeholder="Describe the item in detail..." value={form.description}
              onChange={e => set('description', e.target.value)} rows={3}
              style={{ ...inputStyle, marginTop: '4px', resize: 'vertical', borderColor: errors.description ? '#e53935' : '#ddd' }} />
            {errors.description && <span style={{ color: '#e53935', fontSize: '0.75rem' }}>{errors.description}</span>}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '14px', marginBottom: '14px' }}>
            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#444' }}>Location Found *</label>
              <select value={form.location} onChange={e => set('location', e.target.value)}
                style={{ ...inputStyle, marginTop: '4px', borderColor: errors.location ? '#e53935' : '#ddd' }}>
                <option value="">Select</option>
                {LOCATIONS.map(l => <option key={l}>{l}</option>)}
              </select>
              {errors.location && <span style={{ color: '#e53935', fontSize: '0.75rem' }}>{errors.location}</span>}
            </div>
            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#444' }}>Date *</label>
              <input type="date" value={form.date} onChange={e => set('date', e.target.value)}
                style={{ ...inputStyle, marginTop: '4px', borderColor: errors.date ? '#e53935' : '#ddd' }} />
              {errors.date && <span style={{ color: '#e53935', fontSize: '0.75rem' }}>{errors.date}</span>}
            </div>
            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#444' }}>Time *</label>
              <input type="time" value={form.time} onChange={e => set('time', e.target.value)}
                style={{ ...inputStyle, marginTop: '4px', borderColor: errors.time ? '#e53935' : '#ddd' }} />
              {errors.time && <span style={{ color: '#e53935', fontSize: '0.75rem' }}>{errors.time}</span>}
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#444' }}>Additional Info (Optional)</label>
            <input placeholder="Any other details..." value={form.other} onChange={e => set('other', e.target.value)}
              style={{ ...inputStyle, marginTop: '4px' }} />
          </div>

          <button type="submit" style={{
            width: '100%', padding: '12px', borderRadius: '8px', border: 'none',
            background: 'linear-gradient(135deg, #2e7d32, #43a047)', color: '#fff',
            fontSize: '1rem', fontWeight: '700', cursor: 'pointer',
          }}>
            Submit Found Item
          </button>
        </form>
      </div>

      {/* My Reported Items */}
      {myItems.length > 0 && (
        <div style={{ marginTop: '24px' }}>
          <h4 style={{ color: '#444', marginBottom: '12px' }}>Your Reported Items</h4>
          <div style={{ display: 'grid', gap: '12px' }}>
            {myItems.map(item => (
              <div key={item.id} style={{
                background: '#fff', borderRadius: '10px', padding: '14px 18px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.07)', display: 'flex', gap: '14px', alignItems: 'center',
              }}>
                {item.imageUrl && <img src={item.imageUrl} alt={item.name} style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover' }} />}
                <div style={{ flex: 1 }}>
                  <strong>{item.name}</strong> <span style={{ color: '#888', fontSize: '0.8rem' }}>({item.category})</span>
                  <p style={{ margin: '2px 0', fontSize: '0.82rem', color: '#666' }}>📍 {item.location} | 📅 {item.date} {item.time}</p>
                </div>
                <span style={{
                  padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '700',
                  background: item.status === 'claimed' ? '#e8f5e9' : '#fff3e0',
                  color: item.status === 'claimed' ? '#2e7d32' : '#e65100',
                }}>
                  {item.status === 'claimed' ? '✅ Claimed' : '⏳ Available'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
