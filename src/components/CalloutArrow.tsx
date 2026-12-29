import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { evolvePath } from '@remotion/paths';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { EASING, getEnterExit, springProgress } from './motion';
import { VIDEO_CONFIG } from './safeZones';

const { fontFamily } = loadInter('normal', {
  weights: ['700', '800'],
  subsets: ['latin'],
});

export interface CalloutArrowProps {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  /** Optional quadratic bezier control point; auto-curved when omitted. */
  controlX?: number;
  controlY?: number;
  label?: string;
  color?: string;
  strokeWidth?: number;
  startFrame?: number;
  drawFrames?: number;
  exitFrames?: number;
  showPulse?: boolean;
}

/**
 * Animated SVG callout arrow drawn smoothly with `@remotion/paths`,
 * paired with a spring-settled arrowhead, target pulse ring, and optional label chip.
 */
export const CalloutArrow: React.FC<CalloutArrowProps> = ({
  fromX,
  fromY,
  toX,
  toY,
  controlX,
  controlY,
  label,
  color = '#FACC15',
  strokeWidth = 10,
  startFrame = 0,
  drawFrames = 18,
  exitFrames = 12,
  showPulse = true,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const cx = controlX ?? (fromX + toX) / 2;
  const cy = controlY ?? Math.min(fromY, toY) - 110;

  const d = `M ${fromX} ${fromY} Q ${cx} ${cy} ${toX} ${toY}`;

  const rawDraw = interpolate(frame, [startFrame, startFrame + drawFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASING.outExpo,
  });

  const { progress: visibility } = getEnterExit(frame, fps, {
    delay: startFrame,
    preset: 'smooth',
    durationInFrames,
    exitFrames,
  });

  const evolved = evolvePath(rawDraw, d);

  // Tangent at the end of a quadratic bezier curve (t = 1) is (to - control).
  const angleRad = Math.atan2(toY - cy, toX - cx);
  const angleDeg = (angleRad * 180) / Math.PI;

  const headScale = springProgress(frame, fps, {
    delay: startFrame + Math.round(drawFrames * 0.65),
    preset: 'bouncy',
  });

  const labelScale = springProgress(frame, fps, {
    delay: startFrame + 2,
    preset: 'snappy',
  });

  const pulseCycle = ((Math.max(0, frame - (startFrame + drawFrames)) % 36) / 36);
  const pulseRadius = interpolate(pulseCycle, [0, 1], [14, 52], {
    easing: EASING.outCubic,
  });
  const pulseOpacity = showPulse && frame >= startFrame + drawFrames
    ? interpolate(pulseCycle, [0, 0.25, 1], [0, 0.75, 0])
    : 0;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', opacity: visibility }}>
      <svg
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
        viewBox={`0 0 ${VIDEO_CONFIG.width} ${VIDEO_CONFIG.height}`}
        style={{ overflow: 'visible' }}
      >
        <defs>
          <filter id="callout-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="rgba(0,0,0,0.45)" />
          </filter>
        </defs>

        {showPulse ? (
          <circle
            cx={toX}
            cy={toY}
            r={pulseRadius}
            fill="none"
            stroke={color}
            strokeWidth={5}
            opacity={pulseOpacity}
          />
        ) : null}

        <path
          d={d}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={evolved.strokeDasharray}
          strokeDashoffset={evolved.strokeDashoffset}
          filter="url(#callout-glow)"
        />

        <g
          transform={`translate(${toX}, ${toY}) rotate(${angleDeg}) scale(${headScale})`}
          filter="url(#callout-glow)"
        >
          <path
            d="M -26 -18 L 4 0 L -26 18"
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>

      {label ? (
        <div
          style={{
            position: 'absolute',
            left: fromX,
            top: fromY,
            transform: `translate(-50%, -125%) scale(${labelScale})`,
            transformOrigin: 'center bottom',
            padding: '12px 24px',
            borderRadius: 999,
            backgroundColor: 'rgba(12, 16, 26, 0.9)',
            border: `2px solid ${color}`,
            color: '#F8FAFC',
            fontFamily,
            fontSize: 32,
            fontWeight: 800,
            letterSpacing: '-0.015em',
            whiteSpace: 'nowrap',
            boxShadow: '0 14px 36px rgba(0, 0, 0, 0.42)',
          }}
        >
          {label}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
