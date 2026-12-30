# Remotion Overlays (1080×1920 @ 30fps)

Lightweight Remotion setup for rendering vertical motion-graphic overlays and animations via GitHub Actions so you can layer them directly over Android phone footage in your mobile editor.

## Compositions

| Composition ID | Duration | Background | Description |
| --- | --- | --- | --- |
| `ResearchNepaya` | `Math.ceil(dur * 30) + 20` (`ffprobe`) | Luminous Ivory | Bright, balanced luminous-editorial explainer synced to `public/audio/researchnepaya.mp3` (2302f incl. +20f tail hold): Hook, Story, Flip Pivot, Northeastern 17,260 study, Consumer Reports 2,230 radial hub, dual-phone Wi-Fi diagram, 3 exact settings paths, & Share CTA |
| `ClaudeScanningLaptops` | `Math.ceil(dur * 30) + 20` (`ffprobe`) | Opaque | 5-beat miniature 3D diorama synced to `public/audio/claudescanninglaptop.mp3` (1037f incl. +20f tail pad): `01 / THE CLAIM`, `02 / THE THREAD`, `03 / PROOF CHECK`, `04 / ACCESS SCOPE`, and `05 / YOUR TAKE` (`Comments mein batao`) |
| `OverlayShowcase` | 5s (150f) | Transparent | `Badge3D`, `CalloutArrow`, and `KineticCaptions` combined |
| `LowerThirdOverlay` | 4s (120f) | Transparent | Glassmorphic lower-third with Lucide icon & staggered spring reveal |
| `CalloutOverlay` | 3s (90f) | Transparent | Curved SVG callout arrow via `@remotion/paths` with pulse ring |
| `KineticCaptionsOverlay` | 4s (120f) | Transparent | Word-by-word animated captions inside Shorts/Reels safe margins |
| `FullCompositeDemo` | 6s (180f) | Opaque | Demo adopting the default editorial system (`EditorialCanvas`, `EditorialCornerMarks`, `ChapterHeader`, `ChapterProgressBar`, gentle crossfades, & Hinglish cues) |

## Rendering via GitHub Actions

1. Open **Actions → Render Video → Run workflow**.
2. Set:
   - `composition`: one of the IDs above (e.g. `ClaudeScanningLaptops`)
   - `output_name`: filename without extension (e.g. `claude-scanning-laptops`)
   - `mode`:
     - `mp4` → full H.264 `.mp4` composite
     - `overlay` → transparent `.webm` (`--codec=vp8 --pixel-format=yuva420p`)
   - `audio_file`: optional filename inside `public/audio/` (defaults to `claudescanninglaptop.mp3`; auto-detects if omitted)
3. Download the rendered clip from the workflow **Artifacts** (retained for 7 days).

### Google Drive Sync & Export

Add a repository secret named `GDRIVE_RCLONE_CONFIG` containing your `rclone.conf` contents (with a Google Drive remote). When set, the workflow automatically:
- Pulls `*.mp3` / `*.wav` voiceovers from **Audio** (`1NpZodivuDOa261MpW20qFeizioQtho8Y`) into `public/audio/`
- Pulls `*.mp4` / `*.mov` raw footage from **Raw** (`1PqSHSQBgbyS8kcOWOrTea_vL0UikzUm4`) into `public/video/`
- Uploads rendered outputs straight to **Export** (`1Av4hum2R8elR1Zf2YPdeAz7YHiHEphqx`)

Even without `GDRIVE_RCLONE_CONFIG`, the workflow runs cleanly using `public/audio/claudescanninglaptop.mp3` and computes `durationInFrames = Math.ceil(durationSec * 30) + 20` via `ffprobe`.

## Reusable Components (`src/components/`)

- `tokens.ts` — Shared `STYLE_TOKENS` and Google fonts (`Space Grotesk` / `Inter`) mirrored from `references/style-guide.md`.
- `EditorialFrame.tsx` — Default `EditorialCanvas` (dark parallax grid), `EditorialCornerMarks`, `ChapterHeader` (numbered step pill + title), and persistent `ChapterProgressBar` inside `SafeArea`.
- `subtitles.ts` — Hinglish-first `SubtitleCue` schema (`hinglishCues` default; optional legacy `devanagariCues` fallback) supporting `startSec`/`endSec` timestamps or `weight`-based pacing.
- `safeZones.ts` / `SafeArea.tsx` — Mobile-safe margins clear of YouTube Shorts / Instagram Reels UI.
- `motion.ts` — Spring presets (`gentle` default, `smooth`, `snappy`, `bouncy`), easing curves, and `getEnterExit`.
- `KineticCaptions.tsx` — Hinglish-first subtitle bar with clean Latin typography, constant padding, and clearance above `ChapterProgressBar`.
- `LowerThird.tsx` — Clean glassmorphic lower-third with icon slot and accent bar.
- `CalloutArrow.tsx` — Progressive SVG arrow (`@remotion/paths`) with flexible `labelPlacement` anchor.
- `Badge3D.tsx` — Transparent-background frame-deterministic 3D badge wrapper (`@remotion/three`) with wrapper-only fade/scale exits.
- `SceneTransition.tsx` — `TransitionSeries`, gentle `physicsFade()` crossfade defaults, `SoftScene`, and optional `MotionBlurScene`.

## Repo Hygiene

- Keep notes and style inspiration in `references/style-guide.md`.
- Raw `.mp4`, `.mov`, and rendered `out/` files are excluded via `.gitignore`.
