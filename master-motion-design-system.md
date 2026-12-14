# Mardis Business Solutions — Master Motion Design System

This document defines the central motion architecture, timing tokens, easing language, responsive adaptations, accessibility guarantees, and quality gate governing all 14 pages of the Mardis Business Solutions portfolio.

---

## 1. Motion Philosophy & Art Direction

Motion across Mardis exists to clarify **hierarchy, spatial relationship, and craft** — never decoration.
- **One Brand, Fourteen Personalities**: All 14 pages share the same physical discipline (no bounce, no jitter, no abrupt stops, GPU-composited `transform` / `opacity` / `clip-path`), while each page expresses its own pacing and choreography suited to its content.
- **No Scroll Hijacking**: Native/Lenis smooth scrolling remains user-controlled; no subpage introduces unnecessary scroll traps or excessive pinning.
- **Zero-Failure Content Guarantee**: Every animated element defaults to visible in CSS and animates cleanly via `gsap.context()` only when JS + GSAP are active and `prefers-reduced-motion: reduce` is not enabled.

---

## 2. Central Motion Architecture (`assets/js/pages-motion.js`)

### Timing Tokens (`MOTION.dur`)
| Token | Duration | Usage |
|---|---:|---|
| `micro` | `0.20s` | Page transition fade, button press feedback, filter state settle |
| `fast` | `0.45s` | Utility UI, FAQ accordions, Privacy Policy, subtle focus shifts |
| `base` | `0.78s` | Standard editorial card & section reveals |
| `slow` | `1.05s` | Editorial image clip-path reveals, hero typography masks |
| `cinematic` | `1.35s` | Case study showcase unmasks, Creative geometric choreography |

### Shared Easing Curves (`MOTION.ease`)
| Token | GSAP Curve | Character |
|---|---|---|
| `editorial` | `expo.out` | Decisive launch with long, luxurious settle (About, Insights, Case Studies) |
| `precise` | `power3.out` | Crisp, engineered deceleration with zero overshoot (RevOps, Technology, Web Dev) |
| `organic` | `power2.out` | Warm, approachable motion (Careers, Contact, Growth) |
| `silk` | `power4.out` | High-craft art-directed entrances (Creative, Services ecosystem) |
| `functional` | `power2.inOut` | Restrained, symmetrical utility transitions (FAQ, Privacy Policy) |

### ScrollTrigger Conventions
- **Standard reveal trigger**: `start: 'top 86%'`
- **Reverse-scroll behaviour**:
  - Editorial & narrative sections use `once: true` (`toggleActions: 'play none none none'`) for text/cards so content never flickers or disappears while reading backwards.
  - Scroll-linked spatial elements (progress lines, SVG connector draws, controlled desktop parallax) use `scrub: 0.6` / `scrub: true` so they respond smoothly and deterministically in **both forward and reverse scroll**.
- **Refresh & Cleanup Lifecycle**:
  - All per-page timelines live inside a `gsap.context()` scope.
  - `ScrollTrigger.refresh()` executes once `document.fonts.ready` resolves and on `window.load` so trigger positions are pixel-accurate after webfont metrics settle.
  - `pagehide` cleans up active `gsap.context()` instances; `pageshow` clears `.page-leaving` so browser Back/Forward navigation never leaves a faded page.

---

## 3. Responsive & Reduced-Motion Policy

- **Desktop (`>= 901px`, fine pointer)**: Full choreographed entrances, SVG/connector draws, editorial `clip-path` image reveals, and controlled subtle parallax (`±5–6%`).
- **Tablet & Mobile (`<= 900px` or coarse pointer)**: Parallax disabled via `gsap.matchMedia()` for 60fps battery/scroll performance; reveal distances halved (`y: 16` instead of `30`) and durations tightened by ~20%.
- **Reduced Motion (`prefers-reduced-motion: reduce`)**: All GSAP scroll/entrance timelines and page-fade transitions are bypassed immediately; all content renders at `opacity: 1` with zero motion delay; Home `#pre` preloader hides immediately.

---

## 4. 10-Point Motion Quality Gate

Every animation across all 14 pages must pass:
1. No mechanical linear starts/stops (except scrubbed scroll-linked progress).
2. No abrupt cutoffs or visual pops.
3. No excessive bounce or elastic gimmicks on subpages.
4. No unmotivated decorative floating/looping.
5. No distracting repetition on reverse scroll.
6. Zero text readability impairment during or after reveal.
7. Zero unexpected layout shifts (CLS-safe `transform`/`opacity`/`clip-path` only).
8. Deterministic, clean reverse-scroll behaviour.
9. Zero mobile lag or horizontal overflow.
10. 100% accessible, visible content if JS fails or reduced motion is enabled.
