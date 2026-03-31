// ===== DASHBOARD INTERACTIONS =====

// Status Toggle
let isAvailable = true;
function toggleStatus() {
  isAvailable = !isAvailable;
  const toggle = document.getElementById('statusToggle');
  const label = document.getElementById('statusLabel');
  toggle.className = 'toggle-switch ' + (isAvailable ? 'on' : 'off');
  label.textContent = isAvailable ? 'Available' : 'Busy';
  label.style.color = isAvailable ? '#4CAF50' : 'var(--warm-gray)';
}

// Accept Request
function acceptRequest(btn) {
  const item = btn.closest('.request-item');
  btn.textContent = '✓ Accepted';
  btn.style.background = 'rgba(76,175,80,0.3)';
  btn.style.color = '#4CAF50';
  btn.disabled = true;
  item.style.borderColor = 'rgba(76,175,80,0.4)';
  showToast('✅', 'Request Accepted!', "We've notified the recipient. Coordinate via WhatsApp.");
}

// Timer
function updateTimer() {
  const lastDonation = new Date('2025-02-09');
  const nextDate = new Date(lastDonation);
  nextDate.setDate(nextDate.getDate() + 90);
  const now = new Date();
  const diff = Math.ceil((nextDate - now) / (1000 * 60 * 60 * 24));
  const el = document.getElementById('timerDisplay');
  if (el) el.textContent = diff > 0 ? diff + ' days' : 'Eligible Now!';
}

document.addEventListener('DOMContentLoaded', updateTimer);
