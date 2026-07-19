// ===== Navigation =====
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle) {
  navToggle.addEventListener('click', function () {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');

    const expanded =
      navToggle.getAttribute('aria-expanded') === 'true';

    navToggle.setAttribute(
      'aria-expanded',
      String(!expanded)
    );
  });
}

// ===== Close mobile nav when clicking a link =====
const navItems = document.querySelectorAll('.nav-links a');

navItems.forEach(function (link) {
  link.addEventListener('click', function () {

    if (navToggle) {
      navToggle.classList.remove('open');
    }

    if (navLinks) {
      navLinks.classList.remove('open');
    }
  });
});

// ===== Active Navigation Link =====
const currentPage =
  window.location.pathname.split('/').pop() || 'index.html';

navItems.forEach(function (link) {
  const href = link.getAttribute('href');

  if (
    href === currentPage ||
    (currentPage === '' && href === 'index.html')
  ) {
    link.classList.add('active');
  }
});

// ===== Header Shadow on Scroll =====
const header = document.querySelector('.site-header');

window.addEventListener(
  'scroll',
  function () {

    if (window.scrollY > 20) {

      if (header) {
        header.style.boxShadow =
          '0 2px 20px rgba(44,36,32,0.08)';
      }

    } else {

      if (header) {
        header.style.boxShadow = 'none';
      }
    }
  },
  { passive: true }
);
