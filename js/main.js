// ==============================
// Proyecto Final - Fórmula 1
// JS principal
// ==============================

// 1) Menú responsive
const navToggle = document.querySelector('.nav__toggle');
const navList = document.querySelector('.nav__list');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true' || false;
    navToggle.setAttribute('aria-expanded', !expanded);
    navList.classList.toggle('nav__list--open');
  });
}

// 2) Animación fade-in con IntersectionObserver
const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
  threshold: 0.2, // porcentaje visible para activar
  rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('in');
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});
