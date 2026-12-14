# Mardis Home Page (`index.html`) — Scene-by-Scene Animation Map

**DOM & Asset Inventory (Verified from `index.html` & `assets/`)**
- **Actual DOM Sections (10 in order)**: `#top` (Hero) → `.mq` (Marquee) → `#about` (4-Chapter Story) → Values → `#services` (What We Offer / Ecosystem) → `#revops` (Revenue Operations) → `#work` (Selected Digital Experiences) → `#library` (Clients Banner & 8-Photo Library) → `#why` (Why Mardis) → `#contact` (Closing CTA).
- **Verified Media Assets**: 27 `<img>` placements mapped to 21 authentic extracted JPEGs in `assets/images/`.
- **Video Asset Note**: No `.mp4`/`.webm` client photo-booth video file exists in the supplied workspace or original HTML. Per the non-substitution rule, no generic stock footage is inserted; Scene 04 (`#library`) choreographs the authentic **Clients Banner** (`clients-meeting-banner.jpg`) and **8-Photo Library** with a cinematic expanding-frame reveal and lightbox inspection.
- **Engine**: GSAP `3.12.5` + ScrollTrigger `3.12.5` synchronized with Lenis `1.1.13` (`core.js`), scoped inside `gsap.context()` + `gsap.matchMedia()`, with `ScrollTrigger.refresh()` on `document.fonts.ready` / `window.load` and `ctx.revert()` on `pagehide`.

---

## Scene 01 — Hero (`#top`, `.hero`)
- **Starting Visual State**: No blocking artificial preloader (`#pre` hidden immediately so first paint is instant). Headline words masked (`yPercent: 110`), eyebrow/lead/CTAs subtly offset (`y: 22`, `opacity: 0`), hero architectural frame `#hf` masked (`clipPath: inset(0 0 18% 0)`), image scaled `1.14`, `#sun` scaled `0.86` (`opacity: 0`), `.badge` subtle fade (`opacity: 0`).
- **Animation Trigger**: Immediate on `DOMContentLoaded` (single choreographed `gsap.timeline()`).
- **Animation Sequence**:
  1. `0.00s` — `#hf` architectural frame unmasks (`1.15s`, `expo.out`) while `#hf img` glides `scale: 1.14 → 1.0` (`1.45s`, `expo.out`).
  2. `0.10s` — `#h1` split-word lines rise crisply (`0.95s`, `stagger: 0.045`, `expo.out`).
  3. `0.35s` — Eyebrow, lead paragraph, and CTA row settle (`0.75s`, `stagger: 0.09`, `power3.out`).
  4. `0.45s` — `#sun` settles cleanly (`0.95s`, `power4.out` — zero elastic bounce) and `.badge` fades in (`0.7s`, `power2.out`).
- **Ending Visual State**: Crisp editorial composition, all text `opacity: 1`, `clearProps` applied.
- **Scroll Transition into Scene 02**: Desktop-only (`>= 901px`, fine pointer) scrubbed parallax on `#hf img` (`yPercent: -9`) and `#sun` (`y: 90, x: -24`) from `top top` to `bottom top` (`scrub: true`).
- **Mobile Behaviour (`<= 900px`)**: Tighter hero reveal distances, parallax disabled, zero layout shift.
- **Reduced Motion**: Immediate static render at `opacity: 1`.

## Transition Strip — Marquee (`.mq`)
- **Starting / Active State**: Seamless horizontal marquee (`xPercent: -50`, `duration: 38s`, linear repeat) acting as a calm editorial divider between Hero and About Story. Pauses cleanly under `prefers-reduced-motion: reduce`.

## Scene 02 — About Us / 4-Chapter Story (`#about`, `#sg`)
- **Starting Visual State**: Desktop (`>= 861px`) displays Chapter 01 (`Our story`, `story-01-office.jpg`) active with Chapters 02–04 stacked cleanly behind via `clipPath: inset(100% 0 0 0)`.
- **Animation Trigger**: `trigger: '#sg'`, `start: 'top top'`, `end: '+=210%'`, `pin: true`, `scrub: 0.65` *(tightened from overly long `+=320%`)*.
- **Animation Sequence**: Smooth crossfade between chapters `01 → 02 → 03 → 04`: outgoing chapter lifts (`y: -32, opacity: 0`), incoming architectural image wipes upward (`clipPath: inset(100% 0 0 0) → inset(0% 0 0 0)`) with gentle zoom settle (`scale: 1.14 → 1.0`), incoming chapter rises (`y: 32 → 0, opacity: 1`), counter `#cn` (`01–04`) and hairline progress `#cb` stay continuously synchronized.
- **Reverse Scroll**: Scrubbed timeline reverses smoothly frame-by-frame back to `01`.
- **Mobile Behaviour (`<= 860px`)**: Unpinned natural vertical stack; each mobile chapter card reveals cleanly once (`y: 18`, `0.7s`, `power3.out`).
- **Transition into Values**: Smooth unpin with accurate `pinSpacing` directly into `Our Values.`.

