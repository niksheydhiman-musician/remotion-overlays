import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { Clapperboard } from 'lucide-react';
import { loadFont as loadSpaceGrotesk } from '@remotion/google-fonts/SpaceGrotesk';
import {
  Badge3D,
  CalloutArrow,
  KineticCaptions,
  LowerThird,
  MotionBlurScene,
  SafeArea,
  TransitionSeries,
  physicsSlide,
  springProgress,
  usePhysicsTiming,
} from '../components';

const { fontFamily } = loadSpaceGrotesk('normal', {
  weights: ['600', '700'],
  subsets: ['latin'],
});

const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titlePop = springProgress(frame, fps, { delay: 4, preset: 'smooth' });
  const subPop = springProgress(frame, fps, { delay: 12, preset: 'smooth' });

  return (
    <MotionBlurScene shutterAngle={110} samples={4}>
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 25% 20%, rgba(56, 189, 248, 0.25), transparent 55%), radial-gradient(circle at 80% 78%, rgba(250, 204, 21, 0.18), transparent 50%), #090D16',
        }}
      >
        <SafeArea>
          <div
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              fontFamily,
              gap: 28,
            }}
          >
            <Badge3D
              size={320}
              shape="torus"
              color="#38BDF8"
              accentColor="#FACC15"
              startFrame={0}
              exitFrames={14}
            />
            <h1
              style={{
                margin: 0,
                fontSize: 78,
                lineHeight: 1.05,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: '#F8FAFC',
                opacity: titlePop,
                transform: `translateY(${interpolate(titlePop, [0, 1], [40, 0])}px)`,
              }}
            >
              Crisp Motion
              <br />
              For Shorts
            </h1>
            <p
              style={{
                margin: 0,
                fontSize: 34,
                fontWeight: 600,
                color: '#94A3B8',
                opacity: subPop,
                transform: `translateY(${interpolate(subPop, [0, 1], [24, 0])}px)`,
              }}
            >
              1080×1920 • 30fps • Cloud Rendered
            </p>
          </div>
        </SafeArea>
      </AbsoluteFill>
    </MotionBlurScene>
  );
};

const ExplainerScene: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(160deg, #0B1222 0%, #111827 55%, #0A0F1C 100%)',
      }}
    >
      <CalloutArrow
        fromX={290}
        fromY={580}
        toX={690}
        toY={420}
        label="Mobile-safe UI"
        color="#38BDF8"
        startFrame={6}
        drawFrames={16}
        exitFrames={12}
      />

      <Badge3D
        size={280}
        x={760}
        y={340}
        shape="coin"
        color="#FACC15"
        accentColor="#38BDF8"
        startFrame={2}
        exitFrames={12}
      />

      <KineticCaptions
        text="Layer alpha overlays straight over Android clips"
        accentWords={['alpha', 'Android']}
        accentColor="#FACC15"
        framesPerWord={8}
        startFrame={4}
        bottomOffset={240}
        exitFrames={10}
      />

      <LowerThird
        eyebrow="Rendered via Actions"
        title="Remotion Overlays"
        subtitle="MP4 composite & WebM alpha ready"
        accentColor="#38BDF8"
        icon={<Clapperboard size={32} strokeWidth={2.2} />}
        startFrame={6}
        bottomOffset={24}
        exitFrames={14}
      />
    </AbsoluteFill>
  );
};

/**
 * Full opaque 1080x1920 @ 30fps composite demo using TransitionSeries
 * with physics-based spring slide transition.
 */
export const FullCompositeDemo: React.FC = () => {
  const slideTiming = usePhysicsTiming({ preset: 'smooth', durationInFrames: 18 });

  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={90}>
        <IntroScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={physicsSlide('from-bottom')}
        timing={slideTiming}
      />

      <TransitionSeries.Sequence durationInFrames={108}>
        <ExplainerScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
