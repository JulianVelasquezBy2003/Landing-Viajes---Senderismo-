// NAV scroll effect
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// Mobile menu
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

burger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

function closeMobile() {
  mobileMenu.classList.remove('open');
}

// Scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  '.card, .exp__item, .stats__item, .nosotros__text, .nosotros__visual, .section-header, .form-card, .quote'
).forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

// Form submit
function submitForm() {
  const nombre = document.getElementById('nombre').value.trim();
  const email = document.getElementById('email').value.trim();

  if (!nombre || !email) {
    alert('Por favor completa al menos tu nombre y email.');
    return;
  }

  const btn = document.querySelector('.btn--full');
  btn.textContent = '✓ Consulta enviada — te contactamos pronto';
  btn.style.background = '#2d6b40';
  btn.style.borderColor = '#2d6b40';
  btn.disabled = true;
}