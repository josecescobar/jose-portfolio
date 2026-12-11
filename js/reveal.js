// Fade sections in as they scroll into view (skipped for reduced motion).
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const items = document.querySelectorAll('.section-head, .grok-grid, .flow, .arch, .feature, .shot, .card, .steps li, .stack, .contact');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach((el) => { el.classList.add('reveal'); io.observe(el); });
})();
