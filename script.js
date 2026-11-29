const reveals = document.querySelectorAll('.reveal');
const showAll = () => reveals.forEach(el => el.classList.add('visible'));

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  reveals.forEach(el => observer.observe(el));
  setTimeout(() => {
    showAll();
    observer.disconnect();
  }, 1500);
} else {
  showAll();
}

const toggle = document.querySelector('.nav-toggle');
const navLinks = document.getElementById('nav-links');

const closeMenu = () => {
  toggle.classList.remove('open');
  navLinks.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
};

toggle.addEventListener('click', () => {
  const open = toggle.classList.toggle('open');
  navLinks.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
});

navLinks.addEventListener('click', (e) => {
  if (e.target.closest('a')) closeMenu();
});

const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox.querySelector('.lightbox-img');
const closeBtn = lightbox.querySelector('.lightbox-close');
let trigger = null;

function closeLightbox() {
  if (!lightbox.classList.contains('active')) return;
  lightbox.classList.remove('active');
  lightbox.inert = true;
  lightboxImg.removeAttribute('src');
  document.body.style.overflow = '';
  trigger.focus();
  trigger = null;
}

document.addEventListener('click', (e) => {
  const item = e.target.closest('.spotlight-item, .gallery-item, .about-img-item');
  if (!item) return;

  const img = item.querySelector('img');
  trigger = item;
  lightboxImg.src = img.currentSrc || img.src;
  lightboxImg.alt = img.alt;
  lightbox.inert = false;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
  closeBtn.focus();
});

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox || e.target === closeBtn) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});
