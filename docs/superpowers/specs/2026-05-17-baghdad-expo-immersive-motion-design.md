# Baghdad Expo — Immersive Motion Overhaul

**Date:** 2026-05-17
**Status:** Approved design — pending spec review
**Scope:** Landing page only (`src/pages/LandingPage.jsx` and its components). The `/map` route is out of scope.

---

## 1. Goal

Bring the Baghdad International Fair landing page to an "immersive / Awwwards-tier"
motion standard inspired by large expo sites: buttery inertia scrolling,
scroll-triggered reveal choreography, parallax depth, pinned cinematic sections,
animated counters, and slow, confident pacing with a dark↔light section rhythm.

The page keeps **Baghdad's own content, copy, and brand**. Three sections are
**restructured** into cinematic blocks; the rest keep their structure and gain a
motion layer. RTL Arabic layout is preserved throughout.

Non-goals: no CMS, no routing changes, no backend, no redesign of the `/map` page,
no content/copy rewrite beyond what motion requires.

---

## 2. Animation Stack

| Concern                                                   | Choice                    |
| --------------------------------------------------------- | ------------------------- |
| Smooth/inertia scroll                                     | `lenis`                   |
| Scroll choreography, pinning, scrubbed parallax, counters | `gsap` + `ScrollTrigger`  |
| React integration / cleanup-safe context                  | `@gsap/react` (`useGSAP`) |
| Icon set (replaces emoji)                                 | `lucide-react`            |

Rejected: Framer Motion (weak at pinned+scrubbed sequences), CSS-only
scroll-driven animations (no inertia/pinning, limited support).

---

## 3. Global Motion System

### 3.1 SmoothScroll provider — `src/lib/SmoothScroll.jsx`

- Initializes Lenis (vertical only; `duration ≈ 1.1`, exponential ease).
- Syncs Lenis to GSAP: `lenis.on('scroll', ScrollTrigger.update)` and drives
  `lenis.raf` from `gsap.ticker`; `gsap.ticker.lagSmoothing(0)`.
- Calls `ScrollTrigger.refresh()` after web fonts and hero media load
  (`document.fonts.ready` + window `load`).
- Wraps the landing page. Exposes nothing else; sections use ScrollTrigger directly.

### 3.2 Reduced motion — `src/hooks/useReducedMotion.js` (HARD REQUIREMENT)

- Reads `prefers-reduced-motion: reduce`.
- When reduced: Lenis is **not** started (native scroll), all parallax/scrub/pin
  effects are skipped, reveals collapse to a short opacity fade (≤150ms) or
  appear instantly. No motion sickness vectors (no large scrubbed movement).

### 3.3 Reveal primitive — `src/components/Reveal.jsx`

- Props: `as`, `y` (default 28), `delay`, `stagger`, `once` (default true).
- GSAP `from`: `opacity:0`, `y`, optional `clipPath` inset; `ScrollTrigger`
  start `top 85%`. When `stagger` set, animates direct children in sequence.
- Honors reduced motion via the hook (renders children with no transform).
- Direction-agnostic: uses `y` (vertical), never `x`, so RTL is unaffected.

### 3.4 Scroll progress — `src/components/ScrollProgress.jsx`

- Fixed 2px top bar, scaleX driven by ScrollTrigger page progress.
- Hidden under reduced motion.

### 3.5 Pacing tokens

- Eases: `power3.out` (reveals), `expo.out` (hero), `none` (scrubbed).
- Durations: reveal 0.9s, hero beats 0.7–1.0s, stagger 0.08–0.12s.

---

## 4. Per-Section Specification

### 4.1 Navbar — `src/components/Navbar.jsx` (motion only)

- Starts transparent (over hero). A ScrollTrigger toggles a "scrolled" state
  after ~80vh: background → `#0B1929/95` + blur + bottom border (current style).
- Logo: subtle scale-in on first load. No layout/markup changes to links.

### 4.2 Hero `#home` — `src/pages/LandingPage.jsx` (restructured: video)

- Background becomes a full-bleed muted, `playsInline`, `loop`, `autoPlay`
  `<video src="/hero.mp4">` with `poster="/This is baghdad.jpg"`.
- **Fallback chain:** if `hero.mp4` fails/absent → show existing building image
  with a slow Ken-Burns zoom so it never looks broken.
- Keep existing dark gradient overlays + blue glow.
- **Load timeline** (GSAP, once): badge → headline lines (clip-path/y line mask)
  → paragraph → button row → meta line → countdown card. Total ≈ 1.6s.
- **Scroll-away:** content group parallaxes up + fades and video scales ~1.08
  (scrubbed) as the hero leaves — depth effect.
- Scroll cue (Lucide chevron) bottom-center, gentle loop; hidden on reduced motion.
- Video paused when offscreen (IntersectionObserver) for performance.

### 4.3 InfoStrip — (motion only)

