import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  FileSearch,
  FolderLock,
  Laptop,
  MessageCircle,
  ScanSearch,
  ShieldCheck,
  ShieldQuestion,
} from 'lucide-react';
import {
  Badge3D,
  CalloutArrow,
  KineticCaptions,
  SafeArea,
  SoftScene,
  TransitionSeries,
  physicsFade,
  springProgress,
  usePhysicsTiming,
} from '../components';
import {
  BODY_FONT,
  ClaimDiorama3D,
  DEFAULT_BEAT_WEIGHTS,
  DEFAULT_CLAUDE_AUDIO_FILE,
  DEFAULT_CLAUDE_DURATION_FRAMES,
  DISPLAY_FONT,
  DioramaBackdrop,
  DioramaHeader,
  ProofDiorama3D,
  ScopeDiorama3D,
  TOKENS,
  ThreadDiorama3D,
  resolveBeatCaptionWords,
  type BeatKey,
  type BeatTimingMap,
  type ClaudeScanningLaptopsProps,
  type TimedCaptionCue,
} from './claude-diorama';

export {
  DEFAULT_CLAUDE_AUDIO_FILE,
  DEFAULT_CLAUDE_DURATION_FRAMES,
  type BeatKey,
  type BeatTimingMap,
  type ClaudeScanningLaptopsProps,
  type TimedCaptionCue,
};

interface InfoStripProps {
  leftIcon: React.ReactNode;
  leftTitle: string;
  leftMeta: string;
  leftAccent: string;
  rightIcon: React.ReactNode;
  rightTitle: string;
  rightMeta: string;
  rightAccent: string;
}

const InfoStrip: React.FC<InfoStripProps> = ({
  leftIcon,
  leftTitle,
  leftMeta,
  leftAccent,
  rightIcon,
  rightTitle,
  rightMeta,
  rightAccent,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftPop = springProgress(frame, fps, { delay: 10, preset: 'gentle' });
  const rightPop = springProgress(frame, fps, { delay: 16, preset: 'gentle' });

  const cardStyle = (pop: number, accent: string): React.CSSProperties => ({
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    gap: 14,
    padding: '18px 20px',
    borderRadius: 22,
    backgroundColor: TOKENS.surface,
    border: `1px solid ${accent}44`,
    boxShadow: '0 16px 40px rgba(0, 0, 0, 0.36)',
    opacity: pop,
    transform: `translateY(${interpolate(pop, [0, 1], [16, 0])}px)`,
  });

  return (
    <div style={{ display: 'flex', gap: 16, width: 860 }}>
      <div style={cardStyle(leftPop, leftAccent)}>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 14,
            backgroundColor: `${leftAccent}1F`,
            border: `1px solid ${leftAccent}55`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: leftAccent,
            flexShrink: 0,
          }}
        >
          {leftIcon}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span
            style={{
              fontFamily: BODY_FONT,
              fontSize: 22,
              fontWeight: 800,
              color: TOKENS.textPrimary,
              lineHeight: 1.15,
            }}
          >
            {leftTitle}
          </span>
          <span
            style={{
              fontFamily: BODY_FONT,
              fontSize: 18,
              fontWeight: 600,
              color: TOKENS.textMuted,
              lineHeight: 1.15,
            }}
          >
            {leftMeta}
          </span>
        </div>
      </div>

      <div style={cardStyle(rightPop, rightAccent)}>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 14,
            backgroundColor: `${rightAccent}1F`,
            border: `1px solid ${rightAccent}55`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: rightAccent,
            flexShrink: 0,
          }}
        >
          {rightIcon}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span
            style={{
              fontFamily: BODY_FONT,
              fontSize: 22,
              fontWeight: 800,
              color: TOKENS.textPrimary,
              lineHeight: 1.15,
            }}
          >
            {rightTitle}
          </span>
          <span
            style={{
              fontFamily: BODY_FONT,
              fontSize: 18,
              fontWeight: 600,
              color: TOKENS.textMuted,
              lineHeight: 1.15,
            }}
          >
            {rightMeta}
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * Beat 1 (0–18%): 01 / THE CLAIM — miniature 3D drones orbiting a dark laptop with scan beam.
 */
