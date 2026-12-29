import type { CaptionWord } from './KineticCaptions';

/**
 * Standard cue object for Romanized Hindi/English (Hinglish) subtitles
 * or optional legacy Devanagari fallback cues.
 */
export interface SubtitleCue {
  /** Phrase or line text (default: Romanized Hinglish in Latin script). */
  text: string;
  /** Optional start timestamp in seconds (relative to parent beat/scene). */
  startSec?: number;
  /** Optional end timestamp in seconds (relative to parent beat/scene). */
  endSec?: number;
  /** Optional relative weight used to distribute timing when timestamps are omitted. */
  weight?: number;
  /** Words within this cue to highlight subtly in the accent color. */
  accentWords?: string[];
}

export interface SubtitleLanguageProps {
  /** Primary default: Hinglish (Romanized Hindi/English) subtitle cues. */
  hinglishCues?: SubtitleCue[];
  /** Optional legacy fallback only when Devanagari subtitles are explicitly supplied. */
  devanagariCues?: SubtitleCue[];
}

/**
 * Picks active subtitle cues with Hinglish as the default standard and
 * Devanagari strictly as an optional legacy fallback.
 */
export function selectSubtitleCues(
  hinglishCues?: SubtitleCue[],
  devanagariCues?: SubtitleCue[],
  fallbackText = '',
  fallbackAccentWords: string[] = [],
): SubtitleCue[] {
  if (hinglishCues && hinglishCues.length > 0) {
    return hinglishCues;
  }
  if (devanagariCues && devanagariCues.length > 0) {
    return devanagariCues;
  }
  const trimmed = fallbackText.trim();
  if (!trimmed) return [];
  return [{ text: trimmed, weight: 1, accentWords: fallbackAccentWords }];
}

/**
 * Converts Hinglish (or optional legacy Devanagari) cue objects into
 * frame-accurate word entries for `KineticCaptions`.
 * Supports explicit `startSec`/`endSec` timestamps as well as proportional `weight`s.
 */
export function resolveSubtitleWords({
  cues,
  durationInFrames,
  fps,
  defaultAccentWords = [],
  leadInFrames = 8,
  tailReserveFrames = 24,
}: {
  cues: SubtitleCue[];
  durationInFrames: number;
  fps: number;
  defaultAccentWords?: string[];
  leadInFrames?: number;
  tailReserveFrames?: number;
}): CaptionWord[] {
  if (!cues || cues.length === 0) return [];

  const totalUsableFrames = Math.max(
    cues.length * 6,
    durationInFrames - leadInFrames - tailReserveFrames,
  );
  const totalWeight = cues.reduce(
    (sum, cue) => sum + (typeof cue.weight === 'number' && cue.weight > 0 ? cue.weight : 1),
    0,
  );

  const words: CaptionWord[] = [];
  let cursorFrame = leadInFrames;

  for (const cue of cues) {
    const tokens = cue.text.trim().split(/\s+/).filter(Boolean);
    if (tokens.length === 0) continue;

    const accentSet = new Set(
      (cue.accentWords ?? defaultAccentWords).map((w) => w.toLowerCase()),
    );

    const cueWeight =
      typeof cue.weight === 'number' && cue.weight > 0 ? cue.weight : 1;
    const defaultSpan = (cueWeight / totalWeight) * totalUsableFrames;

    const hasStart = typeof cue.startSec === 'number' && Number.isFinite(cue.startSec);
    const hasEnd = typeof cue.endSec === 'number' && Number.isFinite(cue.endSec);

    const cueStart = hasStart ? Math.max(0, cue.startSec! * fps) : cursorFrame;
    const cueEnd = hasEnd
      ? Math.max(cueStart + tokens.length, cue.endSec! * fps)
      : cueStart + defaultSpan;

    const step = (cueEnd - cueStart) / tokens.length;

    tokens.forEach((token, idx) => {
      const cleaned = token.replace(/[^a-zA-Z0-9\u0900-\u097F]/g, '').toLowerCase();
      words.push({
        text: token,
        startFrame: Math.round(cueStart + idx * step),
        endFrame: Math.round(cueStart + (idx + 1) * step),
        accent: accentSet.has(cleaned),
      });
    });

    cursorFrame = cueEnd;
  }

  return words;
}
