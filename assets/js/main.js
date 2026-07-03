(() => {
  'use strict';

  /* Header: shrink/solidify on scroll */
  const header = document.getElementById('siteHeader');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Mobile navigation toggle */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  const closeNav = () => {
    mainNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Menü öffnen');
  };

  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Menü schliessen' : 'Menü öffnen');
  });

  mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeNav));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mainNav.classList.contains('is-open')) {
      closeNav();
      navToggle.focus();
    }
  });

  /* Scroll-reveal animations */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );
    revealItems.forEach((item) => io.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  /* Product variant picker */
  const productGlasses = document.getElementById('productGlasses');
  const productName = document.getElementById('productName');
  const productDesc = document.getElementById('productDesc');
  const swatches = document.querySelectorAll('.variant-swatch');

  swatches.forEach((swatch) => {
    swatch.addEventListener('click', () => {
      swatches.forEach((s) => {
        s.classList.remove('is-active');
        s.setAttribute('aria-pressed', 'false');
      });
      swatch.classList.add('is-active');
      swatch.setAttribute('aria-pressed', 'true');

      const { variant, name, desc } = swatch.dataset;
      productGlasses.dataset.variant = variant;
      productGlasses.querySelectorAll('.lens').forEach((lens) => {
        lens.style.fill = swatch.style.getPropertyValue('--swatch');
      });
      productName.textContent = `Urban Square — ${name}`;
      productDesc.textContent = desc;
    });
  });

  /* Newsletter form (client-side only — no backend wired up yet) */
  const form = document.getElementById('newsletterForm');
  const note = document.getElementById('newsletterNote');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail');
    if (!email.checkValidity()) {
      note.textContent = 'Bitte geben Sie eine gültige E-Mail-Adresse ein.';
      email.focus();
      return;
    }
    note.textContent = `Danke! Wir melden uns bei ${email.value}.`;
    form.reset();
  });
})();