## Scene 02b — Our Values (`#vals`)
- **Starting Visual State**: Split heading `.sp` masked; 4 hairline-grid cells at `y: 22, opacity: 0`.
- **Animation Trigger**: `trigger: '#vals'`, `start: 'top 86%'`, `once: true`.
- **Animation Sequence**: Choreographed timeline: heading words rise → 4 value cells stagger (`0.09s`, `0.75s`, `expo.out`) with subtle SVG stroke opacity settle (zero `back.out` bounce).
- **Mobile**: 2-column / 1-column natural reveal.

## Scene 03 — What We Offer / Services Ecosystem (`#services`)
- **Starting Visual State**: Orbital diagram `#orb` scaled `0.92, opacity: 0`; 5 service cards `#cards .card` offset with masked thumbnails (`clipPath: inset(0 0 18% 0)`).
- **Animation Trigger**: `#orb` at `top 84%`; `#cards` at `top 86%` (`once: true`).
- **Animation Sequence**:
  - Coordinated timeline: central `.core` + dashed orbital rings settle (`0.95s`, `power4.out`) while slow `90s` orbit continues smoothly.
  - 5 service cards reveal in deliberate reading order (`01 → 05`): card frame rises (`y: 28`, `stagger: 0.08`, `expo.out`) paired with synchronized thumbnail clip-path unmask (`0.9s`, `expo.out`) so cards feel architectural rather than generic fade-ups.
- **Mobile**: Orbit hidden cleanly; 2-col/1-col service cards reveal with reduced travel (`y: 16`).

## Scene 03b — Revenue Operations (`#revops`, `.rv3`)
- **Starting Visual State**: Progress connector `#lu` at `scaleX: 0`; 3 stage cards (`.rc`) offset (`y: 28, opacity: 0`).
- **Animation Trigger**: Connector `#lu` scrubbed (`start: 'top 78%', end: 'bottom 68%', scrub: 0.5`); cards timeline at `top 84%` (`once: true`).
- **Animation Sequence**: Connector line draws left→right with scroll (reversing smoothly on scroll up); `01 Acquire`, `02 Respond`, `03 Convert` cascade left→right (`0.12s` stagger, `power3.out`) followed by crisp bullet list reveals (`x: -10 → 0`).

## Scene 03c — Selected Digital Experiences (`#work`, `.wr`)
- **Starting Visual State**: Alternating `.wr` rows (Kani Ceramics, Blendsy, Hive City) with text offset (`y: 24, opacity: 0`) and `.wi` frame masked directionally (`inset(0 100% 0 0)` on odd rows, `inset(0 0 0 100%)` on even rows).
- **Animation Trigger**: Per-row `start: 'top 84%'` (`once: true`) + desktop scrubbed scale (`1.12 → 1.0`, `top bottom` to `bottom top`).
- **Animation Sequence**: Directional horizontal clip-path reveal (`1.15s`, `expo.out`) paired with staggered project metadata (`0.08s`) and subtle scrubbed image depth.

## Scene 04 — Clients Banner & Photo Library (`#library`, `.cl` & `#lib`)
- **Starting Visual State**: `.cl` Clients Banner frame scaled `0.94` with subtle inset clip; internal `clients-meeting-banner.jpg` scaled `1.14`; 8 masonry `.ph` frames masked (`clipPath: inset(0 0 14% 0)`, `y: 24`, `opacity: 0`).
- **Animation Trigger**: `.cl` frame expansion scrubbed (`start: 'top 92%', end: 'top 35%', scrub: 0.6`) + banner text timeline at `top 76%`; `#lib` staggered grid at `top 86%` (`once: true`).
- **Animation Sequence**:
  1. Banner smoothly expands into its full viewing frame (`scale: 0.94 → 1.0`) as it scrolls into center viewport, reversing smoothly on upward scroll.
  2. Internal banner photography glides with controlled depth (`yPercent: -10`, desktop only).
  3. 8 authentic Mardis photographs unmask in a calm editorial cadence (`stagger: 0.06`, `0.85s`, `expo.out`), each interactive with the accessible Lightbox `#lb`.

## Scene 05 — Why Mardis (`#why`, `.wg`)
- **Starting Visual State**: Arch-framed `#wf` (`0 240px 0 0`) masked vertically (`clipPath: inset(0 0 22% 0)`); 5 `.pts li` items offset (`x: 24, opacity: 0`, `--s: 0`).
- **Animation Trigger**: `#wf` at `top 84%` (`once: true`) + desktop scrubbed parallax (`yPercent: -8`); each `.pts li` at `top 90%`.
- **Animation Sequence**: Arch photo unmasks (`1.15s`, `expo.out`); each principle glides in while its terracotta underline draws (`--s: 0 → 1`, `0.9s`, `power3.out`).

## Scene 06 — Closing CTA (`#contact`, `.end`)
- **Starting Visual State**: Split heading `.sp` masked; lead and CTA button at `y: 20, opacity: 0`.
- **Animation Trigger**: `trigger: '.end'`, `start: 'top 78%'` (`once: true`).
- **Animation Sequence**: Display heading words rise (`1.0s`, `expo.out`) → lead & `Start a Conversation →` button settle cleanly (`0.75s`, `stagger: 0.1`, `power3.out`).