- Floating card reveals (y+fade) when it enters.
- The 4 values: numeric parts count up via GSAP; text values fade/slide in.

### 4.4 ImageBanner — **restructured → pinned + scrubbed**

- Becomes `min-h-screen`. Pinned for ~1 viewport while a scrubbed timeline runs:
  background image scales 1.0→1.15, headline does a line-mask reveal, subtitle
  fades. Unpins and normal flow resumes.
- Reduced motion: static image + instant text (no pin, no scrub).

### 4.5 About `#about` — **restructured → cinematic editorial**

- Larger type scale and vertical rhythm.
- Image column wrapped in a parallax wrapper (moves slower than text column,
  scrubbed `yPercent`). Image entrance: clip-path reveal.
- Heading lines reveal sequentially; paragraph fades.
- The 3 stats count up on enter (GSAP, respects Arabic digits already in copy →
  count on the numeric token, keep existing glyphs).

### 4.6 History `#history` — **restructured → pinned narrative**

- Section pinned briefly. Oversized faint backdrop typography `1976 → 2026`
  parallaxes behind the content.
- Heading holds while the two paragraphs reveal line-by-line on scrub.
- Reduced motion: standard stacked layout, simple fades, no pin.

### 4.7 Exhibitor `#exhibitor` — (motion only)

- Heading line reveal; stat tiles stagger in (scale 0.96→1 + fade); CTA subtle.

### 4.8 Sponsor `#sponsors` — (motion only)

- Heading reveal; tier cards stagger with slight tilt-in (rotateX 4°→0).
- Radial gold glow gets a slow opacity/scale ambient loop (paused on reduced).

### 4.9 News — (motion only)

- Cards stagger up on enter; in-card image gets a small scrubbed parallax;
  existing hover-scale retained.

### 4.10 Footer — (motion only)

- Columns stagger-reveal on enter.

### 4.11 Icons

- Replace emoji (InfoStrip, Exhibitor `🏢🌍📅🏛`, Sponsor checkmarks already SVG)
  with `lucide-react` equivalents for a consistent refined line aesthetic.
  Existing inline SVGs may remain or be swapped for Lucide for consistency.

---

## 5. Files

**Add deps:** `gsap`, `@gsap/react`, `lenis`, `lucide-react`.

**New files:**

- `src/lib/SmoothScroll.jsx`
- `src/components/Reveal.jsx`
- `src/components/ScrollProgress.jsx`
- `src/hooks/useReducedMotion.js`

**Modified:**

- `src/pages/LandingPage.jsx` — wrap in SmoothScroll + ScrollProgress;
  restructure Hero (video), ImageBanner (pin), About (parallax+counters),
  History (pinned narrative); wrap remaining sections in `<Reveal>`.
- `src/components/Navbar.jsx` — scrolled state.
- `src/components/CountdownTimer.jsx` — mount animation.
- `src/index.css` — reduced-motion rules, `will-change` utility, ensure no
  CSS `scroll-behavior:smooth` conflicts with Lenis.

**Assets:** `public/hero.mp4` supplied by user; until then fallback image path
`/This is baghdad.jpg` is used (already in `public/`).

---

## 6. Cross-Cutting Requirements

- **RTL:** Lenis vertical-only; all reveals use `y`; no `x` translations that
  would invert under `dir="rtl"`. Verified visually.
- **Performance:** transform/opacity only; `will-change` applied then cleared;
  `ScrollTrigger` with `invalidateOnRefresh`; video `preload="metadata"` +
  offscreen pause; one `ScrollTrigger.refresh()` after media/fonts.
- **Accessibility:** reduced-motion gate is mandatory and tested; video is
  decorative (muted, no captions needed) with an image fallback; focus order
  and keyboard nav unaffected (motion is presentational only).
- **No regressions:** `npm run lint` and `npm run build` clean; `/map` route
  untouched and still reachable from the footer.

---

## 7. Build Sequence

1. Install deps; `SmoothScroll` + ScrollTrigger sync + `useReducedMotion` gate.
2. `Reveal` primitive + `ScrollProgress` + Navbar scrolled state.
3. Hero: video element + fallback chain + load timeline + scroll-away.
4. ImageBanner: pinned + scrubbed restructure.
5. About: parallax + counters. History: pinned narrative restructure.
6. Remaining sections: reveals/stagger + Lucide icon swap.
7. Polish: pacing pass, reduced-motion QA, perf check, `lint` + `build`,
   visual verification against the page in a browser.

---

## 8. Risks / Open Items

- **Pinning + Lenis** can jump if `ScrollTrigger.refresh()` timing is wrong →
  mitigated by refreshing after fonts + media load and on resize.
- **Video weight** → user-supplied; spec mandates `preload="metadata"` and
  offscreen pause; image fallback guarantees a working hero pre-asset.
- **Reduced motion** must be genuinely tested, not assumed — explicit QA step 7.
