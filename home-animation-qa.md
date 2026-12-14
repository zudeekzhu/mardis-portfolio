# Mardis Home Page (`index.html`) — Animation QA Report

**Environment**: Headless Chrome CDP over live HTTP (`http://127.0.0.1:5500/index.html`). All results below were directly executed and visually inspected.

---

## 1. Executed Test Matrix

| Check | Executed Result | Status |
|---|---|---|
| Initial load (`#pre` non-blocking, `#h1` settled) | `preHidden: true`, `h1Opacity: 1` | Pass |
| All Home images loaded | `27 / 27` (`brokenImgs: 0`) | Pass |
| Scene 02 Pinned Story mid-scroll (`y = 2171`) | Counter `#cn` = `"03"`, Chapter 03 active | Pass |
| Scene 03 Orbital counter-rotation (post-fix) | All 5 orbital pills 100% horizontal & readable | Pass |
| Scene 04 Clients Banner & 8-Photo Library | Frame expanded cleanly (`scale: 1`), 8 photos unmasked | Pass |
| Fast scroll to bottom → reverse scroll to `y = 0` | `#cn` returned to `"01"`, `stuckSections: 0`, `h1Visible: true` | Pass |
| Desktop `1440×900` overflow | `false` (0 overflow) | Pass |
| Tablet `768×1024` overflow | `false` (0 overflow) | Pass |
| Mobile `390×844` overflow | `false` (0 overflow) | Pass |
| Mobile `320×568` overflow | `false` (0 overflow) | Pass |
| Browser Back (`index` → `about` → `history.back()`) | `page: "home"`, `leaving: false`, `opacity: 1` | Pass |
| Reduced motion (`prefers-reduced-motion: reduce`) | `preHidden: true`, `h1Opacity: 1` | Pass |
| Console / network errors | `0` (`[]`) | Pass |
| Video playback note | No `.mp4`/`.webm` video asset exists in workspace; no stock video substituted | Documented |

---

## 2. Issue Caught & Fixed During Visual QA

- **Orbital Pill Tilt**: Initial visual inspection of `home-scene03-ecosystem.png` caught that counter-rotation (`data-a`) was targeting an inline `<span>` inside `<a href>`, which prevented CSS rotation from keeping the pills horizontal. Moving `class="cp"` onto the block-level `<a class="cp" data-a="...">` pill resolved the tilt completely (verified in updated `home-scene03-ecosystem.png`).
