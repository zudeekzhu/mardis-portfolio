# Mardis Business Solutions — 14-Page Identity Register

Each page below is documented directly from its supplied reference screenshot(s) and/or existing source HTML. Colours are sampled directly from the supplied PNGs. Where no dedicated page reference screenshot was supplied in `Mardis_ More Than a Business.zip`, the page is honestly marked **Unresolved** rather than inventing a palette.

**Shared Brand Foundation Across All Pages**
- **Typography**: `Newsreader` (display/editorial serif, 400/500 normal & italic) and `Hanken Grotesk` (body/UI sans, 400/500/600) — no additional fonts.
- **Shared Chrome & Behaviour**: Uncluttered header (`MARDIS`, `Home`, `About`, `Services`, `Work`, `Insights`, `Contact`, `Let's Talk`, `Menu`), accessible 14-page hamburger drawer (Services `03–08` grouped), dark footer structure, consistent `1.5px` SVG icons, WCAG contrast, keyboard accessibility, and responsive behaviour.

---

## 01. Home (`index.html`)
- **Status**: Resolved
- **Reference(s)**: `Mardis Business Solutions Portfolio.html` (primary authority) + `Mardis_ Building What’s Next.png`
- **Primary Background**: `#f5ece1` (warm cream)
- **Secondary Surfaces**: `#fbf6ef` (paper cream), `#ead9c4` (sand), `#2a1c14` (dark espresso footer)
- **Main Text**: `#2a1c14` (espresso), muted `#6f5d50`
- **Accent Colour(s)**: `#c8602a` (terracotta)
- **Buttons & CTAs**: Solid `#c8602a` with `#ffffff` text → hover `#2a1c14`; ghost text CTA `#2a1c14` → hover `#c8602a`
- **Typography & Heading Treatment**: Newsreader display (`clamp(46px,7vw,108px)`), italic `<em>` in `#c8602a`, uppercase eyebrow `.ey` with `46px` terracotta rule
- **Layout & Composition**: 2-col hero with terracotta sun disc & rotating badge, infinite marquee, pinned 4-chapter story with `240px 0 0 0` rounded image stack, 4-col hairline values grid, rotating 5-pillar orbital diagram + 5 service cards, 3-stage RevOps strip, alternating 3-project work showcase, clients banner + 3-col photo library masonry, Why Mardis split (`0 240px 0 0` arch), centered closing CTA
- **Distinctive Visual Characteristics**: Existing GSAP/ScrollTrigger/Lenis choreography, architectural corner radii (`220px` / `240px`), terracotta multiply sun disc, dark espresso footer

## 02. About Us (`about.html`)
- **Status**: Resolved
- **Reference(s)**: `Mardis_ More Than a Business.png`
- **Primary Background**: `#f4eadd` / `#f5ece1` (warm editorial cream)
- **Secondary Surfaces**: `#fbf6ef` / `#fffef8` (elevated ivory), `#2a1c14` / `#37322c` (dark CTA banner strip)
- **Main Text**: `#2a1c14` (espresso), muted `#6f5d50`
- **Accent Colour(s)**: `#c8602a` (terracotta) + warm terracotta geometric frame blocks (`#df6c3f` / `#c8602a`)
- **Buttons & CTAs**: Solid terracotta pill (`#c8602a`, white text), circular play-icon story link, outlined pill (`Meet Our Team →`)
- **Typography & Heading Treatment**: Editorial Newsreader headline with italic terracotta second line (*"More Than A Business. A Growth Partner."*), uppercase eyebrow with hairline rule
- **Layout & Composition**: Split editorial hero with framed Mardis office photo + terracotta offset blocks; 3-column Story band (photo left, narrative center, 3 icon pillars right: *A Revenue Operating System, A Collaborative Partner, A Long-Term Growth Mindset*); Philosophy split with flask photography & terracotta half-circle; 4-column Values strip; Team collaboration split; dark espresso full-width CTA banner (*"Let's Build What's Next"*)
- **Distinctive Visual Characteristics**: Asymmetric terracotta accent blocks framing photography, vertical rule separating 3 philosophy pillars, editorial storytelling rhythm