const ClaimScene: React.FC<{ caption: string; cues?: TimedCaptionCue[] }> = ({
  caption,
  cues,
}) => {
  const { fps, durationInFrames } = useVideoConfig();
  const words = resolveBeatCaptionWords(
    caption,
    ['Claude', 'laptop', 'scan'],
    durationInFrames,
    fps,
    cues,
    8,
    24,
  );

  return (
    <SoftScene enterFrames={14} exitFrames={22}>
      <AbsoluteFill>
        <DioramaBackdrop tint="sky" phase={0} />

        <SafeArea>
          <div
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
              paddingTop: 26,
            }}
          >
            <DioramaHeader
              indexTag="01 / THE CLAIM"
              title={
                <>
                  Claude <span style={{ color: TOKENS.primary }}>Scanning</span>
                  <br />
                  Your Laptop?
                </>
              }
              accentColor={TOKENS.primary}
            />

            <ClaimDiorama3D />

            <InfoStrip
              leftIcon={<Laptop size={26} strokeWidth={2.2} />}
              leftTitle="Laptop Silhouette"
              leftMeta="Local machine in focus"
              leftAccent={TOKENS.primary}
              rightIcon={<ScanSearch size={26} strokeWidth={2.2} />}
              rightTitle="Scan Beam Claim"
              rightMeta="Trending online topic"
              rightAccent={TOKENS.secondary}
            />
          </div>
        </SafeArea>

        <CalloutArrow
          fromX={290}
          fromY={1126}
          toX={640}
          toY={1026}
          controlX={475}
          controlY={1126}
          label="Viral claim under check"
          labelPlacement="below"
          color={TOKENS.primary}
          startFrame={16}
          drawFrames={22}
          exitFrames={18}
        />

        <KineticCaptions
          words={words}
          accentColor={TOKENS.secondary}
          fontSize={48}
          bottomOffset={44}
          exitFrames={16}
        />
      </AbsoluteFill>
    </SoftScene>
  );
};

/**
 * Beat 2 (18–40%): 02 / THE THREAD — overhead macro folder grid highlighting a hidden snippet node.
 */
const ThreadScene: React.FC<{ caption: string; cues?: TimedCaptionCue[] }> = ({
  caption,
  cues,
}) => {
  const { fps, durationInFrames } = useVideoConfig();
  const words = resolveBeatCaptionWords(
    caption,
    ['Twitter', 'hidden', 'file', 'snippet'],
    durationInFrames,
    fps,
    cues,
    10,
    24,
  );

  return (
    <SoftScene enterFrames={20} exitFrames={22}>
      <AbsoluteFill>
        <DioramaBackdrop tint="amber" phase={80} />

        <SafeArea>
          <div
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
              paddingTop: 26,
            }}
          >
            <DioramaHeader
              indexTag="02 / THE THREAD"
              title={
                <>
                  Tech Twitter &amp; The
                  <br />
                  <span style={{ color: TOKENS.secondary }}>Hidden File</span> Snippet
                </>
              }
              accentColor={TOKENS.secondary}
            />

            <ThreadDiorama3D />

            <InfoStrip
              leftIcon={<FileSearch size={26} strokeWidth={2.2} />}
              leftTitle="Folder Grid Sweep"
              leftMeta="Macro view of local dirs"
              leftAccent={TOKENS.primary}
              rightIcon={<ScanSearch size={26} strokeWidth={2.2} />}
              rightTitle="Highlighted Node"
              rightMeta="Hidden file / scan snippet"
              rightAccent={TOKENS.secondary}
            />
          </div>
        </SafeArea>

        <CalloutArrow
          fromX={310}
          fromY={1126}
          toX={695}
          toY={1026}
          controlX={515}
          controlY={1126}
          label="Snippet flagged in thread"
          labelPlacement="below"
          color={TOKENS.secondary}
          startFrame={18}
          drawFrames={22}
          exitFrames={18}
        />

        <KineticCaptions
          words={words}
          accentColor={TOKENS.secondary}
          fontSize={48}
          bottomOffset={44}
          exitFrames={16}
        />
      </AbsoluteFill>
    </SoftScene>
  );
};

