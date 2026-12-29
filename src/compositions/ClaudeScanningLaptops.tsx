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
  CheckCircle2,
  FolderSearch,
  Laptop,
  Lock,
  ScanSearch,
  ShieldAlert,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadSpaceGrotesk } from '@remotion/google-fonts/SpaceGrotesk';
import {
  Badge3D,
  CalloutArrow,
  EASING,
  KineticCaptions,
  LowerThird,
  MotionBlurScene,
  SafeArea,
  TransitionSeries,
  physicsSlide,
  physicsWipe,
  springProgress,
  usePhysicsTiming,
} from '../components';

const { fontFamily: displayFont } = loadSpaceGrotesk('normal', {
  weights: ['600', '700'],
  subsets: ['latin'],
});

const { fontFamily: bodyFont } = loadInter('normal', {
  weights: ['500', '600', '700', '800'],
  subsets: ['latin'],
});

export const CLAUDE_AUDIO_PATH = 'audio/Claude Scanning Laptops.mp3';

export interface ClaudeScanningLaptopsProps {
  /** Exact duration in frames injected by ffprobe in GitHub Actions. */
  durationInFrames?: number;
  /** Disabled automatically only if the MP3 is missing during a dry run. */
  hasAudio?: boolean;
  /** Optional override lines for word-by-word captions across the 4 beats. */
  hookCaption?: string;
  scanCaption?: string;
  insightCaption?: string;
  takeawayCaption?: string;
}

const ACCENT_BLUE = '#38BDF8';
const ACCENT_YELLOW = '#FACC15';
const SURFACE_DARK = 'rgba(12, 16, 26, 0.86)';
const TEXT_PRIMARY = '#F8FAFC';
const TEXT_MUTED = '#CBD5E1';

