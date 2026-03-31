import '../styles/traceability.css';

export default function TraceabilityPage() {
  return (
    <div className="trace-page" style={{ paddingTop: '80px' }}>
      <div className="page-header" style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ color: 'var(--primary)', fontSize: '2.5rem' }}>Vessel-to-Vein Traceability</h1>
        <p style={{ color: 'var(--text-light)' }}>Blockchain immutable logs & real-time IoT logistics</p>
      </div>

      <div className="trace-grid">
        <div className="card trace-chain">
          <h3>🔐 Biometric Zero-Trust Identifiers</h3>
          <p className="card-desc">Facial Recognition & Palm Vein Scanning ensuring absolute fraud prevention.</p>
          <div className="timeline">
            <div className="time-node active">
              <div className="dot"></div>
              <div className="content">
                <h4>Digital Twin Minted at KIET</h4>
                <span>Smart Contract Hash: 0x8a7f9...</span>
              </div>
            </div>
            <div className="time-node active">
              <div className="dot"></div>
              <div className="content">
                <h4>Blood Drawn & RFID Tagged</h4>
                <span>Smart Contract Hash: 0x2b4c1...</span>
              </div>
            </div>
            <div className="time-node pending">
              <div className="dot pulse"></div>
              <div className="content">
                <h4>Awaiting Transfusion</h4>
                <span>Will trigger automated "Reward Points" upon completion</span>
              </div>
            </div>
          </div>
        </div>

        <div className="card trace-iot">
          <h3>🌡️ Automated Vessel-to-Vein (IoT)</h3>
          <p className="card-desc">MongoDB-synced RFID bags. Refrigerator removal triggers automated status push.</p>
          <div className="temp-monitor danger" style={{ borderColor: 'rgba(232, 41, 63, 0.4)' }}>
            <div className="temp-value" style={{ color: '#e8293f', textShadow: '0 0 10px rgba(232,41,63,0.3)' }}>IN TRANSIT</div>
            <div className="temp-status" style={{ color: '#e8293f', fontWeight: 'bold' }}>Geofence: Blood-Runner Dispatched</div>
          </div>
          <div className="bag-id" style={{ color: '#aaa', background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)' }}>RFID Bag: #BL-8849-0</div>
        </div>

        <div className="card trace-drone">
          <h3>🚁 NCR Gridlock Drone API</h3>
          <p className="card-desc">Autonomous UAV routing bypassing Delhi-Meerut traffic during critical emergencies.</p>
          <div className="drone-map-mock" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
            <div style={{ color: '#10b981', fontWeight: 'bold' }}>Clearance: Altitude 400ft ✓</div>
            <div style={{ color: '#3b82f6', fontWeight: 'bold', marginTop: '0.5rem' }}>Flight Time: 4 mins (Avoided Traffic)</div>
          </div>
          <p className="eta" style={{ color: '#aaa' }}>Drone dispatch confirmed to Muradnagar Clinic.</p>
        </div>
      </div>
    </div>
  );
}
