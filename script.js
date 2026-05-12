// ===== CONTACT FORM =====
document.querySelector('.contact-form').addEventListener('submit', function (e) {
  e.preventDefault();

  const btn = this.querySelector('button[type="submit"]');
  const originalText = btn.textContent;

  btn.textContent = 'Sending…';
  btn.disabled = true;

  // Simulate async submission (replace with real fetch/API call)
  setTimeout(() => {
    btn.textContent = 'Sent ✓';
    btn.style.background = '#a8e000';

    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
      btn.disabled = false;
      this.reset();
    }, 2500);
  }, 1200);
});

// ===== NAVBAR SHRINK ON SCROLL =====
const nav = document.querySelector('.nav-custom');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.style.padding = '10px 0';
  } else {
    nav.style.padding = '18px 0';
  }
});
