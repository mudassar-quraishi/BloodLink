import { useState, useEffect } from 'react';
import '../styles/sos.css';

export default function SosModal({ isOpen, onClose }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (isOpen) setStep(1);
    else setStep(0);
  }, [isOpen]);

  const handleSOS = () => {
    setStep(2);
    setTimeout(() => setStep(3), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="sos-overlay">
      <div className="sos-modal">
        <button className="sos-close" onClick={onClose}>✕</button>
        
        {step === 1 && (
          <div className="sos-content">
            <h2 className="sos-title pulse-red">🚨 1-Click SOS</h2>
            <p className="sos-desc">Auto-detecting your GPS location via browser...</p>
            <div className="gps-mock">📍 Location Locked: Ghaziabad (28.6692° N, 77.4538° E)</div>
            
            <div className="sos-group">
              <label>Blood Group Needed Instantly:</label>
              <select className="sos-select" defaultValue="O-">
                <option value="A+">A+</option>
                <option value="O-">O- (Urgent)</option>
                <option value="B+">B+</option>
                <option value="AB-">AB-</option>
              </select>
            </div>
            
            <button className="btn-sos-trigger pulse-button" onClick={handleSOS}>
              BLAST ALERTS NOW
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="sos-content scanning">
            <div className="radar-spinner"></div>
            <h3>Pinging Nearby Hospitals & Donors...</h3>
            <p style={{marginTop: '1rem', fontSize: '0.85rem'}}>Sending automated WhatsApp/SMS...</p>
          </div>
        )}

        {step === 3 && (
          <div className="sos-content success">
            <div className="circle-check">✓</div>
            <h3>SOS Broadcast Successful</h3>
            <p style={{color: '#aaa', margin: '0.5rem 0'}}>14 Donors within 5km radius notified.</p>
            <p style={{color: '#aaa', margin: '0.5rem 0'}}>Yashoda Hospital Emergency Room alerted.</p>
            <button className="btn-secondary" onClick={onClose} style={{marginTop: '1.5rem', width: '100%'}}>Return to Dashboard</button>
          </div>
        )}
      </div>
    </div>
  );
}
