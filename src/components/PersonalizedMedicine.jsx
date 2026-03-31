import '../styles/medicine.css';

export default function PersonalizedMedicine() {
  return (
    <section className="medicine-section">
      <div className="section-tag">Health-Tech 2026</div>
      <h2 className="section-title">Personalized Medicine</h2>

      <div className="medicine-grid">
        <div className="card genomic-card">
          <h3>🧬 Genomic Matching</h3>
          <p className="card-desc">Precision Transfusion: Matching protein biomarkers to prevent adverse reactions.</p>
          <div className="dna-ui">
            <div className="helix">
              <span className="base-pair match">HLA-A*02:01 ✓</span>
              <span className="base-pair">RhD+ ✓</span>
              <span className="base-pair match">Kidd (Jk) a- ✓</span>
            </div>
            <div className="match-status">
              <div className="status-indicator safe"></div>
              <span>Perfect Precision Match Found</span>
            </div>
          </div>
        </div>

        <div className="card biopsy-card">
          <h3>🔬 Liquid Biopsy Insights</h3>
          <p className="card-desc">Mini-Health Report: Real-time analysis of your donated blood for early health alerts.</p>
          <div className="biopsy-ui">
            <div className="biopsy-header">
              <span className="report-id">Report #BL-HQ-992</span>
              <span className="report-date">Generated: Today</span>
            </div>
            <div className="scan-results">
              <div className="scan-item">
                <span className="marker">Glucose (Fasting)</span>
                <span className="value safe">92 mg/dL</span>
              </div>
              <div className="scan-item">
                <span className="marker">Cholesterol (LDL)</span>
                <span className="value safe">110 mg/dL</span>
              </div>
              <div className="scan-item">
                <span className="marker">Early Tumor Biomarkers</span>
                <span className="value perfect">Negative</span>
              </div>
            </div>
            <button className="btn-secondary" style={{ width: '100%', marginTop: '1rem' }}>Download Full Report</button>
          </div>
        </div>
      </div>
    </section>
  );
}
