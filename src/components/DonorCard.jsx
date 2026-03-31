import { useEffect } from 'react';
import { useToast } from '../context/ToastContext';

export default function DonorCard() {
  const showToast = useToast();

  useEffect(() => {
    const grid = document.getElementById('qrGrid');
    if (grid && !grid.hasChildNodes()) {
      const pattern = [1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1];
      pattern.forEach((v) => {
        const cell = document.createElement('div');
        cell.className = 'qr-cell';
        cell.style.background = v ? '#1A1410' : '#ffffff';
        grid.appendChild(cell);
      });
    }
  }, []);

  function downloadCard() {
    showToast('📄', 'Generating Card...', 'Your digital donor card is being prepared as a PDF.');
    setTimeout(() => showToast('✅', 'Card Ready!', 'To fully implement PDF download, integrate jsPDF library.'), 2000);
  }

  return (
    <section className="donor-card-section" id="donor-card">
      <div style={{ textAlign: 'center' }}>
        <div className="section-tag" style={{ margin: '0 auto 1.2rem' }}>Digital ID</div>
        <h2 className="section-title">Your Digital<br />Donor Card</h2>
        <p className="section-sub" style={{ margin: '0 auto' }}>Carry your life-saving credentials everywhere. QR-coded, verifiable, and downloadable as PDF.</p>
      </div>

      <div className="card-preview">
        <div className="card-header">
          <div className="card-logo">🩸 BloodLink</div>
          <div className="card-qr">
            <div className="qr-grid" id="qrGrid"></div>
          </div>
        </div>
        <div className="card-blood">B+</div>
        <div className="card-name">Rahul Sharma</div>
        <div className="card-id">ID: BL-2025-07834 · Verified Donor</div>
        <div className="card-footer">
          <div className="card-contact">
            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.7rem' }}>Emergency Contact</div>
            <div>+91 98765 43210</div>
          </div>
          <div className="card-verified">✓ Verified</div>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <button className="btn-primary" onClick={downloadCard} style={{ margin: '0 auto' }}>⬇ Download Donor Card (PDF)</button>
      </div>
    </section>
  );
}