## 03. Services (`services.html`)
- **Status**: Resolved *(User-approved yellow direction)*
- **Reference(s)**: `Gemini_Generated_Image_aen4pdaen4pdaen4.png` *(primary colour & layout)*; `Mardis Services_ A Connected Growth Ecosystem.png` (structural backup)
- **Primary Background**: `#f7f3ea` (warm cream)
- **Secondary Surfaces**: `#f9f5ec` / `#fbf6ef` (elevated cream cards), `#181914` (dark charcoal-espresso footer)
- **Main Text**: `#2a1c14` (espresso), muted `#6f5d50`
- **Accent Colour(s)**: **Warm Golden Yellow `#dba328` / `#e6a515`** (hero arc overlay, hub circle, active nav underline, CTAs) + darker ochre `#b37e14` for italic `<em>` emphasis on cream
- **Buttons & CTAs**: Solid `#dba328` pill with **dark espresso `#2a1c14` text** (high WCAG contrast); outlined pill (`See How It Works →`)
- **Typography & Heading Treatment**: Newsreader headline with italic golden-ochre emphasis (*"A Connected Approach to Business Growth."* / *"Five Pillars. One Strategy."*)
- **Layout & Composition**: Split hero with office photography + translucent golden-yellow right arc overlay bearing *"Strategy. Technology. Creativity. Growth."*; 2-col Ecosystem section with connected 5-node hub-and-spoke diagram (`MARDIS Revenue Operating System` center); 5 equal vertical service cards (`01`–`05`) with `Learn More →` links to each pillar page; chess photography CTA band with yellow arc accent
- **Distinctive Visual Characteristics**: Isolated warm yellow `#dba328` identity across hero arc, ecosystem core, and CTAs

## 04. Revenue Operations (`revenue-operations.html`)
- **Status**: Resolved *(Excluding all placeholder stats `+34%`, `+42%`, `$142M ARR`)*
- **Reference(s)**: `Gemini_Generated_Image_tbmzxltbmzxltbmz.png`
- **Primary Background**: `#f4f0e5` (warm stone-ivory)
- **Secondary Surfaces**: `#f9faf4` (pale linen cards), soft sage tint `#e4efe8`, soft amber tint `#fbf2dc`, soft blush tint `#f9eae6`, `#162b22` (dark forest footer)
- **Main Text**: `#1e2923` (deep charcoal-forest), muted `#536159`
- **Accent Colour(s)**: **Amber Gold `#dba328`** (primary CTAs & central RevOps engine) + **Sage Green `#4d6857`** (eyebrow pill, inputs/outcomes) + **Warm Rose-Terracotta `#c96f63`** (italic emphasis & pipeline governance accents)
- **Buttons & CTAs**: Solid amber-gold `#dba328` pill with dark ink `#1e2923` text; secondary text link (`Explore Approach →`)
- **Typography & Heading Treatment**: Newsreader display with warm rose-terracotta italic emphasis (*"The Operating System for Revenue Velocity."* / *"No Leakage. No Silos."*)
- **Layout & Composition**: Split hero with RevOps dashboard visual composition + *"Data. Automation. Growth."* sage badge; interactive **Acquire → Respond → Convert → Retain** / Inputs → Engine → Outcomes architecture blueprint; side-by-side **Friction State vs. Mardis Operating System** comparison (qualitative only — zero fabricated stats); 3 operational capability cards (`01`–`03`); closing audit CTA band
- **Distinctive Visual Characteristics**: Soft botanical sage + warm amber + rose-coral tri-tone blueprint on warm stone-ivory

## 05. Web Development (`web-development.html`)
- **Status**: Resolved
- **Reference(s)**: `Gemini_Generated_Image_75577f75577f7557.png`, `Gemini_Generated_Image_ipi6omipi6omipi6.png`, `Gemini_Generated_Image_um0s3cum0s3cum0s.png` *(purple primary direction)*; `rzeyy4` (device layout detail)
- **Primary Background**: `#f9f6f1` (warm off-white)
- **Secondary Surfaces**: `#fcf8f5` (ivory cards), soft lavender `#eee6ff`, `#1a0e26` (deep plum-black footer)
- **Main Text**: `#1f142e` (deep plum-ink), muted `#5d536b`
- **Accent Colour(s)**: **Royal Violet `#6725eb`** (primary CTAs, active nav, italic `<em>` emphasis, hero graphic arc) + soft violet `#a072ff`
- **Buttons & CTAs**: Solid `#6725eb` pill with `#ffffff` text; secondary violet text link (`Explore Our Work →`)
- **Typography & Heading Treatment**: Newsreader headline with italic violet emphasis (*"Your Website Should Do More Than Look Good. It Should Move Business Forward."*)
- **Layout & Composition**: Split hero with multi-device showcase + violet curved backdrop; 2-col *The Business Challenge* breakdown; *Selected Digital Experiences* featuring **Kani Ceramics**, **Blendsy**, and **Hive City** at full `~4:1` natural collage ratio so no mockup/swatch clips; 4-step *Conversion Journey* (`01 Attention → 02 Interest → 03 Intent → 04 Revenue`); closing website CTA band
- **Distinctive Visual Characteristics**: Crisp violet `#6725eb` digital-product identity paired with warm off-white editorial ground

