<<<<<<< HEAD
# Arvo — Landing page

Next.js 15 (App Router) · Tailwind CSS v4 · Motion (framer-motion) · lucide-react.
Built from the Figma file **Arvo** (frame *Frame 3*) and its motion annotations.

## Run (Windows CMD)

```
npm install
npm run dev
```

Open http://localhost:3000. Production: `npm run build` then `npm start`.

## Structure

```
app/
  layout.tsx          fonts (fontsource, no network needed) + metadata
  providers.tsx       <MotionConfig reducedMotion="user">
  page.tsx            composes the sections in order
  globals.css         Tailwind v4 theme: fonts, float / flicker keyframes
lib/
  content.ts          ALL copy, prices, FAQ, invoices — edit text here
  motion.ts           motion tokens: ease, spring, durations, stagger, viewport
components/
  ui/                 Section (railed 1280 container), SectionHeader, SplitWords,
                      Button, ArvoMark, FeatureCard, icons
  hero/               HeroMockup (stage + parallax + dock), AppWindow, NotificationPopover
  illustrations/      iso.tsx (isometric SVG engine) + scenes.tsx (all 7 scenes + part animations)
  sections/           Navbar, Hero, Problem, Features, HowItWorks, Pricing, FAQ, Footer
```

## Motion map (Figma annotation → code)

| Annotation | Where |
|---|---|
| Global tokens | `lib/motion.ts` |
| Hero story: INV-0231 Due → Paid + PAID stamp (synced with notification) | `hero/AppWindow.tsx` (`paidAt`) |
| How it works driven by scroll on desktop (sticky), timer on mobile | `sections/HowItWorks.tsx` |
| Card spotlight + glowing border following the pointer | `ui/FeatureCard.tsx` |
| Navbar sticky / blur / collapse / mega menu | `sections/Navbar.tsx` |
| Hero word-by-word blur-in | `ui/SplitWords.tsx` (`blur`, `animate="show"`) |
| Mockup load + scroll parallax + dock magnify | `hero/HeroMockup.tsx` |
| Notification slide-down, count-up, push every 6s | `hero/NotificationPopover.tsx` |
| Section header pattern | `ui/SectionHeader.tsx` |
| Cursor → click → chip pop → strike → status | `ui/FeatureCard.tsx` |
| Bento micro-animations (arrow, bars, receipt print…) | `illustrations/scenes.tsx` → `sceneParts` |
| Stepper auto-advance 5s, progress, card swap | `sections/HowItWorks.tsx` |
| Billing toggle `layoutId`, rolling price | `sections/Pricing.tsx` |
| FAQ pill → bubble morph, typing indicator | `sections/FAQ.tsx` |
| Footer pattern spread, line draw | `sections/Footer.tsx` |

Reduced motion is respected globally (MotionConfig + CSS media query).

## Editing

- **Text / prices:** `lib/content.ts`
- **Timing:** `lib/motion.ts`
- **Illustrations:** each scene in `illustrations/scenes.tsx` is a few `k.box(...)` calls in
  isometric world units; wrap pieces in `k.group("name", …)` and add a variant in `sceneParts` to animate them.
=======
# Arvo
>>>>>>> b0554b350b1c6fd342254716fc204c653c8735b5