/**
 * Beat 3 (40–64%): 03 / PROOF CHECK — calm, neutral UNVERIFIED / NO AUDIT diorama (no scare graphics).
 */
const ProofScene: React.FC<{ caption: string; cues?: TimedCaptionCue[] }> = ({
  caption,
  cues,
}) => {
  const { fps, durationInFrames } = useVideoConfig();
  const words = resolveBeatCaptionWords(
    caption,
    ['No', 'official', 'proof', 'unverified'],
    durationInFrames,
    fps,
    cues,
    10,
    24,
  );

  return (
    <SoftScene enterFrames={20} exitFrames={22}>
      <AbsoluteFill>
        <DioramaBackdrop tint="slate" phase={160} />

        <SafeArea>
          <div
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
              paddingTop: 26,
            }}
          >
            <DioramaHeader
              indexTag="03 / PROOF CHECK"
              title={
                <>
                  <span style={{ color: TOKENS.secondary }}>Unverified</span> Claim —
                  <br />
                  No Official Audit Yet
                </>
              }
              accentColor={TOKENS.neutral}
            />

            <ProofDiorama3D />

            <InfoStrip
              leftIcon={<ShieldQuestion size={26} strokeWidth={2.2} />}
              leftTitle="Status: UNVERIFIED"
              leftMeta="No confirmed report"
              leftAccent={TOKENS.secondary}
              rightIcon={<FileSearch size={26} strokeWidth={2.2} />}
              rightTitle="NO AUDIT Published"
              rightMeta="Wait for factual evidence"
              rightAccent={TOKENS.neutral}
            />
          </div>
        </SafeArea>

        <CalloutArrow
          fromX={295}
          fromY={1126}
          toX={655}
          toY={1026}
          controlX={490}
          controlY={1126}
          label="Neutral fact-check marker"
          labelPlacement="below"
          color={TOKENS.neutral}
          startFrame={18}
          drawFrames={22}
          exitFrames={18}
        />

        <KineticCaptions
          words={words}
          accentColor={TOKENS.secondary}
          fontSize={48}
          bottomOffset={44}
          exitFrames={16}
        />
      </AbsoluteFill>
    </SoftScene>
  );
};

/**
 * Beat 4 (64–86%): 04 / ACCESS SCOPE — permission boundary separating local files vs AI context.
 */
const ScopeScene: React.FC<{ caption: string; cues?: TimedCaptionCue[] }> = ({
  caption,
  cues,
}) => {
  const { fps, durationInFrames } = useVideoConfig();
  const words = resolveBeatCaptionWords(
    caption,
    ['device', 'access', 'privacy', 'scope'],
    durationInFrames,
    fps,
    cues,
    10,
    24,
  );

  return (
    <SoftScene enterFrames={20} exitFrames={22}>
      <AbsoluteFill>
        <DioramaBackdrop tint="emerald" phase={240} />

        <SafeArea>
          <div
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
              paddingTop: 26,
            }}
          >
            <DioramaHeader
              indexTag="04 / ACCESS SCOPE"
              title={
                <>
                  Local Files vs.
                  <br />
                  <span style={{ color: TOKENS.emerald }}>AI Context</span> Boundary
                </>
              }
              accentColor={TOKENS.emerald}
            />

            <ScopeDiorama3D />

            <InfoStrip
              leftIcon={<FolderLock size={26} strokeWidth={2.2} />}
              leftTitle="Local File Access"
              leftMeta="Stays inside approved dirs"
              leftAccent={TOKENS.emerald}
              rightIcon={<ShieldCheck size={26} strokeWidth={2.2} />}
              rightTitle="AI Context Scope"
              rightMeta="Only shared data leaves"
              rightAccent={TOKENS.primary}
            />
          </div>
        </SafeArea>

        <CalloutArrow
          fromX={300}
          fromY={1126}
          toX={685}
          toY={1026}
          controlX={500}
          controlY={1126}
          label="Permission boundary ring"
          labelPlacement="below"
          color={TOKENS.emerald}
          startFrame={18}
          drawFrames={22}
          exitFrames={18}
        />

        <KineticCaptions
          words={words}
          accentColor={TOKENS.secondary}
          fontSize={48}
          bottomOffset={44}
          exitFrames={16}
        />
      </AbsoluteFill>
    </SoftScene>
  );
};

