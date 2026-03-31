// ===== EMERGENCY =====

function triggerEmergency() {
  showToast('🆘', 'Emergency Pulse Activated!', 'All O+/O- universal donors within 10km have been alerted immediately.');
  setTimeout(() => showToast('📲', 'First Response!', 'Vikram S. (O-, 1.2km) has accepted your request. Calling now...'), 4000);
}
