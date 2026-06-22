/* ───────────────────────────────────────────────────────────
   nav.js
   Owns: nav active-link highlighting, fade-in-on-scroll.
   Touches only nav links and .scene-card/.player-card —
   doesn't know audio or canvas exist.
─────────────────────────────────────────────────────────── */

function initScrollSpy() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  if (!navLinks.length || !sections.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => link.classList.remove('active'));
      const match = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (match) match.classList.add('active');
    });
  }, { threshold: 0.4 });

  sections.forEach(section => observer.observe(section));
}

function initFadeInOnScroll() {
  const fadeEls = document.querySelectorAll('.scene-card, .player-card');
  if (!fadeEls.length) return;

  fadeEls.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (!entry.isIntersecting) return;
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, i * 100);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  fadeEls.forEach(el => observer.observe(el));
}

initScrollSpy();
initFadeInOnScroll();