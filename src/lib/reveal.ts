// Scroll-reveal: elements marked [data-reveal], [data-stagger] or .mega get
// the class "is-in" the first time they enter the viewport; CSS does the rest.
// Nothing happens when <html> lacks the "anim" class (reduced motion, no JS).
export function initReveal() {
  const root = document.documentElement;
  if (!root.classList.contains('anim')) return;

  const targets = document.querySelectorAll<HTMLElement>('[data-reveal], [data-stagger], .mega');

  targets.forEach((el) => {
    if (el.dataset.delay) el.style.setProperty('--d', `${el.dataset.delay}ms`);
    if (el.hasAttribute('data-stagger')) {
      el.style.setProperty('--step', `${el.dataset.stagger || 90}ms`);
      Array.from(el.children).forEach((child, i) => (child as HTMLElement).style.setProperty('--i', String(i)));
    }
  });

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.05 },
  );
  targets.forEach((el) => io.observe(el));

  // Safety net: never leave content hidden (e.g. printing, odd browsers).
  window.addEventListener('beforeprint', () => targets.forEach((el) => el.classList.add('is-in')));
}
