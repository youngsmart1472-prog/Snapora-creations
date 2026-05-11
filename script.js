/* =========================================
   SNAPORA CREATIONS — Interactions
========================================= */

// Loader
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader')?.classList.add('hide'), 400);
});

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Min date
const dateInput = document.getElementById('dateInput');
if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];

// Navbar scroll
const navbar = document.getElementById('navbar');
const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 30);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile nav
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navToggle.classList.remove('open');
  navLinks.classList.remove('open');
}));

// Particles
const particles = document.getElementById('particles');
if (particles) {
  for (let i = 0; i < 30; i++) {
    const s = document.createElement('span');
    const left = Math.random() * 100;
    const dur = 7 + Math.random() * 8;
    const delay = Math.random() * 8;
    const size = 2 + Math.random() * 3;
    s.style.left = left + '%';
    s.style.width = size + 'px';
    s.style.height = size + 'px';
    s.style.animationDuration = dur + 's';
    s.style.animationDelay = delay + 's';
    s.style.opacity = (0.4 + Math.random() * 0.5).toString();
    particles.appendChild(s);
  }
}

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Parallax hero
const heroVisual = document.querySelector('.hero-visual');
const heroCopy = document.querySelector('.hero-copy');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y < window.innerHeight) {
    if (heroVisual) heroVisual.style.transform = `translateY(${y * 0.18}px)`;
    if (heroCopy) heroCopy.style.transform = `translateY(${y * 0.08}px)`;
  }
}, { passive: true });

// Mouse parallax on camera
const camera = document.querySelector('.float-camera');
if (camera) {
  document.querySelector('.hero')?.addEventListener('mousemove', (e) => {
    const r = camera.getBoundingClientRect();
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;
    camera.style.transform = `translate(${dx * 18}px, ${dy * 18}px) rotate(${dx * 4}deg)`;
  });
}

// Portfolio filter
const filters = document.querySelectorAll('.filter');
const items = document.querySelectorAll('.m-item');
filters.forEach(f => f.addEventListener('click', () => {
  filters.forEach(x => x.classList.remove('active'));
  f.classList.add('active');
  const cat = f.dataset.filter;
  items.forEach(it => {
    const match = cat === 'all' || it.dataset.cat === cat;
    if (match) {
      it.classList.remove('hide');
      it.style.animation = 'none';
      requestAnimationFrame(() => { it.style.animation = 'fadeUp .6s cubic-bezier(.22,1,.36,1) both'; });
    } else {
      it.classList.add('hide');
    }
  });
}));

// Inject keyframe used above
const style = document.createElement('style');
style.textContent = `@keyframes fadeUp { from { opacity:0; transform: translateY(20px) scale(.96); } to { opacity:1; transform: translateY(0) scale(1); } }`;
document.head.appendChild(style);

// Counters
const animateCount = (el) => {
  const target = +el.dataset.count;
  const dur = 1800;
  const start = performance.now();
  const tick = (now) => {
    const p = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.floor(eased * target).toLocaleString() + (p === 1 && target >= 100 ? '+' : '');
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
const counterIO = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { animateCount(e.target); counterIO.unobserve(e.target); }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.counter strong').forEach(el => counterIO.observe(el));

// Testimonials carousel
const track = document.getElementById('track');
const slides = track ? track.children : [];
let idx = 0;
const goTo = (i) => {
  idx = (i + slides.length) % slides.length;
  track.style.transform = `translateX(-${idx * 100}%)`;
};
document.querySelectorAll('.c-btn').forEach(b => b.addEventListener('click', () => goTo(idx + (+b.dataset.dir))));
if (slides.length) setInterval(() => goTo(idx + 1), 6000);

// Booking form
const form = document.getElementById('bookingForm');
const popup = document.getElementById('popup');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!form.checkValidity()) { form.reportValidity(); return; }
  popup.classList.add('show');
  form.reset();
});
document.getElementById('popupClose').addEventListener('click', () => popup.classList.remove('show'));
popup.addEventListener('click', (e) => { if (e.target === popup) popup.classList.remove('show'); });
