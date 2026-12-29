import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadSpaceGrotesk } from '@remotion/google-fonts/SpaceGrotesk';
import { springProgress, type CaptionWord } from '../../components';

export const { fontFamily: DISPLAY_FONT } = loadSpaceGrotesk('normal', {
  weights: ['600', '700'],
  subsets: ['latin'],
});

export const { fontFamily: BODY_FONT } = loadInter('normal', {
  weights: ['500', '600', '700', '800'],
  subsets: ['latin'],
});

/** Style-guide aligned palette tokens (references/style-guide.md). */
export const TOKENS = {
  bg: '#070B14',
  surface: 'rgba(12, 16, 26, 0.86)',
  surfaceStrong: 'rgba(12, 16, 26, 0.92)',
  border: 'rgba(255, 255, 255, 0.14)',
  primary: '#38BDF8',
  secondary: '#FACC15',
  neutral: '#94A3B8',
  emerald: '#34D399',
  textPrimary: '#F8FAFC',
  textMuted: '#CBD5E1',
} as const;

export const DEFAULT_CLAUDE_AUDIO_FILE = 'claudescanninglaptop.mp3';

/** Measured duration of public/audio/claudescanninglaptop.mp3 (33.880813s @ 30fps + 20f tail pad). */
export const DEFAULT_CLAUDE_DURATION_FRAMES = Math.ceil(33.880813 * 30) + 20;

export const DEFAULT_BEAT_WEIGHTS: [number, number, number, number, number] = [
  0.18, // 0–18%: 01 / THE CLAIM
  0.22, // 18–40%: 02 / THE THREAD
  0.24, // 40–64%: 03 / PROOF CHECK
  0.22, // 64–86%: 04 / ACCESS SCOPE
  0.14, // 86–100%: 05 / Comments mein batao
];

export type BeatKey = 'claim' | 'thread' | 'proof' | 'scope' | 'outro';

export interface TimedCaptionCue {
  text: string;
  /** Start timestamp in seconds relative to the beat start. */
  startSec: number;
  /** Optional end timestamp in seconds relative to the beat start. */
  endSec?: number;
  accent?: boolean;
}

export interface BeatTimingMap {
  /** Proportional weights for Beats 1–5 (default [0.18, 0.22, 0.24, 0.22, 0.14]). */
  beatWeights?: [number, number, number, number, number];
  /** Optional explicit per-beat durations in seconds (used instead of weights when all 5 are positive). */
  beatSeconds?: Partial<Record<BeatKey, number>>;
  /** Optional exact transcript word cues in seconds, keyed by beat. */
  captions?: Partial<Record<BeatKey, TimedCaptionCue[]>>;
}

export interface ClaudeScanningLaptopsProps {
  /** Exact duration in frames injected by ffprobe in GitHub Actions (Math.ceil(dur * fps) + 20). */
  durationInFrames?: number;
  /** Filename inside public/audio/ (defaults to claudescanninglaptop.mp3). */
  audioFile?: string;
  /** Disabled automatically only if no audio file is available during a dry run. */
  hasAudio?: boolean;
  /** Configurable beat weights/seconds and transcript timestamps for voiceover sync. */
  timingMap?: BeatTimingMap;
  /** Optional per-beat caption lines when explicit word cues are omitted. */
  claimCaption?: string;
  threadCaption?: string;
  proofCaption?: string;
  scopeCaption?: string;
  outroCaption?: string;
}

/**
 * Resolves either explicit transcript timestamps (seconds) or even word pacing
 * mapped strictly to the beat's actual allocated frame length.
 */
