import React, { useState } from 'react';

const inputStyle = {
  width: '100%', padding: '10px 14px', borderRadius: '8px',
  border: '1px solid #ddd', fontSize: '0.95rem', outline: 'none',
  boxSizing: 'border-box', marginTop: '4px',
};

const labelStyle = { fontSize: '0.85rem', fontWeight: '600', color: '#444' };

export default function StudentForm({ onSubmit, onAdmin }) {
  const [form, setForm] = useState({ name: '', roll_num: '', year: '', dept: '', section: '' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Required';
    if (!form.roll_num.trim()) e.roll_num = 'Required';
    if (!form.year) e.year = 'Required';
    if (!form.dept.trim()) e.dept = 'Required';
    if (!form.section.trim()) e.section = 'Required';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit(form);
  };

  const set = (k, v) => { setForm(p => ({ ...p, [k]: v })); setErrors(p => ({ ...p, [k]: '' })); };

  return (
    <div style={{
      minHeight: '100vh', background: 'linear-gradient(135deg, #1a237e 0%, #283593 50%, #1565c0 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px',
    }}>
      <div style={{
        background: '#fff', borderRadius: '16px', padding: '36px 40px',
        width: '100%', maxWidth: '460px', boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{
            width: '56px', height: '56px', borderRadius: '50%',
            background: 'linear-gradient(135deg, #1a237e, #1565c0)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 12px', fontSize: '1.6rem',
          }}>🎓</div>
          <h2 style={{ margin: 0, color: '#1a237e', fontSize: '1.4rem', fontWeight: '700' }}>Student Details</h2>
          <p style={{ margin: '6px 0 0', color: '#888', fontSize: '0.85rem' }}>Sri Eshwar College of Engineering</p>
        </div>

        <form onSubmit={handleSubmit}>
          {[
            { key: 'name', label: 'Full Name', placeholder: 'Enter your full name', type: 'text' },
            { key: 'roll_num', label: 'Roll Number', placeholder: 'e.g. 22CS001', type: 'text' },
          ].map(({ key, label, placeholder, type }) => (
            <div key={key} style={{ marginBottom: '16px' }}>
              <label style={labelStyle}>{label}</label>
              <input type={type} placeholder={placeholder} value={form[key]}
                onChange={e => set(key, e.target.value)}
                style={{ ...inputStyle, borderColor: errors[key] ? '#e53935' : '#ddd' }} />
              {errors[key] && <span style={{ color: '#e53935', fontSize: '0.75rem' }}>{errors[key]}</span>}
            </div>
          ))}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
            <div>
              <label style={labelStyle}>Year</label>
              <select value={form.year} onChange={e => set('year', e.target.value)}
                style={{ ...inputStyle, borderColor: errors.year ? '#e53935' : '#ddd' }}>
                <option value="">Select</option>
                {['1st Year', '2nd Year', '3rd Year', '4th Year'].map(y => <option key={y}>{y}</option>)}
              </select>
              {errors.year && <span style={{ color: '#e53935', fontSize: '0.75rem' }}>{errors.year}</span>}
            </div>
            <div>
              <label style={labelStyle}>Section</label>
              <input placeholder="e.g. A" value={form.section} onChange={e => set('section', e.target.value)}
                style={{ ...inputStyle, borderColor: errors.section ? '#e53935' : '#ddd' }} />
              {errors.section && <span style={{ color: '#e53935', fontSize: '0.75rem' }}>{errors.section}</span>}
            </div>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={labelStyle}>Department</label>
            <select value={form.dept} onChange={e => set('dept', e.target.value)}
              style={{ ...inputStyle, borderColor: errors.dept ? '#e53935' : '#ddd' }}>
              <option value="">Select Department</option>
              {['CSE', 'ECE', 'EEE', 'MECH', 'CIVIL', 'IT', 'AIDS', 'AIML', 'CSD'].map(d => <option key={d}>{d}</option>)}
            </select>
            {errors.dept && <span style={{ color: '#e53935', fontSize: '0.75rem' }}>{errors.dept}</span>}
          </div>

          <button type="submit" style={{
            width: '100%', padding: '12px', borderRadius: '8px', border: 'none',
            background: 'linear-gradient(135deg, #1a237e, #1565c0)', color: '#fff',
            fontSize: '1rem', fontWeight: '700', cursor: 'pointer', letterSpacing: '1px',
          }}>
            Continue →
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <button onClick={onAdmin} style={{
            background: 'none', border: '1px solid #1a237e', color: '#1a237e',
            padding: '8px 24px', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem', fontWeight: '600',
          }}>
            🔐 Admin Login
          </button>
        </div>
      </div>
    </div>
  );
}
