export default function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div className="footer-brand">
          <a href="#home" className="nav-logo" style={{ fontSize: '1.3rem', marginBottom: '0.5rem', display: 'inline-flex' }}>
            <svg width="26" height="32" viewBox="0 0 40 50" fill="none">
              <path d="M20 2 C20 2, 2 22, 2 32 C2 42, 10 48, 20 48 C30 48, 38 42, 38 32 C38 22, 20 2, 20 2Z" fill="url(#footDrop)" />
              <defs>
                <linearGradient id="footDrop" x1="0" y1="0" x2="40" y2="50">
                  <stop offset="0%" stopColor="#E8293F" />
                  <stop offset="100%" stopColor="#8B0D1D" />
                </linearGradient>
              </defs>
            </svg>
            &nbsp;BloodLink
          </a>
          <p>Connecting blood donors and recipients across India using AI-powered geolocation matching. Every drop is precious. Every second counts.</p>
          <div style={{ display: 'flex', gap: '0.8rem', marginTop: '1.2rem' }}>
            {['🐦', '📘', '📸'].map((icon) => (
              <div
                key={icon}
                style={{ width: '36px', height: '36px', background: 'rgba(255,255,255,0.06)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '1rem', transition: 'all 0.2s' }}
                onMouseOver={(e) => (e.currentTarget.style.background = 'rgba(192,21,42,0.2)')}
                onMouseOut={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.06)')}
              >
                {icon}
              </div>
            ))}
          </div>
        </div>
        <div className="footer-col">
          <h4>Platform</h4>
          <ul>
            <li><a href="#register">Register as Donor</a></li>
            <li><a href="#find-blood">Find Blood</a></li>
            <li><a href="#dashboard">Donor Dashboard</a></li>
            <li><a href="#donor-card">Digital Card</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Resources</h4>
          <ul>
            <li><a href="#">Eligibility Checker</a></li>
            <li><a href="#">Blood Bank Locator</a></li>
            <li><a href="#">Donation Camps</a></li>
            <li><a href="#">NGO Portal</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Emergency</h4>
          <ul>
            <li><a href="tel:1800112">Helpline: 1800-11-2</a></li>
            <li><a href="#">State Blood Banks</a></li>
            <li><a href="#">Critical Alerts</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2025 BloodLink. Built with ❤️ for India.</span>
        <span>Designed for <a href="#">KIET MCA Project</a> · <a href="#">Privacy Policy</a> · <a href="#">Terms</a></span>
      </div>
    </footer>
  );
}
