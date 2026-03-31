import useReveal from '../hooks/useReveal';

const TESTIMONIALS = [
  {
    text: "My mother needed an emergency O- transfusion at 2 AM. Within 14 minutes of posting on BloodLink, a donor called us. This platform literally saved her life.",
    initials: 'AK', name: 'Ankit Kapoor', role: 'Recipient · Noida, UP',
  },
  {
    text: "I've donated 12 times now. BloodLink makes it so easy — I get notified when someone nearby needs B+, accept in one tap, and coordinate through the app. Incredible platform.",
    initials: 'PS', name: 'Priyanka Srivastava', role: 'Donor · Lucknow, UP',
  },
  {
    text: "We organized a blood camp through BloodLink's NGO portal. Registered 340 donors in 2 days. The analytics dashboard helped us identify the most underserved areas in our district.",
    initials: 'RM', name: 'Rakesh Mishra', role: 'NGO Coordinator · Varanasi',
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials-section">
      <div className="section-tag">Stories</div>
      <h2 className="section-title">Real Lives,<br />Real Impact.</h2>

      <div className="testimonials-grid">
        {TESTIMONIALS.map((t, i) => {
          const ref = useReveal();
          return (
            <div className="testimonial-card reveal" ref={ref} key={t.name} style={{ transitionDelay: `${i * 0.15}s` }}>
              <div className="quote-mark">"</div>
              <p className="testimonial-text">{t.text}</p>
              <div className="testimonial-author">
                <div className="author-avatar">{t.initials}</div>
                <div>
                  <div className="author-name">{t.name}</div>
                  <div className="author-role">{t.role}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
