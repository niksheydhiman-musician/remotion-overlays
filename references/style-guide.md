# Motion-Graphic Style Guide (1080×1920 @ 30fps)

Keep notes, visual inspiration, and brand tokens here instead of committing raw `.mp4` or `.mov` files to the repository.

## Canvas & Delivery Specs

- **Resolution:** `1080 × 1920` (9:16 vertical)
- **Frame rate:** `30 fps`
- **Duration rule (repo-wide):** Every video composition **must** derive its total `durationInFrames` from its assigned voiceover audio file (measured via `ffprobe` in CI or `getAudioDurationInSeconds` locally) — **never** from a hardcoded frame cap. Always add a short tail pad so speech never clips mid-sentence:
  ```text
  durationInFrames = Math.ceil(durationSec * fps) + 20
  ```
- **Full composite (`mode: mp4`):** H.264 (`yuv420p`) `.mp4` for standalone animations or backgrounds
- **Transparent overlay (`mode: overlay`):** VP8 (`yuva420p`) `.webm` with alpha channel for layering over Android phone footage in CapCut, VN, DaVinci Resolve, or Premiere Rush/Pro
- **Export destination:** GitHub Actions artifact (7-day retention) + optional Google Drive Export folder (`1Av4hum2R8elR1Zf2YPdeAz7YHiHEphqx`)

## Mobile-Safe Zones (Shorts / Reels / TikTok)

Avoid placing captions, lower-thirds, or key badges inside platform UI overlays:

| Edge | Safe Margin | Reason |
| --- | --- | --- |
| Top | `180 px` | Status bar, camera punch-hole, search / back buttons |
| Bottom | `340 px` | Caption text, audio ticker, progress bar, profile row |
| Right | `140 px` | Like / comment / share / remix button stack |
| Left | `64 px` | Screen edge padding and rounded corner clearance |

Use `SAFE_ZONES` from `src/components/safeZones.ts` or wrap content in `<SafeArea>` so elements stay readable on every device.

## Motion Language

- **No stiff linear slides:** Drive entrances, exits, and emphasis beats with `spring()` or eased `interpolate()` (`Easing.bezier(0.22, 1, 0.36, 1)`).
- **Recommended spring presets** (in `src/components/motion.ts`):
  - `snappy`: crisp pop-in for badges, pills, and kinetic words
  - `smooth`: balanced slide/settle for lower-thirds and callouts
  - `bouncy`: playful overshoot for attention-grabbing icons or 3D badges
- **Stagger:** Offset sequential caption words or list items by `3–5` frames (`100–167 ms` at 30fps).
- **Hold & Exit:** Keep callouts readable for at least `1.2–2.0 s` before smoothly animating out over `10–14` frames.

## Color & Typography Notes

Fill in your channel-specific tokens as your style evolves:

- **Primary Accent:** `#38BDF8` (electric sky) — swap to match your brand
- **Secondary Accent:** `#FACC15` (highlight yellow for active caption keywords)
- **Surface Dark:** `rgba(12, 16, 26, 0.84)` with subtle `1px solid rgba(255, 255, 255, 0.14)` border
- **Text Primary:** `#F8FAFC`
- **Text Muted:** `#CBD5E1`
- **Font:** `Inter` / `Space Grotesk` via `@remotion/google-fonts`

## Reference Notes Log

Track shots, pacing benchmarks, or creator references here:

- **Hook pacing:** Visual movement within the first `6–10` frames; first kinetic emphasis by frame `15`.
- **Callout arrows:** Draw path progressively with `@remotion/paths` (`evolvePath`) and settle the arrowhead smoothly.
- **3D badges:** Keep subtle (gentle Y-axis sway, clean studio lighting, no heavy shaders) so renders stay fast on CPU-only GitHub Actions runners.
