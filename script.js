// script.js
document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.querySelector('.nav');
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      if (nav) nav.style.display = expanded ? '' : 'flex';
    });
  }

  // Form submit behavior & validation
  const form = document.getElementById('contactForm');
  const messageBox = document.getElementById('message');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const comment = document.getElementById('comment').value.trim();

      if (!name || !email || !comment) {
        messageBox.style.color = 'crimson';
        messageBox.textContent = 'Por favor completa todos los campos.';
        return;
      }

      // simulación de envío — mostrar confirmación
      messageBox.style.color = 'green';
      messageBox.textContent = `¡Gracias ${name}! Hemos recibido tu mensaje. Te contactaremos a ${email}.`;

      form.reset();
      // animación suave
      messageBox.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: 'ease-out' });
    });
  }

  // Smooth scrolling for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});
