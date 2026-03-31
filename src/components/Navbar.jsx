import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/navbar.css';
import SosModal from './SosModal';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isSosOpen, setIsSosOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      id="navbar"
      style={{
        padding: scrolled ? '0.7rem 3rem' : '1rem 3rem',
        background: scrolled ? 'rgba(16,10,8,0.95)' : 'rgba(26,20,16,0.85)',
      }}
    >
      <Link to="/" className="nav-logo">
        <svg className="logo-drop" viewBox="0 0 40 50" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 2 C20 2, 2 22, 2 32 C2 42, 10 48, 20 48 C30 48, 38 42, 38 32 C38 22, 20 2, 20 2Z" fill="url(#dropGrad)" />
          <defs>
            <linearGradient id="dropGrad" x1="0" y1="0" x2="40" y2="50" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E8293F" />
              <stop offset="100%" stopColor="#8B0D1D" />
            </linearGradient>
          </defs>
        </svg>
        BloodLink
      </Link>
      <ul
        className="nav-links"
        style={
          mobileOpen
            ? {
                display: 'flex',
                flexDirection: 'column',
                position: 'absolute',
                top: '100%',
                left: 0,
                right: 0,
                background: 'rgba(26,20,16,0.98)',
                padding: '1.5rem',
                borderBottom: '1px solid rgba(192,21,42,0.2)',
                backdropFilter: 'blur(20px)',
              }
            : {}
        }
      >
        <li><Link to="/">Home</Link></li>
        <li><Link to="/register">Register</Link></li>
        <li><Link to="/find-blood">Find Blood</Link></li>
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li><Link to="/analytics">Analytics</Link></li>
        <li><Link to="/traceability">Traceability</Link></li>
        <li><Link to="/register" className="nav-cta">Donate Now</Link></li>
        <li><button onClick={() => setIsSosOpen(true)} style={{background: '#e8293f', color: '#fff', border: 'none', cursor: 'pointer', padding: '0.6rem 1.2rem', borderRadius: '4px', fontWeight: 'bold', animation: 'btnPulse 1.5s infinite'}}>🔴 SOS</button></li>
      </ul>
      <button className="mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)}>
        ☰
      </button>
      <SosModal isOpen={isSosOpen} onClose={() => setIsSosOpen(false)} />
    </nav>
  );
}
