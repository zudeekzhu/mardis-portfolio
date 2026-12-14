# Mardis Home Page (`index.html`) — Cinematic Animation Implementation Report

**Scope**: Refined `assets/js/home.js` only. Zero redesign of `index.html`, zero modifications to About Us, Services, or any of the other 12 completed pages, and zero replacement of authentic Mardis photography.

---

## Key Motion Engineering Upgrades Applied

1. **Eliminated Artificial Blocking Preloader**: Dismissed `#pre` immediately on `DOMContentLoaded` so Scene 01 (Hero) opens immediately with a choreographed `1.45s` architectural clip-path + split-word + depth-scale entrance instead of blocking visitors for 2.2 seconds.
2. **Removed Bounce / Elastic Presets**: Replaced `elastic.out(1,.6)`, `back.out(1.6)`, and `back.out(2)` with deliberate `expo.out`, `power4.out`, `power3.out`, and `power2.inOut` curves.
3. **Tightened Desktop Story Pinning (`#sg`)**: Reduced overly long `+=320%` pin to a responsive `+=210%` (`scrub: 0.65`, `anticipatePin: 1`) with smoother chapter crossfades and synchronized counter `01–04` + progress hairline `#cb`. Unpinned into natural vertical flow on mobile (`<= 860px`).
4. **Coordinated Scene Timelines**:
   - **Scene 03 (What We Offer)**: Orbital core reveal + fixed block-level `<a class="cp">` counter-rotation (eliminating tilted orbital pills discovered during visual QA!) + 5 service cards entering with synchronized thumbnail `clipPath` unmasks.
   - **Scene 03b (Revenue Operations)**: Scrubbed `#lu` connector line + staggered `01 Acquire`, `02 Respond`, `03 Convert` stages.
   - **Scene 03c (Selected Work)**: Alternating horizontal directional clip-path reveals (left-to-right on odd rows, right-to-left on even rows) + desktop scrubbed image scale (`1.12 → 1.0`).
   - **Scene 04 (Clients Banner & Photo Library)**: Scrubbed expanding-frame reveal (`scale: 0.95 → 1.0`) on `.cl` with desktop-only internal parallax + staggered `clipPath` unmask on the 8 authentic photographs in `#lib` (honestly noting no `.mp4`/`.webm` client video file exists in the workspace — zero generic stock footage substituted).
   - **Scene 05 (Why Mardis)**: Arch-frame `#wf` vertical unmask + staggered `.pts li` entries with drawing terracotta underlines (`--s: 0 → 1`).
5. **Lifecycle, Responsiveness & Back/Forward Safety**:
   - Scoped all animations in `gsap.context()` + `gsap.matchMedia()` so desktop parallax runs strictly on `(min-width: 901px) and (hover: hover) and (pointer: fine)` — zero mobile parallax lag.
   - Added `ScrollTrigger.refresh()` after `document.fonts.ready` and `window.load`, `ctx.revert()` / `mm.revert()` on `pagehide`, and `pageshow` reset for smooth browser Back/Forward transitions.
   - Full `prefers-reduced-motion: reduce` bypass guarantees immediate `opacity: 1` visibility with `#pre` hidden.