## 06. Growth (`growth.html`)
- **Status**: Resolved
- **Reference(s)**: `Gemini_Generated_Image_480j6u480j6u480j.png`, `Gemini_Generated_Image_wi4t0vwi4t0vwi4t.png`
- **Primary Background**: `#f6f2e7` (warm sand-ivory)
- **Secondary Surfaces**: `#f9faf4` (pale cream cards), soft mint `#e5f4ed`, `#142922` (deep emerald-forest footer)
- **Main Text**: `#142922` (deep forest ink), muted `#4c5f57`
- **Accent Colour(s)**: **Emerald Forest Green `#136346`** (primary CTAs, active nav, italic emphasis, hero arc overlay) + soft mint `#9cd6be`
- **Buttons & CTAs**: Solid `#136346` pill with `#ffffff` text; secondary text link (`Explore Our Approach →`)
- **Typography & Heading Treatment**: Newsreader headline with italic emerald-green emphasis (*"Don't Just Generate Attention. Build a Path to Growth."*)
- **Layout & Composition**: Split hero with growth meeting photo + emerald translucent right arc (*"Acquire. Convert. Retain. Measure."*); 2-col *The Growth Challenge* checklist; 3-col *Acquire / Convert / Retain* framework cards; 6-capability structured grid; connected *Campaign → Landing Page → Lead Capture → CRM → Sales Follow Up → Revenue Visibility* diagram; 5-step *Improvement Cycle* (`01 Understand → 05 Improve`); closing Growth Strategy CTA
- **Distinctive Visual Characteristics**: Deep botanical emerald `#136346` on warm sand-ivory with structured horizontal pipeline diagrams

## 07. Creative (`creative.html`)
- **Status**: Resolved
- **Reference(s)**: `Gemini_Generated_Image_eflo3heflo3heflo.png`, `Gemini_Generated_Image_ygvrfygvrfygvrfy.png`
- **Primary Background**: `#fbf7ee` (warm studio cream)
- **Secondary Surfaces**: `#ffffff` / `#fbf8ef` (capability cards), `#132941` (deep midnight navy footer)
- **Main Text**: `#132941` (deep midnight navy), muted `#4b5c6e`
- **Accent Colour(s)**: **Burnt Coral-Orange `#df6c3f`** (primary CTAs, active nav) + **Ochre Yellow `#e6a515`**, **Petrol Teal `#1f7a8c`**, and **Midnight Navy `#132941`** geometric Bauhaus/editorial accents
- **Buttons & CTAs**: Solid `#df6c3f` pill with `#ffffff` text; secondary coral text link (`Explore Creative Work →`)
- **Typography & Heading Treatment**: Newsreader headline in midnight navy with warm ochre/teal/coral italic emphasis (*"Make Your Business Impossible to Confuse With Anyone Else."*)
- **Layout & Composition**: Split hero with studio photography + bold geometric colour-block composition; *Creativity With a Commercial Purpose* + 7 numbered capability cards (`01 Brand Positioning` through `07 Visual Communication`); 5-step *Creative Process* (`Discover → Define → Develop → Produce → Deliver`); *Creative in Action* visual gallery using authentic extracted Mardis photography; *Creative Connected to Growth* 5-node horizontal journey; closing CTA band
- **Distinctive Visual Characteristics**: Expressive multi-accent geometric framing (navy, coral, ochre, teal) on warm cream — unmistakably distinct from every other page

## 08. Technology (`technology.html`)
- **Status**: **Unresolved** *(No dedicated screenshot supplied in zip)*
- **Available Source Material**: Original HTML pillar `05 Technology` (*"Integrate. Innovate. Optimize."* — *"Build smarter with integrated technology solutions."*), `service-05-technology.jpg`, and Phase 6 requirement (*connected infrastructure and automation diagram*).
- **Proposed Direction (Pending Confirmation)**: Hold on custom palette until confirmed, or use the established Mardis foundation (`#f5ece1` / `#2a1c14` / `#c8602a`) with a clean architectural systems diagram unless you supply a specific Technology reference screenshot or preferred accent.

## 09. Case Studies (`case-studies.html`)
- **Status**: **Unresolved** *(No dedicated screenshot supplied in zip)*
- **Available Source Material**: Authentic project data and `~4:1` showcase visuals for **Kani Ceramics**, **Blendsy**, and **Hive City** from the original HTML + Web Development reference layouts.
- **Proposed Direction (Pending Confirmation)**: Established Mardis editorial foundation (`#f5ece1` / `#fbf6ef` / `#2a1c14` / `#c8602a`) letting each client project's own authentic visual showcase lead.

## 10. Blog / Insights (`insights.html`)
- **Status**: **Unresolved** *(No dedicated screenshot supplied in zip)*
- **Available Source Material**: Editorial typography and Mardis pillars/philosophy from original HTML.
- **Proposed Direction (Pending Confirmation)**: Established Mardis editorial cream/espresso/terracotta foundation with magazine-style article layouts.

