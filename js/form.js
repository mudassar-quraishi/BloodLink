// ===== FORM MULTI-STEP =====

let currentStep = 1;
let selectedBloodType = '';

function nextStep(step) {
  if (step === 1) {
    const fn = document.getElementById('firstName').value;
    const ln = document.getElementById('lastName').value;
    const ph = document.getElementById('phone').value;
    if (!fn || !ln || !ph) { showToast('⚠️', 'Please fill all required fields.', ''); return; }
  }
  if (step === 2 && !selectedBloodType) {
    showToast('🩸', 'Please select your blood type.', ''); return;
  }
  document.getElementById('formStep' + step).style.display = 'none';
  document.getElementById('formStep' + (step + 1)).style.display = 'block';
  updateProgressSteps(step + 1);
  if (step + 1 === 4) {
    document.getElementById('donorIdDisplay').textContent = Math.floor(10000 + Math.random() * 90000);
  }
}

function prevStep(step) {
  document.getElementById('formStep' + step).style.display = 'none';
  document.getElementById('formStep' + (step - 1)).style.display = 'block';
  updateProgressSteps(step - 1);
}

function updateProgressSteps(active) {
  for (let i = 1; i <= 4; i++) {
    const el = document.getElementById('pstep' + i);
    el.classList.remove('active', 'done');
    if (i < active) el.classList.add('done');
    else if (i === active) el.classList.add('active');
  }
}

function selectBlood(btn, type) {
  document.querySelectorAll('#bloodTypeGrid .blood-type-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  selectedBloodType = type;
}

function switchTab(btn, type) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('donorForm').style.display = type === 'donor' ? 'block' : 'none';
  document.getElementById('recipientForm').style.display = type === 'recipient' ? 'block' : 'none';
}

function filterBlood(btn) {
  document.querySelectorAll('#compatibilityFilter .blood-type-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}

// ===== LOCATION CAPTURE =====

function captureLocation() {
  const status = document.getElementById('locationStatus');
  status.style.display = 'block';
  status.textContent = '📡 Fetching your location...';
  status.style.color = '#FBB924';
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        status.textContent = `✅ Location captured: ${pos.coords.latitude.toFixed(4)}°N, ${pos.coords.longitude.toFixed(4)}°E`;
        status.style.color = '#4CAF50';
        document.getElementById('city').value = 'Ghaziabad, UP';
        document.getElementById('pincode').value = '201001';
      },
      () => {
        status.textContent = '📍 Location set to: Ghaziabad, Uttar Pradesh (default)';
        status.style.color = '#4CAF50';
        document.getElementById('city').value = 'Ghaziabad, UP';
        document.getElementById('pincode').value = '201001';
      }
    );
  } else {
    status.textContent = '📍 Location: Ghaziabad, UP (manual entry)';
    status.style.color = '#4CAF50';
  }
}

// ===== SUBMIT REQUEST =====

function submitRequest() {
  showToast('🚨', 'Emergency Alert Sent!', '14 donors within 5km have been notified. Responses will appear in your dashboard.');
}
