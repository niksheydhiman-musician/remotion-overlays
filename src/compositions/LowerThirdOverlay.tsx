import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Sparkles } from 'lucide-react';
import { LowerThird } from '../components';

export interface LowerThirdOverlayProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  accentColor?: string;
}

export const LowerThirdOverlay: React.FC<LowerThirdOverlayProps> = ({
  eyebrow = 'Quick Tip',
  title = 'Nikshey Dhiman',
  subtitle = 'Creator & Tech Explainer',
  accentColor = '#38BDF8',
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: 'transparent' }}>
      <LowerThird
        eyebrow={eyebrow}
        title={title}
        subtitle={subtitle}
        accentColor={accentColor}
        icon={<Sparkles size={32} strokeWidth={2.2} />}
        bottomOffset={48}
        startFrame={2}
        exitFrames={14}
      />
    </AbsoluteFill>
  );
};