const Backdrop: React.FC<{ pulseOffset?: number; tint?: 'blue' | 'amber' | 'emerald' }> = ({
  pulseOffset = 0,
  tint = 'blue',
}) => {
  const frame = useCurrentFrame();
  const driftX = Math.sin((frame + pulseOffset) / 48) * 32;
  const driftY = Math.cos((frame + pulseOffset) / 60) * 26;

  const secondaryGlow =
    tint === 'amber'
      ? 'rgba(250, 204, 21, 0.20)'
      : tint === 'emerald'
        ? 'rgba(52, 211, 153, 0.18)'
        : 'rgba(56, 189, 248, 0.22)';

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#070B14',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: -120,
          background: `radial-gradient(circle at ${28 + driftX * 0.15}% ${18 + driftY * 0.15}%, ${secondaryGlow}, transparent 48%), radial-gradient(circle at ${78 - driftX * 0.12}% ${72 - driftY * 0.1}%, rgba(250, 204, 21, 0.14), transparent 46%)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(148, 163, 184, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.06) 1px, transparent 1px)',
          backgroundSize: '68px 68px',
          maskImage: 'radial-gradient(circle at center, black 35%, transparent 92%)',
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Beat 1: Crisp 2-second (60 visible frames) visual hook referencing Claude scanning laptops.
 */
const HookIntroScene: React.FC<{ caption: string }> = ({ caption }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const cardPop = springProgress(frame, fps, { delay: 2, preset: 'bouncy' });
  const titlePop = springProgress(frame, fps, { delay: 6, preset: 'snappy' });
  const badgeTagPop = springProgress(frame, fps, { delay: 0, preset: 'snappy' });

  const scanProgress = interpolate(frame, [6, 48], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASING.inOutCubic,
  });
  const scanTop = interpolate(scanProgress, [0, 1], [6, 92]);

  const laptopRows = [
    { name: 'Desktop/', width: '62%' },
    { name: 'Documents/', width: '78%' },
    { name: 'Projects/', width: '54%' },
  ];

  return (
    <MotionBlurScene shutterAngle={125} samples={5}>
      <AbsoluteFill>
        <Backdrop tint="blue" />

        <SafeArea>
          <div
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'flex-start',
              paddingTop: 34,
              gap: 30,
              fontFamily: displayFont,
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                padding: '12px 24px',
                borderRadius: 999,
                backgroundColor: 'rgba(250, 204, 21, 0.14)',
                border: `1.5px solid ${ACCENT_YELLOW}`,
                color: ACCENT_YELLOW,
                fontFamily: bodyFont,
                fontSize: 26,
                fontWeight: 800,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                transform: `scale(${interpolate(badgeTagPop, [0, 1], [0.75, 1])})`,
                opacity: badgeTagPop,
              }}
            >
              <ScanSearch size={28} strokeWidth={2.4} />
              AI Security Breakdown
            </div>

            <h1
              style={{
                margin: 0,
                textAlign: 'center',
                fontSize: 78,
                fontWeight: 700,
                lineHeight: 1.03,
                letterSpacing: '-0.03em',
                color: TEXT_PRIMARY,
                opacity: titlePop,
                transform: `translateY(${interpolate(titlePop, [0, 1], [38, 0])}px)`,
              }}
            >
              Is <span style={{ color: ACCENT_BLUE }}>Claude</span> Really
              <br />
              <span style={{ color: ACCENT_YELLOW }}>Scanning</span> Laptops?
            </h1>

            <div
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: 760,
                marginTop: 12,
                padding: '34px 36px 40px',
                borderRadius: 34,
                backgroundColor: SURFACE_DARK,
                border: '1.5px solid rgba(56, 189, 248, 0.35)',
                boxShadow:
                  '0 28px 80px rgba(0, 0, 0, 0.55), 0 0 60px rgba(56, 189, 248, 0.18)',
                transform: `translateY(${interpolate(cardPop, [0, 1], [70, 0])}px) scale(${interpolate(cardPop, [0, 1], [0.88, 1])})`,
                opacity: cardPop,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 28,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div
                    style={{
                      width: 58,
                      height: 58,
                      borderRadius: 18,
                      backgroundColor: 'rgba(56, 189, 248, 0.14)',
                      border: '1px solid rgba(56, 189, 248, 0.32)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: ACCENT_BLUE,
                    }}
                  >
                    <Laptop size={34} strokeWidth={2.2} />
                  </div>
                  <div>
                    <div
                      style={{
                        color: TEXT_PRIMARY,
                        fontSize: 32,
                        fontWeight: 700,
                      }}
                    >
                      Local Files Check
                    </div>
                    <div
                      style={{
                        color: TEXT_MUTED,
                        fontFamily: bodyFont,
                        fontSize: 22,
                        fontWeight: 600,
                      }}
                    >
                      Real-time scan sweep
                    </div>
                  </div>
                </div>
                <span
                  style={{
                    color: ACCENT_YELLOW,
                    fontFamily: bodyFont,
                    fontSize: 26,
                    fontWeight: 800,
                  }}
                >
                  {Math.round(scanProgress * 100)}%
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                {laptopRows.map((row, idx) => {
                  const rowPop = springProgress(frame, fps, {
                    delay: 10 + idx * 4,
                    preset: 'snappy',
                  });
                  return (
                    <div
                      key={row.name}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 16,
                        padding: '18px 22px',
                        borderRadius: 18,
                        backgroundColor: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        opacity: rowPop,
                        transform: `translateX(${interpolate(rowPop, [0, 1], [-28, 0])}px)`,
                      }}
                    >
                      <FolderSearch size={26} color={ACCENT_BLUE} />
                      <span
                        style={{
                          fontFamily: bodyFont,
                          fontSize: 26,
                          fontWeight: 700,
                          color: TEXT_PRIMARY,
                          width: 190,
                        }}
                      >
                        {row.name}
                      </span>
                      <div
                        style={{
                          flex: 1,
                          height: 12,
                          borderRadius: 999,
                          backgroundColor: 'rgba(255, 255, 255, 0.08)',
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          style={{
                            width: row.width,
                            height: '100%',
                            borderRadius: 999,
                            background: `linear-gradient(90deg, ${ACCENT_BLUE}, ${ACCENT_YELLOW})`,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Animated scanner laser line */}
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  top: `${scanTop}%`,
                  height: 4,
                  background: `linear-gradient(90deg, transparent, ${ACCENT_BLUE}, ${ACCENT_YELLOW}, transparent)`,
                  boxShadow: `0 0 26px ${ACCENT_BLUE}, 0 0 42px ${ACCENT_YELLOW}`,
                }}
              />
            </div>
          </div>
        </SafeArea>

        <Badge3D
          size={240}
          x={820}
          y={290}
          shape="octahedron"
          color={ACCENT_BLUE}
          accentColor={ACCENT_YELLOW}
          startFrame={2}
          exitFrames={10}
          spinSpeed={0.95}
        />

        <KineticCaptions
          text={caption}
          accentWords={['Claude', 'scanning']}
          accentColor={ACCENT_YELLOW}
          framesPerWord={6}
          startFrame={4}
          fontSize={56}
          bottomOffset={48}
          exitFrames={Math.min(10, Math.floor(durationInFrames * 0.16))}
        />
      </AbsoluteFill>
    </MotionBlurScene>
  );
};

/**
 * Beat 2: The scan / inspection visual with terminal rows, callout arrow, and lower-third.
 */
const ScanScene: React.FC<{ caption: string }> = ({ caption }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const panelPop = springProgress(frame, fps, { delay: 4, preset: 'smooth' });
  const framesPerWord = Math.max(
    5,
    Math.floor((durationInFrames - 24) / Math.max(1, caption.split(/\s+/).length)),
  );

  const scanEntries = [
    { label: '~/Documents', status: 'Prompt-checked', flag: false },
    { label: '~/Downloads', status: 'Flagged if open', flag: true },
    { label: '~/.ssh', status: 'Blocked by sandbox', flag: false },
    { label: 'Active Workspace', status: 'Explicit scope', flag: false },
  ];

  const laserProgress = ((frame % 66) / 66);
  const laserY = interpolate(laserProgress, [0, 1], [18, 90], {
    easing: EASING.inOutCubic,
  });

  return (
    <AbsoluteFill>
      <Backdrop pulseOffset={80} tint="amber" />

      <SafeArea>
        <div
          style={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: 26,
            paddingTop: 40,
            fontFamily: displayFont,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignSelf: 'flex-start',
              alignItems: 'center',
              gap: 12,
              padding: '10px 22px',
              borderRadius: 999,
              backgroundColor: 'rgba(56, 189, 248, 0.14)',
              border: `1px solid ${ACCENT_BLUE}`,
              color: ACCENT_BLUE,
              fontFamily: bodyFont,
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}
          >
            <Terminal size={26} />
            What Gets Checked
          </div>

          <h2
            style={{
              margin: 0,
              fontSize: 64,
              lineHeight: 1.06,
              letterSpacing: '-0.025em',
              color: TEXT_PRIMARY,
              opacity: panelPop,
              transform: `translateY(${interpolate(panelPop, [0, 1], [28, 0])}px)`,
            }}
          >
            How Local File Access
            <br />
            <span style={{ color: ACCENT_YELLOW }}>Actually Works</span>
          </h2>

          <div
            style={{
              position: 'relative',
              width: '100%',
              padding: '28px 30px',
              borderRadius: 30,
              backgroundColor: SURFACE_DARK,
              border: '1px solid rgba(255, 255, 255, 0.14)',
              boxShadow: '0 24px 64px rgba(0, 0, 0, 0.45)',
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
              opacity: panelPop,
              transform: `scale(${interpolate(panelPop, [0, 1], [0.94, 1])})`,
              overflow: 'hidden',
            }}
          >
            {scanEntries.map((entry, idx) => {
              const rowSpring = springProgress(frame, fps, {
                delay: 10 + idx * 8,
                preset: 'snappy',
              });
              return (
                <div
                  key={entry.label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 14,
                    padding: '20px 22px',
                    borderRadius: 18,
                    backgroundColor: entry.flag
                      ? 'rgba(250, 204, 21, 0.10)'
                      : 'rgba(255, 255, 255, 0.04)',
                    border: entry.flag
                      ? `1.5px solid ${ACCENT_YELLOW}`
                      : '1px solid rgba(255, 255, 255, 0.08)',
                    opacity: rowSpring,
                    transform: `translateX(${interpolate(rowSpring, [0, 1], [-36, 0])}px)`,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    {entry.flag ? (
                      <ShieldAlert size={28} color={ACCENT_YELLOW} />
                    ) : (
                      <FolderSearch size={28} color={ACCENT_BLUE} />
                    )}
                    <span
                      style={{
                        fontFamily: bodyFont,
                        fontSize: 28,
                        fontWeight: 700,
                        color: TEXT_PRIMARY,
                      }}
                    >
                      {entry.label}
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily: bodyFont,
                      fontSize: 22,
                      fontWeight: 700,
                      color: entry.flag ? ACCENT_YELLOW : TEXT_MUTED,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {entry.status}
                  </span>
                </div>
              );
            })}

            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: `${laserY}%`,
                height: 3,
                background: `linear-gradient(90deg, transparent, ${ACCENT_YELLOW}, transparent)`,
                boxShadow: `0 0 18px ${ACCENT_YELLOW}`,
                opacity: 0.85,
              }}
            />
          </div>
        </div>
      </SafeArea>

      <CalloutArrow
        fromX={280}
        fromY={1080}
        toX={640}
        toY={725}
        controlX={380}
        controlY={860}
        label="Permission boundary"
        color={ACCENT_YELLOW}
        startFrame={18}
        drawFrames={18}
        exitFrames={14}
      />

      <KineticCaptions
        text={caption}
        accentWords={['folder', 'permission', 'access']}
        accentColor={ACCENT_YELLOW}
        framesPerWord={framesPerWord}
        startFrame={8}
        fontSize={52}
        bottomOffset={195}
        exitFrames={12}
      />

      <LowerThird
        eyebrow="Key Context"
        title="Scoped Access Only"
        subtitle="Tools only see paths you explicitly allow"
        accentColor={ACCENT_BLUE}
        icon={<ScanSearch size={30} strokeWidth={2.2} />}
        bottomOffset={20}
        startFrame={12}
        exitFrames={14}
      />
    </AbsoluteFill>
  );
};

/**
 * Beat 3: Architecture / permission-flow explainer with 3D torus badge & motion blur.
 */
const InsightScene: React.FC<{ caption: string }> = ({ caption }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const framesPerWord = Math.max(
    5,
    Math.floor((durationInFrames - 26) / Math.max(1, caption.split(/\s+/).length)),
  );

  const stages = [
    {
      title: '1. Local Laptop',
      detail: 'Files stay on disk until a tool requests read access',
      color: ACCENT_BLUE,
      icon: <Laptop size={30} strokeWidth={2.2} />,
    },
    {
      title: '2. Permission Gate',
      detail: 'User approval defines exactly which folders are visible',
      color: ACCENT_YELLOW,
      icon: <Lock size={30} strokeWidth={2.2} />,
    },
    {
      title: '3. Active Context',
      detail: 'Only approved snippets are sent for reasoning',
      color: '#34D399',
      icon: <ShieldCheck size={30} strokeWidth={2.2} />,
    },
  ];

  return (
    <MotionBlurScene shutterAngle={105} samples={4}>
      <AbsoluteFill>
        <Backdrop pulseOffset={160} tint="blue" />

        <Badge3D
          size={260}
          x={820}
          y={330}
          shape="torus"
          color={ACCENT_BLUE}
          accentColor={ACCENT_YELLOW}
          startFrame={4}
          exitFrames={14}
          spinSpeed={0.7}
        />

        <SafeArea>
          <div
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
              paddingTop: 48,
              fontFamily: displayFont,
            }}
          >
            <h2
              style={{
                margin: 0,
                maxWidth: 620,
                fontSize: 64,
                lineHeight: 1.06,
                letterSpacing: '-0.025em',
                color: TEXT_PRIMARY,
              }}
            >
              Follow The
              <br />
              <span style={{ color: ACCENT_BLUE }}>Permission</span> Flow
            </h2>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 24,
                marginTop: 28,
              }}
            >
              {stages.map((stage, idx) => {
                const enter = springProgress(frame, fps, {
                  delay: 8 + idx * 14,
                  preset: 'bouncy',
                });
                return (
                  <div
                    key={stage.title}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 22,
                      padding: '26px 28px',
                      borderRadius: 28,
                      backgroundColor: SURFACE_DARK,
                      border: `1.5px solid ${stage.color}55`,
                      boxShadow: '0 22px 54px rgba(0, 0, 0, 0.42)',
                      opacity: enter,
                      transform: `translateY(${interpolate(enter, [0, 1], [44, 0])}px) scale(${interpolate(enter, [0, 1], [0.92, 1])})`,
                    }}
                  >
                    <div
                      style={{
                        width: 66,
                        height: 66,
                        borderRadius: 20,
                        backgroundColor: `${stage.color}22`,
                        border: `1px solid ${stage.color}66`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: stage.color,
                        flexShrink: 0,
                      }}
                    >
                      {stage.icon}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      <span
                        style={{
                          fontSize: 36,
                          fontWeight: 700,
                          color: TEXT_PRIMARY,
                          letterSpacing: '-0.02em',
                        }}
                      >
                        {stage.title}
                      </span>
                      <span
                        style={{
                          fontFamily: bodyFont,
                          fontSize: 26,
                          fontWeight: 500,
                          lineHeight: 1.25,
                          color: TEXT_MUTED,
                        }}
                      >
                        {stage.detail}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </SafeArea>

        <CalloutArrow
          fromX={745}
          fromY={600}
          toX={640}
          toY={775}
          controlX={760}
          controlY={720}
          label="Control point"
          color={ACCENT_BLUE}
          startFrame={26}
          drawFrames={18}
          exitFrames={14}
        />

        <KineticCaptions
          text={caption}
          accentWords={['approval', 'folders', 'control']}
          accentColor={ACCENT_YELLOW}
          framesPerWord={framesPerWord}
          startFrame={10}
          fontSize={52}
          bottomOffset={64}
          exitFrames={12}
        />
      </AbsoluteFill>
    </MotionBlurScene>
  );
};

/**
 * Beat 4: Closing retention checklist with 3D coin badge & closing lower-third.
 */
const TakeawayScene: React.FC<{ caption: string }> = ({ caption }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const framesPerWord = Math.max(
    5,
    Math.floor((durationInFrames - 24) / Math.max(1, caption.split(/\s+/).length)),
  );

  const tips = [
    'Scope access to one project folder',
    'Never expose keys, tokens, or ~/.ssh',
    'Review every command before approving',
  ];

  const headerPop = springProgress(frame, fps, { delay: 4, preset: 'smooth' });

  return (
    <AbsoluteFill>
      <Backdrop pulseOffset={240} tint="emerald" />

      <Badge3D
        size={250}
        x={500}
        y={315}
        shape="coin"
        color={ACCENT_YELLOW}
        accentColor="#34D399"
        startFrame={2}
        exitFrames={14}
        spinSpeed={0.85}
      />

      <SafeArea>
        <div
          style={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            paddingTop: 290,
            gap: 28,
            fontFamily: displayFont,
          }}
        >
          <h2
            style={{
              margin: 0,
              textAlign: 'center',
              fontSize: 64,
              lineHeight: 1.05,
              letterSpacing: '-0.025em',
              color: TEXT_PRIMARY,
              opacity: headerPop,
              transform: `translateY(${interpolate(headerPop, [0, 1], [30, 0])}px)`,
            }}
          >
            Stay Safe in <span style={{ color: '#34D399' }}>3 Steps</span>
          </h2>

          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
            }}
          >
            {tips.map((tip, idx) => {
              const rowPop = springProgress(frame, fps, {
                delay: 10 + idx * 10,
                preset: 'snappy',
              });
              return (
                <div
                  key={tip}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 18,
                    padding: '22px 26px',
                    borderRadius: 24,
                    backgroundColor: SURFACE_DARK,
                    border: '1px solid rgba(52, 211, 153, 0.35)',
                    boxShadow: '0 20px 46px rgba(0, 0, 0, 0.38)',
                    opacity: rowPop,
                    transform: `translateX(${interpolate(rowPop, [0, 1], [-34, 0])}px)`,
                  }}
                >
                  <CheckCircle2 size={34} color="#34D399" strokeWidth={2.4} style={{ flexShrink: 0 }} />
                  <span
                    style={{
                      fontFamily: bodyFont,
                      fontSize: 30,
                      fontWeight: 700,
                      color: TEXT_PRIMARY,
                      lineHeight: 1.2,
                    }}
                  >
                    {tip}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </SafeArea>

      <KineticCaptions
        text={caption}
        accentWords={['safe', 'scope', 'review']}
        accentColor={ACCENT_YELLOW}
        framesPerWord={framesPerWord}
        startFrame={8}
        fontSize={52}
        bottomOffset={195}
        exitFrames={12}
      />

      <LowerThird
        eyebrow="Bottom Line"
        title="You Stay In Control"
        subtitle="Audit permissions & ship confidently"
        accentColor="#34D399"
        icon={<ShieldCheck size={32} strokeWidth={2.2} />}
        bottomOffset={20}
        startFrame={10}
        exitFrames={16}
      />
    </AbsoluteFill>
  );
};

/**
 * Full 1080x1920 @ 30fps explainer video synced to `public/audio/Claude Scanning Laptops.mp3`.
 * `durationInFrames` is computed dynamically from the exact audio length via ffprobe in CI.
 */
export const ClaudeScanningLaptops: React.FC<ClaudeScanningLaptopsProps> = ({
  hasAudio = true,
  hookCaption = 'Wait — is Claude scanning your laptop?',
  scanCaption = 'Always check folder access and permissions first',
  insightCaption = 'Your approval is the real control layer here',
  takeawayCaption = 'Scope it tight, stay safe, and review every step',
}) => {
  const { durationInFrames } = useVideoConfig();

  const transitionFrames = 15;
  const transitionTiming = usePhysicsTiming({
    preset: 'smooth',
    durationInFrames: transitionFrames,
  });

  // Guarantee exact total length == durationInFrames after 3 TransitionSeries overlaps.
  const targetTotal = durationInFrames + transitionFrames * 3;
  // 2-second (60 visible frames) hook intro, plus 15f overlap => 75f sequence.
  const hookDuration = Math.min(75, Math.max(45, Math.round(durationInFrames * 0.25)));
  const remaining = Math.max(90, targetTotal - hookDuration);
  const scanDuration = Math.round(remaining * 0.32);
  const insightDuration = Math.round(remaining * 0.38);
  const takeawayDuration = remaining - scanDuration - insightDuration;

  return (
    <AbsoluteFill style={{ backgroundColor: '#070B14' }}>
      {hasAudio ? <Audio src={staticFile(CLAUDE_AUDIO_PATH)} /> : null}

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={hookDuration}>
          <HookIntroScene caption={hookCaption} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={physicsSlide('from-right')}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence durationInFrames={scanDuration}>
          <ScanScene caption={scanCaption} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={physicsWipe('from-bottom')}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence durationInFrames={insightDuration}>
          <InsightScene caption={insightCaption} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={physicsSlide('from-left')}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence durationInFrames={takeawayDuration}>
          <TakeawayScene caption={takeawayCaption} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
