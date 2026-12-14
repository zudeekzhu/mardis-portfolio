# Mardis Business Solutions — 14-Page Master Motion Storyboard

Every page below has a distinct motion identity tailored to its content, reference layout, and user goal.

---

## 01. Home (`index.html`) — *Cinematic, Immersive Storytelling* *(Preserved in `assets/js/home.js`)*
| Section | Entry | Active | Exit | Reverse | Trigger | Duration | Easing | Sequencing | Mobile | Reduced Motion |
|---|---|---|---|---|---|---|---|---|---|---|
| Preloader & Hero | Brand reveal → slide up; split-word H1, clip-path hero image, sun scale, badge rotate | Parallax on hero photo & sun; magnetic CTAs | Parallax drifts smoothly out | Parallax reverses smoothly | Load + `top top` scrub | `0.9–1.6s` | `expo.inOut` / `expo.out` | Preloader → H1 → lead/CTAs → photo → sun → badge | Unpinned, stacked | `#pre` hidden instantly; static hero |
| 4-Chapter Story | Pinned `#sg`, clip-path wipe between 4 office/flask/sign/team frames | Scrubbed counter `01–04` & progress bar | Unpins smoothly into Values | Reverses chapter wipes & counter cleanly | `top top`, `+=320%` | Scrub `0.7` | `power2.inOut` | Outgoing text → image clip → incoming text | Unpinned static editorial stack | Static stack |
| Ecosystem & RevOps | Orbital scale-in; 5 cards stagger up; RevOps progress line scrubs left→right | Continuous slow orbit + card lift on hover | Scrolls out cleanly | RevOps line scrubs backwards smoothly | `top 85%` / `top 75%` scrub | `1.0–1.4s` | `expo.out` / `none` | Orb → cards stagger; line → stages | Orbit hidden; 2-col/1-col cards | Static visible |
| Work, Clients & Why | Alternating horizontal clip-path reveals; Clients parallax; Why list rules draw | Hover zoom on gallery; accessible lightbox | Scrolls cleanly into CTA | Scrubbed parallax reverses | `top 80%` / `top 90%` | `0.9–1.5s` | `expo.out` | Text → clip frame → scale settle | Single column, no parallax | Static visible |

## 02. About Us (`about.html`) — *Editorial, Expressive Transitions*
| Section | Entry | Active | Exit | Reverse | Trigger | Duration | Easing | Sequencing | Mobile | Reduced Motion |
|---|---|---|---|---|---|---|---|---|---|---|
| Editorial Hero | Eyebrow + H1 rise (`y: 26`); office frame unmasks via `clipPath`; terracotta offset blocks slide into place | Subtle hover lift on play trigger | Scrolls cleanly | Plays once; no flicker | Load | `0.95s` / `1.1s` | `expo.out` | Copy stagger (`0.09s`) → photo clip → accent blocks | Reduced `y: 16`, blocks hidden on `<480px` | Immediate visible |
| Our Story (3-Col) | Sign photo clips upward; narrative fades up; 3 vertical pillars stagger gently | Clear readable editorial rhythm | Scrolls cleanly | Plays once | `top 84%` | `0.85s` | `expo.out` | Photo → story copy → 3 pillars (`0.1s` stagger) | Stacked cleanly | Immediate visible |
| Philosophy & Values | Flask photo editorial clip reveal + slight scale settle (`1.06 → 1`); 4 values stagger across | Subtle icon presence | Scrolls cleanly | Plays once | `top 84%` | `0.9s` | `expo.out` | Copy → flask clip; values `0.08s` stagger | 2-col / 1-col | Immediate visible |
| Team & Dark CTA | Team photo clip reveal + copy; dark espresso CTA bar rises softly | Magnetic CTA hover | Transitions into footer | Plays once | `top 85%` | `0.85s` | `expo.out` | Photo → copy → CTA | Stacked | Immediate visible |

