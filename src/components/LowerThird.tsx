import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadFont as loadSpaceGrotesk } from '@remotion/google-fonts/SpaceGrotesk';
import { EASING, getEnterExit, springProgress } from './motion';
import { SAFE_ZONES } from './safeZones';

const { fontFamily } = loadSpaceGrotesk('normal', {
  weights: ['500', '600', '700'],
  subsets: ['latin'],
});

export interface LowerThirdProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  icon?: React.ReactNode;
  accentColor?: string;
  surfaceColor?: string;
  /** Vertical offset above the Shorts/Reels bottom safe margin. */
  bottomOffset?: number;
  startFrame?: number;
  exitFrames?: number;
}

/**
 * Clean glassmorphic lower-third badge with spring slide-in,
 * accent bar reveal, and staggered text choreography.
 */
export const LowerThird: React.FC<LowerThirdProps> = ({
  title,
  subtitle,
  eyebrow,
  icon,
  accentColor = '#38BDF8',
  surfaceColor = 'rgba(12, 16, 26, 0.86)',
  bottomOffset = 40,
  startFrame = 0,
  exitFrames = 14,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const { progress } = getEnterExit(frame, fps, {
    delay: startFrame,
    preset: 'smooth',
    durationInFrames,
    exitFrames,
  });

  const barScale = springProgress(frame, fps, {
    delay: startFrame + 2,
    preset: 'snappy',
  });

  const titleProgress = springProgress(frame, fps, {
    delay: startFrame + 4,
    preset: 'smooth',
  });

  const subtitleProgress = springProgress(frame, fps, {
    delay: startFrame + 8,
    preset: 'smooth',
  });

  const translateX = interpolate(progress, [0, 1], [-80, 0]);
  const scale = interpolate(progress, [0, 1], [0.95, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        left: SAFE_ZONES.left,
        right: SAFE_ZONES.right,
        bottom: SAFE_ZONES.bottom + bottomOffset,
        display: 'flex',
        alignItems: 'flex-end',
        pointerEvents: 'none',
        opacity: progress,
        transform: `translateX(${translateX}px) scale(${scale})`,
        transformOrigin: 'left bottom',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          padding: '22px 28px 22px 22px',
          borderRadius: 24,
          backgroundColor: surfaceColor,
          border: '1px solid rgba(255, 255, 255, 0.16)',
          boxShadow: '0 22px 54px rgba(0, 0, 0, 0.42)',
          fontFamily,
          maxWidth: '100%',
        }}
      >
        <div
          style={{
            width: 8,
            alignSelf: 'stretch',
            borderRadius: 999,
            backgroundColor: accentColor,
            boxShadow: `0 0 18px ${accentColor}`,
            transform: `scaleY(${barScale})`,
            transformOrigin: 'center bottom',
          }}
        />

        {icon ? (
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              color: accentColor,
              flexShrink: 0,
              transform: `scale(${interpolate(barScale, [0, 1], [0.7, 1])})`,
            }}
          >
            {icon}
          </div>
        ) : null}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {eyebrow ? (
            <span
              style={{
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: accentColor,
                opacity: interpolate(titleProgress, [0, 1], [0, 1], {
                  easing: EASING.outCubic,
                }),
              }}
            >
              {eyebrow}
            </span>
          ) : null}

          <span
            style={{
              fontSize: 44,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: '-0.02em',
              color: '#F8FAFC',
              opacity: titleProgress,
              transform: `translateY(${interpolate(titleProgress, [0, 1], [16, 0])}px)`,
            }}
          >
            {title}
          </span>

          {subtitle ? (
            <span
              style={{
                fontSize: 28,
                fontWeight: 500,
                lineHeight: 1.2,
                color: '#CBD5E1',
                opacity: subtitleProgress,
                transform: `translateY(${interpolate(subtitleProgress, [0, 1], [12, 0])}px)`,
              }}
            >
              {subtitle}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
};
