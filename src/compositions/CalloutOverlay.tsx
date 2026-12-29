import React from 'react';
import { AbsoluteFill } from 'remotion';
import { CalloutArrow } from '../components';

export interface CalloutOverlayProps {
  fromX?: number;
  fromY?: number;
  toX?: number;
  toY?: number;
  label?: string;
  color?: string;
}

export const CalloutOverlay: React.FC<CalloutOverlayProps> = ({
  fromX = 280,
  fromY = 660,
  toX = 680,
  toY = 920,
  label = 'Look right here',
  color = '#FACC15',
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: 'transparent' }}>
      <CalloutArrow
        fromX={fromX}
        fromY={fromY}
        toX={toX}
        toY={toY}
        label={label}
        color={color}
        startFrame={2}
        drawFrames={18}
        exitFrames={12}
      />
    </AbsoluteFill>
  );
};
