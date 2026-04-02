// ── Sticky nav ──
const nav = document.getElementById('main-nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });

// ── Scroll-reveal via IntersectionObserver ──
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
);
revealEls.forEach(el => observer.observe(el));

// ── Parallax tilt on the hero mock window ──
const mockWindow = document.querySelector('.mock-window');
const heroVisual = document.querySelector('.hero-visual');

if (mockWindow && heroVisual && window.matchMedia('(min-width: 960px)').matches) {
  heroVisual.addEventListener('mousemove', (e) => {
    const rect = heroVisual.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / rect.width;
    const dy = (e.clientY - cy) / rect.height;
    mockWindow.style.transform =
      `perspective(1200px) rotateY(${-6 + dx * 6}deg) rotateX(${2 - dy * 4}deg)`;
  });

  heroVisual.addEventListener('mouseleave', () => {
    mockWindow.style.transform = 'perspective(1200px) rotateY(-6deg) rotateX(2deg)';
  });
}
