# Remotion Overlays (1080×1920 @ 30fps)

Lightweight Remotion setup for rendering vertical motion-graphic overlays and animations via GitHub Actions so you can layer them directly over Android phone footage in your mobile editor.

## Compositions

| Composition ID | Duration | Background | Description |
| --- | --- | --- | --- |
| `OverlayShowcase` | 5s (150f) | Transparent | `Badge3D`, `CalloutArrow`, and `KineticCaptions` combined |
| `LowerThirdOverlay` | 4s (120f) | Transparent | Glassmorphic lower-third with Lucide icon & staggered spring reveal |
| `CalloutOverlay` | 3s (90f) | Transparent | Curved SVG callout arrow via `@remotion/paths` with pulse ring |
| `KineticCaptionsOverlay` | 4s (120f) | Transparent | Word-by-word animated captions inside Shorts/Reels safe margins |
| `FullCompositeDemo` | 6s (180f) | Opaque | Multi-scene demo with `TransitionSeries`, spring slide, & motion blur |

## Rendering via GitHub Actions

1. Open **Actions → Render Video → Run workflow**.
2. Set:
   - `composition`: one of the IDs above (e.g. `OverlayShowcase`)
   - `output_name`: filename without extension (e.g. `intro-overlay`)
   - `mode`:
     - `overlay` → transparent `.webm` (`--codec=vp8 --pixel-format=yuva420p`)
     - `mp4` → full H.264 `.mp4` composite
3. Download the rendered clip from the workflow **Artifacts** (retained for 7 days).

### Optional Google Drive Export

Add a repository secret named `GDRIVE_RCLONE_CONFIG` containing your `rclone.conf` contents (with a Google Drive remote). When set, rendered files are automatically uploaded to the Export folder (`1Av4hum2R8elR1Zf2YPdeAz7YHiHEphqx`). When unset, the step is skipped cleanly.

## Reusable Components (`src/components/`)

- `safeZones.ts` / `SafeArea.tsx` — Mobile-safe margins clear of YouTube Shorts / Instagram Reels UI.
- `motion.ts` — Spring presets (`snappy`, `smooth`, `bouncy`, `gentle`), easing curves, and `getEnterExit`.
- `KineticCaptions.tsx` — Animated word-by-word captions with active keyword highlight.
- `LowerThird.tsx` — Clean glassmorphic lower-third with icon slot and accent bar.
- `CalloutArrow.tsx` — Progressive SVG arrow (`@remotion/paths`) with pulse ring & label pill.
- `Badge3D.tsx` — Transparent-background frame-deterministic 3D badge wrapper (`@remotion/three`).
- `SceneTransition.tsx` — `TransitionSeries` + spring timing + optional `MotionBlurScene`.

## Repo Hygiene

- Keep notes and style inspiration in `references/style-guide.md`.
- Raw `.mp4`, `.mov`, and rendered `out/` files are excluded via `.gitignore`.