## 03. Services (`services.html`) — *Structured, Coordinated Reveals*
| Section | Entry | Active | Exit | Reverse | Trigger | Duration | Easing | Sequencing | Mobile | Reduced Motion |
|---|---|---|---|---|---|---|---|---|---|---|
| Yellow Arc Hero | Headline + lead settle; glass office frame unmasks; yellow arc sweeps gently from right | Play anchor smooth scroll | Scrolls cleanly | Plays once | Load | `0.9s` | `power4.out` | Copy → image → yellow arc (`-0.5s` overlap) | Reduced motion distance | Immediate visible |
| 5-Pillar Ecosystem | Central yellow hub scales `0.88 → 1`; SVG connector ring fades; 5 pillar pills radiate out in order | Interactive node hover elevation & link focus | Scrolls cleanly | Plays once | `top 82%` | `0.8s` | `power4.out` | Hub → SVG ring → 5 nodes (`0.07s` stagger) | Vertical connected list stagger | Immediate visible |
| 5 Service Cards & CTA | 5 numbered cards stagger cleanly (`0.08s`); chess CTA photo clips in with subtle parallax | Card hover lift + image zoom + arrow nudge | Scrolls into footer | Parallax reverses smoothly | `top 84%` | `0.8s` | `power3.out` | Cards `01→05` → CTA split | 2-col/1-col, no parallax | Immediate visible |

## 04. Revenue Operations (`revenue-operations.html`) — *Precise, Systematic Movement*
| Section | Entry | Active | Exit | Reverse | Trigger | Duration | Easing | Sequencing | Mobile | Reduced Motion |
|---|---|---|---|---|---|---|---|---|---|---|
| Command Hero | Sage pill + headline + CTA; 4-quadrant RevOps board slides crisply; 4 stage tiles stagger | Clean focus/hover states | Scrolls cleanly | Plays once | Load | `0.75s` | `power3.out` | Copy → board → 4 tiles (`0.07s` stagger) | Stacked board | Immediate visible |
| Interactive Blueprint | 3 columns (`Inputs → Engine → Outcomes`) reveal left-to-right sequentially; 4-stage strip follows | Clicking any node smoothly fades & swaps detail readout (`0.25s`) | Scrolls cleanly | Plays once | `top 84%` | `0.7s` | `power3.out` | Col 1 → Col 2 → Col 3 → detail bar → 4 stages | Vertical stack | Immediate swap |
| Friction vs. System | Side-by-side comparison cards reveal symmetrically; 3 capability cards stagger | Readable comparison | Scrolls into CTA | Plays once | `top 84%` | `0.75s` | `power3.out` | Friction → Mardis System → 3 capabilities | Stacked | Immediate visible |

## 05. Web Development (`web-development.html`) — *Technical, Refined Interaction*
| Section | Entry | Active | Exit | Reverse | Trigger | Duration | Easing | Sequencing | Mobile | Reduced Motion |
|---|---|---|---|---|---|---|---|---|---|---|
| Violet Device Hero | Copy enters crisply; device frame slides up with subtle violet arc sweep | Refined button states | Scrolls cleanly | Plays once | Load | `0.85s` | `power3.out` | Copy → violet stage → device frame | Arc hidden on `<600px` | Immediate visible |
| Selected Work (4:1) | Each full-width `4:1` project card (Kani, Blendsy, Hive City) reveals with refined horizontal clip-path (`inset(0 12% 0 0) → 0`) | Crisp unclipped inspection | Scrolls cleanly | Plays once | `top 85%` | `0.95s` | `expo.out` | Meta header → 4:1 showcase strip | Direct fade/rise | Immediate visible |
| Conversion Journey | 4 steps (`Attention → Interest → Intent → Revenue`) cascade left-to-right (`0.09s`) | Clear directional flow | Scrolls into CTA | Plays once | `top 85%` | `0.7s` | `power3.out` | Step 01 → 02 → 03 → 04 | Stacked | Immediate visible |

