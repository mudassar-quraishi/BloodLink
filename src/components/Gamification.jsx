import '../styles/gamification.css';

export default function Gamification() {
  const LEADERBOARD = [
    { rank: 1, name: 'Rahul Sharma', points: 450, badge: 'Hero Status 🦸' },
    { rank: 2, name: 'Priya Singh', points: 380, badge: '10 Saves 💎' },
    { rank: 3, name: 'Amit Verma', points: 310, badge: 'Top Rated ⭐' },
    { rank: 4, name: 'Neha Gupta', points: 290, badge: '5 Donations 🔥' }
  ];

  return (
    <section className="gamification-section">
      <div className="section-tag">Web3 & Social</div>
      <h2 className="section-title">Community Impact<br />& Leaderboards</h2>

      <div className="game-grid">
        <div className="card leaderboard-card">
          <h3>🏆 TEAM APEX Leaderboards</h3>
          <p className="card-desc">Earn "Life-Saver" NFT badges and rank up based on your donations.</p>
          <div className="leaderboard-list">
            {LEADERBOARD.map(user => (
              <div className={`lb-item ${user.rank === 1 ? 'gold' : ''}`} key={user.rank}>
                <span className="rank">#{user.rank}</span>
                <span className="name">{user.name}</span>
                <span className="badge">{user.badge}</span>
                <span className="points">{user.points} pts</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card heatmap-card">
          <h3>🍕 The "Blood Journey" Tracker</h3>
          <p className="card-desc">Real-time status tracking giving donors massive emotional hooks.</p>
          <div className="challenge-ui" style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(16,185,129,0.3)' }}>
            <p style={{ color: '#10b981', margin: '0', fontWeight: 'bold', fontSize: '1.1rem' }}>🎉 Your blood was just used to save a life at Santosh Hospital!</p>
          </div>
        </div>

        <div className="card impact-card">
          <h3>🌍 ZKP Encrypted Health Vaults</h3>
          <p className="card-desc">Securely parsing blood tests to track health trends and earn Life Points.</p>
          <div className="impact-stats">
            <div className="impact-item">
              <h4>Total Volume</h4>
              <p style={{color: '#e8293f', fontSize: '1.5rem', fontWeight: 'bold'}}>2,450 ml</p>
            </div>
            <div className="impact-item">
              <h4>Lives Touched</h4>
              <p style={{color: '#10b981', fontSize: '1.5rem', fontWeight: 'bold'}}>21 Patients</p>
            </div>
            <div className="impact-item">
              <h4>Smart Contracts</h4>
              <p style={{color: '#3b82f6', fontSize: '1.5rem', fontWeight: 'bold'}}>3 Minted</p>
            </div>
            <button className="btn-primary pulse-button" style={{ width: '100%', marginTop: '0.5rem', padding: '0.8rem', background: '#e8293f', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              📄 Export Resume Portfolio (PDF)
            </button>
          </div>
        </div>

        <div className="card challenge-card">
          <h3>⚔️ Community Challenges</h3>
          <p className="card-desc">Inter-college donation drives encouraging healthy competition.</p>
          <div className="challenge-ui" style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '8px' }}>
            <h4 style={{ textAlign: 'center', marginBottom: '1rem', color: '#fff' }}>KIET vs. ABES Mega Drive</h4>
            <div style={{ marginBottom: '0.8rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.3rem' }}>
                <span style={{ color: '#3b82f6', fontWeight: 'bold' }}>KIET: 450 Units</span>
                <span style={{ color: '#10b981', fontWeight: 'bold' }}>ABES: 390 Units</span>
              </div>
              <div style={{ display: 'flex', height: '12px', borderRadius: '6px', overflow: 'hidden' }}>
                <div style={{ width: '55%', background: '#3b82f6' }}></div>
                <div style={{ width: '45%', background: '#10b981' }}></div>
              </div>
            </div>
            <p style={{ textAlign: 'center', fontSize: '0.75rem', color: '#aaa' }}>Live progress bar. 2 Days remaining.</p>
          </div>
        </div>

      </div>
    </section>
  );
}
