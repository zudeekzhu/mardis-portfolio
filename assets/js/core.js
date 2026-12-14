/* ==========================================================================
   Mardis Business Solutions — Shared Core Interactions
   Preserves GSAP 3.12.5, ScrollTrigger 3.12.5, and Lenis 1.1.13
   ========================================================================== */

(function () {
  'use strict';

  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => [...ctx.querySelectorAll(s)];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const Mardis = {
    $,
    $$,
    reducedMotion,
    lenis: null,
    menuOpen: false,
  };

  /* ------------------------------------------------------------------------
     1. Preloader Safety (Fixes reduced-motion / offline CDN lockup)
     ------------------------------------------------------------------------ */
  function initPreloaderSafety() {
    const pre = $('#pre');
    if (!pre) return;
    if (reducedMotion || typeof window.gsap === 'undefined') {
      pre.classList.add('is-hidden');
      pre.setAttribute('aria-hidden', 'true');
    }
  }

  /* ------------------------------------------------------------------------
     2. Lenis Smooth Scrolling + ScrollTrigger Sync (Preserved from Home)
     ------------------------------------------------------------------------ */
  function initSmoothScroll() {
    if (reducedMotion || typeof window.gsap === 'undefined') return;

    if (typeof window.ScrollTrigger !== 'undefined') {
      window.gsap.registerPlugin(window.ScrollTrigger);
    }

    if (typeof window.Lenis !== 'undefined') {
      const L = new window.Lenis({ lerp: 0.09 });
      Mardis.lenis = L;
      if (typeof window.ScrollTrigger !== 'undefined') {
        L.on('scroll', window.ScrollTrigger.update);
      }
      window.gsap.ticker.add((t) => L.raf(t * 1000));
      window.gsap.ticker.lagSmoothing(0);

      $$('a[href^="#"]').forEach((a) => {
        a.addEventListener('click', (e) => {
          const href = a.getAttribute('href');
          if (!href || href === '#') return;
          const target = $(href);
          if (target) {
            e.preventDefault();
            if (Mardis.menuOpen && Mardis.closeMenu) Mardis.closeMenu();
            L.scrollTo(target, { offset: -72, duration: 1.2 });
          }
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. Header Scroll State & Scroll Progress Bar
     ------------------------------------------------------------------------ */
  function initHeaderScroll() {
    const header = $('#nav');
    const prog = $('#prog');

    function update() {
      if (header) {
        header.classList.toggle('s', window.scrollY > 36);
      }
      if (prog) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
        prog.style.transform = `scaleX(${ratio})`;
      }
    }

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
  }

  /* ------------------------------------------------------------------------
     4. Active Page Marking (Header, Hamburger Drawer, Footer)
     ------------------------------------------------------------------------ */
  function initActiveLinks() {
    const currentPage = document.body.dataset.page || '';
    const servicePages = new Set([
      'services',
      'revenue-operations',
      'web-development',
      'growth',
      'creative',
      'technology',
    ]);

    $$('[data-nav-page]').forEach((link) => {
      const target = link.dataset.navPage;
      if (target === currentPage) {
        link.setAttribute('aria-current', 'page');
        link.classList.add('is-active');
      } else if (
        link.classList.contains('nav-services-top') &&
        servicePages.has(currentPage)
      ) {
        link.classList.add('is-active');
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Accessible 14-Page Hamburger Menu Overlay
     ------------------------------------------------------------------------ */
  function initMenuOverlay() {
    const toggle = $('#menuToggle');
    const drawer = $('#menuDrawer');
    const backdrop = $('#menuBackdrop');
    const closeBtn = $('#menuClose');
    if (!toggle || !drawer || !backdrop) return;

    const focusableSel =
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    let lastFocused = null;

    function openMenu() {
      if (Mardis.menuOpen) return;
      Mardis.menuOpen = true;
      lastFocused = document.activeElement;

      drawer.classList.add('is-open');
      backdrop.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      backdrop.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.classList.add('menu-open');

      if (Mardis.lenis) Mardis.lenis.stop();

      requestAnimationFrame(() => {
        if (closeBtn) closeBtn.focus();
      });
    }

    function closeMenu() {
      if (!Mardis.menuOpen) return;
      Mardis.menuOpen = false;

      drawer.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      backdrop.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');

      if (Mardis.lenis) Mardis.lenis.start();

      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      } else {
        toggle.focus();
      }
    }

    Mardis.openMenu = openMenu;
    Mardis.closeMenu = closeMenu;

    toggle.addEventListener('click', () => {
      if (Mardis.menuOpen) closeMenu();
      else openMenu();
    });

    if (closeBtn) closeBtn.addEventListener('click', closeMenu);
    backdrop.addEventListener('click', closeMenu);

    // Keyboard: Escape to close + focus trap inside drawer
    document.addEventListener('keydown', (e) => {
      if (!Mardis.menuOpen) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu();
        return;
      }

      if (e.key === 'Tab') {
        const items = $$(focusableSel, drawer).filter(
          (el) => el.offsetParent !== null
        );
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    // Services sub-group toggle inside drawer
    const subToggle = $('#menuServicesToggle');
    const subList = $('#menuServicesList');
    if (subToggle && subList) {
      subToggle.addEventListener('click', () => {
        const expanded = subToggle.getAttribute('aria-expanded') === 'true';
        subToggle.setAttribute('aria-expanded', String(!expanded));
        subList.hidden = expanded;
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. Magnetic Buttons (Preserved for Fine Pointer Desktop)
     ------------------------------------------------------------------------ */
  function initPointerMicrointeractions() {
    if (reducedMotion || !finePointer || typeof window.gsap === 'undefined') return;

    $$('.mag').forEach((b) => {
      const x = window.gsap.quickTo(b, 'x', {
        duration: 0.6,
        ease: 'elastic.out(1,.5)',
      });
      const y = window.gsap.quickTo(b, 'y', {
        duration: 0.6,
        ease: 'elastic.out(1,.5)',
      });
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        x((e.clientX - r.left - r.width / 2) * 0.22);
        y((e.clientY - r.top - r.height / 2) * 0.35);
      });
      b.addEventListener('pointerleave', () => {
        x(0);
        y(0);
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Accessible Accordions (FAQ & Expandable Sections)
     ------------------------------------------------------------------------ */
  function initAccordions() {
    $$('.acc-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        const panelId = btn.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : btn.nextElementSibling;
        btn.setAttribute('aria-expanded', String(!expanded));
        if (panel) panel.hidden = expanded;
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Accessible Lightbox (Preserved & Upgraded from #lb)
     ------------------------------------------------------------------------ */
  function initLightbox() {
    const lb = $('#lb');
    if (!lb) return;
    const lbImg = $('img', lb);
    const lbCap = $('.lb-cap', lb);
    const lbClose = $('.lb-close', lb);
    let lastTrigger = null;

    function open(src, alt, cap) {
      if (lbImg) {
        lbImg.src = src;
        lbImg.alt = alt || '';
      }
      if (lbCap) lbCap.textContent = cap || alt || '';
      lb.classList.add('on');
      lb.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
      if (Mardis.lenis) Mardis.lenis.stop();
      if (lbClose) lbClose.focus();
    }

    function close() {
      if (!lb.classList.contains('on')) return;
      lb.classList.remove('on');
      lb.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
      if (Mardis.lenis) Mardis.lenis.start();
      if (lastTrigger) lastTrigger.focus();
    }

    $$('.ph, .phone-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        lastTrigger = btn;
        const img = $('img', btn);
        const cap = $('span', btn) || $('strong', btn);
        if (img) open(img.src, img.alt, btn.dataset.cap || (cap ? cap.textContent : img.alt));
      });
    });

    if (lbClose) lbClose.addEventListener('click', close);
    lb.addEventListener('click', (e) => {
      if (e.target === lb) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lb.classList.contains('on')) close();
    });
  }

  /* ------------------------------------------------------------------------
     9. Honest Form Validation (Contact & Careers — No Fake Submission)
     ------------------------------------------------------------------------ */
  function initForms() {
    $$('form[data-validate]').forEach((form) => {
      const notice = $('.form-notice', form);

      function validateField(input) {
        const field = input.closest('.field');
        const errEl = field ? $('.field-error', field) : null;
        let msg = '';

        const val = (input.value || '').trim();
        if (input.hasAttribute('required') && !val) {
          msg = 'This field is required.';
        } else if (input.type === 'email' && val) {
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
            msg = 'Please enter a valid email address.';
          }
        } else if (input.type === 'url' && val) {
          if (!/^https?:\/\/.+/i.test(val)) {
            msg = 'Please enter a valid URL starting with http:// or https://';
          }
        }

        if (field) field.classList.toggle('has-error', Boolean(msg));
        if (errEl) errEl.textContent = msg;
        input.setAttribute('aria-invalid', msg ? 'true' : 'false');
        return !msg;
      }

      $$('input, select, textarea', form).forEach((el) => {
        el.addEventListener('blur', () => validateField(el));
        el.addEventListener('input', () => {
          if (el.getAttribute('aria-invalid') === 'true') validateField(el);
        });
      });

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const controls = $$('input, select, textarea', form).filter(
          (el) => !el.disabled
        );
        let firstInvalid = null;
        let valid = true;

        controls.forEach((el) => {
          const ok = validateField(el);
          if (!ok) {
            valid = false;
            if (!firstInvalid) firstInvalid = el;
          }
        });

        if (!valid) {
          if (firstInvalid) firstInvalid.focus();
          if (notice) {
            notice.hidden = false;
            notice.classList.remove('is-validated');
            notice.textContent =
              'Please review the highlighted fields before continuing.';
          }
          return;
        }

        if (notice) {
          notice.hidden = false;
          notice.classList.add('is-validated');
          notice.textContent =
            form.dataset.honestNotice ||
            'Your details passed validation. Direct form submission is not yet connected to a live backend or email service on this static build — please connect your preferred form endpoint or email handler before launch.';
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     10. Diagonal Mobile Showcase Wall — Continuous Opposing-Column Glide
     Matches reference video: seamless infinite opposing diagonal motion
     with smooth hover deceleration & reduced-motion safety.
     ------------------------------------------------------------------------ */
  function initPhoneWall() {
    const stages = $$('.phone-wall-stage');
    if (!stages.length) return;

    stages.forEach((stage) => {
      const cols = $$('.phone-col', stage);
      if (!cols.length) return;

      const tweens = [];

      cols.forEach((col, i) => {
        // Wrap cards in a seamless 2x track so the loop never jumps or shows empty gaps
        let track = $('.phone-track', col);
        if (!track) {
          track = document.createElement('div');
          track.className = 'phone-track';
          const origCards = [...col.children];
          origCards.forEach((c) => track.appendChild(c));
          // Clone once for seamless infinite vertical glide
          origCards.forEach((c) => {
            const clone = c.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');
            clone.tabIndex = -1;
            clone.addEventListener('click', () => c.click());
            track.appendChild(clone);
          });
          col.appendChild(track);
        }

        if (reducedMotion || typeof window.gsap === 'undefined') return;

        const dirDown = i % 2 === 1;
        const speed = 26 + (i % 2) * 5; // 26s / 31s gentle opposing luxury glide
        const tw = window.gsap.fromTo(
          track,
          { yPercent: dirDown ? -50 : 0 },
          {
            yPercent: dirDown ? 0 : -50,
            duration: speed,
            ease: 'none',
            repeat: -1,
          }
        );
        tweens.push(tw);
      });

      if (!reducedMotion && window.gsap && tweens.length) {
        // Smoothly slow down on hover so users can inspect & click any screen effortlessly
        stage.addEventListener('pointerenter', () => {
          tweens.forEach((tw) => window.gsap.to(tw, { timeScale: 0.22, duration: 0.5, ease: 'power2.out' }));
        });
        stage.addEventListener('pointerleave', () => {
          tweens.forEach((tw) => window.gsap.to(tw, { timeScale: 1, duration: 0.6, ease: 'power2.out' }));
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initPreloaderSafety();
    initActiveLinks();
    initHeaderScroll();
    initMenuOverlay();
    initAccordions();
    initLightbox();
    initForms();
    initSmoothScroll();
    initPointerMicrointeractions();
    initPhoneWall();
  });

  window.Mardis = Mardis;
})();
