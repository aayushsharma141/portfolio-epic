

# Google Labs + Premium Agency UX Overhaul

## Vision

Transform the Experience Lab and site-wide UX to match the theatrical, immersive quality of Google Labs, Antigravity, Pomelli, iMeshh, Diamante, Highflyers, and Verkos. The core philosophy: **cinematic pacing, oversized typography, atmospheric depth, and scroll-driven storytelling**.

---

## Phase 1: Cinematic Intro Sequence

### Modify: `src/components/experience-lab/ExperienceLabIntro.tsx`

Inspired by Antigravity's typewriter + Diamante's bold uppercase + Highflyers' atmospheric orb:

- **Title**: Ultra-bold uppercase `text-5xl md:text-7xl lg:text-8xl font-black tracking-[0.15em]`
- "EXPERIENCE" renders in white, "LAB" uses an animated purple-to-cyan gradient fill
- **Character-by-character stagger** using Framer Motion variants (each letter fades in with 40ms delay)
- **Pill badge** above title: "Digital Garden v2.0" (Verkos-style small rounded pill in white/10 bg)
- **Subtitle word-by-word reveal** instead of block fade-in (each word animates in sequence with 80ms delay)
- **Pulsing atmospheric orb** behind the title: a large (300px) blurred radial gradient circle that slowly pulses scale and opacity
- **Scroll invitation**: thin horizontal line draws across (width animates from 0 to 60px) above the chevron, with "Explore" text replacing "Scroll to explore"
- Extend intro void phase to 4 seconds for more dramatic impact

---

## Phase 2: Sectioned Bento Grid with Scroll Reveals

### Modify: `src/components/experience-lab/BentoGrid.tsx`

Replace flat grid with a Verkos-style sectioned layout:

- Accept structured section data instead of flat children
- Each section group has:
  - A small monospace uppercase label: "01 / STRATEGIC FRAMEWORK", "02 / VOCABULARY", etc.
  - A thin gradient divider line (1px, purple-to-cyan gradient, 60% width)
  - Independent `useInView` scroll trigger
  - Children stagger in with 100ms delays within each section
- 5 sections total: Strategic Framework, Vocabulary, Execution Model, Ecosystem, Performance

### Modify: `src/pages/ExperienceLab.tsx`

- Restructure BentoGrid usage to pass section metadata
- Each section wrapper component handles its own group of tiles
- Content structure remains the same, just organized into labeled groups

---

## Phase 3: Enhanced Card Hover System

### Modify: `src/index.css`

Add premium hover effects inspired by iMeshh and Diamante:

- `.exp-glass-card` enhanced hover:
  - `translateY(-4px)` lift
  - Expanded shadow: `0 20px 60px -15px rgba(124, 58, 237, 0.3)`
  - Border transitions from `white/10` to `white/20` over 300ms
  - Subtle `scale(1.01)` for depth
- New `.exp-card-shine` class: diagonal light sweep that moves left-to-right on hover using a CSS `::after` pseudo-element with `background: linear-gradient(115deg, transparent 40%, white/8 50%, transparent 60%)` animated via `background-position`

---

## Phase 4: Floating Atmospheric Elements

### Modify: `src/components/experience-lab/GradientMeshBackground.tsx`

Add Highflyers/Pomelli-style floating decorative elements:

- 4 small floating glass orbs (40-80px diameter):
  - `bg-white/5 backdrop-blur-sm border border-white/10 rounded-full`
  - Each contains abstract content (just subtle inner gradient, no text)
  - Very slow drift animations (40-80 second cycles, different speeds)
  - Low opacity (10-20%)
- 1 larger atmospheric orb (~120px) with inner purple gradient glow
- Faint horizontal gradient band across viewport center for atmospheric depth layer

---

## Phase 5: Cinematic CTA Section

### Modify: `src/pages/ExperienceLab.tsx` (CTA section, lines 151-164)

Replace simple flex row with a full-width cinematic CTA inspired by Diamante/Highflyers:

- Full-width section with `py-32` vertical padding
- Large centered serif italic headline: "Ready to Architect Your Digital Empire?"
- Smaller subtitle: "From strategy to execution -- let's build something extraordinary."
- Both headlines use scroll-triggered `useInView` fade-up reveal
- Two PremiumCTA buttons centered with generous gap
- Subtle localized gradient mesh behind the text section (not the main background)

---

## Phase 6: Navigation Dots (Experience Lab Only)

### Create: `src/components/experience-lab/SectionDots.tsx`

Verkos-style fixed vertical section indicator:

- Fixed position on right edge of viewport (`right-6, top-1/2, -translate-y-1/2`)
- One small dot per section (5 dots for 5 sections from Phase 2)
- Active section dot is larger (8px vs 4px) and glows cyan
- Inactive dots are white/30
- Click a dot to smooth-scroll to that section using `scrollIntoView`
- Only visible on desktop (`hidden md:flex`)
- Appears after intro sequence completes (fade-in after 6s)
- Uses Intersection Observer to track active section

---

## Phase 7: Oversized Typography + Gradient Text

### Modify: `src/components/experience-lab/ManifestoTile.tsx`

Diamante-style dramatic typography:

- Increase heading to `xl:text-[64px] 2xl:text-[72px]` with tighter `leading-[1.05]`
- Add subtle animated gradient shimmer on the colored text spans:
  - Each colored span gets `background-size: 200% auto` with a slow `background-position` animation
  - Creates a gentle, living color shift effect
- Increase vertical padding: `lg:p-20`

---

## Phase 8: Site-Wide Page Transitions

### Modify: `src/components/layout/Layout.tsx`

Smooth page transitions inspired by Highflyers:

- Wrap `children` in a `motion.div` keyed to `location.pathname`
- Page enter: `opacity: 0, y: 20` to `opacity: 1, y: 0` over 400ms
- Page exit: `opacity: 1, y: 0` to `opacity: 0, y: -10` over 300ms
- Use existing `AnimatePresence` with `mode="wait"`
- Light, fast transitions -- not heavy curtain effects

---

## Files Summary

### New Files (1):

| File | Purpose |
|------|---------|
| `src/components/experience-lab/SectionDots.tsx` | Verkos-style fixed vertical navigation dots |

### Modified Files (7):

| File | Changes |
|------|---------|
| `src/components/experience-lab/ExperienceLabIntro.tsx` | Character stagger, gradient title, pill badge, atmospheric orb, line animation |
| `src/components/experience-lab/BentoGrid.tsx` | Sectioned layout with labels, scroll-triggered group reveals, gradient dividers |
| `src/pages/ExperienceLab.tsx` | Section structure, cinematic CTA, SectionDots integration |
| `src/components/experience-lab/GradientMeshBackground.tsx` | Floating glass orbs, atmospheric gradient band |
| `src/components/experience-lab/ManifestoTile.tsx` | Oversized typography (64-72px), gradient text shimmer |
| `src/components/layout/Layout.tsx` | AnimatePresence page transitions |
| `src/index.css` | Enhanced card hover lift/shadow, diagonal shine sweep utility |

---

## Design Reference Map

| Pattern | Source |
|---------|--------|
| Character-by-character title stagger | Antigravity |
| Ultra-bold uppercase gradient title | Diamante |
| Floating atmospheric glass orbs | Highflyers, Pomelli |
| Pill badge above headline | Verkos |
| Side-docked navigation dots | Verkos |
| Numbered section labels with dividers | Verkos, Google Labs |
| Diagonal card shine on hover | iMeshh |
| Card lift + purple glow shadow | iMeshh, Diamante |
| Cinematic full-width CTA section | Diamante, Highflyers |
| Smooth page transitions | Highflyers |

---

## What Stays the Same

- All existing tile components (FlipCards, ROI, Terminal, etc.) keep their logic
- Dark "Cyber-Luxury" color palette preserved
- FluidCursor and WebGL effects unchanged
- MaturityLabel and ExpandableCard systems intact
- Other pages (Home, Portfolio, Resume, About) only get the subtle page transition from Phase 8

---

## Technical Note: Remotion PDF

The uploaded Remotion Setup Guide is for programmatic video rendering. This is not applicable to the current UI overhaul but could be explored later for generating animated portfolio showcase videos.

