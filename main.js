/* ============================================================
   INCA STONE — Interactive layer
   ============================================================ */

(() => {
  'use strict';

  /* -----------------------------
     1. NAVIGATION (scroll state + mobile menu)
     ----------------------------- */
  const nav = document.querySelector('.nav');
  const burger = document.querySelector('.nav__burger');
  const mobileMenu = document.querySelector('.nav__mobile');

  if (nav) {
    const onScroll = () => {
      if (window.scrollY > 24) nav.classList.add('is-scrolled');
      else nav.classList.remove('is-scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      const open = burger.classList.toggle('is-open');
      mobileMenu.classList.toggle('is-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      burger.classList.remove('is-open');
      mobileMenu.classList.remove('is-open');
      document.body.style.overflow = '';
    }));
  }

  /* -----------------------------
     2. SCROLL REVEAL (IntersectionObserver)
     ----------------------------- */
  const reveals = document.querySelectorAll('.reveal, .reveal-img');
  if (reveals.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  /* -----------------------------
     3. CUSTOM CURSOR (desktop only)
     ----------------------------- */
  const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (supportsHover) {
    const dot = document.createElement('div'); dot.className = 'cursor-dot';
    const ring = document.createElement('div'); ring.className = 'cursor-ring';
    document.body.appendChild(dot);
    document.body.appendChild(ring);

    let mx = 0, my = 0, rx = 0, ry = 0;
    document.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx - 3}px, ${my - 3}px)`;
    });

    const animate = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx - 19}px, ${ry - 19}px)`;
      requestAnimationFrame(animate);
    };
    animate();

    const hoverables = 'a, button, .nav__burger, .hub__card, .shop-item, .case__img, .collection__item, [data-cursor="hover"]';
    document.querySelectorAll(hoverables).forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('is-hover'));
      el.addEventListener('mouseleave', () => ring.classList.remove('is-hover'));
    });

    document.addEventListener('mouseleave', () => { dot.style.opacity = 0; ring.style.opacity = 0; });
    document.addEventListener('mouseenter', () => { dot.style.opacity = 1; ring.style.opacity = 1; });
  }

  /* -----------------------------
     4. SHOP FILTERS (material boutique)
     ----------------------------- */
  const filters = document.querySelectorAll('.shop-filter');
  const items = document.querySelectorAll('.shop-item');
  if (filters.length && items.length) {
    filters.forEach(btn => {
      btn.addEventListener('click', () => {
        filters.forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        const cat = btn.dataset.filter;
        items.forEach(it => {
          const match = cat === 'all' || it.dataset.category === cat;
          it.classList.toggle('is-hidden', !match);
        });
      });
    });
  }

  /* -----------------------------
     5. MODAL / LIGHTBOX
     ----------------------------- */
  const modal = document.querySelector('.modal');
  if (modal) {
    const modalImg = modal.querySelector('.modal__media img');
    const modalTitle = modal.querySelector('[data-modal-title]');
    const modalType = modal.querySelector('[data-modal-type]');
    const modalDesc = modal.querySelector('[data-modal-desc]');
    const closeBtn = modal.querySelector('.modal__close');

    document.querySelectorAll('[data-modal-trigger]').forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const img = trigger.querySelector('img');
        const data = trigger.dataset;
        if (modalImg && img) modalImg.src = img.src.replace(/w_\d+/, 'w_900').replace(/h_\d+/, 'h_1100');
        if (modalTitle) modalTitle.textContent = data.title || (img ? img.alt : '');
        if (modalType) modalType.textContent = data.type || '';
        if (modalDesc) modalDesc.textContent = data.desc || '';
        modal.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      });
    });

    const close = () => {
      modal.classList.remove('is-open');
      document.body.style.overflow = '';
    };
    if (closeBtn) closeBtn.addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  }

  /* -----------------------------
     6. PARALLAX (subtle on hero visual)
     ----------------------------- */
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  if (parallaxEls.length) {
    const update = () => {
      const y = window.scrollY;
      parallaxEls.forEach(el => {
        const speed = parseFloat(el.dataset.parallax) || 0.15;
        el.style.transform = `translateY(${y * speed}px)`;
      });
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* -----------------------------
     7. SMOOTH ANCHOR LINKS
     ----------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = link.getAttribute('href');
      if (target.length > 1) {
        const el = document.querySelector(target);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* -----------------------------
     8. STAT COUNTER (animated on visible)
     ----------------------------- */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    const animateCount = (el) => {
      const target = parseFloat(el.dataset.count);
      const duration = 1500;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = target * eased;
        el.textContent = Number.isInteger(target)
          ? Math.round(val).toLocaleString('nl-NL')
          : val.toFixed(1);
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = Number.isInteger(target) ? target.toLocaleString('nl-NL') : target.toFixed(1);
      };
      requestAnimationFrame(tick);
    };
    const cio = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { animateCount(e.target); cio.unobserve(e.target); }
      });
    }, { threshold: 0.4 });
    counters.forEach(c => cio.observe(c));
  }

  /* -----------------------------
     9. HERO IMAGE LOADED CLASS (kicks off Ken Burns scale-down)
     ----------------------------- */
  const heroImg = document.querySelector('.hero__visual');
  if (heroImg) {
    const img = heroImg.querySelector('img');
    if (img) {
      if (img.complete) heroImg.classList.add('loaded');
      else img.addEventListener('load', () => heroImg.classList.add('loaded'));
    }
  }

  /* -----------------------------
     10. MAGNETIC HOVER on key buttons
     ----------------------------- */
  if (supportsHover) {
    document.querySelectorAll('[data-magnetic]').forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        el.style.transform = `translate(${x * 0.18}px, ${y * 0.28}px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }

})();
