import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import {
  Badge3D,
  CalloutArrow,
  KineticCaptions,
} from '../components';

export interface OverlayShowcaseProps {
  captionText?: string;
  accentWords?: string[];
  calloutLabel?: string;
  showBadge3D?: boolean;
  transparent?: boolean;
}

/**
 * Transparent 1080x1920 @ 30fps showcase combining a 3D badge,
 * animated callout arrow, and mobile-safe kinetic captions.
 */
export const OverlayShowcase: React.FC<OverlayShowcaseProps> = ({
  captionText = 'Watch how smooth this overlay feels',
  accentWords = ['smooth', 'overlay'],
  calloutLabel = 'Key detail',
  showBadge3D = true,
  transparent = true,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: transparent ? 'transparent' : '#090D16',
      }}
    >
      {showBadge3D ? (
        <Sequence from={0} durationInFrames={150}>
          <Badge3D
            size={360}
            x={800}
            y={380}
            shape="octahedron"
            color="#38BDF8"
            accentColor="#FACC15"
            startFrame={4}
            exitFrames={14}
          />
        </Sequence>
      ) : null}

      <Sequence from={18} durationInFrames={115}>
        <CalloutArrow
          fromX={330}
          fromY={680}
          toX={675}
          toY={470}
          controlX={470}
          controlY={440}
          label={calloutLabel}
          color="#FACC15"
          startFrame={0}
          drawFrames={18}
          exitFrames={12}
        />
      </Sequence>

      <Sequence from={8} durationInFrames={136}>
        <KineticCaptions
          text={captionText}
          startFrame={0}
          framesPerWord={8}
          accentWords={accentWords}
          accentColor="#FACC15"
          bottomOffset={60}
          exitFrames={12}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