## 06. Growth (`growth.html`) — *Progressive, Directional Storytelling*
| Section | Entry | Active | Exit | Reverse | Trigger | Duration | Easing | Sequencing | Mobile | Reduced Motion |
|---|---|---|---|---|---|---|---|---|---|---|
| Emerald Arc Hero | Copy rises with upward momentum; meeting photo & emerald arc glide in | Smooth anchor to framework | Scrolls cleanly | Plays once | Load | `0.85s` | `power2.out` | Copy → photo → emerald arc | Tighter distance | Immediate visible |
| Challenge & Framework | 5 challenge rows stagger vertically; 3 framework cards (`Acquire/Convert/Retain`) cascade left→right | Clear progressive reading | Scrolls cleanly | Plays once | `top 84%` | `0.75s` | `power2.out` | List items (`0.06s`) → 3 cards (`0.1s`) | Stacked | Immediate visible |
| Connected Chain & Cycle | 6 pipeline pills cascade progressively left→right; 5 Improvement Cycle steps follow | Directional momentum | Scrolls into CTA | Plays once | `top 85%` | `0.65s` | `power2.out` | Campaign → … → Revenue Visibility → 01–05 | Wraps cleanly | Immediate visible |

## 07. Creative (`creative.html`) — *Expressive, Art-Directed Compositions*
| Section | Entry | Active | Exit | Reverse | Trigger | Duration | Easing | Sequencing | Mobile | Reduced Motion |
|---|---|---|---|---|---|---|---|---|---|---|
| Bauhaus Mosaic Hero | Copy enters with editorial flair; 9 geometric tiles stagger in (`from: 'random'`, `0.04s`) beside studio photo | Bold visual presence | Scrolls cleanly | Plays once | Load | `0.9s` | `power4.out` | Copy → 9 mosaic tiles → studio photo | Compact mosaic | Immediate visible |
| 7 Capabilities & Process | 7 colour-accented cards stagger (`0.06s`); 5 creative stages cascade | Colour-coded clarity | Scrolls cleanly | Plays once | `top 84%` | `0.75s` | `expo.out` | Cards `01–07` → Process `01–05` | 2-col / 1-col | Immediate visible |
| Creative in Action | Asymmetric 5-photo mosaic unmasks via `clipPath`; 5 growth-connection pills cascade | Hover zoom + accessible Lightbox `#lb` | Scrolls into CTA | Plays once | `top 84%` | `0.95s` | `expo.out` | Tall feature → 4 supporting frames | Single column | Immediate visible |

## 08. Technology (`technology.html`) — *Precise, Technical Visual Storytelling*
| Section | Entry | Active | Exit | Reverse | Trigger | Duration | Easing | Sequencing | Mobile | Reduced Motion |
|---|---|---|---|---|---|---|---|---|---|---|
| Architectural Hero | Copy + dual architectural frames with subtle desktop parallax | Clean technical framing | Parallax reverses | Scrubbed parallax | Load + scrub | `0.8s` | `power3.out` | Copy → primary frame → side frame + badge | No parallax | Immediate visible |
| 5-Layer Infrastructure | 5 architecture layer buttons cascade left→right (`0.07s`); detail panel settles | Clicking any layer smoothly transitions readout & tags (`0.22s`) | Scrolls cleanly | Plays once | `top 84%` | `0.7s` | `power3.out` | Layer 01→05 → detail bar | Stacked | Instant swap |
| 4 Technical Capabilities | 2×2 grid staggers crisply; closing spiral-staircase image clips in | Clean scannability | Scrolls into footer | Plays once | `top 85%` | `0.75s` | `power3.out` | 4 cards (`0.08s`) → CTA | 1-col | Immediate visible |

## 09. Case Studies (`case-studies.html`) — *Cinematic Project Narratives*
| Section | Entry | Active | Exit | Reverse | Trigger | Duration | Easing | Sequencing | Mobile | Reduced Motion |
|---|---|---|---|---|---|---|---|---|---|---|
| Gallery Hero & Filter | Display headline + filter pills settle cleanly | Clicking filter pills smoothly reveals matching project(s) | Scrolls cleanly | Plays once | Load | `0.85s` | `expo.out` | Eyebrow → H1 → lead → filter pills | Wraps cleanly | Immediate visible |
| Project Deep Dives | Each project card (`Kani Ceramics`, `Blendsy`, `Hive City`) reveals head → cinematic `4:1` image clip-path (`1.1s`) → 3-col narrative | Click showcase for accessible Lightbox zoom; prev/next anchors | Scrolls cleanly | Plays once | `top 84%` | `1.1s` | `expo.out` | Header → 4:1 visual → Overview/Direction/Capabilities | Lighter vertical rise | Immediate visible |

