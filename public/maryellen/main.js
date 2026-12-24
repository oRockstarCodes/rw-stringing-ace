// Full-size viewer; the links still open the image if this script is missing
const viewer = document.querySelector('.viewer');
const shots = [...document.querySelectorAll('.shot')];
const big = viewer.querySelector('img');
const caption = viewer.querySelector('p');
let at = 0;
function show(i) {
  at = (i + shots.length) % shots.length;
  big.src = shots[at].href;
  big.alt = caption.textContent = shots[at].dataset.alt;
}
shots.forEach((s, i) => s.addEventListener('click', (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  show(i);
  viewer.showModal();
}));
viewer.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => show(at + Number(b.dataset.go))));
viewer.querySelector('[data-close]').addEventListener('click', () => viewer.close());
viewer.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') show(at + 1);
  if (e.key === 'ArrowLeft') show(at - 1);
});
let startX = null;
viewer.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
viewer.addEventListener('touchend', (e) => {
  if (startX === null) return;
  const dx = e.changedTouches[0].clientX - startX;
  if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1));
  startX = null;
});

// Entrances: only things still below the screen are hidden, then revealed once
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e, i) => {
      e.target.style.transitionDelay = `${Math.min(i, 5) * 70}ms`;
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  });
  document.querySelectorAll('h2, h3, .ability-words > *, .shot, .video, .emotes li, .cv > div, .contact p, .mail').forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add('arrive');
    io.observe(el);
  });
}
