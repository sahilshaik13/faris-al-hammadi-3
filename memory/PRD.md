# Al-Qudwah | القدوة — Variant 3 PRD

## Original Problem Statement
Build a frontend prototype of "Al-Qudwah — Variant 3" (Faris Hammadi) — a highly cinematic, full-screen scroll experience called "The Reel" with 10 distinct scenes. Static bilingual display (Arabic accents + English primary). Hybrid scroll: simple scenes use scroll-snap feel; complex scenes pin via GSAP for longer in-section storytelling.

## User Choices (locked-in)
- **Scroll engine:** GSAP ScrollTrigger pinning + Lenis smooth scroll (no CSS scroll-snap — conflicts with Lenis)
- **Lenis smooth scroll:** Enabled globally (silky inertial)
- **Animation stack:** GSAP, ScrollTrigger, Lenis (`@studio-freight/lenis`), Framer Motion, Splitting.js
- **Bilingual:** Static — Arabic as stylistic accent/header, English as primary
- **Images:** Real photographs supplied by user where matching; gradient placeholders for unmatched PRD slots

## Architecture
```
/app/frontend/src/
├── pages/AlQudwahReel.jsx        ← Lenis init, GSAP bridge, IntersectionObserver, scrollToScene
├── scenes/
│   ├── Scene1Hero.jsx            ← split-grid layout: brand left + 3D coverflow right (lg+); responsive font scaling
│   ├── Scene2Duality.jsx         ← split panels with useInView fix
│   ├── Scene3Words.jsx           ← 320vh pinned, words appear on scroll
│   ├── Scene4Programs.jsx        ← GSAP ScrollTrigger pin + horizontal track translation
│   ├── Scene5Man.jsx             ← portrait + responsive floating data cards
│   ├── Scene6Method.jsx          ← 4-step vertical timeline
│   ├── Scene7Camp.jsx            ← multi-layer parallax + value cards
│   ├── Scene8Voices.jsx          ← testimonial carousel
│   ├── Scene9Door.jsx            ← glowing arched door SVG + final CTA
│   └── Scene10Footer.jsx         ← manifesto + link grid + brand mark
├── components/
│   ├── Navigation.jsx            ← hamburger up to lg, full nav at lg+
│   ├── SceneIndicator.jsx        ← right-side dot pager
│   └── Placeholder.jsx           ← supports real photos via getImageForLabel(); gradient fallback
├── lib/
│   ├── data.js                   ← programs, methodSteps, campCards, testimonials, sceneList
│   └── images.js                 ← imageMap: PRD label → real photo URL or null
├── public/images/
│   ├── faris-thobe-portrait.png  ← Image 14 (Thobe portrait)
│   ├── quran-reading.png         ← Image 15 (Quran reading)
│   ├── deadlift.png              ← Image 9 (Deadlift)
│   └── kettlebell.png            ← Image 6/7 (Kettlebell / Barbell overhead)
└── index.css                     ← design tokens, .scene/.scene-tall, real-image .is-real, Lenis classes
```

## Implemented (Feb 7, 2026)
- ✅ Design system: HSL tokens, Power Green primary, Sage, Gold, Arabic font
- ✅ Lenis smooth scroll wired into GSAP ticker (no CSS scroll-snap)
- ✅ All 10 scenes built with PRD-conformant copy & motion
- ✅ Active scene tracking via center-line IntersectionObserver (handles pinned tall scenes)
- ✅ Programmatic navigation via `lenis.scrollTo`
- ✅ data-testids on all interactive elements
- ✅ Tested 100% functional pass (iteration_2.json)

## Major changes — this run
- ✅ **Responsive hero**: split-grid layout (brand left, carousel right on lg+); removed left-side dot-pager that was overlapping brand text; tightened H1 (caps lg:text-5xl, xl:text-6xl, 2xl:text-7xl)
- ✅ **Scene 4 horizontal pin rewrite**: switched from framer-motion 500vh useScroll to GSAP ScrollTrigger pin — eliminates the user's reported "blank space" issue. programs.bottom == man.top exactly (verified by testing agent).
- ✅ **Real images**: 4 photos (deadlift, kettlebell, thobe portrait, Quran reading) wired through `lib/images.js` mapping. Placeholder.jsx now supports real images with gradient fallback for unmatched labels.
- ✅ **Tablet header fix**: hamburger menu kept up to lg breakpoint (1024px) so 'Al-Qudwah' brand never wraps.
- ✅ **Door scene polish**: removed misleading Quran-reading photo background; cinematic gradient + arched SVG glow now carry the look.

## Backlog (future)
- P1: Supply real photos for outdoor/camping scenes (PRD Image 13) and open-doorway shot (Image 17). Mapping in `/lib/images.js` is ready.
- P2: Splitting.js text-reveal on hero & door headlines.
- P2: Image preloading: `loading='eager'` + `fetchpriority='high'` for the active hero card.
- P3: Hero card images use `<picture>` with WebP/AVIF for faster loads.
- P3: Wire "Book Consultation" CTA to a real booking flow.
- P3: Optional ambient audio toggle.

## Tech Stack
- React 19 + react-router-dom + CRA
- Tailwind CSS + tailwindcss-animate, shadcn/ui
- `@studio-freight/lenis` ^1.0.42, `gsap` ^3.15.0, `framer-motion` ^12.38.0, `splitting` ^1.1.0
- `lucide-react` for icons

## URLs
- Preview: https://transition-hub-26.preview.emergentagent.com
- Backend: not used (frontend-only marketing prototype)
