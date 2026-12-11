// Fade sections in as they scroll into view (skipped for reduced motion).
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const items = document.querySelectorAll('.section-head, .grok-grid, .flow, .arch, .feature, .shot, .card, .tile, .steps li, .stack, .contact');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach((el) => { el.classList.add('reveal'); io.observe(el); });
})();

// Project links (#jose-voice etc.): land exactly on the project once images have sized.
(() => {
  const go = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    const el = id && document.getElementById(id);
    if (el) { el.classList.add('in'); el.scrollIntoView({ block: 'start' }); }
  };
  if (location.hash) { window.addEventListener('load', go); setTimeout(go, 400); }
  window.addEventListener('hashchange', go);
})();
