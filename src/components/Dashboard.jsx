import { useState, useEffect } from 'react';
import { useToast } from '../context/ToastContext';
import useReveal from '../hooks/useReveal';

const REQUESTS = [
  { blood: 'B+', name: 'Suresh Kumar · 1.2 km away', location: '📍 Ram Manohar Lohia Hospital, Lucknow', urgency: 'urgent', label: 'Urgent' },
  { blood: 'B+', name: 'Priya Singh · 3.8 km away', location: '📍 KGMU Hospital, Lucknow', urgency: 'normal', label: 'Today' },
  { blood: 'O-', name: 'Amit Verma · 4.5 km away', location: '📍 Medanta Hospital, Ghaziabad', urgency: 'urgent', label: 'Emergency' },
];

const BADGES = [
  { icon: '🥇', name: 'First Drop', earned: true },
  { icon: '🔥', name: '5 Donations', earned: true },
  { icon: '⭐', name: 'Top Rated', earned: true },
  { icon: '💎', name: '10 Saves', earned: false },
  { icon: '🦸', name: 'Hero Status', earned: false },
  { icon: '🌟', name: '25 Donations', earned: false },
];

const HISTORY = [
  { date: 'Feb 9, 2025', location: 'RML Hospital', type: 'B+' },
  { date: 'Oct 15, 2024', location: 'KGMU Hospital', type: 'B+' },
  { date: 'Jul 3, 2024', location: 'Blood Camp, KIET', type: 'B+' },
];

export default function Dashboard() {
  const showToast = useToast();
  const [isAvailable, setIsAvailable] = useState(true);
  const [accepted, setAccepted] = useState({});
  const [timerDays, setTimerDays] = useState('');
  const profileRef = useReveal();
  const reqRef = useReveal();
  const badgeRef = useReveal();
  const histRef = useReveal();

  useEffect(() => {
    const lastDonation = new Date('2025-02-09');
    const nextDate = new Date(lastDonation);
    nextDate.setDate(nextDate.getDate() + 90);
    const diff = Math.ceil((nextDate - new Date()) / (1000 * 60 * 60 * 24));
    setTimerDays(diff > 0 ? `${diff} days` : 'Eligible Now!');
  }, []);

  function acceptRequest(idx) {
    setAccepted((prev) => ({ ...prev, [idx]: true }));
    showToast('✅', 'Request Accepted!', "We've notified the recipient. Coordinate via WhatsApp.");
  }

  return (
    <section className="dashboard-section" id="dashboard">
      <div className="section-tag">Donor Dashboard</div>
      <h2 className="section-title">Your Impact<br />At a Glance</h2>

      <div className="dashboard-grid" style={{ marginTop: '3rem' }}>
        {/* PROFILE CARD */}
        <div className="donor-profile-card reveal" ref={profileRef}>
          <div className="avatar">RS</div>
          <div className="donor-name">Rahul Sharma</div>
          <div style={{ color: 'var(--warm-gray)', fontSize: '0.82rem', marginBottom: '0.3rem' }}>Ghaziabad, Uttar Pradesh</div>
          <div className="blood-badge">B+</div>

          <div className="status-toggle">
            <span style={{ color: 'var(--warm-gray)', fontSize: '0.8rem' }}>Status</span>
            <div className={`toggle-switch ${isAvailable ? 'on' : 'off'}`} onClick={() => setIsAvailable(!isAvailable)}></div>
            <span style={{ color: isAvailable ? '#4CAF50' : 'var(--warm-gray)' }}>{isAvailable ? 'Available' : 'Busy'}</span>
          </div>

          <div className="donor-stats">
            {[{ num: '7', lbl: 'Donations' }, { num: '21', lbl: 'Lives Helped' }, { num: '4.9', lbl: 'Rating' }, { num: '3', lbl: 'Requests' }].map((s) => (
              <div className="mini-stat" key={s.lbl}>
                <div className="num">{s.num}</div>
                <div className="lbl">{s.lbl}</div>
              </div>
            ))}
          </div>

          <div className="timer-card">
            <div className="timer-label">Next Eligible In</div>
            <div className="timer-value">{timerDays}</div>
            <div className="timer-sub">Last donated: Feb 9, 2025</div>
          </div>
        </div>

        {/* DASHBOARD MAIN */}
        <div className="dashboard-main">
          {/* INCOMING REQUESTS */}
          <div className="dash-card reveal" ref={reqRef}>
            <div className="dash-card-title">🔔 Incoming Requests</div>
            <div className="requests-list">
              {REQUESTS.map((r, i) => (
                <div className="request-item" key={i} style={accepted[i] ? { borderColor: 'rgba(76,175,80,0.4)' } : {}}>
                  <div className="req-blood">{r.blood}</div>
                  <div className="req-info">
                    <div className="req-name">{r.name}</div>
                    <div className="req-location">{r.location}</div>
                  </div>
                  <span className={`req-urgency ${r.urgency}`}>{r.label}</span>
                  <div className="req-actions">
                    <button
                      className="btn-accept"
                      onClick={() => acceptRequest(i)}
                      disabled={accepted[i]}
                      style={accepted[i] ? { background: 'rgba(76,175,80,0.3)', color: '#4CAF50' } : {}}
                    >
                      {accepted[i] ? '✓ Accepted' : 'Accept'}
                    </button>
                    <button className="btn-decline">✕</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* BADGES */}
          <div className="dash-card reveal" ref={badgeRef} style={{ transitionDelay: '0.15s' }}>
            <div className="dash-card-title">🏅 Achievement Badges</div>
            <div className="badges-grid">
              {BADGES.map((b) => (
                <div className={`badge ${b.earned ? 'earned' : ''}`} key={b.name}>
                  <div className="badge-icon">{b.icon}</div>
                  <div className="badge-name">{b.name}</div>
                </div>
              ))}
            </div>
          </div>

          {/* DONATION HISTORY */}
          <div className="dash-card reveal" ref={histRef} style={{ transitionDelay: '0.3s' }}>
            <div className="dash-card-title">📋 Recent Donations</div>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ fontSize: '0.75rem', color: 'var(--warm-gray)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  <th style={{ textAlign: 'left', padding: '0.5rem 0', fontWeight: 600 }}>Date</th>
                  <th style={{ textAlign: 'left', padding: '0.5rem 0', fontWeight: 600 }}>Location</th>
                  <th style={{ textAlign: 'left', padding: '0.5rem 0', fontWeight: 600 }}>Type</th>
                  <th style={{ textAlign: 'right', padding: '0.5rem 0', fontWeight: 600 }}>Status</th>
                </tr>
              </thead>
              <tbody style={{ fontSize: '0.85rem' }}>
                {HISTORY.map((h) => (
                  <tr key={h.date} style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '0.7rem 0', color: 'var(--warm-gray)' }}>{h.date}</td>
                    <td style={{ padding: '0.7rem 0' }}>{h.location}</td>
                    <td style={{ padding: '0.7rem 0' }}><span className="blood-tag">{h.type}</span></td>
                    <td style={{ padding: '0.7rem 0', textAlign: 'right' }}><span style={{ color: '#4CAF50', fontSize: '0.78rem', fontWeight: 600 }}>✓ Verified</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
