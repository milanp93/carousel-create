# carousel-create — Session Notes & Approach

**Last updated:** 2026-04-24
**Status:** Working end-to-end. One sample carousel rendered (`mvp-app-development-for-startups`) matching reference style.

## What this app is

CLI app that turns a BezimenIT blog URL into:
1. A 10-slide Instagram carousel (PNGs) in the locked brand template.
2. Five platform-specific captions (IG / FB / LinkedIn / TikTok / YouTube) in `captions.md`.

One command: `npm run carousel <blog-url>`.

## Tech stack

| Concern | Choice |
|---|---|
| Runtime | Node 20 + TypeScript (ESM, `tsx` for execution) |
| Rendering | Remotion 4 — programmatic `renderStill` per slide (MP4 via `renderMedia` for `showcase`) |
| LLM | Anthropic SDK · **Claude Opus 4.7** (`claude-opus-4-7`) with prompt caching on system |
| Blog fetch | `@mozilla/readability` + `jsdom` |
| Validation | Zod — validates LLM JSON output before render |
| CLI | `commander` + `dotenv` |
| Fonts | `@remotion/google-fonts` — Bebas Neue (display), Montserrat (ui heading), Open Sans (body) |

No Next.js / web UI. CLI only. Remotion Studio (`npx remotion studio`) gives live preview.

## Pipeline

```
cli.ts  →  pipeline.ts  →  fetchBlog  →  draftCarousel (Claude + Zod)
                                      →  [review gate y/N]
                                      →  scripts/render-carousel.mjs  →  PNGs
                                      →  draftCaptions  →  captions.md
```

## File layout

```
src/
  cli.ts                  entrypoint
  pipeline.ts             orchestrator + review gate
  fetchBlog.ts            URL → clean text (Readability)
  draftCarousel.ts        Claude → carousel JSON (brand-locked)
  draftCaptions.ts        Claude → 5 platform captions
  anthropic.ts            SDK wrapper + prompt caching
  schema.ts               Zod schemas (single source of truth)
  prompts/
    carousel.system.md    brand voice + template rules + hook rules
    captions.system.md    per-platform style guide

remotion/
  Root.tsx                registerRoot + compositions
  Frame.tsx               black bg + lavender quote corners + logo bottom
  Stanza.tsx              uppercase multi-line text with ** / __ markers
  SlideRouter.tsx         type → component
  theme.ts                BRAND palette + font stacks + canvas dims
  fonts.ts                loadFont calls (Bebas Neue + Montserrat + Open Sans)
  slides/
    Cover.tsx Content.tsx Checklist.tsx Stat.tsx Quote.tsx Cta.tsx Showcase.tsx

scripts/
  render-carousel.mjs     bundle + renderStill per slide

public/logo.svg           Remotion staticFile asset
carousels/                drafted JSON
carousel-output/          rendered PNGs + captions.md  (gitignored)
```

## The visual template (locked)

Every slide uses the same frame — cohesive brand recognition:

- **Canvas:** 1080×1350 (Instagram vertical)
- **Background:** pure black `#000`
- **Lavender `"` glyphs** (`#B08BDF`) top-left + mirrored bottom-right
- **White horizontal rails** extending from each quote glyph
- **Content:** 3–6 centered UPPERCASE lines in **Bebas Neue**
- **Exactly ONE** `**phrase**` per slide → rendered in a **lime block** (`#CADD57`) with black text
- **Exactly ONE** `__phrase__` per slide → rendered in **lime-colored text**
- **Logo + "BezimeniIT" wordmark** bottom-center (`public/logo.svg`, auto-inverted on dark bg)
- Small subtle slide counter `01 / 10` top-right

Reference images in repo root (`1.png`–`7.png`) are the ground truth for this style.

### Brand lock (in code, not just prompt)

Brand identity is NOT trusted to the LLM. Even if Claude returns something else, the app overrides:

