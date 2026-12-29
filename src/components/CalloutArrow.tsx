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

export type CalloutLabelPlacement = 'above' | 'below' | 'left' | 'right';

export interface CalloutArrowProps {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  /** Optional quadratic bezier control point; auto-curved when omitted. */
  controlX?: number;
  controlY?: number;
  label?: string;
  /** Controls label anchor relative to the arrow tail so it never overlaps nearby cards or rows. */
  labelPlacement?: CalloutLabelPlacement;
  color?: string;
  strokeWidth?: number;
  startFrame?: number;
  drawFrames?: number;
  exitFrames?: number;
  showPulse?: boolean;
}

const LABEL_TRANSFORMS: Record<CalloutLabelPlacement, { translate: string; origin: string }> = {
  above: { translate: 'translate(-50%, -125%)', origin: 'center bottom' },
  below: { translate: 'translate(-50%, 30%)', origin: 'center top' },
  left: { translate: 'translate(-108%, -50%)', origin: 'right center' },
  right: { translate: 'translate(8%, -50%)', origin: 'left center' },
};

/**
 * Animated SVG callout arrow drawn smoothly with `@remotion/paths`,
 * paired with a gentle spring-settled arrowhead, target pulse ring, and flexible label anchor.
 */
export const CalloutArrow: React.FC<CalloutArrowProps> = ({
  fromX,
  fromY,
  toX,
  toY,
  controlX,
  controlY,
  label,
  labelPlacement = 'above',
  color = '#FACC15',
  strokeWidth = 8,
  startFrame = 0,
  drawFrames = 22,
  exitFrames = 16,
  showPulse = true,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const cx = controlX ?? (fromX + toX) / 2;
  const cy = controlY ?? Math.min(fromY, toY) - 96;

  const d = `M ${fromX} ${fromY} Q ${cx} ${cy} ${toX} ${toY}`;

  const rawDraw = interpolate(frame, [startFrame, startFrame + drawFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASING.outCubic,
  });

  const { progress: visibility } = getEnterExit(frame, fps, {
    delay: startFrame,
    preset: 'gentle',
    durationInFrames,
    exitFrames,
  });

  const evolved = evolvePath(rawDraw, d);

  // Tangent at the end of a quadratic bezier curve (t = 1) is (to - control).
  const angleRad = Math.atan2(toY - cy, toX - cx);
  const angleDeg = (angleRad * 180) / Math.PI;

  const headScale = springProgress(frame, fps, {
    delay: startFrame + Math.round(drawFrames * 0.65),
    preset: 'gentle',
  });

  const labelScale = springProgress(frame, fps, {
    delay: startFrame + 2,
    preset: 'gentle',
  });

  const pulseCycle = (Math.max(0, frame - (startFrame + drawFrames)) % 42) / 42;
  const pulseRadius = interpolate(pulseCycle, [0, 1], [12, 42], {
    easing: EASING.outCubic,
  });
  const pulseOpacity =
    showPulse && frame >= startFrame + drawFrames
      ? interpolate(pulseCycle, [0, 0.25, 1], [0, 0.6, 0])
      : 0;

  const labelAnchor = LABEL_TRANSFORMS[labelPlacement];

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
            <feDropShadow dx="0" dy="5" stdDeviation="8" floodColor="rgba(0,0,0,0.42)" />
          </filter>
        </defs>

        {showPulse ? (
          <circle
            cx={toX}
            cy={toY}
            r={pulseRadius}
            fill="none"
            stroke={color}
            strokeWidth={4}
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
            d="M -22 -15 L 4 0 L -22 15"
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
            transform: `${labelAnchor.translate} scale(${interpolate(labelScale, [0, 1], [0.9, 1])})`,
            transformOrigin: labelAnchor.origin,
            padding: '10px 22px',
            borderRadius: 999,
            backgroundColor: 'rgba(12, 16, 26, 0.92)',
            border: `1.5px solid ${color}`,
            color: '#F8FAFC',
            fontFamily,
            fontSize: 28,
            fontWeight: 800,
            letterSpacing: '-0.015em',
            whiteSpace: 'nowrap',
            boxShadow: '0 12px 30px rgba(0, 0, 0, 0.42)',
            opacity: labelScale,
          }}
        >
          {label}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
