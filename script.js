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
const titleEl = lightbox.querySelector('.lightbox-title');
const idxEl = lightbox.querySelector('.lightbox-idx');
const descEl = lightbox.querySelector('.lightbox-desc');
const linkEl = lightbox.querySelector('.lightbox-link');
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
  const item = e.target.closest('button.project-thumb, button.spotlight-item, button.gallery-item, button.about-img-item');
  if (!item) return;

  const img = item.querySelector('img');
  const title = item.dataset.title || item.querySelector('.spotlight-caption .title')?.textContent || '';
  const idx = item.dataset.idx || item.querySelector('.spotlight-caption .idx')?.textContent || '';
  const caption = item.dataset.caption || '';
  const url = item.dataset.url || '';

  trigger = item;
  lightboxImg.src = img.currentSrc || img.src;
  lightboxImg.alt = img.alt;
  titleEl.textContent = title || img.alt;
  idxEl.textContent = idx;
  idxEl.hidden = !idx;
  descEl.textContent = caption;
  descEl.hidden = !caption;
  linkEl.href = url;
  linkEl.hidden = !url;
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

// Footer sosial: tambah entri di array ini. href kosong tampil sebagai "soon", bukan link mati.
const socialLinks = [
  { label: 'Instagram', href: '', icon: 'instagram.svg' },
];

const footerLinks = document.getElementById('footer-links');
if (footerLinks) {
  const links = socialLinks.filter(link => link.label);
  const iconBase = new URL('public/icons/', document.currentScript.src).href;

  footerLinks.replaceChildren(...links.map(({ label, href, icon }) => {
    const item = document.createElement(href ? 'a' : 'span');
    item.className = href ? 'footer-link' : 'footer-link is-soon';
    if (href) {
      item.href = href;
      item.target = '_blank';
      item.rel = 'noopener noreferrer';
    }
    if (icon) {
      const img = document.createElement('img');
      img.src = new URL(icon, iconBase).href;
      img.alt = '';
      img.width = img.height = 18;
      img.decoding = 'async';
      item.append(img);
    }
    const name = document.createElement('span');
    name.textContent = label;
    item.append(name);
    if (!href) {
      const soon = document.createElement('small');
      soon.textContent = 'soon';
      item.append(soon);
    }
    return item;
  }));
  footerLinks.hidden = links.length === 0;
}
