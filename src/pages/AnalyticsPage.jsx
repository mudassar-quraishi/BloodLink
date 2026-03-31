import '../styles/analytics.css';

export default function AnalyticsPage() {
  return (
    <div className="analytics-page" style={{ paddingTop: '80px' }}>
      <div className="page-header" style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ color: 'var(--primary)', fontSize: '2.5rem' }}>AI-Powered Analytics</h1>
        <p style={{ color: 'var(--text-light)' }}>Proactive emergency prevention & smart donor matching</p>
      </div>

      <div className="analytics-grid">
        <div className="card ai-demand">
          <h3>📈 Simulated Shortage Drills</h3>
          <p className="card-desc">Predicting "What-If" crisis events (e.g. simulated crashes on Delhi-Meerut Expressway).</p>
          <div className="chart-mock">
            <div className="bar-group">
              <span className="label">O- (High Risk)</span>
              <div className="bar"><div className="fill fill-critical" style={{ width: '85%' }}></div></div>
            </div>
            <div className="bar-group">
              <span className="label">A+ (Stable)</span>
              <div className="bar"><div className="fill fill-safe" style={{ width: '40%' }}></div></div>
            </div>
            <div className="bar-group">
              <span className="label">B- (Dengue Trend)</span>
              <div className="bar"><div className="fill fill-warning" style={{ width: '70%' }}></div></div>
            </div>
          </div>
        </div>

        <div className="card ai-scoring">
          <h3>🎯 Predictive Matching & Flake Rates</h3>
          <p className="card-desc">TensorFlow.js predicts donor flake rates and auto-pings backup donors to guarantee supply.</p>
          <div className="score-circle">
            <svg viewBox="0 0 36 36" className="circular-chart">
              <path className="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <path className="circle" strokeDasharray="92, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            </svg>
            <div className="score-text">
              <span className="number">92%</span>
              <span className="status">High Reliability</span>
            </div>
          </div>
        </div>

        <div className="card ai-health">
          <h3>🩺 AI Medical Parsing (OCR + LLM)</h3>
          <p className="card-desc">Powered by Gemini AI. Instantly extracts hemoglobin & disease markers from PDFs.</p>
          <div className="scanner-ui">
            <div className="doc-scan">
              <div className="scan-line"></div>
              <p>📄 blood_test_result.pdf</p>
            </div>
            <div className="nlp-results">
              <div className="nlp-item pass">✓ Hemoglobin: 14.2 g/dL (Safe)</div>
              <div className="nlp-item pass">✓ No recent antibiotics detected</div>
              <div className="nlp-item fail">⚠ Traveled to Malaria zone (Hold 90 days)</div>
            </div>
          </div>
        </div>

        <div className="card ai-rationing">
          <h3>🧠 Dynamic Logistics Routing</h3>
          <p className="card-desc">Real-time traffic calculation dispatching Ghaziabad bike-delivery "Blood-Runners".</p>
          <div className="ration-ui" style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '8px' }}>
            <div style={{ marginBottom: '1rem', fontSize: '0.9rem' }}>Current AB- Stock: <span style={{ color: '#e8293f', fontWeight: 'bold' }}>CRITICAL (2 Units)</span></div>
            <div style={{ color: '#3b82f6', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Action Mapped: Re-Routing Surplus</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.05)', padding: '0.8rem', borderRadius: '6px' }}>
              <span style={{ fontSize: '0.8rem' }}>🏥 Sharda (Surplus: 15)</span>
              <span style={{ color: '#3b82f6' }}>➔</span>
              <span style={{ fontSize: '0.8rem' }}>🏥 Yashoda (Deficit: 2)</span>
            </div>
            <button className="btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '0.5rem', background: '#3b82f6' }}>Authorize Transfer</button>
          </div>
        </div>
      </div>
    </div>
  );
}
