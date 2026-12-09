/* ==========================================================================
   MIKKEI — motion layer (optional)
   Desk drop-in on load, scroll reveals, gentle prop parallax.
   To turn every animation off, delete the motion.css <link> and the
   motion.js <script> from index.html; nothing else depends on them.
   Skipped entirely for visitors who ask for reduced motion.
   ========================================================================== */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const root = document.documentElement;
  root.classList.add('mo');

  /* Keep in sync with the hidden-until-revealed list in motion.css */
  const REVEAL = [
    // [selector, stagger in ms between siblings]
    ['.about-title', 0], ['.board', 0], ['.lanyard', 0], ['.name-tag', 0], ['.graph-sheet', 0],
    ['.timeline li', 120], ['.skill-tiles li', 35], ['.spec-pills li', 70], ['.cli-stamp', 0],
    ['.contents-title', 0], ['.card-slot', 120], ['.archive', 0],
    ['.meta-bar-foot > *', 60], ['.colophon', 0]
  ];

  function reveals() {
    const els = [];
    REVEAL.forEach(([sel, step]) => {
      document.querySelectorAll(sel).forEach((el) => {
        const i = [...el.parentElement.children].indexOf(el);
        if (step) el.style.setProperty('--d', `${i * step}ms`);
        els.push(el);
      });
    });
    if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('is-in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    els.forEach((el) => io.observe(el));
  }

  /* Props drift with scroll (and with the pointer over the hero), like
     objects sitting at different heights above the cutting mat. */
  function parallax() {
    const mats = [...document.querySelectorAll('.mat, .board')];
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = innerHeight;
      mats.forEach((m) => {
        const r = m.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const p = ((r.top + r.height / 2) - vh / 2) / vh; // ~ -1..1
        m.style.setProperty('--py', Math.max(-1.2, Math.min(1.2, p)).toFixed(3));
      });
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    update();

    const hero = document.querySelector('.mat-hero');
    if (hero && matchMedia('(pointer: fine)').matches) {
      hero.addEventListener('pointermove', (e) => {
        const r = hero.getBoundingClientRect();
        hero.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
        hero.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
      });
      hero.addEventListener('pointerleave', () => { hero.style.setProperty('--mx', 0); hero.style.setProperty('--my', 0); });
    }
  }

  document.addEventListener('DOMContentLoaded', () => { reveals(); parallax(); });
})();
