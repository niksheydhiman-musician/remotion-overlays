# Motion-Graphic Style Guide (1080×1920 @ 30fps)

This file is the single source of truth for colors, typography, safe zones, motion defaults, subtitle formatting, and audio-driven durations across **every** composition in this repository.

## Canvas & Delivery Specs

- **Resolution:** `1080 × 1920` (9:16 vertical)
- **Frame rate:** `30 fps`
- **Duration rule (repo-wide):** Every video composition **must** derive its total `durationInFrames` from its assigned voiceover audio file (measured via `ffprobe` in CI or `getAudioDurationInSeconds` locally) — **never** from a hardcoded frame cap. Always add a short tail pad so speech never clips mid-sentence:
  ```text
  durationInFrames = Math.ceil(durationSec * fps) + 20
  ```
- **Full composite (`mode: mp4`):** H.264 (`yuv420p`) `.mp4` for standalone animations or full explainer videos
- **Transparent overlay (`mode: overlay`):** VP8 (`yuva420p`) `.webm` with alpha channel for layering over Android phone footage in CapCut, VN, DaVinci Resolve, or Premiere Rush/Pro
- **Export destination:** GitHub Actions artifact (7-day retention) + optional Google Drive Export folder (`1Av4hum2R8elR1Zf2YPdeAz7YHiHEphqx`)

## Default Visual System (All Video Compositions)

Every full video composition inherits the smooth editorial system from `src/components/`:

- **Canvas:** `EditorialCanvas` — dark grid background (`#070B14`) with subtle masked gridlines and frame-driven parallax radial glows.
- **Framing:** `EditorialCornerMarks` — subtle corner registration marks locked to `SAFE_ZONES`.
- **Headers:** `ChapterHeader` — numbered step/chapter pill (e.g. `01 / THE CLAIM`) paired with a spring-settled display title.
- **Progress indicator:** `ChapterProgressBar` — persistent bottom segmented chapter & progress bar rendered **outside** `TransitionSeries` inside `SafeArea` so it glides continuously without resetting on scene changes.
- **Transitions:** `TransitionSeries` + `physicsFade()` soft crossfades (`24f` overlap) using `SPRING_PRESETS.gentle`, wrapped in `SoftScene` (subtle opacity/scale ease — **no harsh horizontal wipes or stiff linear slides**).
- **3D stability:** Keep WebGL `<group scale={1}>` inside `Badge3D` and 3D diorama viewports; animate entrance/exit fade and gentle uniform scale strictly on the outer wrapper so geometry never flattens or squashes during scene exits.
- **Callouts:** Place `CalloutArrow` anchors cleanly in open gutters (e.g. `labelPlacement="below"`) with zero overlap against cards, row labels, captions, or the bottom progress bar.

## Mobile-Safe Zones (Shorts / Reels / TikTok)

Avoid placing captions, lower-thirds, corner marks, progress bars, or key badges inside platform UI overlays:

| Edge | Safe Margin | Reason |
| --- | --- | --- |
| Top | `180 px` | Status bar, camera punch-hole, search / back buttons |
| Bottom | `340 px` | Caption text, audio ticker, progress bar, profile row |
| Right | `140 px` | Like / comment / share / remix button stack |
| Left | `64 px` | Screen edge padding and rounded corner clearance |

Use `SAFE_ZONES` from `src/components/safeZones.ts` or wrap content in `<SafeArea>`.

Vertical stack inside `SafeArea` (`y = 180..1580`):
- **Header:** `y ≈ 212..392`
- **Main stage / visual card:** `y ≈ 414..870`
- **Info strip / legend:** `y ≈ 892..984`
- **Callout gutter:** `y ≈ 998..1165`
- **Hinglish subtitles (`KineticCaptions`):** `bottomOffset: 68` (`y ≈ 1372..1512`)
- **Bottom progress/chapter bar (`ChapterProgressBar`):** `bottomOffset: 8` (`y ≈ 1538..1572`)

## Subtitle Standard (Hinglish Default)

