import React from 'react';
import { AbsoluteFill } from 'remotion';
import { KineticCaptions, type SubtitleLanguageProps } from '../components';

export interface KineticCaptionsOverlayProps extends SubtitleLanguageProps {
  text?: string;
  accentWords?: string[];
  accentColor?: string;
  framesPerWord?: number;
}

export const KineticCaptionsOverlay: React.FC<KineticCaptionsOverlayProps> = ({
  hinglishCues,
  devanagariCues,
  text = 'Most creators miss this simple motion trick',
  accentWords = ['simple', 'motion'],
  accentColor = '#FACC15',
  framesPerWord = 8,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: 'transparent' }}>
      <KineticCaptions
        hinglishCues={hinglishCues}
        devanagariCues={devanagariCues}
        text={text}
        accentWords={accentWords}
        accentColor={accentColor}
        framesPerWord={framesPerWord}
        startFrame={2}
        bottomOffset={68}
        exitFrames={12}
      />
    </AbsoluteFill>
  );
};
