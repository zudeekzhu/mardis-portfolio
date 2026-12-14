/* ==========================================================================
   Mardis Business Solutions — Home Page Cinematic Scroll Choreography
   GSAP 3.12.5 + ScrollTrigger 3.12.5 synchronized with Lenis (core.js)
   Scene-by-scene art-directed timelines, gsap.context() + matchMedia,
   zero artificial blocking preloader, zero bounce presets, full reduced-motion safety.
   ========================================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const $ = (s, ctx = document) => ctx.querySelector(s);
    const $$ = (s, ctx = document) => [...ctx.querySelectorAll(s)];
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // 1. Dismiss artificial preloader immediately so the Hero opens cinematically at t=0
    const pre = $('#pre');
    if (pre) {
      pre.classList.add('is-hidden');
      pre.setAttribute('aria-hidden', 'true');
    }

    // 2. Populate Marquee (preserved content)
    const mq = $('#mq');
    if (mq) {
      mq.innerHTML = Array(2)
        .fill(
          ['Revenue Operations', 'Web Development', 'Growth', 'Creative', 'Technology']
            .map((t) => `<span>${t}</span><span>✦</span>`)
            .join('')
        )
        .join('');
    }

    // 3. Populate Orbital 5-Pillar Ring (clickable links to dedicated service pages)
    const ring = $('#ring');
    if (ring) {
      const P = [
        ['Revenue Operations', 'Plan. Automate. Grow.', 'revenue-operations.html'],
        ['Creative', 'Design. Inspire. Engage.', 'creative.html'],
        ['Technology', 'Integrate. Innovate. Optimize.', 'technology.html'],
        ['Growth', 'Acquire. Convert. Retain.', 'growth.html'],
        ['Web Development', 'Build. Scale. Perform.', 'web-development.html'],
      ];
      ring.innerHTML = P.map(
        (p, i) =>
          `<div class="sl" style="transform:rotate(${-90 + i * 72}deg)"><div class="pill"><a class="cp" data-a="${-90 + i * 72}" href="${p[2]}">${p[0]}<small>${p[1]}</small></a></div></div>`
      ).join('');
    }

    // 3B. Selected Digital Experiences — Compact 3D Flipbook (Smooth Scroll + Touch + Click + Keyboard)
    (function initClientFlipbook() {
      const stage = $('#clientBookStage');
      const viewport = $('#clientBookViewport');
      const book = $('#clientBook');
      if (!stage || !viewport || !book) return;

      const leaves = $$('.book-leaf', book);
      const totalLeaves = leaves.length; // 5 leaves -> 6 spreads (0..5)
      const spreadNames = [
        'Spread 1 of 6 · Overview',
        'Spread 2 of 6 · Kani Ceramics',
        'Spread 3 of 6 · Blendsy',
        'Spread 4 of 6 · Hive City',
        'Spread 5 of 6 · Connected Execution',
        'Spread 6 of 6 · Next Engagement',
      ];
      const labelEl = $('#bookSpreadLabel');
      const prevBtn = $('#bookPrev');
      const nextBtn = $('#bookNext');
      const dots = $$('.book-dot', stage);

      const leafShades = leaves.map((leaf) => ({
        front: $('.leaf-front .leaf-shade', leaf),
        back: $('.leaf-back .leaf-shade', leaf),
      }));

      const state = { progress: 0 };
      let activeTween = null;
      let scrollTriggerInst = null;
      let isDragging = false;
      let dragStartX = 0;
      let dragStartY = 0;
      let dragStartProgress = 0;
      let dragMoved = false;
      let dragAxis = null;
      let lastPointerX = 0;
      let lastPointerTime = 0;
      let velocityX = 0;

      const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
      const easePaper = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

      function renderBook(p) {
        const clamped = clamp(p, 0, totalLeaves);
        state.progress = clamped;

        leaves.forEach((leaf, i) => {
          const local = clamp(clamped - i, 0, 1);
          const eased = easePaper(local);
          let tx = 0;
          let tz = 0;
          let ry = 0;
          let zIdx = 10;

          if (local <= 0.001) {
            const k = Math.max(0, i - clamped);
            tx = k * 5.2;
            tz = -k * 9;
            ry = -k * 1.9;
            zIdx = 20 - i;
          } else if (local >= 0.999) {
            const m = Math.max(0, clamped - (i + 1));
            tx = -m * 5.2;
            tz = -m * 9;
            ry = -180 + m * 1.9;
            zIdx = 10 + i;
          } else {
            ry = -eased * 180;
            tz = Math.sin(local * Math.PI) * 14;
            zIdx = 30;
          }

          leaf.style.transform = `translate3d(${tx.toFixed(2)}px, 0, ${tz.toFixed(2)}px) rotateY(${ry.toFixed(2)}deg)`;
          leaf.style.zIndex = String(zIdx);

          const shade = Math.sin(local * Math.PI) * 0.68;
          const sh = leafShades[i];
          if (sh.front) sh.front.style.opacity = shade.toFixed(3);
          if (sh.back) sh.back.style.opacity = shade.toFixed(3);
        });

        const idx = Math.round(clamped);
        if (labelEl) labelEl.textContent = spreadNames[idx] || spreadNames[0];
        if (prevBtn) prevBtn.disabled = idx <= 0;
        if (nextBtn) nextBtn.disabled = idx >= totalLeaves;
        dots.forEach((d, di) => {
          const active = di === idx;
          d.classList.toggle('is-active', active);
          d.setAttribute('aria-selected', String(active));
        });
      }

      function goToSpread(targetIdx) {
        const target = clamp(Math.round(targetIdx), 0, totalLeaves);

        // If desktop ScrollTrigger is pinned/active, scroll smoothly to the exact matching scroll position
        if (scrollTriggerInst && scrollTriggerInst.isActive && !rm) {
          const stStart = scrollTriggerInst.start;
          const stEnd = scrollTriggerInst.end;
          const targetScroll = stStart + (target / totalLeaves) * (stEnd - stStart);
          if (window.__mardisLenis && typeof window.__mardisLenis.scrollTo === 'function') {
            window.__mardisLenis.scrollTo(targetScroll, { duration: 0.72 });
          } else {
            window.scrollTo({ top: targetScroll, behavior: 'smooth' });
          }
          return;
        }

        if (activeTween) activeTween.kill();
        if (rm || typeof window.gsap === 'undefined') {
          renderBook(target);
          return;
        }
        activeTween = window.gsap.to(state, {
          progress: target,
          duration: 0.64,
          ease: 'power3.out',
          onUpdate: () => renderBook(state.progress),
        });
      }

      // Initial render (Spread 0: Overview + fanned right pages)
      renderBook(0);

      // Controls: Prev / Next / Dots / Index links
      if (prevBtn) prevBtn.addEventListener('click', () => goToSpread(Math.round(state.progress) - 1));
      if (nextBtn) nextBtn.addEventListener('click', () => goToSpread(Math.round(state.progress) + 1));
      $$('[data-goto]', stage).forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const idx = Number(btn.getAttribute('data-goto'));
          if (!Number.isNaN(idx)) goToSpread(idx);
        });
      });

      // Keyboard navigation
      viewport.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          goToSpread(Math.round(state.progress) + 1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          goToSpread(Math.round(state.progress) - 1);
        }
      });

      // Touch & Pointer Drag + Tap-to-Flip (1:1 real-time 3D scrubbing)
      const onDragStart = (clientX, clientY, targetEl) => {
        if (targetEl && targetEl.closest('a, button')) return false;
        isDragging = true;
        dragMoved = false;
        dragAxis = null;
        dragStartX = clientX;
        dragStartY = clientY;
        dragStartProgress = state.progress;
        lastPointerX = clientX;
        lastPointerTime = performance.now();
        velocityX = 0;
        if (activeTween) activeTween.kill();
        viewport.classList.add('is-dragging');
        return true;
      };

      const onDragMove = (clientX, clientY) => {
        if (!isDragging) return;
        const dx = clientX - dragStartX;
        const dy = clientY - dragStartY;
        if (!dragAxis) {
          if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
            dragAxis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
          } else {
            return;
          }
        }
        if (dragAxis !== 'x') return;

        dragMoved = true;
        const now = performance.now();
        const dt = Math.max(8, now - lastPointerTime);
        velocityX = (clientX - lastPointerX) / dt;
        lastPointerX = clientX;
        lastPointerTime = now;

        const bookWidth = Math.max(240, book.getBoundingClientRect().width);
        const deltaProgress = -dx / (bookWidth * 0.48);
        renderBook(dragStartProgress + deltaProgress);
      };

      const onDragEnd = (clientX) => {
        if (!isDragging) return;
        isDragging = false;
        viewport.classList.remove('is-dragging');

        if (!dragMoved) {
          // Clean tap/click on left or right half of book turns 1 spread
          const r = book.getBoundingClientRect();
          if (clientX >= r.left && clientX <= r.right) {
            const isRightHalf = clientX >= r.left + r.width / 2;
            goToSpread(Math.round(state.progress) + (isRightHalf ? 1 : -1));
          }
          return;
        }

        // Momentum + snap to nearest spread
        let target = Math.round(state.progress);
        if (velocityX < -0.32) target = Math.ceil(state.progress);
        else if (velocityX > 0.32) target = Math.floor(state.progress);
        goToSpread(target);
      };

      viewport.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        if (onDragStart(e.clientX, e.clientY, e.target)) {
          try { viewport.setPointerCapture(e.pointerId); } catch {}
        }
      });
      viewport.addEventListener('pointermove', (e) => {
        if (isDragging) onDragMove(e.clientX, e.clientY);
      });
      viewport.addEventListener('pointerup', (e) => {
        if (isDragging) {
          try { viewport.releasePointerCapture(e.pointerId); } catch {}
          onDragEnd(e.clientX);
        }
      });
      viewport.addEventListener('pointercancel', () => {
        if (isDragging) {
          isDragging = false;
          viewport.classList.remove('is-dragging');
          goToSpread(Math.round(state.progress));
        }
      });

      // Desktop Smooth ScrollTrigger Integration (registered after page layout/pins settle so zero overlap)
      if (!rm && typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
        const initBookScroll = () => {
          const bookMM = window.gsap.matchMedia();
          bookMM.add('(min-width: 861px)', () => {
            scrollTriggerInst = window.ScrollTrigger.create({
              trigger: '#clientBookStage',
              start: 'center 54%',
              end: '+=135%',
              pin: true,
              pinSpacing: true,
              scrub: 0.72,
              anticipatePin: 1,
              refreshPriority: -2,
              onUpdate: (self) => {
                if (!isDragging) {
                  renderBook(self.progress * totalLeaves);
                }
              },
            });
            return () => {
              if (scrollTriggerInst) {
                scrollTriggerInst.kill();
                scrollTriggerInst = null;
              }
            };
          });
          window.addEventListener('pagehide', () => bookMM.revert());
        };
        window.requestAnimationFrame(initBookScroll);
      }
    })();

    // 4. Smooth Internal Page Navigation Transition (Back/Forward safe)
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

    if (rm || typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') {
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    // Split words helper (accessible mask spans)
    const splitWords = (h) => {
      if (!h) return;
      h.innerHTML = h.innerHTML.replace(
        /(<em>)(.*?)(<\/em>)|([^<\s]+)/g,
        (m, a, b, c, d) =>
          d
            ? `<span class="w"><i>${d}</i></span>`
            : `<em>${b
                .split(' ')
                .map((x) => `<span class="w"><i>${x}</i></span>`)
                .join(' ')}</em>`
      );
    };

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      const isDesktop = window.innerWidth > 900;
      const dist = isDesktop ? 1 : 0.6;

      /* --------------------------------------------------------------------
         SCENE 01 — HERO (Immediate Cinematic Opening, Zero Bounce)
         -------------------------------------------------------------------- */
      splitWords($('#h1'));
      const heroTl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      heroTl
        .fromTo(
          '#hf',
          { clipPath: 'inset(0 0 18% 0)', opacity: 0.25 },
          { clipPath: 'inset(0 0 0% 0)', opacity: 1, duration: 1.15, clearProps: 'clipPath,opacity' },
          0
        )
        .from('#hf img', { scale: 1.14, duration: 1.45, clearProps: 'transform' }, 0)
        .from('#h1 .w i', { yPercent: 110, duration: 0.95, stagger: 0.045, clearProps: 'transform' }, 0.1)
        .from('[data-i]', { y: 22 * dist, opacity: 0, duration: 0.78, stagger: 0.09, ease: 'power3.out', clearProps: 'transform,opacity' }, 0.32)
        .from('#sun', { scale: 0.86, opacity: 0, duration: 0.95, ease: 'power4.out', clearProps: 'transform,opacity' }, 0.42)
        .from('.badge', { opacity: 0, scale: 0.92, duration: 0.75, ease: 'power2.out', clearProps: 'transform,opacity' }, 0.52)
        .from('#mardisFox', { y: 18 * dist, opacity: 0, duration: 0.88, ease: 'power3.out', clearProps: 'transform,opacity' }, 0.46);

      // Calm horizontal marquee
      gsap.to('#mq', { xPercent: -50, duration: 38, ease: 'none', repeat: -1 });

      // Split section headings
      $$('.sp').forEach((h) => {
        splitWords(h);
        gsap.from(h.querySelectorAll('.w i'), {
          yPercent: 110,
          duration: 1.0,
          ease: 'expo.out',
          stagger: 0.04,
          clearProps: 'transform',
          scrollTrigger: { trigger: h, start: 'top 86%', once: true },
        });
      });

      /* --------------------------------------------------------------------
         SCENE 02b — OUR VALUES (Coordinated Hairline Grid Settle)
         -------------------------------------------------------------------- */
      const valsTl = gsap.timeline({
        scrollTrigger: { trigger: '#vals', start: 'top 86%', once: true },
      });
      valsTl
        .from('#vals > div', { y: 22 * dist, opacity: 0, stagger: 0.09, duration: 0.75, ease: 'expo.out', clearProps: 'transform,opacity' })
        .from('#vals svg', { opacity: 0, y: 8, stagger: 0.09, duration: 0.55, ease: 'power2.out', clearProps: 'transform,opacity' }, 0.12);

      /* --------------------------------------------------------------------
         SCENE 03 — WHAT WE OFFER (Scroll-Converging Architectural Bento)
         Perimeter-framed Mardis centerpiece converges smoothly into the
         interlocking 5-pillar service mosaic on scroll (reversible).
         -------------------------------------------------------------------- */
      mm.add('(min-width: 861px)', () => {
        const ecoStage = $('#ecoStage');
        if (!ecoStage) return;

        const ecoTl = gsap.timeline({
          scrollTrigger: {
            trigger: ecoStage,
            start: 'top top',
            end: '+=240%',
            pin: true,
            pinSpacing: true,
            scrub: 1.35,
            anticipatePin: 1,
            refreshPriority: -1,
          },
        });

        // Wide perimeter framing at progress=0 (100% clear of #ecoCenter on 1280px & 1440px)
        // Smooth weighted convergence across 0.04..0.86, then calm settled hold 0.86..1.0
        ecoTl
          .fromTo('.eco-t1', { xPercent: -46, yPercent: -68, scale: 0.72 }, { xPercent: 0, yPercent: 0, scale: 1, ease: 'none', duration: 0.82 }, 0.04)
          .fromTo('.eco-t2', { xPercent: 50, yPercent: -56, scale: 0.72 }, { xPercent: 0, yPercent: 0, scale: 1, ease: 'none', duration: 0.82 }, 0.04)
          .fromTo('.eco-t3', { xPercent: -54, yPercent: 50, scale: 0.74 }, { xPercent: 0, yPercent: 0, scale: 1, ease: 'none', duration: 0.82 }, 0.04)
          .fromTo('.eco-t4', { xPercent: 0, yPercent: 74, scale: 0.72 }, { xPercent: 0, yPercent: 0, scale: 1, ease: 'none', duration: 0.82 }, 0.04)
          .fromTo('.eco-t5', { xPercent: 54, yPercent: 52, scale: 0.74 }, { xPercent: 0, yPercent: 0, scale: 1, ease: 'none', duration: 0.82 }, 0.04)
          .fromTo('#ecoCenter', { scale: 1, opacity: 1 }, { scale: 0.88, opacity: 0, ease: 'power1.inOut', duration: 0.38 }, 0.14)
          .fromTo('.eco-arcs', { scale: 1, opacity: 1 }, { scale: 1.06, opacity: 0, ease: 'power1.inOut', duration: 0.44 }, 0.12)
          .fromTo('.eco-tile .eco-meta', { y: 12, opacity: 0 }, { y: 0, opacity: 1, ease: 'power1.out', duration: 0.34 }, 0.52)
          .to({}, { duration: 0.14 }); // calm settled hold on completed 5-pillar bento
      });

      mm.add('(max-width: 860px)', () => {
        gsap.from('.eco-tile', {
          y: 22,
          opacity: 0,
          stagger: 0.08,
          duration: 0.72,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '#ecoGrid', start: 'top 86%', once: true },
        });
      });

      /* --------------------------------------------------------------------
         SCENE 03b — REVENUE OPERATIONS (Scrubbed Progress Line + Staggered Stages)
         -------------------------------------------------------------------- */
      gsap.to('#lu', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: '.rv3', start: 'top 78%', end: 'bottom 68%', scrub: 0.5 },
      });

      const revTl = gsap.timeline({
        scrollTrigger: { trigger: '.rv3', start: 'top 84%', once: true },
      });
      revTl
        .from('.rc', { y: 26 * dist, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out', clearProps: 'transform,opacity' })
        .from('.rc li', { x: -10, opacity: 0, stagger: 0.04, duration: 0.45, ease: 'power2.out', clearProps: 'transform,opacity' }, 0.2);

      /* --------------------------------------------------------------------
         SCENE 04 — CLIENTS BANNER & PHOTO LIBRARY (Expanding Frame + Editorial Masonry)
         -------------------------------------------------------------------- */
      gsap.fromTo(
        '.cl',
        { scale: 0.95 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.cl', start: 'top 92%', end: 'top 35%', scrub: 0.6 },
        }
      );

      gsap.from('.cl .t > *', {
        x: -28 * dist,
        opacity: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.cl', start: 'top 76%', once: true },
      });

      const libTl = gsap.timeline({
        scrollTrigger: { trigger: '#lib', start: 'top 86%', once: true },
      });
      libTl
        .from('#lib .ph', { y: 24 * dist, opacity: 0, stagger: 0.06, duration: 0.8, ease: 'expo.out', clearProps: 'transform,opacity' })
        .fromTo(
          '#lib .ph',
          { clipPath: 'inset(0 0 14% 0 round 6px)' },
          { clipPath: 'inset(0 0 0% 0 round 6px)', stagger: 0.06, duration: 0.85, ease: 'expo.out', clearProps: 'clipPath' },
          0
        );

      /* --------------------------------------------------------------------
         SCENE 05 — WHY MARDIS (Arch Unmask + Drawing Accent Rules)
         -------------------------------------------------------------------- */
      gsap.fromTo(
        '#wf',
        { clipPath: 'inset(0 0 22% 0)', opacity: 0.25 },
        {
          clipPath: 'inset(0 0 0% 0)',
          opacity: 1,
          duration: 1.15,
          ease: 'expo.out',
          clearProps: 'clipPath,opacity',
          scrollTrigger: { trigger: '#wf', start: 'top 84%', once: true },
        }
      );

      $$('#pts li').forEach((l) => {
        const ptTl = gsap.timeline({
          scrollTrigger: { trigger: l, start: 'top 90%', once: true },
        });
        ptTl
          .from(l, { x: 24 * dist, opacity: 0, duration: 0.72, ease: 'expo.out', clearProps: 'transform,opacity' }, 0)
          .to(l, { '--s': 1, duration: 0.9, ease: 'power3.out' }, 0.08);
      });

      /* --------------------------------------------------------------------
         SCENE 06 — CLOSING CTA
         -------------------------------------------------------------------- */
      gsap.from('.end .lead, .end .btn', {
        y: 20 * dist,
        opacity: 0,
        stagger: 0.1,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.end', start: 'top 78%', once: true },
      });
    });

    /* ----------------------------------------------------------------------
       RESPONSIVE PINNING & DESKTOP-ONLY DEPTH PARALLAX (Zero Mobile Lag)
       ---------------------------------------------------------------------- */
    // Desktop >= 861px: Tightened 4-Chapter Story Pin (+=210%)
    mm.add('(min-width: 861px)', () => {
      const A = $$('#cs article');
      const I = $$('#is .fr');
      if (!A.length || !I.length) return;

      const T = gsap.timeline({
        scrollTrigger: {
          trigger: '#sg',
          start: 'top top',
          end: '+=210%',
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          onUpdate: (s) => {
            const cn = $('#cn');
            if (cn) cn.textContent = '0' + (Math.min(3, Math.floor(s.progress * 4)) + 1);
            gsap.set('#cb', { scaleX: s.progress });
          },
        },
      });

      gsap.set(A, { opacity: 0, y: 32 });
      gsap.set(A[0], { opacity: 1, y: 0 });
      gsap.set(I.slice(1), { clipPath: 'inset(100% 0 0 0)' });

      for (let i = 1; i < 4; i++) {
        const t = (i - 1) * 1.2;
        T.to(A[i - 1], { opacity: 0, y: -32, duration: 0.45, ease: 'power2.in' }, t + 0.65)
          .to(I[i], { clipPath: 'inset(0% 0 0 0)', duration: 0.8, ease: 'power2.inOut' }, t + 0.55)
          .from(I[i].querySelector('img'), { scale: 1.14, duration: 0.8, ease: 'power2.out' }, t + 0.55)
          .to(A[i], { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' }, t + 0.95);
      }
      T.to({}, { duration: 0.5 });
    });

    // Mobile <= 860px: Natural unpinned chapter reveals
    mm.add('(max-width: 860px)', () => {
      $$('#cs article').forEach((art) => {
        gsap.from(art, {
          y: 18,
          opacity: 0,
          duration: 0.68,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: art, start: 'top 88%', once: true },
        });
      });
    });

    // Controlled Desktop-Only Depth Parallax (Fine Pointer >= 901px)
    mm.add('(min-width: 901px) and (hover: hover) and (pointer: fine)', () => {
      gsap.to('#hf img', {
        yPercent: -9,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('#sun', {
        y: 90,
        x: -24,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.cl img', {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: { trigger: '.cl', start: 'top bottom', end: 'bottom top', scrub: true },
      });
      gsap.to('#wf img', {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: { trigger: '#wf', start: 'top bottom', end: 'bottom top', scrub: true },
      });

      /* --------------------------------------------------------------------
         FOX CHARACTER — PRECISION EYE-TRACKING, NATURAL BLINK & SCROLL DOCK
         Head and body remain still; only the real 3D irises track the cursor
         strictly inside each clipped eye socket, with subtle natural blinks.
         -------------------------------------------------------------------- */
      const heroFox = $('#mardisFox');
      const dockFox = $('#mardisFoxDock');
      const foxNodes = [heroFox, dockFox].filter(Boolean);

      if (foxNodes.length) {
        const instances = foxNodes.map((root) => {
          const svg = $('.fox-svg', root);
          const irisL = $('.fox-iris-l', root);
          const irisR = $('.fox-iris-r', root);
          const lids = $$('.fox-lid', root);
          return {
            root,
            svg,
            lids,
            rect: null,
            qLx: irisL ? gsap.quickTo(irisL, 'x', { duration: 0.26, ease: 'power3.out' }) : null,
            qLy: irisL ? gsap.quickTo(irisL, 'y', { duration: 0.26, ease: 'power3.out' }) : null,
            qRx: irisR ? gsap.quickTo(irisR, 'x', { duration: 0.26, ease: 'power3.out' }) : null,
            qRy: irisR ? gsap.quickTo(irisR, 'y', { duration: 0.26, ease: 'power3.out' }) : null,
          };
        });

        let heroPast = false;
        let footerNear = false;
        const syncDockVisibility = () => {
          if (!dockFox) return;
          const show = heroPast && !footerNear && window.innerWidth >= 1024;
          dockFox.classList.toggle('is-visible', show);
        };

        mm.add('(min-width: 1024px)', () => {
          if (dockFox) {
            ScrollTrigger.create({
              trigger: '.hero',
              start: 'bottom 24%',
              onEnter: () => {
                heroPast = true;
                syncDockVisibility();
              },
              onLeaveBack: () => {
                heroPast = false;
                syncDockVisibility();
              },
            });
            ScrollTrigger.create({
              trigger: '.site-footer',
              start: 'top 92%',
              onEnter: () => {
                footerNear = true;
                syncDockVisibility();
              },
              onLeaveBack: () => {
                footerNear = false;
                syncDockVisibility();
              },
            });
          }
        });

        // Subtle, infrequent natural blinking (both desktop & mobile when !rm)
        let blinkTimer = null;
        const runBlink = () => {
          if (document.hidden) {
            scheduleBlink();
            return;
          }
          const activeInst =
            dockFox && dockFox.classList.contains('is-visible')
              ? instances.find((i) => i.root === dockFox)
              : instances[0];
          if (activeInst && activeInst.lids.length) {
            const tl = gsap.timeline();
            tl.to(activeInst.lids, { scaleY: 1, duration: 0.075, ease: 'power2.in' })
              .to(activeInst.lids, { scaleY: 0, duration: 0.11, ease: 'power2.out' }, '+=0.03');
            if (Math.random() < 0.14) {
              tl.to(activeInst.lids, { scaleY: 1, duration: 0.07, ease: 'power2.in' }, '+=0.14')
                .to(activeInst.lids, { scaleY: 0, duration: 0.1, ease: 'power2.out' }, '+=0.025');
            }
          }
          scheduleBlink();
        };
        const scheduleBlink = () => {
          const delay = 3600 + Math.random() * 3800;
          blinkTimer = window.setTimeout(runBlink, delay);
        };
        scheduleBlink();

        // Fine-pointer desktop cursor eye-tracking (strictly disabled on touch/mobile)
        let lastX = 0;
        let lastY = 0;
        let hasPointer = false;
        let scrollRaf = 0;

        const updateRects = () => {
          instances.forEach((inst) => {
            if (inst.svg) inst.rect = inst.svg.getBoundingClientRect();
          });
        };

        const setNeutralGaze = () => {
          instances.forEach((inst) => {
            if (inst.qLx) inst.qLx(0);
            if (inst.qLy) inst.qLy(0);
            if (inst.qRx) inst.qRx(0);
            if (inst.qRy) inst.qRy(0);
          });
        };

        const applyGaze = (px, py) => {
          const useDock = dockFox && dockFox.classList.contains('is-visible');
          const inst = useDock ? instances.find((i) => i.root === dockFox) : instances[0];
          if (!inst || !inst.svg) return;
          if (!inst.rect || inst.rect.width === 0) inst.rect = inst.svg.getBoundingClientRect();
          const r = inst.rect;
          if (r.width === 0 || r.bottom < -40 || r.top > window.innerHeight + 40) return;

          // Independent per-eye centers in viewport coordinates (exact 665x974 geometry)
          const lx = r.left + r.width * 0.2382;
          const ly = r.top + r.height * 0.3778;
          const rx = r.left + r.width * 0.4982;
          const ry = r.top + r.height * 0.3858;

          const computeOffset = (ex, ey, negX, posX, negY, posY) => {
            const dx = px - ex;
            const dy = py - ey;
            const d = Math.hypot(dx, dy);
            if (d < 0.5) return [0, 0];
            const ux = dx / d;
            const uy = dy / d;
            const strength = Math.pow(Math.min(1, d / 240), 0.82);
            const tx = ux * strength * (ux < 0 ? negX : posX);
            const ty = uy * strength * (uy < 0 ? negY : posY);
            return [tx, ty];
          };

          const [ltx, lty] = computeOffset(lx, ly, 9.5, 6.2, 6.0, 5.5);
          const [rtx, rty] = computeOffset(rx, ry, 7.2, 10.0, 6.0, 5.5);

          if (inst.qLx) inst.qLx(ltx);
          if (inst.qLy) inst.qLy(lty);
          if (inst.qRx) inst.qRx(rtx);
          if (inst.qRy) inst.qRy(rty);
        };

        if (finePointer) {
          updateRects();

          const onPointerMove = (e) => {
            if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
            lastX = e.clientX;
            lastY = e.clientY;
            hasPointer = true;
            applyGaze(lastX, lastY);
          };

          const onPointerLeave = () => {
            hasPointer = false;
            setNeutralGaze();
          };

          const onScrollOrResize = () => {
            if (scrollRaf) return;
            scrollRaf = window.requestAnimationFrame(() => {
              scrollRaf = 0;
              updateRects();
              if (hasPointer) applyGaze(lastX, lastY);
            });
          };

          window.addEventListener('pointermove', onPointerMove, { passive: true });
          document.addEventListener('mouseleave', onPointerLeave, { passive: true });
          window.addEventListener('blur', onPointerLeave, { passive: true });
          window.addEventListener('scroll', onScrollOrResize, { passive: true });
          window.addEventListener('resize', onScrollOrResize, { passive: true });

          window.addEventListener('pagehide', () => {
            window.removeEventListener('pointermove', onPointerMove);
            document.removeEventListener('mouseleave', onPointerLeave);
            window.removeEventListener('blur', onPointerLeave);
            window.removeEventListener('scroll', onScrollOrResize);
            window.removeEventListener('resize', onScrollOrResize);
            if (blinkTimer) window.clearTimeout(blinkTimer);
            if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
          });
        } else {
          window.addEventListener('pagehide', () => {
            if (blinkTimer) window.clearTimeout(blinkTimer);
          });
        }
      }
    });

    // Accurate ScrollTrigger refresh after fonts & assets settle + clean pagehide teardown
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