export function resolveBeatCaptionWords(
  text: string,
  accentWords: string[],
  beatDurationFrames: number,
  fps: number,
  cues?: TimedCaptionCue[],
  leadInFrames = 10,
  tailReserveFrames = 26,
): CaptionWord[] {
  if (cues && cues.length > 0) {
    return cues.map((cue) => ({
      text: cue.text,
      startFrame: Math.max(0, Math.round(cue.startSec * fps)),
      endFrame:
        typeof cue.endSec === 'number'
          ? Math.max(1, Math.round(cue.endSec * fps))
          : undefined,
      accent: cue.accent,
    }));
  }

  const tokens = text.trim().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];

  const accentSet = new Set(accentWords.map((w) => w.toLowerCase()));
  const usableFrames = Math.max(
    tokens.length * 4,
    beatDurationFrames - leadInFrames - tailReserveFrames,
  );
  const step = usableFrames / tokens.length;

  return tokens.map((token, idx) => ({
    text: token,
    startFrame: Math.round(leadInFrames + idx * step),
    endFrame: Math.round(leadInFrames + (idx + 1) * step),
    accent: accentSet.has(token.replace(/[^a-zA-Z0-9]/g, '').toLowerCase()),
  }));
}

export const DioramaBackdrop: React.FC<{
  tint?: 'sky' | 'amber' | 'slate' | 'emerald';
  phase?: number;
}> = ({ tint = 'sky', phase = 0 }) => {
  const frame = useCurrentFrame();
  const driftX = Math.sin((frame + phase) / 72) * 20;
  const driftY = Math.cos((frame + phase) / 86) * 16;

  const primaryGlow =
    tint === 'amber'
      ? 'rgba(250, 204, 21, 0.14)'
      : tint === 'slate'
        ? 'rgba(148, 163, 184, 0.16)'
        : tint === 'emerald'
          ? 'rgba(52, 211, 153, 0.16)'
          : 'rgba(56, 189, 248, 0.19)';

  return (
    <AbsoluteFill
      style={{
        backgroundColor: TOKENS.bg,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: -100,
          background: `radial-gradient(circle at ${32 + driftX * 0.15}% ${24 + driftY * 0.15}%, ${primaryGlow}, transparent 52%), radial-gradient(circle at ${74 - driftX * 0.12}% ${70 - driftY * 0.1}%, rgba(56, 189, 248, 0.09), transparent 48%)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(148, 163, 184, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.05) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(circle at center, black 38%, transparent 94%)',
        }}
      />
    </AbsoluteFill>
  );
};

export interface DioramaHeaderProps {
  indexTag: string;
  title: React.ReactNode;
  accentColor?: string;
}

/**
 * Consistent numbered editorial tag + headline positioned inside top SafeArea.
 */
export const DioramaHeader: React.FC<DioramaHeaderProps> = ({
  indexTag,
  title,
  accentColor = TOKENS.primary,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tagEnter = springProgress(frame, fps, { delay: 2, preset: 'gentle' });
  const titleEnter = springProgress(frame, fps, { delay: 6, preset: 'gentle' });

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 16,
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 12,
          padding: '10px 22px',
          borderRadius: 999,
          backgroundColor: 'rgba(12, 16, 26, 0.88)',
          border: `1.5px solid ${accentColor}88`,
          boxShadow: '0 10px 26px rgba(0, 0, 0, 0.32)',
          opacity: tagEnter,
          transform: `translateY(${interpolate(tagEnter, [0, 1], [14, 0])}px)`,
        }}
      >
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: 999,
            backgroundColor: accentColor,
            boxShadow: `0 0 12px ${accentColor}`,
          }}
        />
        <span
          style={{
            fontFamily: BODY_FONT,
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: TOKENS.textPrimary,
          }}
        >
          {indexTag}
        </span>
      </div>

      <h2
        style={{
          margin: 0,
          fontFamily: DISPLAY_FONT,
          fontSize: 56,
          fontWeight: 700,
          lineHeight: 1.07,
          letterSpacing: '-0.025em',
          color: TOKENS.textPrimary,
          opacity: titleEnter,
          transform: `translateY(${interpolate(titleEnter, [0, 1], [18, 0])}px)`,
        }}
      >
        {title}
      </h2>
    </div>
  );
};
