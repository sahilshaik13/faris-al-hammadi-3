# Al-Qudwah | القدوة — Variant 3 PRD

## Original Problem Statement
Build a frontend prototype of "Al-Qudwah — Variant 3" (Faris Hammadi) — a highly cinematic, full-screen scroll experience called "The Reel" with 10 distinct scenes. Static bilingual display (Arabic accents + English primary). Hybrid scroll: simple scenes use scroll-snap feel; complex scenes pin via GSAP for longer in-section storytelling. Real images deferred — elegant gradient placeholders are used, labelled per PRD.

## User Choices (locked-in)
- **Scroll engine:** CSS scroll-feel + GSAP ScrollTrigger pinning hybrid (no CSS scroll-snap on root — conflicts with Lenis)
- **Lenis smooth scroll:** Enabled globally (silky inertial)
- **Animation stack:** GSAP, ScrollTrigger, Lenis (`@studio-freight/lenis`), Framer Motion, Splitting.js
- **Bilingual:** Static — Arabic as stylistic accent/header, English as primary
- **Images:** Placeholders only (gradient + scene-tagged labels)

## Architecture
```
/app/frontend/src/
├── pages/
│   └── AlQudwahReel.jsx        ← orchestrator: Lenis init, GSAP bridge, IntersectionObserver, scrollToScene
├── scenes/
│   ├── Scene1Hero.jsx          ← 3D coverflow carousel, auto-rotate
│   ├── Scene2Duality.jsx       ← split panels with useInView fix
│   ├── Scene3Words.jsx         ← 320vh pinned, words appear on scroll
│   ├── Scene4Programs.jsx      ← 500vh pinned, horizontal film strip
│   ├── Scene5Man.jsx           ← portrait + floating data cards
│   ├── Scene6Method.jsx        ← 4-step vertical timeline
│   ├── Scene7Camp.jsx          ← multi-layer parallax + value cards
│   ├── Scene8Voices.jsx        ← testimonial carousel auto-rotate
│   ├── Scene9Door.jsx          ← glowing arched door SVG + final CTA
│   └── Scene10Footer.jsx       ← manifesto + link grid + brand mark
├── components/
│   ├── Navigation.jsx          ← fixed top nav with smooth-scroll links
│   ├── SceneIndicator.jsx      ← right-side dot pager
│   └── Placeholder.jsx         ← elegant gradient image placeholder
├── hooks/
│   └── useReelScene.js         ← (deprecated; logic now in AlQudwahReel.jsx)
├── lib/
│   └── data.js                 ← programs, methodSteps, campCards, testimonials, sceneList
├── index.css                   ← design tokens, .scene/.scene-tall, Lenis classes
└── App.js                      ← BrowserRouter → /  → AlQudwahReel
```

## Implemented (Feb 7, 2026)
- ✅ Design system: HSL tokens, Power Green primary, Sage, Gold, Arabic font
- ✅ Tailwind theme + custom CSS for placeholders, glass-cards, gradient seam
- ✅ Lenis smooth scroll wired into GSAP ticker (no CSS scroll-snap)
- ✅ All 10 scenes built with PRD-conformant copy & motion
- ✅ Active scene tracking via center-line IntersectionObserver (handles 500vh tall scenes)
- ✅ Programmatic navigation via `lenis.scrollTo`
- ✅ Mobile responsive (hamburger menu, mobile-first layouts)
- ✅ data-testids on all interactive elements
- ✅ Tested 100% frontend success rate (iteration_1.json)

## Bugs Fixed (this run)
- **Scene 2 panels not animating in** — `whileInView` fails when initial transform is `x: -100%` (element off-screen → intersectionRatio 0). Fixed by switching to `useInView` on a non-transformed `sectionRef`.
- **Active scene indicator stuck on Scene 1** — IntersectionObserver only got changed entries, missed most-visible logic. Fixed using `rootMargin: '-50% 0px -50% 0px'` so a scene activates when it crosses viewport center.

## Backlog (future)
- P1: Replace gradient placeholders with real photography once delivered (`Placeholder` labels are PRD-named e.g. `Image 14 — Thobe portrait`).
- P2: Splitting.js text-reveal on hero & door headlines.
- P2: Optional ambient audio toggle (cinematic feel).
- P3: Light/dark theme toggle (currently dark-only by design).
- P3: Real CMS-driven testimonials.
- P3: Booking flow integration on "Book Consultation" CTA (currently scrolls to door scene).

## Tech Stack
- React 19 + react-router-dom + CRA
- Tailwind CSS + tailwindcss-animate
- shadcn/ui (Button, Toaster, etc.)
- `@studio-freight/lenis` ^1.0.42
- `gsap` ^3.15.0 (ScrollTrigger registered)
- `framer-motion` ^12.38.0
- `splitting` ^1.1.0 (installed, not yet used)
- `lucide-react` for icons

## URLs
- Preview: https://transition-hub-26.preview.emergentagent.com
- Backend: not used (frontend-only marketing prototype)
