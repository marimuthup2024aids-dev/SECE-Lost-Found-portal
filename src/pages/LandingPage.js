import React from 'react';

export default function LandingPage({ onEnter }) {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('https://media.collegedekho.com/media/img/institute/crawled_images/college_banner.jpg?width=640')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <div style={{ textAlign: 'center', padding: '0 20px' }}>
        <p style={{ color: '#f0c040', fontSize: '1rem', letterSpacing: '4px', textTransform: 'uppercase', marginBottom: '8px' }}>
          Welcome to
        </p>
        <h1 style={{
          color: '#ffffff',
          fontSize: 'clamp(2rem, 5vw, 3.8rem)',
          fontFamily: "'Georgia', serif",
          fontWeight: '800',
          textShadow: '2px 4px 12px rgba(0,0,0,0.7)',
          lineHeight: 1.2,
          marginBottom: '10px',
        }}>
          Sri Eshwar College
        </h1>
        <h2 style={{
          color: '#f0c040',
          fontSize: 'clamp(1rem, 2.5vw, 1.6rem)',
          fontFamily: "'Georgia', serif",
          fontWeight: '400',
          letterSpacing: '2px',
          marginBottom: '16px',
        }}>
          of Engineering
        </h2>
        <div style={{
          width: '80px', height: '3px',
          background: 'linear-gradient(90deg, transparent, #f0c040, transparent)',
          margin: '0 auto 24px',
        }} />
        <p style={{
          color: '#ddd',
          fontSize: '1.1rem',
          letterSpacing: '3px',
          textTransform: 'uppercase',
          marginBottom: '48px',
        }}>
          Campus Lost &amp; Found Portal
        </p>
        <button onClick={onEnter} style={{
          padding: '14px 48px',
          fontSize: '1rem',
          fontWeight: '700',
          letterSpacing: '2px',
          textTransform: 'uppercase',
          background: 'linear-gradient(135deg, #f0c040, #e08000)',
          color: '#1a1a1a',
          border: 'none',
          borderRadius: '50px',
          cursor: 'pointer',
          boxShadow: '0 4px 20px rgba(240,192,64,0.5)',
          transition: 'transform 0.2s, box-shadow 0.2s',
        }}
          onMouseEnter={e => { e.target.style.transform = 'scale(1.06)'; e.target.style.boxShadow = '0 6px 28px rgba(240,192,64,0.7)'; }}
          onMouseLeave={e => { e.target.style.transform = 'scale(1)'; e.target.style.boxShadow = '0 4px 20px rgba(240,192,64,0.5)'; }}
        >
          Welcome
        </button>
      </div>
    </div>
  );
}
