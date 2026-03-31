import { useState } from 'react';
import { useToast } from '../context/ToastContext';

export default function Register() {
  const showToast = useToast();
  const [activeTab, setActiveTab] = useState('donor');
  const [step, setStep] = useState(1);
  const [selectedBlood, setSelectedBlood] = useState('');
  const [form, setForm] = useState({
    firstName: '', lastName: '', phone: '', email: '', age: '', weight: '',
    city: '', pincode: '',
  });
  const [locationStatus, setLocationStatus] = useState({ show: false, text: '', color: '' });
  const donorId = useState(() => Math.floor(10000 + Math.random() * 90000))[0];

  function handleInput(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function nextStep() {
    if (step === 1 && (!form.firstName || !form.lastName || !form.phone)) {
      showToast('⚠️', 'Please fill all required fields.', '');
      return;
    }
    if (step === 2 && !selectedBlood) {
      showToast('🩸', 'Please select your blood type.', '');
      return;
    }
    setStep((s) => Math.min(s + 1, 4));
  }

  function prevStep() {
    setStep((s) => Math.max(s - 1, 1));
  }

  function captureLocation() {
    setLocationStatus({ show: true, text: '📡 Fetching your location...', color: '#FBB924' });
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocationStatus({
            show: true,
            text: `✅ Location captured: ${pos.coords.latitude.toFixed(4)}°N, ${pos.coords.longitude.toFixed(4)}°E`,
            color: '#4CAF50',
          });
          setForm((f) => ({ ...f, city: 'Ghaziabad, UP', pincode: '201001' }));
        },
        () => {
          setLocationStatus({ show: true, text: '📍 Location set to: Ghaziabad, Uttar Pradesh (default)', color: '#4CAF50' });
          setForm((f) => ({ ...f, city: 'Ghaziabad, UP', pincode: '201001' }));
        }
      );
    } else {
      setLocationStatus({ show: true, text: '📍 Location: Ghaziabad, UP (manual entry)', color: '#4CAF50' });
    }
  }

  function submitRequest() {
    showToast('🚨', 'Emergency Alert Sent!', '14 donors within 5km have been notified. Responses will appear in your dashboard.');
  }

  function downloadCard() {
    showToast('📄', 'Generating Card...', 'Your digital donor card is being prepared as a PDF.');
    setTimeout(() => showToast('✅', 'Card Ready!', 'To fully implement PDF download, integrate jsPDF library.'), 2000);
  }

  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  return (
    <section className="register-section" id="register">
      <div className="section-tag">Donor Registration</div>
      <h2 className="section-title">Join the Network.<br />Be a Hero.</h2>

      <div className="register-grid">
        <div>
          {/* TABS */}
          <div className="register-tabs">
            <button className={`tab-btn ${activeTab === 'donor' ? 'active' : ''}`} onClick={() => setActiveTab('donor')}>🩸 Register as Donor</button>
            <button className={`tab-btn ${activeTab === 'recipient' ? 'active' : ''}`} onClick={() => setActiveTab('recipient')}>🏥 Request Blood</button>
          </div>

          {/* DONOR FORM */}
          {activeTab === 'donor' && (
            <div>
              {/* Progress Steps */}
              <div className="progress-steps">
                {[1, 2, 3, 4].map((i) => (
                  <React.Fragment key={i}>
                    <div className={`progress-step ${i < step ? 'done' : i === step ? 'active' : ''}`}>
                      <div className="step-circle">{i}</div>
                      {['Personal', 'Medical', 'Location', 'Confirm'][i - 1]}
                    </div>
                    {i < 4 && <div className="step-connector"></div>}
                  </React.Fragment>
                ))}
              </div>

              {/* Step 1: Personal */}
              {step === 1 && (
                <div className="form-card">
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">First Name</label>
                      <input type="text" className="form-input" placeholder="Rahul" value={form.firstName} onChange={(e) => handleInput('firstName', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Last Name</label>
                      <input type="text" className="form-input" placeholder="Sharma" value={form.lastName} onChange={(e) => handleInput('lastName', e.target.value)} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Mobile Number</label>
                    <input type="tel" className="form-input" placeholder="+91 98765 43210" value={form.phone} onChange={(e) => handleInput('phone', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input type="email" className="form-input" placeholder="rahul@example.com" value={form.email} onChange={(e) => handleInput('email', e.target.value)} />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Age</label>
                      <input type="number" className="form-input" placeholder="25" min="18" max="65" value={form.age} onChange={(e) => handleInput('age', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Weight (kg)</label>
                      <input type="number" className="form-input" placeholder="65" min="50" value={form.weight} onChange={(e) => handleInput('weight', e.target.value)} />
                    </div>
                  </div>
                  <button className="btn-primary w-full" onClick={nextStep} style={{ justifyContent: 'center' }}>Next: Medical Info →</button>
                </div>
              )}

              {/* Step 2: Medical */}
              {step === 2 && (
                <div className="form-card">
                  <div className="form-group">
                    <label className="form-label">Select Blood Type</label>
                    <div className="blood-type-grid">
                      {bloodTypes.map((bt) => (
                        <button key={bt} className={`blood-type-btn ${selectedBlood === bt ? 'selected' : ''}`} onClick={() => setSelectedBlood(bt)}>
                          {bt}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Last Donation Date</label>
                    <input type="date" className="form-input" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Health Declaration</label>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginTop: '0.5rem' }}>
                      {[
                        'I am in good health and not on any medication',
                        'I have not donated blood in the last 90 days',
                        'I do not have any chronic illness or infectious disease',
                      ].map((text) => (
                        <label key={text} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem', cursor: 'pointer' }}>
                          <input type="checkbox" style={{ accentColor: 'var(--crimson)' }} /> {text}
                        </label>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.8rem' }}>
                    <button className="btn-secondary" onClick={prevStep} style={{ flex: 1, justifyContent: 'center' }}>← Back</button>
                    <button className="btn-primary" onClick={nextStep} style={{ flex: 2, justifyContent: 'center' }}>Next: Location →</button>
                  </div>
                </div>
              )}

              {/* Step 3: Location */}
              {step === 3 && (
                <div className="form-card">
                  <div className="form-group">
                    <label className="form-label">City / District</label>
                    <input type="text" className="form-input" placeholder="Ghaziabad, UP" value={form.city} onChange={(e) => handleInput('city', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Pincode</label>
                    <input type="text" className="form-input" placeholder="201001" maxLength="6" value={form.pincode} onChange={(e) => handleInput('pincode', e.target.value)} />
                  </div>
                  <button className="btn-secondary" onClick={captureLocation} style={{ width: '100%', justifyContent: 'center', marginBottom: '1rem' }}>
                    📍 Use My Current Location
                  </button>
                  {locationStatus.show && (
                    <div style={{ fontSize: '0.82rem', color: locationStatus.color, marginBottom: '1rem' }}>{locationStatus.text}</div>
                  )}
                  <div className="form-group">
                    <label className="form-label">Privacy Setting</label>
                    <select className="form-select">
                      <option>Show my contact to verified recipients only</option>
                      <option>Show to all platform users</option>
                      <option>Hide – use in-app messaging only</option>
                    </select>
                  </div>
                  <div style={{ display: 'flex', gap: '0.8rem' }}>
                    <button className="btn-secondary" onClick={prevStep} style={{ flex: 1, justifyContent: 'center' }}>← Back</button>
                    <button className="btn-primary" onClick={nextStep} style={{ flex: 2, justifyContent: 'center' }}>Review &amp; Submit →</button>
                  </div>
                </div>
              )}

              {/* Step 4: Confirm */}
              {step === 4 && (
                <div className="form-card">
                  <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
                    <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>You're all set!</h3>
                    <p style={{ color: 'var(--warm-gray)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                      Thank you for registering. Your profile is under review and will be verified within 24 hours. You'll receive a confirmation SMS.
                    </p>
                    <div style={{ background: 'rgba(192,21,42,0.1)', border: '1px solid rgba(192,21,42,0.3)', borderRadius: '12px', padding: '1rem', margin: '1.5rem 0', textAlign: 'left' }}>
                      <div style={{ fontSize: '0.8rem', color: 'rgba(250,250,248,0.5)', marginBottom: '0.3rem' }}>YOUR DONOR ID</div>
                      <div style={{ fontFamily: "'Syne',sans-serif", fontSize: '1.2rem', fontWeight: 800, color: 'var(--crimson-light)' }}>BL-2025-{donorId}</div>
                    </div>
                    <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={downloadCard}>⬇ Download Donor Card</button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* RECIPIENT FORM */}
          {activeTab === 'recipient' && (
            <div className="form-card">
              <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem', color: 'var(--crimson-light)' }}>⚡ Emergency Blood Request</h3>
              <div className="form-group">
                <label className="form-label">Patient Name</label>
                <input type="text" className="form-input" placeholder="Patient's full name" />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Blood Type Needed</label>
                  <select className="form-select">
                    {bloodTypes.map((bt) => <option key={bt}>{bt}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Units Required</label>
                  <input type="number" className="form-input" placeholder="2" min="1" max="10" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Hospital Name</label>
                <input type="text" className="form-input" placeholder="AIIMS, New Delhi" />
              </div>
              <div className="form-group">
                <label className="form-label">Urgency Level</label>
                <div style={{ display: 'flex', gap: '0.8rem' }}>
                  <label style={{ flex: 1, cursor: 'pointer' }}>
                    <input type="radio" name="urgency" value="immediate" style={{ accentColor: 'var(--crimson)' }} />
                    <span style={{ fontSize: '0.85rem' }}> 🚨 Immediate (now)</span>
                  </label>
                  <label style={{ flex: 1, cursor: 'pointer' }}>
                    <input type="radio" name="urgency" value="24h" style={{ accentColor: 'var(--crimson)' }} />
                    <span style={{ fontSize: '0.85rem' }}> ⏰ Within 24 hours</span>
                  </label>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Contact Number</label>
                <input type="tel" className="form-input" placeholder="+91 98765 43210" />
              </div>
              <button className="btn-primary w-full" style={{ justifyContent: 'center' }} onClick={submitRequest}>🚨 Send Emergency Alert to Nearby Donors</button>
            </div>
          )}
        </div>

        {/* RIGHT SIDE INFO */}
        <div className="location-info">
          <div>
            <div className="section-tag">Why BloodLink?</div>
            <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: '1.8rem', fontWeight: 800, lineHeight: 1.2, letterSpacing: '-0.8px', marginBottom: '1rem' }}>
              Geolocation-Powered<br />Matching Technology
            </h3>
            <p style={{ color: 'var(--warm-gray)', fontSize: '0.9rem', lineHeight: 1.7 }}>
              Our platform uses the Haversine formula and real-time GPS data to find and alert the closest compatible donors the moment a request is made.
            </p>
          </div>
          {[
            { icon: '📍', title: 'Real-Time GPS Tracking', desc: 'Browser Geolocation API captures your precise coordinates. Donors automatically appear in relevant local searches within their radius.' },
            { icon: '🤖', title: 'AI-Powered Smart Matching', desc: 'Our algorithm ranks donors not just by proximity, but by donation history, response likelihood, and compatibility score.' },
            { icon: '🔔', title: 'Instant Alerts', desc: 'Firebase Cloud Messaging pushes real-time notifications to all eligible donors within 5km the moment a request is submitted.' },
            { icon: '🔒', title: 'Privacy First', desc: "Your phone number can be hidden. Donors are contacted via the platform's internal messaging system until you approve." },
          ].map((feat) => (
            <div className="location-feature" key={feat.title}>
              <div className="loc-icon">{feat.icon}</div>
              <div className="loc-text">
                <h4>{feat.title}</h4>
                <p>{feat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// React must be in scope for JSX fragments
import React from 'react';
