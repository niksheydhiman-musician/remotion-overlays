import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { EASING, getEnterExit, springProgress } from './motion';
import { SAFE_ZONES } from './safeZones';
import {
  resolveSubtitleWords,
  selectSubtitleCues,
  type SubtitleCue,
} from './subtitles';
import { BODY_FONT, LUMINOUS_TOKENS, STYLE_TOKENS } from './tokens';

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
  /** Pre-resolved timed words (used when caller already computed frame timings). */
  words?: CaptionWord[];
  /** Primary default: Hinglish (Romanized Hindi/English) subtitle cues. */
  hinglishCues?: SubtitleCue[];
  /** Optional legacy fallback only when Devanagari subtitles are explicitly supplied. */
  devanagariCues?: SubtitleCue[];
  /** Simple fallback sentence auto-spaced using `startFrame` + `framesPerWord`. */
  text?: string;
  startFrame?: number;
  framesPerWord?: number;
  accentWords?: string[];
  accentColor?: string;
  textColor?: string;
  backdropColor?: string;
  showBackdrop?: boolean;
  /** Visual surface theme matching dark or luminous-editorial compositions. */
  theme?: 'dark' | 'luminous';
  /**
   * Extra offset above SAFE_ZONES.bottom.
   * Defaults to 68px so captions sit cleanly above ChapterProgressBar (bottomOffset: 8px).
   */
  bottomOffset?: number;
  fontSize?: number;
  exitFrames?: number;
}

/**
 * Hinglish-first animated subtitle bar locked inside Shorts/Reels mobile-safe margins.
 * Uses clean Latin sans typography, high contrast, constant padding (zero reflow jitter),
 * and subtle active-phrase highlighting clear of CalloutArrow and ChapterProgressBar.
 */
export const KineticCaptions: React.FC<KineticCaptionsProps> = ({
  words,
  hinglishCues,
  devanagariCues,
  text = '',
  startFrame = 0,
  framesPerWord = 6,
  accentWords = [],
  accentColor,
  textColor,
  backdropColor,
  showBackdrop = true,
  theme = 'dark',
  bottomOffset = 68,
  fontSize = 44,
  exitFrames = 14,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const isLight = theme === 'luminous';
  const resolvedAccent = accentColor ?? (isLight ? LUMINOUS_TOKENS.teal : STYLE_TOKENS.secondary);
  const resolvedText = textColor ?? (isLight ? LUMINOUS_TOKENS.textPrimary : STYLE_TOKENS.textPrimary);
  const resolvedBackdrop =
    backdropColor ?? (isLight ? 'rgba(255, 255, 255, 0.90)' : 'rgba(10, 14, 24, 0.84)');

  const resolvedWords: CaptionWord[] = (() => {
    if (words && words.length > 0) return words;

    if ((hinglishCues && hinglishCues.length > 0) || (devanagariCues && devanagariCues.length > 0)) {
      const activeCues = selectSubtitleCues(hinglishCues, devanagariCues, text, accentWords);
      return resolveSubtitleWords({
        cues: activeCues,
        durationInFrames,
        fps,
        defaultAccentWords: accentWords,
        leadInFrames: startFrame,
        tailReserveFrames: exitFrames + 8,
      });
    }

    const accentSet = new Set(accentWords.map((w) => w.toLowerCase()));
    return text
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((word, index) => ({
        text: word,
        startFrame: startFrame + index * framesPerWord,
        endFrame: startFrame + (index + 1) * framesPerWord,
        accent: accentSet.has(word.replace(/[^a-zA-Z0-9\u0900-\u097F]/g, '').toLowerCase()),
      }));
  })();

  const { progress: containerProgress } = getEnterExit(frame, fps, {
    delay: Math.max(0, (resolvedWords[0]?.startFrame ?? 0) - 2),
    preset: 'gentle',
    durationInFrames,
    exitFrames,
  });

  const containerY = interpolate(containerProgress, [0, 1], [16, 0]);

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
          gap: '5px 4px',
          padding: showBackdrop ? '15px 22px' : 0,
          borderRadius: 22,
          backgroundColor: showBackdrop ? resolvedBackdrop : 'transparent',
          border: showBackdrop
            ? isLight
              ? `1px solid ${LUMINOUS_TOKENS.border}`
              : '1px solid rgba(255, 255, 255, 0.14)'
            : 'none',
          boxShadow: showBackdrop
            ? isLight
              ? LUMINOUS_TOKENS.shadowSoft
              : '0 16px 42px rgba(0, 0, 0, 0.4)'
            : 'none',
          fontFamily: BODY_FONT,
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
          const isSpoken = frame >= word.startFrame;
          const scale =
            interpolate(reveal, [0, 1], [0.96, 1]) + (isActive ? 0.025 : 0);

          const translateY = interpolate(reveal, [0, 1], [6, 0]);
          const opacity = interpolate(reveal, [0, 0.5, 1], [0, 1, 1], {
            easing: EASING.outCubic,
          });

          return (
            <span
              key={`${word.text}-${index}`}
              style={{
                display: 'inline-block',
                fontSize,
                fontWeight: 700,
                lineHeight: 1.2,
                letterSpacing: '-0.015em',
                color: word.accent
                  ? resolvedAccent
                  : isActive
                    ? isLight
                      ? LUMINOUS_TOKENS.textPrimary
                      : '#FFFFFF'
                    : resolvedText,
                opacity: !isSpoken
                  ? isLight
                    ? 0.34
                    : 0.28
                  : isActive || word.accent
                    ? opacity
                    : opacity * 0.88,
                transform: `translateY(${translateY}px) scale(${scale})`,
                textShadow: isLight ? 'none' : '0 2px 12px rgba(0, 0, 0, 0.55)',
                padding: '2px 7px',
                borderRadius: 10,
                backgroundColor: isActive
                  ? isLight
                    ? word.accent
                      ? 'rgba(31, 138, 140, 0.14)'
                      : 'rgba(79, 93, 158, 0.12)'
                    : word.accent
                      ? 'rgba(250, 204, 21, 0.16)'
                      : 'rgba(56, 189, 248, 0.18)'
                  : 'transparent',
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
