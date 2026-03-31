import useReveal from '../hooks/useReveal';

export default function HowItWorks() {
  const ref1 = useReveal();
  const ref2 = useReveal(0.15);
  const ref3 = useReveal(0.15);

  return (
    <section className="how-it-works">
      <div className="section-tag">How it works</div>
      <h2 className="section-title">Simple. Fast.<br />Lifesaving.</h2>
      <p className="section-sub">
        From registration to donation — we've engineered every step for speed and simplicity
        when minutes matter most.
      </p>
      <div className="steps-grid">
        <div className="step-card reveal" ref={ref1}>
          <div className="step-number">01</div>
          <span className="step-icon">📋</span>
          <h3>Register &amp; Verify</h3>
          <p>Complete our smart multi-step form with health declarations, blood type, and real-time location capture. Verification in under 24 hours.</p>
        </div>
        <div className="step-card reveal" ref={ref2} style={{ transitionDelay: '0.2s' }}>
          <div className="step-number">02</div>
          <span className="step-icon">📍</span>
          <h3>Get Matched Instantly</h3>
          <p>Our AI algorithm matches recipients to the most compatible, nearest, and most likely-to-respond donors within a 5km radius in real time.</p>
        </div>
        <div className="step-card reveal" ref={ref3} style={{ transitionDelay: '0.4s' }}>
          <div className="step-number">03</div>
          <span className="step-icon">❤️</span>
          <h3>Donate &amp; Earn Badges</h3>
          <p>Accept requests, coordinate with recipients via WhatsApp or call, donate at the nearest certified center, and earn recognition milestones.</p>
        </div>
      </div>
    </section>
  );
}
