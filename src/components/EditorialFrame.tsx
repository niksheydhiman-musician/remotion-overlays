import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { EASING, springProgress } from './motion';
import { SAFE_ZONES } from './safeZones';
import { BODY_FONT, DISPLAY_FONT, STYLE_TOKENS, type AccentTint } from './tokens';

export interface EditorialCanvasProps {
  tint?: AccentTint;
  phase?: number;
  showGrid?: boolean;
}

/**
 * Default dark grid canvas with subtle frame-driven parallax radial glows.
 * Mirrors `references/style-guide.md`.
 */
export const EditorialCanvas: React.FC<EditorialCanvasProps> = ({
  tint = 'sky',
  phase = 0,
  showGrid = true,
}) => {
  const frame = useCurrentFrame();
  const driftX = Math.sin((frame + phase) / 72) * 22;
  const driftY = Math.cos((frame + phase) / 86) * 18;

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
        backgroundColor: STYLE_TOKENS.bg,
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
      {showGrid ? (
        <div
          style={{
            position: 'absolute',
            inset: -48,
            backgroundImage:
              'linear-gradient(rgba(148, 163, 184, 0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.055) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            transform: `translate(${driftX * 0.25}px, ${driftY * 0.25}px)`,
            maskImage: 'radial-gradient(circle at center, black 38%, transparent 94%)',
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

export interface EditorialCornerMarksProps {
  color?: string;
  size?: number;
  opacity?: number;
}

/**
 * Minimal editorial registration ticks tucked inside mobile-safe corners.
 */
export const EditorialCornerMarks: React.FC<EditorialCornerMarksProps> = ({
  color = 'rgba(148, 163, 184, 0.42)',
  size = 20,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASING.outCubic,
  });

  const base: React.CSSProperties = {
    position: 'absolute',
    width: size,
    height: size,
    pointerEvents: 'none',
    opacity: enter * opacity,
  };

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          ...base,
          top: SAFE_ZONES.top - 8,
          left: SAFE_ZONES.left - 8,
          borderTop: `2px solid ${color}`,
          borderLeft: `2px solid ${color}`,
        }}
      />
      <div
        style={{
          ...base,
          top: SAFE_ZONES.top - 8,
          right: SAFE_ZONES.right - 8,
          borderTop: `2px solid ${color}`,
          borderRight: `2px solid ${color}`,
        }}
      />
      <div
        style={{
          ...base,
          bottom: SAFE_ZONES.bottom - 8,
          left: SAFE_ZONES.left - 8,
          borderBottom: `2px solid ${color}`,
          borderLeft: `2px solid ${color}`,
        }}
      />
      <div
        style={{
          ...base,
          bottom: SAFE_ZONES.bottom - 8,
          right: SAFE_ZONES.right - 8,
          borderBottom: `2px solid ${color}`,
          borderRight: `2px solid ${color}`,
        }}
      />
    </AbsoluteFill>
  );
};

export interface ChapterHeaderProps {
  /** Numbered chapter/step pill (e.g. "01 / THE CLAIM"). */
  indexTag: string;
  title: React.ReactNode;
  accentColor?: string;
  align?: 'left' | 'center';
}

/**
 * Reusable numbered step/chapter header with gentle spring entrance.
 */
export const ChapterHeader: React.FC<ChapterHeaderProps> = ({
  indexTag,
  title,
  accentColor = STYLE_TOKENS.primary,
  align = 'left',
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
        alignItems: align === 'center' ? 'center' : 'flex-start',
        textAlign: align,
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
            color: STYLE_TOKENS.textPrimary,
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
          color: STYLE_TOKENS.textPrimary,
          opacity: titleEnter,
          transform: `translateY(${interpolate(titleEnter, [0, 1], [18, 0])}px)`,
        }}
      >
        {title}
      </h2>
    </div>
  );
};

export interface ChapterSegment {
  label: string;
  /** Segment share of the visible timeline (0..1 or relative weight). */
  weight: number;
  accentColor?: string;
}

export interface ChapterProgressBarProps {
  chapters: ChapterSegment[];
  /** Extra offset above SAFE_ZONES.bottom (default: 8px, well below KineticCaptions). */
  bottomOffset?: number;
  accentColor?: string;
}

/**
 * Persistent bottom progress / chapter bar locked inside mobile-safe margins.
 * Render at composition root (outside TransitionSeries) so progress stays continuous.
 */
export const ChapterProgressBar: React.FC<ChapterProgressBarProps> = ({
  chapters,
  bottomOffset = 8,
  accentColor = STYLE_TOKENS.primary,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const totalProgress = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const weightSum = chapters.reduce((sum, ch) => sum + (ch.weight > 0 ? ch.weight : 1), 0) || 1;
  let running = 0;
  const normalized = chapters.map((ch) => {
    const share = (ch.weight > 0 ? ch.weight : 1) / weightSum;
    const start = running;
    running += share;
    return { ...ch, start, end: running, share };
  });

  const activeChapter =
    normalized.find((ch) => totalProgress >= ch.start && totalProgress < ch.end) ??
    normalized[normalized.length - 1];

  const barEnter = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASING.outCubic,
  });

  const activeColor = activeChapter?.accentColor ?? accentColor;

  return (
    <div
      style={{
        position: 'absolute',
        left: SAFE_ZONES.left,
        right: SAFE_ZONES.right,
        bottom: SAFE_ZONES.bottom + bottomOffset,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        pointerEvents: 'none',
        opacity: barEnter,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontFamily: BODY_FONT,
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          color: STYLE_TOKENS.textMuted,
        }}
      >
        <span style={{ color: STYLE_TOKENS.textPrimary }}>{activeChapter?.label ?? ''}</span>
        <span style={{ color: activeColor }}>{Math.round(totalProgress * 100)}%</span>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          width: '100%',
        }}
      >
        {normalized.map((ch, idx) => {
          const fill = interpolate(totalProgress, [ch.start, ch.end], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const color = ch.accentColor ?? accentColor;

          return (
            <div
              key={`${ch.label}-${idx}`}
              style={{
                flex: ch.share,
                height: 6,
                borderRadius: 999,
                backgroundColor: 'rgba(255, 255, 255, 0.14)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${fill * 100}%`,
                  height: '100%',
                  borderRadius: 999,
                  backgroundColor: color,
                  boxShadow: fill > 0 && fill < 1 ? `0 0 10px ${color}` : 'none',
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
