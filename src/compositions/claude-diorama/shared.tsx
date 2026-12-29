import {
  BODY_FONT,
  DISPLAY_FONT,
  STYLE_TOKENS,
  type SubtitleCue,
  type SubtitleLanguageProps,
} from '../../components';

export { BODY_FONT, DISPLAY_FONT, STYLE_TOKENS as TOKENS };

export const DEFAULT_CLAUDE_AUDIO_FILE = 'claudescanninglaptop.mp3';

/** Measured duration of public/audio/claudescanninglaptop.mp3 (33.880813s @ 30fps + 20f tail pad). */
export const DEFAULT_CLAUDE_DURATION_FRAMES = Math.ceil(33.880813 * 30) + 20;

export const DEFAULT_BEAT_WEIGHTS: [number, number, number, number, number] = [
  0.18, // 0–18%: 01 / THE CLAIM
  0.22, // 18–40%: 02 / THE THREAD
  0.24, // 40–64%: 03 / PROOF CHECK
  0.22, // 64–86%: 04 / ACCESS SCOPE
  0.14, // 86–100%: 05 / YOUR TAKE
];

export type BeatKey = 'claim' | 'thread' | 'proof' | 'scope' | 'outro';

/**
 * Default Hinglish cues matched to `public/audio/claudescanninglaptop.mp3`.
 */
export const DEFAULT_HINGLISH_CUES: Record<BeatKey, SubtitleCue[]> = {
  claim: [
    {
      text: 'Claude aapke laptop ko quietly scan kar raha tha?',
      weight: 1,
      accentWords: ['Claude', 'laptop', 'scan'],
    },
  ],
  thread: [
    {
      text: 'Tech Twitter pe hidden file aur scan code ki baat',
      weight: 1,
      accentWords: ['Twitter', 'hidden', 'file', 'scan'],
    },
  ],
  proof: [
    {
      text: 'Bina official audit ke pakka claim jaldbaazi',
      weight: 1,
      accentWords: ['official', 'audit', 'claim'],
    },
  ],
  scope: [
    {
      text: 'Local files ka access aur privacy ka sawaal',
      weight: 1,
      accentWords: ['Local', 'access', 'privacy'],
    },
  ],
  outro: [
    {
      text: 'Kya aap AI ko local access dete ho? Comments mein batao',
      weight: 1,
      accentWords: ['AI', 'Comments', 'batao'],
    },
  ],
};

export interface BeatTimingMap {
  /** Proportional weights for Beats 1–5 (default [0.18, 0.22, 0.24, 0.22, 0.14]). */
  beatWeights?: [number, number, number, number, number];
  /** Optional explicit per-beat durations in seconds (used instead of weights when all 5 are positive). */
  beatSeconds?: Partial<Record<BeatKey, number>>;
  /** Primary default: Hinglish cue overrides keyed by beat (supports startSec/endSec or weight). */
  hinglishCues?: Partial<Record<BeatKey, SubtitleCue[]>>;
  /** Optional legacy fallback only when Devanagari cues are explicitly supplied. */
  devanagariCues?: Partial<Record<BeatKey, SubtitleCue[]>>;
}

export interface ClaudeScanningLaptopsProps extends SubtitleLanguageProps {
  /** Exact duration in frames injected by ffprobe in GitHub Actions (Math.ceil(dur * fps) + 20). */
  durationInFrames?: number;
  /** Filename inside public/audio/ (defaults to claudescanninglaptop.mp3). */
  audioFile?: string;
  /** Disabled automatically only if no audio file is available during a dry run. */
  hasAudio?: boolean;
  /** Configurable beat weights/seconds and Hinglish cue timestamps for voiceover sync. */
  timingMap?: BeatTimingMap;
}
