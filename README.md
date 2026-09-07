# IEDAR — إيدار

Arabic-first (RTL) landing page for IEDAR, a Riyadh real-estate developer.
Next.js 16 · React 19 · Tailwind v4 · Framer Motion.

```bash
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## The design system

Everything lives in `app/globals.css`. It is a **warm-limestone monochrome**:
flat surfaces, hairline rules, near-square corners, no shadows and no gradients
on UI. Depth comes only from alternating light and dark rooms with hard cuts
between them.

| Layer | What it holds |
| --- | --- |
| `:root` | Raw tokens — surfaces, foreground, hairlines, brass accent, rhythm, easing |
| `@theme inline` | The same tokens exposed as Tailwind utilities (`bg-ink`, `text-fg-muted`, `border-rule`) |
| `@layer base` | Reset, body type, scrollbar |
| `@layer components` | `.t-*` type scale, `.shell`, `.section`, `.btn*`, `.frame*`, `.link-wipe`, `.grid-lines` |

Component classes sit in the `components` layer on purpose, so any Tailwind
utility overrides them without `!important`.

### Type

- **Reem Kufi** — display and headings (`.t-display`, `.t-h1`–`.t-h3`)
- **IBM Plex Sans Arabic** — body, UI, and section indices (`.t-index`)
- **Instrument Serif** — display figures only (`.t-numeral`): stat counters,
  the 2030 horizon mark, the footer wordmark

Two RTL rules the system enforces:

- **Never letter-space Arabic.** Tracking severs the joins between letters, so
  it is confined to Latin runs via `.track-wide`.
- `dir="ltr"` belongs on the innermost span that holds Latin digits, never on a
  block — on a block it flips the text alignment away from the reading edge.

### Motion

`lib/motion.ts` holds the single easing curve and the shared variants; every
animation on the site uses them. `MotionProvider` sets `reducedMotion="user"`,
so the whole site falls back to opacity-only when the OS asks for it.

Where a component has to branch its *markup* on the motion preference (the
scroll-linked transforms, the count-up, the intro curtain), read it from
`usePrefersReducedMotion` in `lib/client.ts` — not framer-motion's own hook.
That hook is null on the server but resolves synchronously on the client, so
branching on it directly throws away the SSR tree at hydration. Same reason
`Curtain` gates on `useHydrated`: an opaque overlay in the static HTML would
leave a blank ink page for anyone whose JavaScript never runs.

Primitives in `components/motion/`:

| | |
| --- | --- |
| `Reveal` | fade-and-rise on first entry into view |
| `MaskText` | word-by-word rise from behind a mask |
| `Parallax` | media drifting against the scroll, overscanned so no gap shows |
| `Counter` | count-up on first view |

## Structure

```
app/            layout (fonts, metadata) · page (section order) · globals.css
components/
  sections/     one file per band of the page, in scroll order
  motion/       the four motion primitives + MotionProvider
  ui/           Logo, SectionLabel, GridLines
lib/
  content.ts    all copy, nav, pillars, contact — the single source of truth
  motion.ts     easing, durations, shared variants
  client.ts     hydration-safe useHydrated / usePrefersReducedMotion
  utils.ts      cn()
```

Copy is never hardcoded in a section; edit `lib/content.ts`.

## Assets

In use: `black1`–`black5`, `build6`, `hero.png`, `Pic1.jpg`.

**Every source is 1024px wide**, which is the constraint the layout is built
around: no image is ever given a box much wider than that. It's why the band
between رسالتنا and رؤيتنا is a two-plate diptych rather than one edge-to-edge
photograph — full-bleed at 1920px would be a ~1.9x upscale and goes visibly
soft. If you get higher-resolution originals, that band can go back to a single
plate. Large plates render at `quality={90}`; the default 75 stacks compression
artefacts on top of the upscale.

Avoid `build1`, `build2`, `build4` and `build5` — they are AI-generated and
carry garbled signage ("VISION 2020", malformed Arabic on the billboards).
The remaining files under `public/images` and `public/icons` (including the
1.3 MB `Abyss-Logo.svg`, now replaced by the vector `components/ui/Logo.tsx`)
are unreferenced and can be removed once you have confirmed you don't need them.
