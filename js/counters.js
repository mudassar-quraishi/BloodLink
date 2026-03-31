// ===== COUNTER ANIMATION =====

function animateCounter(el, target, suffix = '', prefix = '') {
  let current = 0;
  const increment = target / 80;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) { current = target; clearInterval(timer); }
    el.innerHTML = prefix + Math.floor(current).toLocaleString('en-IN') + '<span>' + suffix + '</span>';
  }, 20);
}

// Trigger counters when visible
const countersStarted = [false];
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !countersStarted[0]) {
      countersStarted[0] = true;
      animateCounter(document.getElementById('counter1'), 12847, '+');
      animateCounter(document.getElementById('counter2'), 38290, '+');
      animateCounter(document.getElementById('counter3'), 47, '');
      document.getElementById('counter4').innerHTML = '<14<span>min</span>';
    }
  });
}, { threshold: 0.3 });

document.addEventListener('DOMContentLoaded', () => {
  const statsBar = document.querySelector('.stats-bar');
  if (statsBar) counterObserver.observe(statsBar);
});
