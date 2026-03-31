import { useToast } from '../context/ToastContext';

export default function Emergency() {
  const showToast = useToast();

  function triggerEmergency() {
    showToast('🆘', 'Emergency Pulse Activated!', 'All O+/O- universal donors within 10km have been alerted immediately.');
    setTimeout(() => showToast('📲', 'First Response!', 'Vikram S. (O-, 1.2km) has accepted your request. Calling now...'), 4000);
  }

  return (
    <section className="emergency-section">
      <div className="emergency-content">
        <div className="section-tag" style={{ margin: '0 auto 1rem' }}>Emergency Mode</div>
        <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>
          Someone Needs<br />Blood <span className="text-red">Right Now</span>
        </h2>
        <p style={{ color: 'rgba(250,250,248,0.5)', fontSize: '0.95rem', marginBottom: 0 }}>
          One click. Instant alerts. Nearest compatible donors notified immediately.
        </p>
        <button className="pulse-btn" onClick={triggerEmergency}>
          🆘 EMERGENCY PULSE REQUEST
        </button>
        <p className="emergency-note">Skips forms. Alerts all O+/O- donors within 10km. Use only for genuine emergencies.</p>
      </div>
    </section>
  );
}
