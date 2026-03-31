import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg"></div>
      <div className="hero-grid"></div>
      <div className="hero-content">
        <div className="hero-badge">● Live Platform · 12,800+ Donors Active</div>
        <h1>Every Drop<br />Counts.<br /><span>Save Lives.</span></h1>
        <p className="hero-sub">
          BloodLink connects blood donors and recipients using real-time geolocation matching
          within a 5km radius. Be the reason someone sees tomorrow.
        </p>
        <div className="hero-actions">
          <Link to="/register" className="btn-primary">🩸 Register as Donor</Link>
          <Link to="/find-blood" className="btn-secondary">⚡ Need Blood Now</Link>
        </div>
      </div>

      <div className="hero-visual">
        <div className="orbit-ring"><div className="orbit-dot"></div></div>
        <div className="orbit-ring"><div className="orbit-dot"></div></div>
        <div className="orbit-ring"></div>
        <svg className="blood-drop-main" viewBox="0 0 200 250" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="mainDrop" x1="0" y1="0" x2="200" y2="250" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E8293F" />
              <stop offset="100%" stopColor="#5A0810" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur" />
              <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <path d="M100 10 C100 10, 10 110, 10 160 C10 210, 50 240, 100 240 C150 240, 190 210, 190 160 C190 110, 100 10, 100 10Z" fill="url(#mainDrop)" filter="url(#glow)" />
          <path d="M100 10 C100 10, 10 110, 10 160 C10 210, 50 240, 100 240" fill="rgba(255,255,255,0.07)" />
          <rect x="85" y="130" width="30" height="8" rx="4" fill="rgba(255,255,255,0.6)" />
          <rect x="96" y="119" width="8" height="30" rx="4" fill="rgba(255,255,255,0.6)" />
          <ellipse cx="68" cy="90" rx="18" ry="28" fill="rgba(255,255,255,0.1)" transform="rotate(-20,68,90)" />
        </svg>
      </div>
    </section>
  );
}