/**
 * Beat 5 (86–100%): Clean hold/settle with Hindi/English comment prompt inside SafeArea.
 */
const OutroScene: React.FC<{ caption: string; cues?: TimedCaptionCue[] }> = ({
  caption,
  cues,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const cardEnter = springProgress(frame, fps, { delay: 6, preset: 'gentle' });
  const words = resolveBeatCaptionWords(
    caption,
    ['Comments', 'batao'],
    durationInFrames,
    fps,
    cues,
    8,
    24,
  );

  return (
    <SoftScene enterFrames={22} exitFrames={18}>
      <AbsoluteFill>
        <DioramaBackdrop tint="sky" phase={320} />

        <SafeArea>
          <div
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              paddingBottom: 140,
              gap: 28,
            }}
          >
            <Badge3D
              size={240}
              shape="coin"
              color={TOKENS.primary}
              accentColor={TOKENS.secondary}
              startFrame={4}
              exitFrames={16}
              exitBufferFrames={6}
              spinSpeed={0.5}
            />

            <div
              style={{
                width: '100%',
                maxWidth: 780,
                padding: '38px 36px',
                borderRadius: 32,
                backgroundColor: TOKENS.surfaceStrong,
                border: `1.5px solid ${TOKENS.primary}55`,
                boxShadow: '0 26px 70px rgba(0, 0, 0, 0.45)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: 18,
                opacity: cardEnter,
                transform: `translateY(${interpolate(cardEnter, [0, 1], [22, 0])}px)`,
              }}
            >
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: 20,
                  backgroundColor: 'rgba(250, 204, 21, 0.14)',
                  border: `1.5px solid ${TOKENS.secondary}88`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: TOKENS.secondary,
                }}
              >
                <MessageCircle size={36} strokeWidth={2.2} />
              </div>

              <span
                style={{
                  fontFamily: BODY_FONT,
                  fontSize: 22,
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: TOKENS.primary,
                }}
              >
                05 / YOUR TAKE
              </span>

              <h2
                style={{
                  margin: 0,
                  fontFamily: DISPLAY_FONT,
                  fontSize: 60,
                  lineHeight: 1.06,
                  letterSpacing: '-0.025em',
                  color: TOKENS.textPrimary,
                }}
              >
                Comments mein{' '}
                <span style={{ color: TOKENS.secondary }}>batao</span>
              </h2>

              <p
                style={{
                  margin: 0,
                  fontFamily: BODY_FONT,
                  fontSize: 28,
                  fontWeight: 500,
                  lineHeight: 1.32,
                  color: TOKENS.textMuted,
                  maxWidth: 640,
                }}
              >
                Kya AI tools ko local laptop access dena chahiye? Apna view share karo.
              </p>
            </div>
          </div>
        </SafeArea>

        <KineticCaptions
          words={words}
          accentColor={TOKENS.secondary}
          fontSize={52}
          bottomOffset={48}
          exitFrames={14}
        />
      </AbsoluteFill>
    </SoftScene>
  );
};

/**
 * 5-beat miniature 3D diorama explainer matching the Hindi voiceover in
 * `public/audio/claudescanninglaptop.mp3`. Duration is driven strictly by ffprobe (+20f tail pad).
 */