## 11. FAQ (`faq.html`)
- **Status**: Resolved
- **Reference(s)**: `Gemini_Generated_Image_928clg928clg928c.png`
- **Primary Background**: `#f5f3e7` (warm alabaster)
- **Secondary Surfaces**: `#faf9f4` (crisp cream), `#132043` (deep navy hero card & primary buttons), `#141b2b` (dark navy footer)
- **Main Text**: `#132043` (deep navy), muted `#4c566a`
- **Accent Colour(s)**: **Deep Navy `#132043`** + **Teal `#169d96`** (geometric hero circles & subtle highlights)
- **Buttons & CTAs**: Solid `#132043` pill with `#ffffff` text → hover `#169d96`
- **Typography & Heading Treatment**: Newsreader headline in deep navy (*"Good Questions. Clear Answers."*) with italic serif clarity panel (*"Clarity. Transparency. Detail. Method."*)
- **Layout & Composition**: Split hero with deep navy geometric visual card + teal circles; 6 numbered topic groups (`01 About Mardis`, `02 Services`, `03 Revenue Operations`, `04 Web & Technology`, `05 Growth & Creative`, `06 Engagement`) in a 2-column layout (topic title + icon on left, accessible expandable accordions on right); closing team CTA banner
- **Distinctive Visual Characteristics**: Crisp editorial alabaster + deep navy `#132043` + teal `#169d96` calm informational aesthetic

## 12. Careers (`careers.html`)
- **Status**: Resolved *(Excluding garbled heading in mockup)*
- **Reference(s)**: `Gemini_Generated_Image_s9cfo8s9cfo8s9cf.png`
- **Primary Background**: `#f8f9fb` (cool crisp alabaster-gray)
- **Secondary Surfaces**: `#ffffff` (pure white cards & form container), `#eef3fc` (soft blue tint), `#12192b` (deep navy footer)
- **Main Text**: `#12192b` (deep slate-navy), muted `#4f5b72`
- **Accent Colour(s)**: **Cobalt Royal Blue `#2b5bd7` / `#375dc8`** (primary CTAs, active nav, italic headline accent, decorative frames) + soft sky `#b2d1ff`
- **Buttons & CTAs**: Solid `#2b5bd7` pill with `#ffffff` text; secondary blue text links (`Learn about this team →`)
- **Typography & Heading Treatment**: Newsreader headline with italic cobalt-blue emphasis (*"Bring Your Thinking. Build Something Meaningful."*)
- **Layout & Composition**: Split hero with team photography collage + blue graphic accents; 4 culture principle cards (*Curiosity & Continuous Learning, Creative Problem-Solving, Ownership & Responsibility, Collaboration & Open Communication*) + wide philosophy banner (*"Learn by Understanding. Improve by Doing."*); 5 *Areas of Work* cards matching the 5 Mardis pillars; Expression of Interest form (honest client-side validation — no fake vacancies or fake backend submission); bottom conversation CTA
- **Distinctive Visual Characteristics**: Clean modern cool-white `#f8f9fb` + cobalt blue `#2b5bd7` people-first identity

## 13. Contact (`contact.html`)
- **Status**: **Unresolved** *(No dedicated screenshot supplied in zip)*
- **Available Source Material**: Verified location (`Coimbatore, Tamil Nadu, India · Founder: Yuvaraj Sethupathi`) and Phase 6/9 rules (validated enquiry form with honest non-backend feedback, zero invented phone numbers or unverified emails).
- **Proposed Direction (Pending Confirmation)**: Established Mardis editorial cream/espresso/terracotta foundation unless you supply a specific Contact reference.

## 14. Privacy Policy (`privacy-policy.html`)
- **Status**: **Unresolved** *(No dedicated screenshot supplied in zip)*
- **Available Source Material**: Phase 6 requirement (*readable legal document structure*).
- **Proposed Direction (Pending Confirmation)**: Calm, high-readability Mardis cream/espresso/terracotta foundation with sticky section navigation and generous measure.

---

## Summary Tally
- **Pages with supplied references**: **9 of 14** (`Home`, `About Us`, `Services`, `Revenue Operations`, `Web Development`, `Growth`, `Creative`, `FAQ`, `Careers`)
- **Distinct individual colour palettes identified**: **8 distinct palettes** across those 9 pages (Terracotta editorial on Home/About, Golden Yellow `#dba328` on Services, Amber+Sage+Rose on RevOps, Royal Purple `#6725eb` on Web Dev, Emerald Green `#136346` on Growth, Multi-accent Navy/Coral/Ochre/Teal on Creative, Deep Navy+Teal `#132043`/`#169d96` on FAQ, Cool White + Cobalt Blue `#2b5bd7` on Careers)
- **Unresolved visual references (no dedicated screenshot in zip)**: **5 of 14** (`Technology`, `Case Studies`, `Blog / Insights`, `Contact`, `Privacy Policy`)
