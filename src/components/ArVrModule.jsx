import { useState } from 'react';
import '../styles/arvr.css';

export default function ArVrModule() {
  const [activeMode, setActiveMode] = useState(null);

  return (
    <section className="arvr-section" style={{ padding: '4rem 3rem' }}>
      <div className="section-tag" style={{ color: '#888', letterSpacing: '1px', fontSize: '0.85rem', marginBottom: '1rem', textTransform: 'uppercase' }}>Immersive Experiences</div>
      <h2 className="section-title" style={{ fontSize: '2.5rem', lineHeight: '1.1', marginBottom: '3rem' }}>AR Navigation &<br />VR Relaxation</h2>

      <div className="arvr-flex">
        <div className="card ar-card">
          <h3>📱 AR Donation Centers (Life-Trail)</h3>
          <p className="card-desc">Point your camera at a street to track virtual markers leading to active drives.</p>
          <div className={`mock-viewport ar-view ${activeMode === 'ar' ? 'active' : ''}`}>
            {activeMode === 'ar' ? (
              <div className="ar-overlay">
                <div className="floating-arrow blink">🩸</div>
                <div className="distance">Life-Trail: 400m Ahead ➔</div>
                <button className="btn-close" onClick={() => setActiveMode(null)}>Close AR Scanner</button>
              </div>
            ) : (
              <button className="btn-primary" onClick={() => setActiveMode('ar')}>Launch AR Scanner</button>
            )}
          </div>
        </div>

        <div className="card vr-card">
          <h3>🥽 VR "Teleport" Relaxation</h3>
          <p className="card-desc">Afraid of needles? Put on a VR headset and teleport to a calming beach or forest.</p>
          <div className={`mock-viewport vr-view ${activeMode === 'vr' ? 'active' : ''}`}>
             {activeMode === 'vr' ? (
              <div className="vr-overlay">
                <div className="ambient-orb orb1"></div>
                <div className="ambient-orb orb2"></div>
                <div className="breathing-text">Inhale... Exhale...</div>
                <button className="btn-close" onClick={() => setActiveMode(null)}>Exit VR Room</button>
              </div>
            ) : (
              <button className="btn-secondary" onClick={() => setActiveMode('vr')}>Enter VR Room</button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
