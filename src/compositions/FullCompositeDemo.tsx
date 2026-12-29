import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { Clapperboard } from 'lucide-react';
import {
  BODY_FONT,
  Badge3D,
  CalloutArrow,
  ChapterHeader,
  ChapterProgressBar,
  EditorialCanvas,
  EditorialCornerMarks,
  KineticCaptions,
  LowerThird,
  STYLE_TOKENS,
  SafeArea,
  SoftScene,
  TransitionSeries,
  physicsFade,
  springProgress,
  usePhysicsTiming,
  type ChapterSegment,
  type SubtitleCue,
  type SubtitleLanguageProps,
} from '../components';

export interface FullCompositeDemoProps extends SubtitleLanguageProps {
  /** Optional audio-driven duration override from ffprobe in CI. */
  durationInFrames?: number;
}

const DEFAULT_INTRO_CUES: SubtitleCue[] = [
  {
    text: 'Smooth editorial motion har video mein default',
    weight: 1,
    accentWords: ['Smooth', 'editorial', 'default'],
  },
];

const DEFAULT_EXPLAINER_CUES: SubtitleCue[] = [
  {
    text: 'Soft crossfades aur Hinglish captions safe zone ke andar',
    weight: 1,
    accentWords: ['Soft', 'Hinglish', 'safe'],
  },
];

const IntroScene: React.FC<{ hinglishCues?: SubtitleCue[]; devanagariCues?: SubtitleCue[] }> = ({
  hinglishCues,
  devanagariCues,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const subPop = springProgress(frame, fps, { delay: 12, preset: 'gentle' });

  return (
    <SoftScene enterFrames={14} exitFrames={22}>
      <AbsoluteFill>
        <EditorialCanvas tint="sky" phase={0} />

        <SafeArea>
          <div
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'flex-start',
              paddingTop: 28,
              gap: 32,
            }}
          >
            <ChapterHeader
              indexTag="01 / SYSTEM DEFAULT"
              align="center"
              title={
                <>
                  Smooth <span style={{ color: STYLE_TOKENS.primary }}>Motion</span>
                  <br />
                  For Every Video
                </>
              }
              accentColor={STYLE_TOKENS.primary}
            />

            <Badge3D
              size={300}
              shape="torus"
              color={STYLE_TOKENS.primary}
              accentColor={STYLE_TOKENS.secondary}
              startFrame={4}
              exitFrames={18}
              exitBufferFrames={8}
              spinSpeed={0.55}
            />

            <p
              style={{
                margin: 0,
                fontFamily: BODY_FONT,
                fontSize: 30,
                fontWeight: 600,
                color: STYLE_TOKENS.textMuted,
                opacity: subPop,
                transform: `translateY(${interpolate(subPop, [0, 1], [16, 0])}px)`,
              }}
            >
              1080×1920 • 30fps • Safe-Zone Locked
            </p>
          </div>
        </SafeArea>

        <KineticCaptions
          hinglishCues={hinglishCues}
          devanagariCues={devanagariCues}
          accentColor={STYLE_TOKENS.secondary}
          fontSize={44}
          bottomOffset={68}
          startFrame={8}
          exitFrames={14}
        />
      </AbsoluteFill>
    </SoftScene>
  );
};

const ExplainerScene: React.FC<{ hinglishCues?: SubtitleCue[]; devanagariCues?: SubtitleCue[] }> = ({
  hinglishCues,
  devanagariCues,
}) => {
  return (
    <SoftScene enterFrames={20} exitFrames={20}>
      <AbsoluteFill>
        <EditorialCanvas tint="emerald" phase={120} />

        <SafeArea>
          <div
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: 28,
              paddingTop: 28,
            }}
          >
            <ChapterHeader
              indexTag="02 / OVERLAYS & CUES"
              title={
                <>
                  Clean <span style={{ color: STYLE_TOKENS.emerald }}>Safe-Zone</span>
                  <br />
                  Hinglish Stack
                </>
              }
              accentColor={STYLE_TOKENS.emerald}
            />

            <LowerThird
              eyebrow="Repo-Wide Standard"
              title="Editorial System"
              subtitle="Dark grid, gentle springs & stable 3D"
              accentColor={STYLE_TOKENS.primary}
              icon={<Clapperboard size={30} strokeWidth={2.2} />}
              startFrame={8}
              bottomOffset={250}
              exitFrames={16}
            />
          </div>
        </SafeArea>

        <Badge3D
          size={260}
          x={502}
          y={660}
          shape="coin"
          color={STYLE_TOKENS.secondary}
          accentColor={STYLE_TOKENS.primary}
          startFrame={4}
          exitFrames={18}
          exitBufferFrames={8}
          spinSpeed={0.55}
        />

        <CalloutArrow
          fromX={290}
          fromY={925}
          toX={650}
          toY={820}
          controlX={485}
          controlY={925}
          label="Stable wrapper exit"
          labelPlacement="below"
          color={STYLE_TOKENS.emerald}
          startFrame={14}
          drawFrames={22}
          exitFrames={16}
        />

        <KineticCaptions
          hinglishCues={hinglishCues}
          devanagariCues={devanagariCues}
          accentColor={STYLE_TOKENS.secondary}
          fontSize={44}
          bottomOffset={68}
          startFrame={8}
          exitFrames={14}
        />
      </AbsoluteFill>
    </SoftScene>
  );
};

/**
 * Full opaque 1080x1920 @ 30fps composite demo adopting the repo-wide
 * editorial animation system and Hinglish-first subtitle schema.
 */
export const FullCompositeDemo: React.FC<FullCompositeDemoProps> = ({
  hinglishCues,
  devanagariCues,
}) => {
  const { durationInFrames } = useVideoConfig();
  const transitionFrames = 24;
  const crossfadeTiming = usePhysicsTiming({
    preset: 'gentle',
    durationInFrames: transitionFrames,
  });

  const targetTotal = durationInFrames + transitionFrames;
  const introDuration = Math.round(targetTotal * 0.48);
  const explainerDuration = targetTotal - introDuration;

  const chapters: ChapterSegment[] = [
    { label: '01 / SYSTEM DEFAULT', weight: introDuration, accentColor: STYLE_TOKENS.primary },
    { label: '02 / OVERLAYS & CUES', weight: explainerDuration, accentColor: STYLE_TOKENS.emerald },
  ];

  const introSubtitleProps =
    hinglishCues && hinglishCues.length > 0
      ? { hinglishCues }
      : devanagariCues && devanagariCues.length > 0
        ? { devanagariCues }
        : { hinglishCues: DEFAULT_INTRO_CUES };

  const explainerSubtitleProps =
    hinglishCues && hinglishCues.length > 0
      ? { hinglishCues }
      : devanagariCues && devanagariCues.length > 0
        ? { devanagariCues }
        : { hinglishCues: DEFAULT_EXPLAINER_CUES };

  return (
    <AbsoluteFill style={{ backgroundColor: STYLE_TOKENS.bg }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={introDuration}>
          <IntroScene {...introSubtitleProps} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={physicsFade()}
          timing={crossfadeTiming}
        />

        <TransitionSeries.Sequence durationInFrames={explainerDuration}>
          <ExplainerScene {...explainerSubtitleProps} />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <EditorialCornerMarks />
      <ChapterProgressBar chapters={chapters} bottomOffset={8} />
    </AbsoluteFill>
  );
};