## 10. Blog / Insights (`insights.html`) — *Editorial Transitions*
| Section | Entry | Active | Exit | Reverse | Trigger | Duration | Easing | Sequencing | Mobile | Reduced Motion |
|---|---|---|---|---|---|---|---|---|---|---|
| Magazine Hero & Feature | Editorial headline + featured essay card clip-path reveal | Clicking "Read Full Essay" opens modal smoothly | Scrolls cleanly | Plays once | Load / `top 86%` | `0.9s` | `expo.out` | Hero → featured image + copy | Stacked | Immediate visible |
| Pillar Grid & Reader | 6 article cards stagger in (`0.07s`) | Category filter pills; full article modal fades/scales (`0.25s`) with `Escape` close | Scrolls into footer | Plays once | `top 85%` | `0.75s` | `expo.out` | Filter bar → 6 cards | 2-col / 1-col | Instant modal |

## 11. FAQ (`faq.html`) — *Restrained, Functional Interaction*
| Section | Entry | Active | Exit | Reverse | Trigger | Duration | Easing | Sequencing | Mobile | Reduced Motion |
|---|---|---|---|---|---|---|---|---|---|---|
| Clarity Hero | Calm short fade-up (`y: 16`) on copy & deep navy geometric card | Topic jump pills scroll smoothly | Scrolls cleanly | Plays once | Load | `0.6s` | `power2.inOut` | Copy → navy card | Compact | Immediate visible |
| 6 Accordion Groups | Subtle group entrance (`y: 14`, no heavy motion) | Crisp chevron rotation (`180deg`) & instant accessible panel toggle | Scrolls cleanly | Plays once | `top 88%` | `0.45s` | `power2.out` | Per-group subtle settle | Same restrained motion | Immediate visible |

## 12. Careers (`careers.html`) — *Welcoming, Human-Centred Motion*
| Section | Entry | Active | Exit | Reverse | Trigger | Duration | Easing | Sequencing | Mobile | Reduced Motion |
|---|---|---|---|---|---|---|---|---|---|---|
| People Hero | Warm upward entrance on copy; dual team photos + ethos card settle softly | Smooth scroll to Expression form | Scrolls cleanly | Plays once | Load | `0.85s` | `power2.out` | Copy → main photo → secondary photo + card | Stacked | Immediate visible |
| Culture & 5 Areas | 4 culture cards stagger (`0.08s`); 5 Area cards stagger (`0.07s`) | Filter chips smoothly dim non-matching areas (`opacity: 0.35`) | Scrolls cleanly | Plays once | `top 84%` | `0.75s` | `power2.out` | 4 cards → philosophy strip → 5 areas | 2-col / 1-col | Immediate visible |
| Expression Form | Office photo + white form card settle softly | Inline validation & honest notice | Scrolls into footer | Plays once | `top 85%` | `0.75s` | `power2.out` | Photo → form | Stacked | Immediate visible |

## 13. Contact (`contact.html`) — *Direct, Polished Interactions*
| Section | Entry | Active | Exit | Reverse | Trigger | Duration | Easing | Sequencing | Mobile | Reduced Motion |
|---|---|---|---|---|---|---|---|---|---|---|
| Direct Hero & Split | Crisp short rise (`y: 18`) on headline; info card & form card enter cleanly side-by-side | Focused input rings, inline error messages, honest validation feedback | Scrolls cleanly | Plays once | Load | `0.7s` | `power3.out` | Hero → info card → form card | Stacked | Immediate visible |

## 14. Privacy Policy (`privacy-policy.html`) — *Restrained & Accessible Navigation*
| Section | Entry | Active | Exit | Reverse | Trigger | Duration | Easing | Sequencing | Mobile | Reduced Motion |
|---|---|---|---|---|---|---|---|---|---|---|
| Legal Header & Prose | Ultra-restrained `0.45s` fade (`y: 10`) on header only; prose remains 100% readable with zero scroll distraction | Sticky TOC smooth-scrolls to sections (`01–06`) | Scrolls cleanly | Static reading comfort | Load | `0.45s` | `power2.out` | Header only (prose untouched for reading comfort) | Static TOC above prose | Immediate visible |
