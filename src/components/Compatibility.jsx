import useReveal from '../hooks/useReveal';

const BLOOD_TYPES = [
  { type: 'A+', info: '<strong>Donate to:</strong> A+, AB+<br/><strong>Receive from:</strong> A+, A-, O+, O-' },
  { type: 'B+', info: '<strong>Donate to:</strong> B+, AB+<br/><strong>Receive from:</strong> B+, B-, O+, O-' },
  { type: 'O-', info: '<strong>Universal donor</strong><br/><strong>Receive from:</strong> O- only' },
  { type: 'AB+', info: '<strong>Universal recipient</strong><br/><strong>Donate to:</strong> AB+ only' },
  { type: 'A-', info: '<strong>Donate to:</strong> A+, A-, AB+, AB-<br/><strong>Receive from:</strong> A-, O-' },
  { type: 'B-', info: '<strong>Donate to:</strong> B+, B-, AB+, AB-<br/><strong>Receive from:</strong> B-, O-' },
  { type: 'O+', info: '<strong>Donate to:</strong> A+, B+, O+, AB+<br/><strong>Receive from:</strong> O+, O-' },
  { type: 'AB-', info: '<strong>Donate to:</strong> AB+, AB-<br/><strong>Receive from:</strong> A-, B-, O-, AB-' },
];

export default function Compatibility() {
  return (
    <section className="compatibility-section">
      <div className="section-tag">Compatibility Guide</div>
      <h2 className="section-title">Know Your<br />Blood Type</h2>
      <p className="section-sub">Understanding compatibility ensures the right match is made, instantly and safely.</p>

      <div className="compat-grid">
        {BLOOD_TYPES.map((bt, i) => {
          const ref = useReveal();
          return (
            <div className="compat-card reveal" ref={ref} key={bt.type} style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="compat-type">{bt.type}</div>
              <div className="compat-info" dangerouslySetInnerHTML={{ __html: bt.info }} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
