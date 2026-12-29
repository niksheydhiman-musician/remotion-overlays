import React from 'react';
import { AbsoluteFill } from 'remotion';
import { SAFE_ZONES } from './safeZones';

export interface SafeAreaProps {
  children: React.ReactNode;
  /** When true, draws dashed red guides showing platform UI margins. */
  showGuides?: boolean;
  style?: React.CSSProperties;
}

/**
 * Constrains overlay children to the Shorts / Reels mobile-safe region.
 */
export const SafeArea: React.FC<SafeAreaProps> = ({
  children,
  showGuides = false,
  style,
}) => {
  return (
    <AbsoluteFill
      style={{
        paddingTop: SAFE_ZONES.top,
        paddingBottom: SAFE_ZONES.bottom,
        paddingLeft: SAFE_ZONES.left,
        paddingRight: SAFE_ZONES.right,
        boxSizing: 'border-box',
        ...style,
      }}
    >
      {showGuides ? (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            borderTop: `${SAFE_ZONES.top}px solid rgba(239, 68, 68, 0.14)`,
            borderBottom: `${SAFE_ZONES.bottom}px solid rgba(239, 68, 68, 0.14)`,
            borderLeft: `${SAFE_ZONES.left}px solid rgba(239, 68, 68, 0.14)`,
            borderRight: `${SAFE_ZONES.right}px solid rgba(239, 68, 68, 0.14)`,
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              border: '2px dashed rgba(248, 113, 113, 0.65)',
              boxSizing: 'border-box',
            }}
          />
        </AbsoluteFill>
      ) : null}
      {children}
    </AbsoluteFill>
  );
};
