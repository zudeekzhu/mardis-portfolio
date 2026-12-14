/* ==========================================================================
   Mardis Business Solutions — Master Motion Architecture & Per-Page Modules
   Central tokens, gsap.context() lifecycle, matchMedia responsive motion,
   reduced-motion bypass, and 13 bespoke subpage motion identities.
   (Home 01 preserves its dedicated cinema choreography in assets/js/home.js)
   ========================================================================== */

(function () {
  'use strict';

  const MOTION = {
    dur: {
      micro: 0.2,
      fast: 0.45,
      base: 0.78,
      slow: 1.05,
      cinematic: 1.35,
    },
    ease: {
      editorial: 'expo.out',
      precise: 'power3.out',
      organic: 'power2.out',
      silk: 'power4.out',
      functional: 'power2.inOut',
    },
  };

  window.MardisMotion = MOTION;

  document.addEventListener('DOMContentLoaded', () => {
    const $$ = (s, ctx = document) => [...ctx.querySelectorAll(s)];
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const page = document.body.dataset.page || '';

    /* ======================================================================
       A. Functional Interactions (Always active, including reduced-motion)
       ====================================================================== */

    // 1. RevOps Interactive Blueprint Node Switcher
    const revNodes = $$('.rev-node-btn');
    const revTitle = document.getElementById('revDetailTitle');
    const revDesc = document.getElementById('revDetailDesc');
    if (revNodes.length && revTitle && revDesc) {
      revNodes.forEach((btn) => {
        btn.addEventListener('click', () => {
          revNodes.forEach((b) => b.setAttribute('aria-pressed', 'false'));
          btn.setAttribute('aria-pressed', 'true');
          revTitle.textContent = btn.dataset.title || btn.textContent.trim();
          revDesc.textContent = btn.dataset.desc || '';
          if (!rm && window.gsap) {
            window.gsap.fromTo([revTitle, revDesc], { y: 6, opacity: 0.35 }, { y: 0, opacity: 1, duration: 0.28, ease: MOTION.ease.precise, clearProps: 'transform,opacity' });
          }
        });
      });
    }

    // 2. Technology 5-Layer Infrastructure Switcher
    const techBtns = $$('.tech-layer-btn');
    const techTitle = document.getElementById('techDetailTitle');
    const techDesc = document.getElementById('techDetailDesc');
    const techTags = document.getElementById('techDetailTags');
    if (techBtns.length && techTitle && techDesc) {
      techBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          techBtns.forEach((b) => b.setAttribute('aria-pressed', 'false'));
          btn.setAttribute('aria-pressed', 'true');
          techTitle.textContent = btn.dataset.title || '';
          techDesc.textContent = btn.dataset.desc || '';
          if (techTags) {
            const tags = (btn.dataset.tags || '').split('|').filter(Boolean);
            techTags.innerHTML = tags.map((t) => `<span class="tag">${t}</span>`).join('');
          }
          if (!rm && window.gsap) {
            window.gsap.fromTo('.tech-arch-detail > *', { y: 6, opacity: 0.4 }, { y: 0, opacity: 1, duration: 0.25, stagger: 0.04, ease: MOTION.ease.precise, clearProps: 'transform,opacity' });
          }
        });
      });
    }

    // 3. Case Studies Project Filter
    const workFilters = $$('[data-work-filter]');
    const csArticles = $$('.cs-article');
    if (workFilters.length && csArticles.length) {
      workFilters.forEach((btn) => {
        btn.addEventListener('click', () => {
          const f = btn.dataset.workFilter;
          workFilters.forEach((b) => b.setAttribute('aria-pressed', 'false'));
          btn.setAttribute('aria-pressed', 'true');
          csArticles.forEach((art) => {
            art.hidden = f !== 'all' && art.id !== f;
          });
          if (!rm && window.gsap) {
            const vis = csArticles.filter((a) => !a.hidden);
            window.gsap.fromTo(vis, { y: 14, opacity: 0.3 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.06, ease: MOTION.ease.editorial, clearProps: 'transform,opacity' });
          }
          if (window.ScrollTrigger) window.ScrollTrigger.refresh();
        });
      });
    }

    // 4. Insights Category Filter + Accessible Article Reader
    const insFilters = $$('[data-ins-filter]');
    const insCards = $$('.ins-card');
    if (insFilters.length && insCards.length) {
      insFilters.forEach((btn) => {
        btn.addEventListener('click', () => {
          const cat = btn.dataset.insFilter;
          insFilters.forEach((b) => b.setAttribute('aria-pressed', 'false'));
          btn.setAttribute('aria-pressed', 'true');
          insCards.forEach((card) => {
            card.hidden = cat !== 'all' && card.dataset.cat !== cat;
          });
          if (!rm && window.gsap) {
            const vis = insCards.filter((c) => !c.hidden);
            window.gsap.fromTo(vis, { y: 12, opacity: 0.35 }, { y: 0, opacity: 1, duration: 0.38, stagger: 0.04, ease: MOTION.ease.editorial, clearProps: 'transform,opacity' });
          }
        });
      });
    }

    const readerBackdrop = document.getElementById('articleReader');
    if (readerBackdrop) {
      const rCat = document.getElementById('readerCat');
      const rTitle = document.getElementById('readerTitle');
      const rBody = document.getElementById('readerBody');
      const rLink = document.getElementById('readerLink');
      const rClose = document.getElementById('readerClose');
      const rDialog = readerBackdrop.querySelector('.reader-dialog');
      let lastTrigger = null;

      function openArticle(btn) {
        const tmplId = btn.dataset.article;
        const tmpl = tmplId ? document.getElementById(tmplId) : null;
        if (!tmpl) return;
        lastTrigger = btn;
        if (rCat) rCat.textContent = btn.dataset.cat || 'Insight';
        if (rTitle) rTitle.textContent = btn.dataset.title || '';
        if (rBody) rBody.innerHTML = tmpl.innerHTML;
        if (rLink) {
          rLink.href = btn.dataset.serviceHref || 'services.html';
          rLink.textContent = btn.dataset.serviceLabel || 'Explore Related Service →';
        }
        readerBackdrop.classList.add('is-open');
        readerBackdrop.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
        if (window.Mardis && window.Mardis.lenis) window.Mardis.lenis.stop();
        if (!rm && window.gsap && rDialog) {
          window.gsap.fromTo(rDialog, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.32, ease: MOTION.ease.editorial, clearProps: 'transform,opacity' });
        }
        if (rClose) rClose.focus();
      }

      function closeArticle() {
        if (!readerBackdrop.classList.contains('is-open')) return;
        readerBackdrop.classList.remove('is-open');
        readerBackdrop.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
        if (window.Mardis && window.Mardis.lenis) window.Mardis.lenis.start();
        if (lastTrigger) lastTrigger.focus();
      }

      $$('[data-article]').forEach((btn) => btn.addEventListener('click', () => openArticle(btn)));
      if (rClose) rClose.addEventListener('click', closeArticle);
      readerBackdrop.addEventListener('click', (e) => {
        if (e.target === readerBackdrop) closeArticle();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && readerBackdrop.classList.contains('is-open')) closeArticle();
      });
    }

    // 5. Careers Area-of-Work Filter Chips
    const carChips = $$('.car-chip');
    const carAreas = $$('.car-area-card');
    if (carChips.length && carAreas.length) {
      carChips.forEach((chip) => {
        chip.addEventListener('click', () => {
          const filter = chip.dataset.filter || 'all';
          carChips.forEach((c) => c.setAttribute('aria-pressed', 'false'));
          chip.setAttribute('aria-pressed', 'true');
          carAreas.forEach((card) => {
            card.classList.toggle('is-dimmed', filter !== 'all' && card.dataset.area !== filter);
          });
        });
      });
    }

    /* ======================================================================
       B. Smooth Page Navigation Transitions (Reduced-Motion Safe)
       ====================================================================== */
    if (!rm) {
      $$('a[href]').forEach((a) => {
        const href = a.getAttribute('href') || '';
        if (href.endsWith('.html') && !href.startsWith('http') && !href.startsWith('#') && a.target !== '_blank') {
          a.addEventListener('click', (e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            document.body.classList.add('page-leaving');
            setTimeout(() => {
              window.location.href = href;
            }, 190);
          });
        }
      });
      window.addEventListener('pageshow', () => {
        document.body.classList.remove('page-leaving');
      });
    }

    /* ======================================================================
       C. Central GSAP + ScrollTrigger Motion Engine (Bypassed on Reduced Motion)
       ====================================================================== */
    if (rm || typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') {
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    // Reusable Utilities
    const revealGroup = (selector, opts = {}) => {
      const els = typeof selector === 'string' ? $$(selector) : selector;
      if (!els.length) return;
      const y = opts.y ?? 24;
      const x = opts.x ?? 0;
      const duration = opts.duration ?? MOTION.dur.base;
      const ease = opts.ease ?? MOTION.ease.editorial;
      const stagger = opts.stagger ?? 0.08;
      const triggerEl = opts.trigger ? document.querySelector(opts.trigger) || els[0] : els[0];

      gsap.from(els, {
        y,
        x,
        opacity: 0,
        duration,
        stagger,
        ease,
        clearProps: 'transform,opacity',
        scrollTrigger: opts.scroll === false ? undefined : {
          trigger: triggerEl,
          start: opts.start || 'top 86%',
          once: true,
        },
      });
    };

    const revealImageClip = (selector, opts = {}) => {
      const frames = $$(selector);
      frames.forEach((frame) => {
        const img = frame.querySelector('img');
        const fromClip = opts.horizontal ? 'inset(0 14% 0 0 round 8px)' : 'inset(0 0 14% 0 round 8px)';
        gsap.fromTo(
          frame,
          { clipPath: fromClip, opacity: 0.25 },
          {
            clipPath: 'inset(0 0% 0% 0 round 8px)',
            opacity: 1,
            duration: opts.duration ?? MOTION.dur.slow,
            ease: opts.ease ?? MOTION.ease.editorial,
            clearProps: 'clipPath,opacity',
            scrollTrigger: opts.scroll === false ? undefined : { trigger: frame, start: 'top 86%', once: true },
          }
        );
        if (img) {
          gsap.fromTo(
            img,
            { scale: opts.scale ?? 1.07 },
            {
              scale: 1,
              duration: (opts.duration ?? MOTION.dur.slow) + 0.2,
              ease: opts.ease ?? MOTION.ease.editorial,
              clearProps: 'transform',
              scrollTrigger: opts.scroll === false ? undefined : { trigger: frame, start: 'top 86%', once: true },
            }
          );
        }
      });
    };

    const mm = gsap.matchMedia();
    let ctx = gsap.context(() => {
      const isDesktop = window.innerWidth > 900;
      const dist = isDesktop ? 1 : 0.6;

      /* Per-Page Motion Modules (13 Distinct Identities) */
      const modules = {
        /* 02. About Us — Editorial, Expressive Transitions */
        about() {
          revealGroup('.sub-hero h1, .sub-hero .ey, .sub-hero .lead, .sub-hero .sub-hero-actions', { scroll: false, y: 26 * dist, duration: MOTION.dur.slow, ease: MOTION.ease.editorial });
          revealImageClip('.about-hero-media .fr', { scroll: false, duration: 1.1 });
          if (isDesktop) {
            gsap.from('.about-block-tl, .about-block-tr, .about-block-br', { scale: 0.85, opacity: 0, duration: 0.9, stagger: 0.1, delay: 0.2, ease: MOTION.ease.editorial, clearProps: 'transform,opacity' });
          }
          revealImageClip('.about-story-photo, .about-phil-media .fr, .about-team-photo');
          revealGroup('.about-pillar-item', { y: 18 * dist, stagger: 0.1, ease: MOTION.ease.editorial });
          revealGroup('.about-val-item', { y: 20 * dist, stagger: 0.08, ease: MOTION.ease.editorial });
          revealGroup('.dark-cta-in > *', { y: 18 * dist, stagger: 0.1, ease: MOTION.ease.editorial });
        },

        /* 03. Services — Structured, Coordinated Reveals */
        services() {
          revealGroup('.sub-hero .ey, .sub-hero h1, .sub-hero .lead, .sub-hero .sub-hero-actions', { scroll: false, y: 24 * dist, duration: 0.9, ease: MOTION.ease.silk });
          revealImageClip('.svc-hero-media', { scroll: false, horizontal: true, duration: 1.05 });
          gsap.from('.eco-hub', { scale: 0.88, opacity: 0, duration: 0.8, ease: MOTION.ease.silk, clearProps: 'transform,opacity', scrollTrigger: { trigger: '#ecosystem', start: 'top 82%', once: true } });
          revealGroup('.eco-node', { y: 16 * dist, stagger: 0.07, duration: 0.72, ease: MOTION.ease.silk, trigger: '#ecosystem' });
          revealGroup('.svc-card', { y: 28 * dist, stagger: 0.08, duration: 0.82, ease: MOTION.ease.precise, trigger: '#service-pillars' });
          revealImageClip('.svc-cta-media .fr');
        },

        /* 04. Revenue Operations — Precise, Systematic Movement */
        'revenue-operations'() {
          revealGroup('.sub-hero [data-anim]', { scroll: false, y: 20 * dist, duration: 0.75, stagger: 0.08, ease: MOTION.ease.precise });
          revealGroup('.rev-stage-card', { scroll: false, y: 14 * dist, stagger: 0.07, duration: 0.6, ease: MOTION.ease.precise });
          revealGroup('.rev-col-box', { x: isDesktop ? -16 : 0, y: 14 * dist, stagger: 0.1, duration: 0.72, ease: MOTION.ease.precise, trigger: '#blueprint' });
          revealGroup('.rev-4card', { y: 20 * dist, stagger: 0.08, duration: 0.7, ease: MOTION.ease.precise });
          revealGroup('.rev-friction-card, .rev-system-card', { y: 20 * dist, stagger: 0.12, duration: 0.75, ease: MOTION.ease.precise });
          revealGroup('.rev-cap-card', { y: 18 * dist, stagger: 0.09, duration: 0.7, ease: MOTION.ease.precise });
        },

        /* 05. Web Development — Technical, Refined Interaction */
        'web-development'() {
          revealGroup('.sub-hero [data-anim]', { scroll: false, y: 22 * dist, duration: 0.82, stagger: 0.08, ease: MOTION.ease.precise });
          revealGroup('.challenge-points li', { y: 12 * dist, stagger: 0.05, duration: 0.55, ease: MOTION.ease.precise });
          $$('.showcase-row').forEach((row) => {
            revealGroup([row], { y: 22 * dist, duration: 0.85, ease: MOTION.ease.editorial });
          });
          revealGroup('.step-card', { x: isDesktop ? -14 : 0, y: 14 * dist, stagger: 0.09, duration: 0.7, ease: MOTION.ease.precise });
        },

        /* 06. Growth — Progressive, Directional Storytelling */
        growth() {
          revealGroup('.sub-hero [data-anim]', { scroll: false, y: 22 * dist, duration: 0.82, stagger: 0.09, ease: MOTION.ease.organic });
          revealGroup('.growth-check-list li', { x: isDesktop ? -14 : 0, y: 8, stagger: 0.06, duration: 0.6, ease: MOTION.ease.organic });
          revealGroup('.growth-card', { y: 22 * dist, stagger: 0.1, duration: 0.75, ease: MOTION.ease.organic });
          revealGroup('.cap-6tile', { y: 14 * dist, stagger: 0.05, duration: 0.55, ease: MOTION.ease.organic });
          revealGroup('.chain-node', { x: isDesktop ? -12 : 0, y: 8, stagger: 0.06, duration: 0.55, ease: MOTION.ease.organic });
          revealGroup('.cycle-step', { y: 14 * dist, stagger: 0.07, duration: 0.6, ease: MOTION.ease.organic });
        },

        /* 07. Creative — Expressive, Art-Directed Compositions */
        creative() {
          revealGroup('.sub-hero [data-anim]', { scroll: false, y: 24 * dist, duration: 0.9, stagger: 0.09, ease: MOTION.ease.silk });
          gsap.from('.cr-tile', { scale: 0.82, opacity: 0, duration: 0.7, stagger: { each: 0.04, from: 'center' }, ease: MOTION.ease.silk, clearProps: 'transform,opacity' });
          revealGroup('.cr-7card', { y: 20 * dist, stagger: 0.06, duration: 0.72, ease: MOTION.ease.editorial });
          revealGroup('.cycle-step', { y: 16 * dist, stagger: 0.07, duration: 0.65, ease: MOTION.ease.editorial });
          revealImageClip('.cr-gallery .ph', { duration: 0.9 });
        },

        /* 08. Technology — Precise, Technical Visual Storytelling */
        technology() {
          revealGroup('.sub-hero [data-anim]', { scroll: false, y: 20 * dist, duration: 0.78, stagger: 0.08, ease: MOTION.ease.precise });
          revealGroup('.tech-layer-btn', { y: 16 * dist, stagger: 0.07, duration: 0.65, ease: MOTION.ease.precise, trigger: '#architecture' });
          revealGroup('.tech-cap-box', { y: 18 * dist, stagger: 0.08, duration: 0.7, ease: MOTION.ease.precise });
          revealImageClip('[data-reveal-img]');
        },

        /* 09. Case Studies — Cinematic Project Narratives */
        'case-studies'() {
          revealGroup('.sub-hero [data-anim]', { scroll: false, y: 24 * dist, duration: 0.9, stagger: 0.08, ease: MOTION.ease.editorial });
          $$('.cs-article').forEach((art) => {
            revealGroup([art], { y: 26 * dist, duration: 0.9, ease: MOTION.ease.editorial });
          });
          revealImageClip('.cs-visual-btn', { horizontal: true, duration: 1.05, scale: 1.04 });
        },

        /* 10. Blog / Insights — Editorial Transitions */
        insights() {
          revealGroup('.sub-hero [data-anim]', { scroll: false, y: 22 * dist, duration: 0.85, stagger: 0.08, ease: MOTION.ease.editorial });
          revealGroup(['.ins-featured'], { y: 24 * dist, duration: 0.9, ease: MOTION.ease.editorial });
          revealGroup('.ins-card', { y: 22 * dist, stagger: 0.07, duration: 0.75, ease: MOTION.ease.editorial });
        },

        /* 11. FAQ — Restrained, Functional Interaction */
        faq() {
          revealGroup('.sub-hero [data-anim]', { scroll: false, y: 14 * dist, duration: 0.58, stagger: 0.06, ease: MOTION.ease.functional });
          $$('.faq-group').forEach((g) => {
            revealGroup([g], { y: 14 * dist, duration: 0.48, ease: MOTION.ease.organic, start: 'top 89%' });
          });
        },

        /* 12. Careers — Welcoming, Human-Centred Motion */
        careers() {
          revealGroup('.sub-hero [data-anim]', { scroll: false, y: 20 * dist, duration: 0.82, stagger: 0.08, ease: MOTION.ease.organic });
          revealGroup('.car-card', { y: 18 * dist, stagger: 0.08, duration: 0.72, ease: MOTION.ease.organic });
          revealGroup('.car-area-card', { y: 18 * dist, stagger: 0.07, duration: 0.7, ease: MOTION.ease.organic });
          revealGroup('.car-form-card', { y: 18 * dist, duration: 0.75, ease: MOTION.ease.organic });
        },

        /* 13. Contact — Direct, Polished Interactions */
        contact() {
          revealGroup('.sub-hero [data-anim]', { scroll: false, y: 18 * dist, duration: 0.7, stagger: 0.07, ease: MOTION.ease.precise });
          revealGroup('.contact-info-card, .contact-form-card', { y: 20 * dist, stagger: 0.1, duration: 0.72, ease: MOTION.ease.precise });
        },

        /* 14. Privacy Policy — Restrained & Accessible Navigation */
        'privacy-policy'() {
          revealGroup('.sub-hero [data-anim]', { scroll: false, y: 10, duration: MOTION.dur.fast, stagger: 0.05, ease: MOTION.ease.organic });
        },
      };

      if (modules[page]) {
        modules[page]();
      }
    });

    // Controlled Desktop-Only Subtle Parallax (Never active on touch/mobile)
    mm.add('(min-width: 901px) and (hover: hover) and (pointer: fine)', () => {
      $$('[data-parallax]').forEach((el) => {
        gsap.to(el, {
          yPercent: -5,
          ease: 'none',
          scrollTrigger: {
            trigger: el.closest('section') || el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    });

    // Accurate Trigger Refresh after fonts & assets settle + Clean Teardown
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
    window.addEventListener('load', () => ScrollTrigger.refresh());
    window.addEventListener('pagehide', () => {
      ctx.revert();
      mm.revert();
    });
  });
})();
