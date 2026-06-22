/* ───────────────────────────────────────────────────────────
   effects.js
   Owns: rain animation, floating particles.
   Purely decorative — nothing here reads or changes app state,
   so it's safe to delete this whole file and the site still
   functions (you'd just lose the ambiance).
─────────────────────────────────────────────────────────── */

function initRain() {
  const rainContainer = document.getElementById('rainContainer');
  if (!rainContainer) return;

  const DROP_COUNT = 38;

  for (let i = 0; i < DROP_COUNT; i++) {
    const drop = document.createElement('div');
    drop.className = 'raindrop';

    const left = Math.random() * 100;
    const height = 18 + Math.random() * 28;
    const duration = 0.7 + Math.random() * 1.0;
    const delay = Math.random() * 2.5;

    drop.style.cssText = `
      left: ${left}%;
      height: ${height}px;
      animation-duration: ${duration}s;
      animation-delay: -${delay}s;
    `;
    rainContainer.appendChild(drop);
  }
}

function initParticles() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const PARTICLE_COUNT = 55;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() { this.reset(true); }

    reset(initial = false) {
      this.x = Math.random() * canvas.width;
      this.y = initial ? Math.random() * canvas.height : canvas.height + 10;
      this.size = 0.8 + Math.random() * 1.5;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = -(0.15 + Math.random() * 0.35);
      this.alpha = 0.1 + Math.random() * 0.45;
      this.fade = 0.001 + Math.random() * 0.002;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.alpha -= this.fade;
      if (this.alpha <= 0 || this.y < -10) this.reset();
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(245, 223, 160, ${this.alpha})`;
      ctx.fill();
    }
  }

  resize();
  window.addEventListener('resize', resize);

  const particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle());

  // Respect users who've asked their OS for reduced motion —
  // a real accessibility requirement, not just a nice-to-have.
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    particles.forEach(p => p.draw());
    return;
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }
  animate();
}

initRain();
initParticles();