- `src/draftCarousel.ts` → forces `brandColor = "#CADD57"` and `backgroundStyle = "dark"` post-parse.
- `scripts/render-carousel.mjs` → same guard so stale JSON files still render correctly.
- Reasoning: blue `#3B82F6` snuck into the first generated JSON because the prompt default wasn't caught in code — never again.

### Markup conventions

In any slide copy field:
- `**highlight**` → ONE lime block per slide (the most important word)
- `__lime__` → ONE lime-colored phrase per slide (usually the emotional punchline)
- `\n` → line break; each chunk becomes its own centered line
- Don't type in caps — template upcases automatically

## Carousel writing rules (in `carousel.system.md`)

### Narrative arc (required)
Hook → Problem → **Cost** → Shift → System → Proof → CTA. **Cost slide is mandatory** — agitates what happens to a founder who doesn't fix the problem.

### Hook (slide 1) — must trigger one of:
- **Loss** — "You already lost $X and you don't know it yet."
- **Shame / contrarian** — "If your MVP has a settings page, you already lost."
- **Disbelief** — "Most MVPs die before a single line of code is written."
- **Named enemy** — "Your agency just said yes to every feature. That's how you disappear."

No motivational-poster lines. Be specific, concrete, a little raw.

### Writing rules
- Each slide: 3–6 short lines, each ≤6 words (hard max 9).
- One idea per slide.
- Exactly one `**highlight**` + one `__lime__` per slide.
- UPPERCASE is implicit (template upcases).

### Content mix
~70% teach (frameworks, do/don't, stats) / ~30% sell (pain → cost → solution). Interleaved. Same visual frame.

### CTA strategy
Default to soft **comment-keyword lead magnet**, not cold DM:
- ✓ `"Comment **MVP**\nfor the free\n__8-week playbook__"`
- ✗ `"DM us **MVP**"` — too much ask for a cold viewer

## Brand (from bezimeniit.com)

| Role | Hex |
|---|---|
| Primary accent (lime) | `#CADD57` |
| Secondary accent (lavender) | `#B08BDF` |
| Dark (canvas) | `#000000` / `#0B0B0D` |
| Light canvas (not used in current template) | `#FEFEFA` |

Fonts: Bebas Neue (display), Montserrat 700/800 (ui), Open Sans 400/600 (body).
Handle: **@bezimeniit** (not `@bezimenit`).
Tagline: "Inspired by dreams. Shaped by experience. Delivered in apps."

## Done so far (2026-04-22 → 2026-04-24)

- Scaffolded full app (package.json, tsconfig, Remotion setup, CLI, pipeline).
- Built all 7 slide components + SlideRouter + Root compositions.
- Added blog fetch + Claude drafting + Zod validation + review gate.
- Built captions pipeline for 5 platforms.
- Generated first real carousel from `mvp-app-development-for-startups.json`.
- **v1 visual** (generic light + blue) → discarded.
- **v2 visual** (lime accent, light bg, Montserrat, radial glows + dot grid) → closer but off-brand.
- **v3 visual = current** — rebuilt to match reference 1.png–7.png exactly: black canvas, lavender quote corners, Bebas Neue all-caps, `**highlight**` + `__lime__` markup. Dead-on to reference.
- Hard-locked brand color + background style in code (not trust in prompt).
- Fixed handle to `@bezimeniit` everywhere.
- Applied content improvements to the MVP carousel: stronger hook, added Cost slide, softened CTA to lead-magnet.

## Open / next

- Everything is **uncommitted**. Ready for `git init && git add . && git commit -m "feat: initial carousel-create app"`.
- Untested end-to-end with a live blog URL — pipeline smoke-tested only on an already-generated JSON. Run once with a real URL to verify Readability extraction works on the BezimenIT blog structure.
- Consider: auto-posting integration, Showcase video slide type (scaffolded but unused), warm-audience DM-direct CTA variant.

## Reminder

Commit before the next session: `git init && git add . && git commit -m "feat: MVP carousel generator with locked BezimeniIT visual template"`.
