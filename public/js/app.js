document.addEventListener('DOMContentLoaded', () => {
  // 1. Intersection Observer for scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length > 0) {
    let unobservedCount = reveals.length;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
          unobservedCount--;
          if (unobservedCount <= 0) {
            observer.disconnect();
          }
        }
      });
    }, { threshold: 0.1 });

    reveals.forEach(el => observer.observe(el));

    // Fallback timer in case observer doesn't trigger
    setTimeout(() => {
      document.querySelectorAll('.reveal:not(.visible)').forEach(el => el.classList.add('visible'));
    }, 1500);
  }

  // 2. Mobile Nav Toggle
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      const isOpen = toggle.classList.toggle('open');
      navLinks.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('open');
        navLinks.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Lightbox with Accessibility & Keyboard Navigation
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    const lightboxImg = lightbox.querySelector('.lightbox-img');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    let lastActiveElement = null;

    const openLightbox = (imgEl, triggerEl) => {
      if (!imgEl || !lightboxImg) return;
      lastActiveElement = triggerEl || document.activeElement;
      lightboxImg.src = imgEl.src;
      lightboxImg.alt = imgEl.alt || 'Gambar perbesaran';
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    };

    const closeLightbox = () => {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
      if (lastActiveElement && typeof lastActiveElement.focus === 'function') {
        lastActiveElement.focus();
      }
    };

    // Attach click and keydown handlers to items
    const interactiveItems = document.querySelectorAll('.gallery-item, .spotlight-item, .about-img-item');
    interactiveItems.forEach(item => {
      const img = item.tagName.toLowerCase() === 'img' ? item : item.querySelector('img');
      if (!img) return;

      // Click
      item.addEventListener('click', () => openLightbox(img, item));

      // Keyboard (Enter / Space)
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(img, item);
        }
      });
    });

    // Close on click outside or close button
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.classList.contains('lightbox-close')) {
        closeLightbox();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  }
});
