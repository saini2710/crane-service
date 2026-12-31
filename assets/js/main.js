/* ==========================================================================
   SAINI CRANE SERVICE - MAIN INTERACTIVE JAVASCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Mobile Menu Drawer
  const hamburger = document.getElementById('hamburger-btn');
  const drawer = document.getElementById('mobile-drawer');
  const overlay = document.getElementById('drawer-overlay');
  const drawerClose = document.getElementById('drawer-close');

  function openDrawer() {
    if (drawer && overlay) {
      drawer.classList.add('active');
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeDrawer() {
    if (drawer && overlay) {
      drawer.classList.remove('active');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (hamburger) hamburger.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (overlay) overlay.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('active')) {
      closeDrawer();
    }
  });

  // 2. Sticky Header Scroll Effect & Back-to-Top Button
  const header = document.querySelector('.site-header');
  const floatingActions = document.querySelector('.floating-actions');
  let backToTopBtn = document.querySelector('.back-to-top');

  if (floatingActions && !backToTopBtn) {
    backToTopBtn = document.createElement('button');
    backToTopBtn.type = 'button';
    backToTopBtn.className = 'floating-btn back-to-top';
    backToTopBtn.title = 'Back to top';
    backToTopBtn.setAttribute('aria-label', 'Scroll back to top');
    backToTopBtn.innerHTML = '↑';
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
    floatingActions.prepend(backToTopBtn);
  }

  function updateScrollState() {
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 36);
    if (backToTopBtn) backToTopBtn.classList.toggle('visible', y > 420);
  }
  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();

  // 3. Subtle Scroll Reveal (progressive enhancement; respects reduced motion)
  const revealTargets = document.querySelectorAll(
    '.service-card, .feature-box, .industry-card, .client-card, .gallery-item, .faq-item, .about-highlight-card, .contact-info-item'
  );
  if (!prefersReducedMotion && 'IntersectionObserver' in window && revealTargets.length > 0) {
    document.body.classList.add('js-ready');
    revealTargets.forEach((el, idx) => {
      el.setAttribute('data-reveal', '');
      // Light stagger only within visible sibling groups
      el.style.transitionDelay = `${(idx % 4) * 55}ms`;
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -24px 0px' });

    revealTargets.forEach((el) => revealObserver.observe(el));
  }

  // 4. Animated Stat Counters (counts up once when stats enter view)
  const statCounters = document.querySelectorAll('[data-count]');
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';
    if (Number.isNaN(target)) return;

    if (prefersReducedMotion) {
      el.textContent = `${prefix}${target}${suffix}`;
      return;
    }

    const duration = 1100;
    const startTime = performance.now();
    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      el.textContent = `${prefix}${current}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${prefix}${target}${suffix}`;
      }
    }
    requestAnimationFrame(step);
  }

  if (statCounters.length > 0) {
    if ('IntersectionObserver' in window) {
      const statObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.35 });
      statCounters.forEach((el) => statObserver.observe(el));
    } else {
      statCounters.forEach(animateCounter);
    }
  }

  // 5. Top Firms / Sectors Interactive Tabs
  const clientTabs = document.querySelectorAll('.client-tab');
  const clientCards = document.querySelectorAll('.client-card[data-sector]');
  clientTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      clientTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      const sector = tab.getAttribute('data-sector-filter');

      clientCards.forEach((card) => {
        const match = sector === 'all' || card.getAttribute('data-sector') === sector;
        card.classList.toggle('is-hidden', !match);
        if (match) {
          card.classList.add('revealed');
        }
      });
    });
  });

  // 6. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    const isActive = item.classList.contains('active');
    btn.setAttribute('aria-expanded', isActive ? 'true' : 'false');
    answer.style.maxHeight = isActive ? answer.scrollHeight + 'px' : '0px';

    btn.addEventListener('click', () => {
      const willOpen = !item.classList.contains('active');

      faqItems.forEach((other) => {
        if (other !== item && other.classList.contains('active')) {
          other.classList.remove('active');
          const otherBtn = other.querySelector('.faq-question');
          const otherAns = other.querySelector('.faq-answer');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          if (otherAns) otherAns.style.maxHeight = '0px';
        }
      });

      item.classList.toggle('active', willOpen);
      btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      answer.style.maxHeight = willOpen ? answer.scrollHeight + 'px' : '0px';
    });
  });

  window.addEventListener('resize', () => {
    document.querySelectorAll('.faq-item.active .faq-answer').forEach((ans) => {
      ans.style.maxHeight = ans.scrollHeight + 'px';
    });
  });

  // 7. Gallery Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');

      galleryItems.forEach((item) => {
        const cat = item.getAttribute('data-category');
        const show = filter === 'all' || cat === filter;
        item.style.display = show ? 'block' : 'none';
        if (show) item.classList.add('revealed');
      });
    });
  });

  // 8. Lightbox Modal
  const lightbox = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxTriggers = document.querySelectorAll('.gallery-item, .flyover-spotlight-featured');

  if (lightboxTriggers.length > 0 && lightbox && lightboxImg) {
    lightboxTriggers.forEach((item) => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const title = item.querySelector('.gallery-title')?.textContent || img?.alt || '';
        if (img) {
          lightboxImg.src = img.src;
          lightboxImg.alt = img.alt || title;
          if (lightboxCaption) lightboxCaption.textContent = title;
          lightbox.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
      });
    }

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // 9. Set Dynamic Year
  const yearSpans = document.querySelectorAll('.current-year');
  const currentYear = new Date().getFullYear();
  yearSpans.forEach((span) => (span.textContent = currentYear));
});
