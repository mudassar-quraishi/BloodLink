// ===== DONOR LIST & RADIUS =====

const mockDonors = [
  { init: 'RS', name: 'Rahul S.', blood: 'B+', dist: '0.8 km', area: 'Vasundhara', phone: '+919876543210', avail: true },
  { init: 'PV', name: 'Priya V.', blood: 'O+', dist: '1.4 km', area: 'Raj Nagar', phone: '+919812345678', avail: true },
  { init: 'AK', name: 'Amit K.', blood: 'A+', dist: '2.1 km', area: 'Indirapuram', phone: '+919898765432', avail: true },
  { init: 'SM', name: 'Sunita M.', blood: 'O-', dist: '2.8 km', area: 'Kaushambi', phone: '+919876541230', avail: false },
  { init: 'DG', name: 'Deepak G.', blood: 'B+', dist: '3.5 km', area: 'Mohan Nagar', phone: '+919812341234', avail: true },
  { init: 'NK', name: 'Neha K.', blood: 'AB+', dist: '4.2 km', area: 'Shalimar Garden', phone: '+919876512345', avail: true },
];

function renderDonors() {
  const container = document.getElementById('donorListContainer');
  container.innerHTML = mockDonors.map(d => `
    <div class="donor-list-item">
      <div class="donor-avatar-sm" style="${!d.avail ? 'opacity:0.5' : ''}">${d.init}</div>
      <div class="donor-info-sm">
        <div class="donor-name-sm">${d.name}</div>
        <div class="donor-meta">${d.dist} · ${d.area} · ${d.avail ? '<span style="color:#4CAF50">● Available</span>' : '<span style="color:var(--warm-gray)">○ Unavailable</span>'}</div>
      </div>
      <span class="blood-tag">${d.blood}</span>
      <div class="contact-btns">
        <a class="btn-whatsapp" href="https://wa.me/${d.phone.replace(/\D/g, '')}" target="_blank" title="WhatsApp">💬</a>
        <a class="btn-call" href="tel:${d.phone}" title="Call">📞</a>
      </div>
    </div>
  `).join('');
}

function updateRadius(val) {
  const slider = document.getElementById('radiusSlider');
  document.getElementById('radiusDisplay').textContent = val + ' km';
  const count = Math.floor(val * 1.8 + Math.random() * 3);
  document.getElementById('donorCount').textContent = count;
  slider.style.background = `linear-gradient(to right, var(--crimson) 0%, var(--crimson) ${val * 10}%, rgba(255,255,255,0.1) ${val * 10}%)`;
}

// Initialize donors on load
document.addEventListener('DOMContentLoaded', renderDonors);
