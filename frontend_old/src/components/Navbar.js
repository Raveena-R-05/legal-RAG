import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const styles = {
  nav: {
    display:'flex', alignItems:'center', justifyContent:'space-between',
    padding:'0 2rem', height:'60px',
    background:'rgba(15,14,23,0.97)',
    borderBottom:'1px solid rgba(201,168,76,0.2)',
    position:'sticky', top:0, zIndex:100,
  },
  brand: { display:'flex', alignItems:'center', gap:'10px', textDecoration:'none' },
  brandIcon: { fontSize:'1.4rem', color:'#c9a84c' },
  brandName: { fontSize:'1.3rem', fontWeight:'600', color:'#f4f0e8', letterSpacing:'0.02em' },
  links: { display:'flex', alignItems:'center', gap:'0.5rem' },
};

export default function Navbar() {
  const { pathname } = useLocation();
  const link = (to, label, cta) => (
    <Link to={to} style={{
      textDecoration:'none', padding:'0.45rem 1rem', borderRadius:'5px',
      fontSize:'0.85rem', fontWeight: cta ? '600' : '400',
      background: cta ? '#c9a84c' : pathname===to ? 'rgba(201,168,76,0.1)' : 'transparent',
      color: cta ? '#0f0e17' : pathname===to ? '#f4f0e8' : 'rgba(244,240,232,0.55)',
      transition:'all 0.15s',
    }}>{label}</Link>
  );
  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>
        <span style={styles.brandIcon}>⚖</span>
        <span style={styles.brandName}>LawSphere</span>
      </Link>
      <div style={styles.links}>
        {link('/', 'Home')}
        {link('/upload', 'Upload')}
        {link('/chat', 'Ask AI', true)}
      </div>
    </nav>
  );
}
