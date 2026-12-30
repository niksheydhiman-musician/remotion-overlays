import React from 'react';
import { Composition } from 'remotion';
import { VIDEO_CONFIG } from './components';
import { OverlayShowcase } from './compositions/OverlayShowcase';
import { LowerThirdOverlay } from './compositions/LowerThirdOverlay';
import { CalloutOverlay } from './compositions/CalloutOverlay';
import { KineticCaptionsOverlay } from './compositions/KineticCaptionsOverlay';
import { FullCompositeDemo } from './compositions/FullCompositeDemo';
import {
  ClaudeScanningLaptops,
  DEFAULT_CLAUDE_AUDIO_FILE,
  DEFAULT_CLAUDE_DURATION_FRAMES,
  type ClaudeScanningLaptopsProps,
} from './compositions/ClaudeScanningLaptops';
import {
  ResearchNepaya,
  DEFAULT_RESEARCH_AUDIO_FILE,
  DEFAULT_RESEARCH_DURATION_FRAMES,
  type ResearchNepayaProps,
} from './compositions/ResearchNepaya';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ResearchNepaya"
        component={ResearchNepaya}
        durationInFrames={DEFAULT_RESEARCH_DURATION_FRAMES}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
        defaultProps={{
          audioFile: DEFAULT_RESEARCH_AUDIO_FILE,
          hasAudio: true,
        }}
        calculateMetadata={({ props }) => {
          const typed = props as ResearchNepayaProps;
          return {
            durationInFrames:
              typeof typed.durationInFrames === 'number' &&
              Number.isFinite(typed.durationInFrames) &&
              typed.durationInFrames > 0
                ? Math.round(typed.durationInFrames)
                : DEFAULT_RESEARCH_DURATION_FRAMES,
          };
        }}
      />

      <Composition
        id="ClaudeScanningLaptops"
        component={ClaudeScanningLaptops}
        durationInFrames={DEFAULT_CLAUDE_DURATION_FRAMES}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
        defaultProps={{
          audioFile: DEFAULT_CLAUDE_AUDIO_FILE,
          hasAudio: true,
        }}
        calculateMetadata={({ props }) => {
          const typed = props as ClaudeScanningLaptopsProps;
          return {
            durationInFrames:
              typeof typed.durationInFrames === 'number' &&
              Number.isFinite(typed.durationInFrames) &&
              typed.durationInFrames > 0
                ? Math.round(typed.durationInFrames)
                : DEFAULT_CLAUDE_DURATION_FRAMES,
          };
        }}
      />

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
