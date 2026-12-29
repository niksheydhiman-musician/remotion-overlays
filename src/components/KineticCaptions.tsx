import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { EASING, getEnterExit, springProgress } from './motion';
import { SAFE_ZONES } from './safeZones';

const { fontFamily } = loadInter('normal', {
  weights: ['600', '700', '800', '900'],
  subsets: ['latin'],
});

export interface CaptionWord {
  text: string;
  /** Frame when this word pops into focus (relative to parent Sequence). */
  startFrame: number;
  /** Optional explicit end frame for active highlight. */
  endFrame?: number;
  /** Highlight this keyword in the accent color. */
  accent?: boolean;
}

export interface KineticCaptionsProps {
  /** Explicit timed words (ideal for synced voiceover captions). */
  words?: CaptionWord[];
  /** Simple fallback sentence auto-spaced using `startFrame` + `framesPerWord`. */
  text?: string;
  startFrame?: number;
  framesPerWord?: number;
  accentWords?: string[];
  accentColor?: string;
  textColor?: string;
  backdropColor?: string;
  showBackdrop?: boolean;
  /** Extra offset above the Shorts/Reels bottom safe margin. */
  bottomOffset?: number;
  fontSize?: number;
  exitFrames?: number;
}

/**
 * Word-by-word animated captions locked inside mobile-safe margins
 * (clear of YouTube Shorts / Instagram Reels bottom & right UI stacks).
 * Uses constant padding so active highlights stay rock-steady without reflow jitter.
 */
export const KineticCaptions: React.FC<KineticCaptionsProps> = ({
  words,
  text = '',
  startFrame = 0,
  framesPerWord = 6,
  accentWords = [],
  accentColor = '#FACC15',
  textColor = '#F8FAFC',
  backdropColor = 'rgba(10, 14, 24, 0.78)',
  showBackdrop = true,
  bottomOffset = 48,
  fontSize = 56,
  exitFrames = 14,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const accentSet = new Set(accentWords.map((w) => w.toLowerCase()));

  const resolvedWords: CaptionWord[] =
    words && words.length > 0
      ? words
      : text
          .trim()
          .split(/\s+/)
          .filter(Boolean)
          .map((word, index) => ({
            text: word,
            startFrame: startFrame + index * framesPerWord,
            endFrame: startFrame + (index + 1) * framesPerWord,
            accent: accentSet.has(word.replace(/[^a-zA-Z0-9]/g, '').toLowerCase()),
          }));

  const { progress: containerProgress } = getEnterExit(frame, fps, {
    delay: Math.max(0, (resolvedWords[0]?.startFrame ?? 0) - 2),
    preset: 'gentle',
    durationInFrames,
    exitFrames,
  });

  const containerY = interpolate(containerProgress, [0, 1], [24, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        left: SAFE_ZONES.left,
        right: SAFE_ZONES.right,
        bottom: SAFE_ZONES.bottom + bottomOffset,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        opacity: containerProgress,
        transform: `translateY(${containerY}px)`,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '8px 6px',
          padding: showBackdrop ? '20px 26px' : 0,
          borderRadius: 26,
          backgroundColor: showBackdrop ? backdropColor : 'transparent',
          border: showBackdrop ? '1px solid rgba(255, 255, 255, 0.14)' : 'none',
          boxShadow: showBackdrop ? '0 16px 44px rgba(0, 0, 0, 0.36)' : 'none',
          fontFamily,
          maxWidth: '100%',
        }}
      >
        {resolvedWords.map((word, index) => {
          const nextStart =
            word.endFrame ??
            resolvedWords[index + 1]?.startFrame ??
            durationInFrames - exitFrames;

          const reveal = springProgress(frame, fps, {
            delay: word.startFrame,
            preset: 'gentle',
          });

          const isActive = frame >= word.startFrame && frame < nextStart;
          const scale =
            interpolate(reveal, [0, 1], [0.92, 1]) + (isActive ? 0.035 : 0);

          const translateY = interpolate(reveal, [0, 1], [12, 0]);
          const opacity = interpolate(reveal, [0, 0.5, 1], [0, 1, 1], {
            easing: EASING.outCubic,
          });

          return (
            <span
              key={`${word.text}-${index}`}
              style={{
                display: 'inline-block',
                fontSize,
                fontWeight: 800,
                lineHeight: 1.16,
                letterSpacing: '-0.02em',
                color: word.accent
                  ? accentColor
                  : isActive
                    ? '#FFFFFF'
                    : textColor,
                opacity: frame < word.startFrame - 1 ? 0 : isActive || word.accent ? opacity : opacity * 0.88,
                transform: `translateY(${translateY}px) scale(${scale})`,
                textShadow: '0 3px 14px rgba(0, 0, 0, 0.6)',
                padding: '2px 8px',
                borderRadius: 12,
                backgroundColor: isActive
                  ? word.accent
                    ? 'rgba(250, 204, 21, 0.14)'
                    : 'rgba(56, 189, 248, 0.16)'
                  : 'transparent',
                transition: 'none',
              }}
            >
              {word.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
