import React from 'react';
import { Composition } from 'remotion';
import { VIDEO_CONFIG } from './components';
import { OverlayShowcase } from './compositions/OverlayShowcase';
import { LowerThirdOverlay } from './compositions/LowerThirdOverlay';
import { CalloutOverlay } from './compositions/CalloutOverlay';
import { KineticCaptionsOverlay } from './compositions/KineticCaptionsOverlay';
import { FullCompositeDemo } from './compositions/FullCompositeDemo';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="OverlayShowcase"
        component={OverlayShowcase}
        durationInFrames={150}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
        defaultProps={{
          captionText: 'Watch how smooth this overlay feels',
          accentWords: ['smooth', 'overlay'],
          calloutLabel: 'Key detail',
          showBadge3D: true,
          transparent: true,
        }}
      />

      <Composition
        id="LowerThirdOverlay"
        component={LowerThirdOverlay}
        durationInFrames={120}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
        defaultProps={{
          eyebrow: 'Quick Tip',
          title: 'Nikshey Dhiman',
          subtitle: 'Creator & Tech Explainer',
          accentColor: '#38BDF8',
        }}
      />

      <Composition
        id="CalloutOverlay"
        component={CalloutOverlay}
        durationInFrames={90}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
        defaultProps={{
          fromX: 280,
          fromY: 660,
          toX: 680,
          toY: 920,
          label: 'Look right here',
          color: '#FACC15',
        }}
      />

      <Composition
        id="KineticCaptionsOverlay"
        component={KineticCaptionsOverlay}
        durationInFrames={120}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
        defaultProps={{
          text: 'Most creators miss this simple motion trick',
          accentWords: ['simple', 'motion'],
          accentColor: '#FACC15',
          framesPerWord: 8,
        }}
      />

      <Composition
        id="FullCompositeDemo"
        component={FullCompositeDemo}
        durationInFrames={180}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
    </>
  );
};
