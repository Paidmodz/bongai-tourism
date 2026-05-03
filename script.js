// ===== THEME TOGGLE FIX =====
const toggle = document.querySelector('.theme-toggle');

if (toggle) {
  toggle.addEventListener('click', () => {
    const current = document.body.dataset.theme;

    document.body.dataset.theme =
      current === 'dark' ? 'light' : 'dark';

    localStorage.setItem('theme', document.body.dataset.theme);
  });
}

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'light';
document.body.dataset.theme = savedTheme;


// ===== BACK TO TOP FIX =====
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (backToTop) {
    if (window.scrollY > 300) {
      backToTop.style.display = 'block';
    } else {
      backToTop.style.display = 'none';
    }
  }
});

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}


// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});