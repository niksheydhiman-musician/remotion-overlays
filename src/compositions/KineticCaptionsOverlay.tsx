import React from 'react';
import { AbsoluteFill } from 'remotion';
import { KineticCaptions } from '../components';

export interface KineticCaptionsOverlayProps {
  text?: string;
  accentWords?: string[];
  accentColor?: string;
  framesPerWord?: number;
}

export const KineticCaptionsOverlay: React.FC<KineticCaptionsOverlayProps> = ({
  text = 'Most creators miss this simple motion trick',
  accentWords = ['simple', 'motion'],
  accentColor = '#FACC15',
  framesPerWord = 8,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: 'transparent' }}>
      <KineticCaptions
        text={text}
        accentWords={accentWords}
        accentColor={accentColor}
        framesPerWord={framesPerWord}
        startFrame={2}
        bottomOffset={64}
        exitFrames={12}
      />
    </AbsoluteFill>
  );
};
