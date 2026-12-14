(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- header scroll state + progress bar ---------- */
  const header = document.querySelector('.site-header');
  const progress = document.querySelector('.scroll-progress');
  const navSections = ['exp-01', 'exp-02', 'rules']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navAnchors = [...document.querySelectorAll('[data-nav]')];

  const updateActiveNav = () => {
    let activeId = null;
    const line = window.innerHeight * 0.4;
    navSections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= line && rect.bottom > line) activeId = section.id;
    });
    navAnchors.forEach((a) => {
      a.classList.toggle('is-active', activeId !== null && a.getAttribute('href') === `#${activeId}`);
    });
  };

  const onScroll = () => {
    const y = window.scrollY || document.documentElement.scrollTop;
    header.classList.toggle('is-scrolled', y > 8);

    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    progress.style.transform = `scaleX(${ratio})`;
    updateActiveNav();
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- mobile nav ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.getElementById('nav-links');

  const closeNav = () => {
    navLinks.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', '打开菜单');
  };

  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
  });

  navLinks.addEventListener('click', (e) => {
    if (e.target.closest('a')) closeNav();
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav') && !e.target.closest('.site-header')) closeNav();
  });

  /* ---------- active nav link on scroll (computed in onScroll above) ---------- */

  /* ---------- reveal on scroll ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || reduceMotion) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' }
    );
    reveals.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- hero parallax ---------- */
  const stage = document.querySelector('.hero-stage');
  if (stage && !reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    const hero = document.querySelector('.hero');
    hero.addEventListener('pointermove', (e) => {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      stage.style.setProperty('--px', (x * -22).toFixed(2));
      stage.style.setProperty('--py', (y * -16).toFixed(2));
    });
    hero.addEventListener('pointerleave', () => {
      stage.style.setProperty('--px', '0');
      stage.style.setProperty('--py', '0');
    });
  }

  /* ---------- copy prompt ---------- */
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy');
      const label = btn.querySelector('span');
      let ok = false;
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          ok = document.execCommand('copy');
        } catch {
          ok = false;
        }
        ta.remove();
      }
      if (!label) return;
      label.textContent = ok ? '已复制' : '复制失败';
      btn.classList.toggle('is-copied', ok);
      clearTimeout(btn._timer);
      btn._timer = setTimeout(() => {
        label.textContent = '复制';
        btn.classList.remove('is-copied');
      }, 1600);
    });
  });

  /* ---------- galleries ---------- */
  const galleries = [...document.querySelectorAll('[data-gallery]')].map((root) => {
    const img = root.querySelector('[data-gallery-main]');
    const badge = root.querySelector('.gallery-badge');
    const thumbs = [...root.querySelectorAll('.gallery-thumb')];
    let current = Math.max(0, thumbs.findIndex((t) => t.classList.contains('is-active')));
    let swapTimer = null;

    const apply = (index, { instant = false } = {}) => {
      const thumb = thumbs[index];
      if (!thumb) return;
      current = index;

      const nextSrc = thumb.getAttribute('data-src');
      const nextAlt = thumb.getAttribute('data-alt') || '';
      const nextCaption = thumb.getAttribute('data-caption') || '';

      thumbs.forEach((t, i) => {
        const active = i === index;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      const swap = () => {
        if (img.getAttribute('src') !== nextSrc) img.setAttribute('src', nextSrc);
        img.setAttribute('alt', nextAlt);
        if (badge) badge.textContent = nextCaption;
        root.classList.remove('is-swapping');
      };

      if (instant || reduceMotion) {
        swap();
      } else {
        root.classList.add('is-swapping');
        clearTimeout(swapTimer);
        swapTimer = setTimeout(swap, 220);
      }
    };

    thumbs.forEach((thumb, i) => {
      thumb.addEventListener('click', () => {
        if (i !== current) apply(i);
      });
      thumb.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const dir = e.key === 'ArrowRight' ? 1 : -1;
        const next = (i + dir + thumbs.length) % thumbs.length;
        thumbs[next].focus();
        apply(next);
      });
    });

    return {
      root,
      img: () => img,
      badge: () => badge,
      items: thumbs.map((t) => ({
        src: t.getAttribute('data-src'),
        alt: t.getAttribute('data-alt') || '',
        caption: t.getAttribute('data-caption') || '',
      })),
      index: () => current,
      go: (i) => apply((i + thumbs.length) % thumbs.length),
      set: (i) => apply(i, { instant: true }),
    };
  });

  /* ---------- lightbox ---------- */
  const dialog = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCaption = document.getElementById('lightbox-caption');
  let activeGallery = null;

  const renderLightbox = () => {
    if (!activeGallery) return;
    const i = activeGallery.index();
    const item = activeGallery.items[i];
    if (!item) return;
    lbImg.src = item.src;
    lbImg.alt = item.alt;
    lbCaption.textContent = `${item.caption} · ${i + 1} / ${activeGallery.items.length}`;
  };

  const openLightbox = (gallery) => {
    activeGallery = gallery;
    renderLightbox();
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
      document.documentElement.style.overflow = 'hidden';
    }
  };

  const closeLightbox = () => {
    if (dialog.open) dialog.close();
    document.documentElement.style.overflow = '';
  };

  if (dialog) {
    document.querySelectorAll('[data-lightbox-open]').forEach((btn, idx) => {
      btn.addEventListener('click', () => openLightbox(galleries[idx]));
    });

    dialog.querySelector('[data-lightbox-close]').addEventListener('click', closeLightbox);

    const step = (dir) => {
      if (!activeGallery) return;
      activeGallery.go(activeGallery.index() + dir);
      renderLightbox();
    };

    dialog.querySelector('[data-lightbox-prev]').addEventListener('click', () => step(-1));
    dialog.querySelector('[data-lightbox-next]').addEventListener('click', () => step(1));

    dialog.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    });

    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) closeLightbox();
    });

    dialog.addEventListener('close', () => {
      document.documentElement.style.overflow = '';
    });
  }

  /* ---------- stat count-up ---------- */
  const counters = document.querySelectorAll('[data-count]');
  if (!reduceMotion && 'IntersectionObserver' in window && counters.length) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.getAttribute('data-count')) || 0;
          observer.unobserve(el);
          if (target === 0) return;
          const duration = 700;
          const start = performance.now();
          const tick = (now) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = String(Math.round(target * eased));
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((el) => counterObserver.observe(el));
  }
})();
