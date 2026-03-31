// ===== APP INITIALIZATION =====

document.addEventListener('DOMContentLoaded', () => {

  // ===== QR CODE PATTERN (VISUAL) =====
  function generateQR() {
    const grid = document.getElementById('qrGrid');
    if (!grid) return;
    const pattern = [1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1];
    pattern.forEach(v => {
      const cell = document.createElement('div');
      cell.className = 'qr-cell';
      cell.style.background = v ? '#1A1410' : '#ffffff';
      grid.appendChild(cell);
    });
  }
  generateQR();

  // ===== DOWNLOAD DONOR CARD =====
  window.downloadCard = function () {
    showToast('📄', 'Generating Card...', 'Your digital donor card is being prepared as a PDF.');
    setTimeout(() => showToast('✅', 'Card Ready!', 'To fully implement PDF download, integrate jsPDF library in your production build.'), 2000);
  };

  // ===== MOBILE MENU =====
  window.toggleMobileMenu = function () {
    const links = document.querySelector('.nav-links');
    const isOpen = links.style.display === 'flex';
    links.style.cssText = isOpen ? '' : 'display:flex;flex-direction:column;position:absolute;top:100%;left:0;right:0;background:rgba(26,20,16,0.98);padding:1.5rem;border-bottom:1px solid rgba(192,21,42,0.2);backdrop-filter:blur(20px);';
  };

  // ===== NAVBAR SCROLL EFFECT =====
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 100) {
      nav.style.padding = '0.7rem 3rem';
      nav.style.background = 'rgba(16,10,8,0.95)';
    } else {
      nav.style.padding = '1rem 3rem';
      nav.style.background = 'rgba(26,20,16,0.85)';
    }
  });

  // ===== WELCOME TOAST =====
  setTimeout(() => showToast('🔔', 'Urgent Request Nearby', 'O+ needed at RML Hospital, 2.3km · Rajesh K.'), 3000);

});