- **Default language:** **Hinglish** (Romanized Hindi + English) using clean Latin sans typography (`Inter`) with high contrast and subtle active-phrase highlighting.
- **Default prop schema:** `hinglishCues` (`SubtitleCue[]` with `text`, optional `startSec`/`endSec` or `weight`, and optional `accentWords`).
- **Legacy fallback:** `devanagariCues` may be supported as an **optional fallback only** when explicitly provided.
- **Clearance:** Keep active highlights jitter-free (constant horizontal padding) and clear of both `CalloutArrow` and `ChapterProgressBar`.

## Motion Language

- **Default preset:** `SPRING_PRESETS.gentle` (`{ damping: 30, stiffness: 90, mass: 1.0 }`) and smooth cubic easing (`EASING.outCubic`, `EASING.inOutCubic`).
- **Other presets** (`src/components/motion.ts`):
  - `smooth`: balanced settle for lower-thirds and secondary panels
  - `snappy`: crisp pop-in for compact badges or pills (overlays)
  - `bouncy`: playful overshoot (use sparingly on standalone overlays)
- **Crossfade overlap:** `24` frames (`0.8 s` at 30fps) between slow editorial chapters; `10` frames (`0.33 s`) between fast-cut micro-scenes.
- **Fast-cut retention pacing (default for short-form reels):**
  - Keep every `TransitionSeries.Sequence` to **~1.5–3.0 s** (with a clean end hold past the audio tail).
  - Never stack 3+ points on a single screen — give every signal, setting, and story beat its own dedicated micro-scene.
  - Pair every cut with bespoke motion: spring punch-ins, subtle **`1.03× → 1.08×` continuous camera drift**, custom Bezier path reveals, and micro-parallax (no static slideshows, no harsh wipes, no `Badge3D` squashing).
- **Audio tail pad:** Always leave `+20` frames after audio end so closing speech and fade-outs never clip.

## Color & Typography Tokens (`src/components/tokens.ts`)

### Dark Editorial (default `STYLE_TOKENS`)
- **Background:** `#070B14`
- **Surface Dark:** `rgba(12, 16, 26, 0.86)` with `1px solid rgba(255, 255, 255, 0.14)` border
- **Primary Accent:** `#38BDF8` (electric sky)
- **Secondary Accent:** `#FACC15` (highlight yellow for active caption keywords)
- **Neutral Accent:** `#94A3B8` (muted slate for factual / unverified states)
- **Emerald Accent:** `#34D399` (safe scope / permission boundary)
- **Text Primary:** `#F8FAFC`
- **Text Muted:** `#CBD5E1`

### Luminous-Editorial (`LUMINOUS_TOKENS` — bright, balanced, low-glare)
- **Background:** Soft warm-ivory gradient `#F4F2EC` → `#EAE6DC` with gentle ambient washes and faint drafting gridlines (no pitch-black void)
- **Card Surface:** `rgba(255, 255, 255, 0.90)` with `1px solid rgba(30, 36, 48, 0.09)` hairline and soft shadow `0 18px 44px rgba(30, 36, 48, 0.08)`
- **Dark Accent Card (selective hierarchy only):** `#1E2430` (soft muted slate)
- **Muted Teal:** `#1F8A8C`
- **Soft Indigo:** `#4F5D9E`
- **Warm Coral:** `#D96B52`
- **Warm Amber:** `#C88A2E`
- **Sage:** `#4A8B6F`
- **Text Primary:** `#1E2430` (soft charcoal — crisp without pure-black glare)
- **Text Muted:** `#525C6E`

### Typography
- **Display Font:** `Space Grotesk` via `@remotion/google-fonts`
- **Body / Subtitle Font:** `Inter` via `@remotion/google-fonts`

## Reference Notes Log

- **Hook pacing:** Visual movement within the first `6–10` frames; first numbered chapter visible immediately.
- **Callout arrows:** Draw path progressively with `@remotion/paths` (`evolvePath`) and settle the arrowhead smoothly.
- **3D dioramas & badges:** Keep studio lighting lightweight with no heavy shaders or external HDRIs so CPU-only GitHub Actions runners (`--gl=swangle`) stay fast and deterministic.
