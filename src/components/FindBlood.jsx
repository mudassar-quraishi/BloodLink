import { useState } from 'react';
import useReveal from '../hooks/useReveal';

const MOCK_DONORS = [
  { init: 'RS', name: 'Rahul S.', blood: 'B+', dist: '0.8 km', eta: '5 mins', matchScore: '98%', rank: 1, phone: '+919876543210', avail: true },
  { init: 'AK', name: 'Amit K.', blood: 'O-', dist: '2.1 km', eta: '12 mins', matchScore: '92%', rank: 2, phone: '+919898765432', avail: true },
  { init: 'PV', name: 'Priya V.', blood: 'O+', dist: '1.4 km', eta: '18 mins', matchScore: '88%', rank: 3, phone: '+919812345678', avail: true },
  { init: 'DG', name: 'Deepak G.', blood: 'B+', dist: '3.5 km', eta: '25 mins', matchScore: '85%', rank: 4, phone: '+919812341234', avail: true },
];

export default function FindBlood() {
  const [radius, setRadius] = useState(5);
  const [selectedFilter, setSelectedFilter] = useState('All');
  const mapRef = useReveal();
  const panelRef = useReveal();

  const donorCount = Math.floor(radius * 1.8 + 3);
  const filters = ['All', 'O+', 'O-', 'A+', 'B+', 'AB+', 'A-', 'B-'];

  return (
    <section className="recipient-section" id="find-blood">
      <div className="section-tag">Find Blood</div>
      <h2 className="section-title">Donors Near You,<br />Right Now.</h2>
      <p className="section-sub">Live map of verified donors within your selected radius, filtered by blood type compatibility.</p>

      <div className="recipient-grid" style={{ marginTop: '3rem' }}>
        {/* MAP */}
        <div className="map-container reveal" ref={mapRef}>
          <div className="map-placeholder">
            <div className="map-radius-circle"></div>
            <div className="map-center"></div>
            <div className="map-dots">
              <div className="map-dot" style={{ top: '35%', left: '48%' }}></div>
              <div className="map-dot" style={{ top: '55%', left: '62%' }}></div>
              <div className="map-dot" style={{ top: '42%', left: '35%' }}></div>
              <div className="map-dot" style={{ top: '68%', left: '50%' }}></div>
              <div className="map-dot" style={{ top: '30%', left: '60%' }}></div>
            </div>
            <div className="map-label">📍 Ghaziabad, UP · {radius}km radius · {donorCount} donors found</div>
          </div>
        </div>

        {/* SEARCH PANEL */}
        <div className="search-panel reveal" ref={panelRef} style={{ transitionDelay: '0.2s' }}>
          <div className="radius-slider-wrap">
            <div className="radius-header">
              <span className="radius-label">Search Radius</span>
              <span className="radius-value">{radius} km</span>
            </div>
            <input
              type="range"
              className="slider"
              min="1"
              max="10"
              value={radius}
              onChange={(e) => setRadius(Number(e.target.value))}
              style={{ background: `linear-gradient(to right, var(--crimson) 0%, var(--crimson) ${radius * 10}%, rgba(255,255,255,0.1) ${radius * 10}%)` }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', fontSize: '0.72rem', color: 'var(--warm-gray)' }}>
              <span>1 km</span><span>5 km</span><span>10 km</span>
            </div>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '1.2rem' }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'rgba(250,250,248,0.5)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '0.8rem' }}>Compatible Blood Types</div>
            <div className="blood-type-grid">
              {filters.map((f) => (
                <button
                  key={f}
                  className={`blood-type-btn ${selectedFilter === f ? 'selected' : ''}`}
                  onClick={() => setSelectedFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="donors-found">
            <div className="donors-found-header">
              <span className="donors-found-title">⚡ Smart Algorithm Ranking</span>
              <span className="found-count">{donorCount} Matches</span>
            </div>
            {MOCK_DONORS.map((d) => (
              <div className="donor-list-item" key={d.init} style={{ borderLeft: d.rank === 1 ? '3px solid #10b981' : 'none', background: d.rank === 1 ? 'rgba(16,185,129,0.05)' : '' }}>
                <div className="donor-avatar-sm" style={!d.avail ? { opacity: 0.5 } : {}}>{d.init}</div>
                <div className="donor-info-sm">
                  <div className="donor-name-sm">{d.name} <span style={{fontSize:'0.65rem', background:'#10b981', color:'#fff', padding:'2px 4px', borderRadius:'4px', marginLeft:'5px'}}>{d.matchScore} Match</span></div>
                  <div className="donor-meta">
                    {d.dist} (ETA: {d.eta}) · {d.avail
                      ? <span style={{ color: '#4CAF50' }}>● Available</span>
                      : <span style={{ color: 'var(--warm-gray)' }}>○ Unavailable</span>}
                  </div>
                </div>
                <span className="blood-tag">{d.blood}</span>
                <div className="contact-btns">
                  <a className="btn-whatsapp" href={`https://wa.me/${d.phone.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" title="WhatsApp">💬</a>
                  <a className="btn-call" href={`tel:${d.phone}`} title="Call">📞</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