export const ClaudeScanningLaptops: React.FC<ClaudeScanningLaptopsProps> = ({
  audioFile = DEFAULT_CLAUDE_AUDIO_FILE,
  hasAudio = true,
  timingMap,
  claimCaption = 'Claude aapke laptop ko scan kar raha hai?',
  threadCaption = 'Tech Twitter & hidden file scan snippet',
  proofCaption = 'No official proof yet — unverified claim',
  scopeCaption = 'AI device access & privacy boundary',
  outroCaption = 'Comments mein batao',
}) => {
  const { durationInFrames } = useVideoConfig();

  // Soft crossfades using SPRING_PRESETS.gentle (zero harsh wipes or linear slides).
  const transitionFrames = 24;
  const crossfadeTiming = usePhysicsTiming({
    preset: 'gentle',
    durationInFrames: transitionFrames,
  });

  // 4 TransitionSeries overlaps => sequence sum must equal durationInFrames + 4 * transitionFrames.
  const targetTotal = durationInFrames + transitionFrames * 4;
  const bs = timingMap?.beatSeconds;

  let durations: [number, number, number, number, number];
  if (
    bs &&
    typeof bs.claim === 'number' &&
    typeof bs.thread === 'number' &&
    typeof bs.proof === 'number' &&
    typeof bs.scope === 'number' &&
    typeof bs.outro === 'number' &&
    bs.claim > 0 &&
    bs.thread > 0 &&
    bs.proof > 0 &&
    bs.scope > 0 &&
    bs.outro > 0
  ) {
    const raw = [bs.claim, bs.thread, bs.proof, bs.scope, bs.outro];
    const sum = raw.reduce((a, b) => a + b, 0);
    const d0 = Math.round((raw[0] / sum) * targetTotal);
    const d1 = Math.round((raw[1] / sum) * targetTotal);
    const d2 = Math.round((raw[2] / sum) * targetTotal);
    const d3 = Math.round((raw[3] / sum) * targetTotal);
    durations = [d0, d1, d2, d3, targetTotal - d0 - d1 - d2 - d3];
  } else {
    const weights = timingMap?.beatWeights ?? DEFAULT_BEAT_WEIGHTS;
    const sum = weights.reduce((a, b) => a + b, 0) || 1;
    const d0 = Math.round((weights[0] / sum) * targetTotal);
    const d1 = Math.round((weights[1] / sum) * targetTotal);
    const d2 = Math.round((weights[2] / sum) * targetTotal);
    const d3 = Math.round((weights[3] / sum) * targetTotal);
    durations = [d0, d1, d2, d3, targetTotal - d0 - d1 - d2 - d3];
  }

  return (
    <AbsoluteFill style={{ backgroundColor: TOKENS.bg }}>
      {hasAudio ? <Audio src={staticFile(`audio/${audioFile}`)} /> : null}

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durations[0]}>
          <ClaimScene caption={claimCaption} cues={timingMap?.captions?.claim} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={physicsFade()}
          timing={crossfadeTiming}
        />

        <TransitionSeries.Sequence durationInFrames={durations[1]}>
          <ThreadScene caption={threadCaption} cues={timingMap?.captions?.thread} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={physicsFade()}
          timing={crossfadeTiming}
        />

        <TransitionSeries.Sequence durationInFrames={durations[2]}>
          <ProofScene caption={proofCaption} cues={timingMap?.captions?.proof} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={physicsFade()}
          timing={crossfadeTiming}
        />

        <TransitionSeries.Sequence durationInFrames={durations[3]}>
          <ScopeScene caption={scopeCaption} cues={timingMap?.captions?.scope} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={physicsFade()}
          timing={crossfadeTiming}
        />

        <TransitionSeries.Sequence durationInFrames={durations[4]}>
          <OutroScene caption={outroCaption} cues={timingMap?.captions?.outro} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
