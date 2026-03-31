// ===== TOAST NOTIFICATIONS =====

function showToast(icon, title, msg) {
  const toast = document.getElementById('toast');
  toast.querySelector('.toast-icon').textContent = icon;
  toast.querySelector('.toast-title').textContent = title;
  toast.querySelector('.toast-msg').textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 5000);
}

function closeToast() {
  document.getElementById('toast').classList.remove('show');
}
