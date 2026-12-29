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
  SafeArea,
  SoftScene,
  TransitionSeries,
  physicsFade,
  springProgress,
  usePhysicsTiming,
  type CaptionWord,
} from '../components';

const { fontFamily: displayFont } = loadSpaceGrotesk('normal', {
  weights: ['600', '700'],
  subsets: ['latin'],
});

const { fontFamily: bodyFont } = loadInter('normal', {
  weights: ['500', '600', '700', '800'],
  subsets: ['latin'],
});

export const DEFAULT_CLAUDE_AUDIO_FILE = 'claudescanninglaptop.mp3';

/** Measured duration of public/audio/claudescanninglaptop.mp3 (33.880813s @ 30fps + 20f tail pad). */
export const DEFAULT_CLAUDE_DURATION_FRAMES = Math.ceil(33.880813 * 30) + 20;

export interface TimedCaptionCue {
  text: string;
  /** Start timestamp in seconds relative to the beat start. */
  startSec: number;
  /** Optional end timestamp in seconds relative to the beat start. */
  endSec?: number;
  accent?: boolean;
}

export interface BeatTimingMap {
  /** Visible opening hook duration in seconds (default 2.4s). */
  hookSeconds?: number;
  /** Proportional weights for Beats 2–4 after the hook (default [0.33, 0.37, 0.30]). */
  beatWeights?: [number, number, number];
  /** Optional explicit per-beat durations in seconds (used instead of weights when all 3 are provided). */
  beatSeconds?: {
    scan?: number;
    insight?: number;
    takeaway?: number;
  };
  /** Optional exact transcript cues in seconds, keyed by beat. */
  captions?: {
    hook?: TimedCaptionCue[];
    scan?: TimedCaptionCue[];
    insight?: TimedCaptionCue[];
    takeaway?: TimedCaptionCue[];
  };
}

export interface ClaudeScanningLaptopsProps {
  /** Exact duration in frames injected by ffprobe in GitHub Actions (Math.ceil(dur * fps) + 20). */
  durationInFrames?: number;
  /** Filename inside public/audio/ (defaults to claudescanninglaptop.mp3). */
  audioFile?: string;
  /** Disabled automatically only if no audio file is available during a dry run. */
  hasAudio?: boolean;
  /** Configurable beat weights and transcript timestamps (in seconds) for exact voiceover sync. */
  timingMap?: BeatTimingMap;
  /** Optional caption line overrides when explicit per-word timestamps are not provided. */
  hookCaption?: string;
  scanCaption?: string;
  insightCaption?: string;
  takeawayCaption?: string;
}

const ACCENT_BLUE = '#38BDF8';
const ACCENT_YELLOW = '#FACC15';
const ACCENT_EMERALD = '#34D399';
const SURFACE_DARK = 'rgba(12, 16, 26, 0.88)';
const TEXT_PRIMARY = '#F8FAFC';
const TEXT_MUTED = '#CBD5E1';

/**
 * Converts either explicit transcript timestamps (seconds) or a plain line
 * distributed smoothly over the beat's available duration into CaptionWord[].
 */
function resolveBeatCaptionWords(
  text: string,
  accentWords: string[],
  beatDurationFrames: number,
  fps: number,
  cues?: TimedCaptionCue[],
  leadInFrames = 8,
  tailReserveFrames = 22,
): CaptionWord[] {
  if (cues && cues.length > 0) {
    return cues.map((cue) => ({
      text: cue.text,
      startFrame: Math.max(0, Math.round(cue.startSec * fps)),
      endFrame:
        typeof cue.endSec === 'number'
          ? Math.max(1, Math.round(cue.endSec * fps))
          : undefined,
      accent: cue.accent,
    }));
  }

  const tokens = text.trim().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];

  const accentSet = new Set(accentWords.map((w) => w.toLowerCase()));
  const usableFrames = Math.max(
    tokens.length * 4,
    beatDurationFrames - leadInFrames - tailReserveFrames,
  );
  const step = usableFrames / tokens.length;

  return tokens.map((token, idx) => ({
    text: token,
    startFrame: Math.round(leadInFrames + idx * step),
    endFrame: Math.round(leadInFrames + (idx + 1) * step),
    accent: accentSet.has(token.replace(/[^a-zA-Z0-9]/g, '').toLowerCase()),
  }));
}

const Backdrop: React.FC<{ pulseOffset?: number; tint?: 'blue' | 'amber' | 'emerald' }> = ({
  pulseOffset = 0,
  tint = 'blue',
}) => {
  const frame = useCurrentFrame();
  const driftX = Math.sin((frame + pulseOffset) / 64) * 24;
  const driftY = Math.cos((frame + pulseOffset) / 78) * 18;

  const secondaryGlow =
    tint === 'amber'
      ? 'rgba(250, 204, 21, 0.16)'
      : tint === 'emerald'
        ? 'rgba(52, 211, 153, 0.16)'
        : 'rgba(56, 189, 248, 0.20)';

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
          background: `radial-gradient(circle at ${28 + driftX * 0.15}% ${18 + driftY * 0.15}%, ${secondaryGlow}, transparent 50%), radial-gradient(circle at ${78 - driftX * 0.12}% ${72 - driftY * 0.1}%, rgba(250, 204, 21, 0.12), transparent 48%)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(148, 163, 184, 0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.055) 1px, transparent 1px)',
          backgroundSize: '68px 68px',
          maskImage: 'radial-gradient(circle at center, black 35%, transparent 92%)',
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Beat 1: Crisp opening visual hook referencing Claude scanning laptops.
 */
const HookIntroScene: React.FC<{
  caption: string;
  cues?: TimedCaptionCue[];
}> = ({ caption, cues }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const cardPop = springProgress(frame, fps, { delay: 2, preset: 'gentle' });
  const titlePop = springProgress(frame, fps, { delay: 5, preset: 'smooth' });
  const badgeTagPop = springProgress(frame, fps, { delay: 0, preset: 'smooth' });

  const scanProgress = interpolate(frame, [6, Math.max(24, durationInFrames - 28)], [0, 1], {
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

  const words = resolveBeatCaptionWords(
    caption,
    ['Claude', 'scanning'],
    durationInFrames,
    fps,
    cues,
    6,
    24,
  );

  return (
    <SoftScene enterFrames={14} exitFrames={22}>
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
              paddingTop: 42,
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
                fontSize: 24,
                fontWeight: 800,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                transform: `scale(${interpolate(badgeTagPop, [0, 1], [0.9, 1])})`,
                opacity: badgeTagPop,
              }}
            >
              <ScanSearch size={26} strokeWidth={2.4} />
              AI Security Breakdown
            </div>

            <h1
              style={{
                margin: 0,
                textAlign: 'center',
                fontSize: 74,
                fontWeight: 700,
                lineHeight: 1.05,
                letterSpacing: '-0.03em',
                color: TEXT_PRIMARY,
                opacity: titlePop,
                transform: `translateY(${interpolate(titlePop, [0, 1], [28, 0])}px)`,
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
                marginTop: 18,
                padding: '34px 36px 38px',
                borderRadius: 34,
                backgroundColor: SURFACE_DARK,
                border: '1.5px solid rgba(56, 189, 248, 0.34)',
                boxShadow:
                  '0 28px 80px rgba(0, 0, 0, 0.55), 0 0 56px rgba(56, 189, 248, 0.15)',
                transform: `translateY(${interpolate(cardPop, [0, 1], [44, 0])}px) scale(${interpolate(cardPop, [0, 1], [0.94, 1])})`,
                opacity: cardPop,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 26,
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

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {laptopRows.map((row, idx) => {
                  const rowPop = springProgress(frame, fps, {
                    delay: 8 + idx * 4,
                    preset: 'gentle',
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
                        transform: `translateX(${interpolate(rowPop, [0, 1], [-18, 0])}px)`,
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

              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  top: `${scanTop}%`,
                  height: 4,
                  background: `linear-gradient(90deg, transparent, ${ACCENT_BLUE}, ${ACCENT_YELLOW}, transparent)`,
                  boxShadow: `0 0 22px ${ACCENT_BLUE}, 0 0 36px ${ACCENT_YELLOW}`,
                }}
              />
            </div>
          </div>
        </SafeArea>

        {/* Positioned in the open upper-right corner clear of heading and card */}
        <Badge3D
          size={210}
          x={825}
          y={285}
          shape="octahedron"
          color={ACCENT_BLUE}
          accentColor={ACCENT_YELLOW}
          startFrame={2}
          exitFrames={18}
          exitBufferFrames={8}
          spinSpeed={0.6}
        />

        <KineticCaptions
          words={words}
          accentColor={ACCENT_YELLOW}
          fontSize={52}
          bottomOffset={52}
          exitFrames={18}
        />
      </AbsoluteFill>
    </SoftScene>
  );
};

/**
 * Beat 2: Local file access card with non-overlapping callout anchored cleanly below the card.
 */
const ScanScene: React.FC<{
  caption: string;
  cues?: TimedCaptionCue[];
}> = ({ caption, cues }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const panelPop = springProgress(frame, fps, { delay: 4, preset: 'gentle' });
  const words = resolveBeatCaptionWords(
    caption,
    ['folder', 'permission', 'access'],
    durationInFrames,
    fps,
    cues,
    12,
    26,
  );

  const scanEntries = [
    { label: '~/Documents', status: 'Prompt-checked', flag: false },
    { label: '~/Downloads', status: 'Flagged if open', flag: true },
    { label: '~/.ssh', status: 'Blocked by sandbox', flag: false },
    { label: 'Active Workspace', status: 'Explicit scope', flag: false },
  ];

  const laserProgress = (frame % 78) / 78;
  const laserY = interpolate(laserProgress, [0, 1], [14, 92], {
    easing: EASING.inOutCubic,
  });

  return (
    <SoftScene enterFrames={20} exitFrames={22}>
      <AbsoluteFill>
        <Backdrop pulseOffset={80} tint="amber" />

        <SafeArea>
          <div
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
              paddingTop: 36,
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
                fontSize: 23,
                fontWeight: 800,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              <Terminal size={24} />
              What Gets Checked
            </div>

            <h2
              style={{
                margin: 0,
                fontSize: 62,
                lineHeight: 1.06,
                letterSpacing: '-0.025em',
                color: TEXT_PRIMARY,
                opacity: panelPop,
                transform: `translateY(${interpolate(panelPop, [0, 1], [22, 0])}px)`,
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
                padding: '26px 28px',
                borderRadius: 30,
                backgroundColor: SURFACE_DARK,
                border: '1px solid rgba(255, 255, 255, 0.14)',
                boxShadow: '0 24px 64px rgba(0, 0, 0, 0.45)',
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
                opacity: panelPop,
                transform: `scale(${interpolate(panelPop, [0, 1], [0.96, 1])})`,
                overflow: 'hidden',
              }}
            >
              {scanEntries.map((entry, idx) => {
                const rowSpring = springProgress(frame, fps, {
                  delay: 10 + idx * 8,
                  preset: 'gentle',
                });
                return (
                  <div
                    key={entry.label}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 14,
                      padding: '19px 22px',
                      borderRadius: 18,
                      backgroundColor: entry.flag
                        ? 'rgba(250, 204, 21, 0.10)'
                        : 'rgba(255, 255, 255, 0.04)',
                      border: entry.flag
                        ? `1.5px solid ${ACCENT_YELLOW}`
                        : '1px solid rgba(255, 255, 255, 0.08)',
                      opacity: rowSpring,
                      transform: `translateX(${interpolate(rowSpring, [0, 1], [-22, 0])}px)`,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                      {entry.flag ? (
                        <ShieldAlert size={26} color={ACCENT_YELLOW} />
                      ) : (
                        <FolderSearch size={26} color={ACCENT_BLUE} />
                      )}
                      <span
                        style={{
                          fontFamily: bodyFont,
                          fontSize: 27,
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
                        fontSize: 21,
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
                  opacity: 0.78,
                }}
              />
            </div>
          </div>
        </SafeArea>

        {/* Anchored in the open gutter BELOW the card so it never crosses row labels or status pills */}
        <CalloutArrow
          fromX={330}
          fromY={1025}
          toX={760}
          toY={896}
          controlX={585}
          controlY={1025}
          label="Permission boundary"
          labelPlacement="below"
          color={ACCENT_YELLOW}
          startFrame={20}
          drawFrames={22}
          exitFrames={18}
        />

        <KineticCaptions
          words={words}
          accentColor={ACCENT_YELLOW}
          fontSize={50}
          bottomOffset={188}
          exitFrames={16}
        />

        <LowerThird
          eyebrow="Key Context"
          title="Scoped Access Only"
          subtitle="Tools only see paths you explicitly allow"
          accentColor={ACCENT_BLUE}
          icon={<ScanSearch size={30} strokeWidth={2.2} />}
          bottomOffset={20}
          startFrame={14}
          exitFrames={18}
        />
      </AbsoluteFill>
    </SoftScene>
  );
};

/**
 * Beat 3: Permission-flow explainer with clean top-right 3D torus and below-card callout arrow.
 */
const InsightScene: React.FC<{
  caption: string;
  cues?: TimedCaptionCue[];
}> = ({ caption, cues }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const words = resolveBeatCaptionWords(
    caption,
    ['approval', 'folders', 'control'],
    durationInFrames,
    fps,
    cues,
    12,
    26,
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
      color: ACCENT_EMERALD,
      icon: <ShieldCheck size={30} strokeWidth={2.2} />,
    },
  ];

  return (
    <SoftScene enterFrames={20} exitFrames={22}>
      <AbsoluteFill>
        <Backdrop pulseOffset={160} tint="blue" />

        <Badge3D
          size={220}
          x={820}
          y={290}
          shape="torus"
          color={ACCENT_BLUE}
          accentColor={ACCENT_YELLOW}
          startFrame={6}
          exitFrames={20}
          exitBufferFrames={8}
          spinSpeed={0.55}
        />

        <SafeArea>
          <div
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: 28,
              paddingTop: 44,
              fontFamily: displayFont,
            }}
          >
            <h2
              style={{
                margin: 0,
                maxWidth: 560,
                fontSize: 62,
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
                marginTop: 22,
              }}
            >
              {stages.map((stage, idx) => {
                const enter = springProgress(frame, fps, {
                  delay: 10 + idx * 14,
                  preset: 'gentle',
                });
                return (
                  <div
                    key={stage.title}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 22,
                      padding: '24px 26px',
                      borderRadius: 28,
                      backgroundColor: SURFACE_DARK,
                      border: `1.5px solid ${stage.color}55`,
                      boxShadow: '0 22px 54px rgba(0, 0, 0, 0.42)',
                      opacity: enter,
                      transform: `translateY(${interpolate(enter, [0, 1], [30, 0])}px) scale(${interpolate(enter, [0, 1], [0.96, 1])})`,
                    }}
                  >
                    <div
                      style={{
                        width: 64,
                        height: 64,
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
                          fontSize: 34,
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
                          fontSize: 25,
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

        {/* Anchored cleanly below Stage 3 so the arrow never crosses card copy or titles */}
        <CalloutArrow
          fromX={310}
          fromY={1075}
          toX={675}
          toY={940}
          controlX={515}
          controlY={1075}
          label="Control point"
          labelPlacement="below"
          color={ACCENT_BLUE}
          startFrame={28}
          drawFrames={22}
          exitFrames={18}
        />

        <KineticCaptions
          words={words}
          accentColor={ACCENT_YELLOW}
          fontSize={50}
          bottomOffset={64}
          exitFrames={16}
        />
      </AbsoluteFill>
    </SoftScene>
  );
};

/**
 * Beat 4: Closing retention checklist with stable 3D coin badge & closing lower-third.
 */
const TakeawayScene: React.FC<{
  caption: string;
  cues?: TimedCaptionCue[];
}> = ({ caption, cues }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const words = resolveBeatCaptionWords(
    caption,
    ['safe', 'scope', 'review'],
    durationInFrames,
    fps,
    cues,
    10,
    28,
  );

  const tips = [
    'Scope access to one project folder',
    'Never expose keys, tokens, or ~/.ssh',
    'Review every command before approving',
  ];

  const headerPop = springProgress(frame, fps, { delay: 4, preset: 'gentle' });

  return (
    <SoftScene enterFrames={20} exitFrames={20}>
      <AbsoluteFill>
        <Backdrop pulseOffset={240} tint="emerald" />

        <Badge3D
          size={230}
          x={502}
          y={315}
          shape="coin"
          color={ACCENT_YELLOW}
          accentColor={ACCENT_EMERALD}
          startFrame={4}
          exitFrames={20}
          exitBufferFrames={8}
          spinSpeed={0.6}
        />

        <SafeArea>
          <div
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              paddingTop: 280,
              gap: 26,
              fontFamily: displayFont,
            }}
          >
            <h2
              style={{
                margin: 0,
                textAlign: 'center',
                fontSize: 62,
                lineHeight: 1.05,
                letterSpacing: '-0.025em',
                color: TEXT_PRIMARY,
                opacity: headerPop,
                transform: `translateY(${interpolate(headerPop, [0, 1], [24, 0])}px)`,
              }}
            >
              Stay Safe in <span style={{ color: ACCENT_EMERALD }}>3 Steps</span>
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
                  delay: 12 + idx * 10,
                  preset: 'gentle',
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
                      transform: `translateX(${interpolate(rowPop, [0, 1], [-24, 0])}px)`,
                    }}
                  >
                    <CheckCircle2
                      size={32}
                      color={ACCENT_EMERALD}
                      strokeWidth={2.4}
                      style={{ flexShrink: 0 }}
                    />
                    <span
                      style={{
                        fontFamily: bodyFont,
                        fontSize: 29,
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
          words={words}
          accentColor={ACCENT_YELLOW}
          fontSize={50}
          bottomOffset={188}
          exitFrames={18}
        />

        <LowerThird
          eyebrow="Bottom Line"
          title="You Stay In Control"
          subtitle="Audit permissions & ship confidently"
          accentColor={ACCENT_EMERALD}
          icon={<ShieldCheck size={32} strokeWidth={2.2} />}
          bottomOffset={20}
          startFrame={12}
          exitFrames={20}
        />
      </AbsoluteFill>
    </SoftScene>
  );
};

/**
 * Full 1080x1920 @ 30fps explainer video synced to `public/audio/claudescanninglaptop.mp3`.
 * `durationInFrames` is driven strictly by ffprobe (+20f tail pad) via calculateMetadata.
 */
export const ClaudeScanningLaptops: React.FC<ClaudeScanningLaptopsProps> = ({
  audioFile = DEFAULT_CLAUDE_AUDIO_FILE,
  hasAudio = true,
  timingMap,
  hookCaption = 'Wait — is Claude scanning your laptop?',
  scanCaption = 'Always check folder access and permissions first',
  insightCaption = 'Your approval is the real control layer here',
  takeawayCaption = 'Scope it tight, stay safe, and review every step',
}) => {
  const { durationInFrames, fps } = useVideoConfig();

  // Longer, softer crossfades using SPRING_PRESETS.gentle (zero harsh horizontal wipes).
  const transitionFrames = 24;
  const crossfadeTiming = usePhysicsTiming({
    preset: 'gentle',
    durationInFrames: transitionFrames,
  });

  // Guarantee exact total length == durationInFrames after 3 TransitionSeries overlaps.
  const targetTotal = durationInFrames + transitionFrames * 3;
  const hookSeconds = timingMap?.hookSeconds ?? 2.4;
  const hookDuration = Math.min(
    Math.round(hookSeconds * fps) + transitionFrames,
    Math.max(72, Math.round(durationInFrames * 0.25)),
  );
  const remaining = Math.max(120, targetTotal - hookDuration);

  const bs = timingMap?.beatSeconds;
  let scanDuration: number;
  let insightDuration: number;
  let takeawayDuration: number;

  if (
    bs &&
    typeof bs.scan === 'number' &&
    typeof bs.insight === 'number' &&
    typeof bs.takeaway === 'number' &&
    bs.scan + bs.insight + bs.takeaway > 0
  ) {
    const sumSec = bs.scan + bs.insight + bs.takeaway;
    scanDuration = Math.round((bs.scan / sumSec) * remaining);
    insightDuration = Math.round((bs.insight / sumSec) * remaining);
    takeawayDuration = remaining - scanDuration - insightDuration;
  } else {
    const [wScan, wInsight, wTakeaway] = timingMap?.beatWeights ?? [0.33, 0.37, 0.3];
    const weightSum = wScan + wInsight + wTakeaway || 1;
    scanDuration = Math.round((wScan / weightSum) * remaining);
    insightDuration = Math.round((wInsight / weightSum) * remaining);
    takeawayDuration = remaining - scanDuration - insightDuration;
  }

  return (
    <AbsoluteFill style={{ backgroundColor: '#070B14' }}>
      {hasAudio ? <Audio src={staticFile(`audio/${audioFile}`)} /> : null}

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={hookDuration}>
          <HookIntroScene caption={hookCaption} cues={timingMap?.captions?.hook} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={physicsFade()}
          timing={crossfadeTiming}
        />

        <TransitionSeries.Sequence durationInFrames={scanDuration}>
          <ScanScene caption={scanCaption} cues={timingMap?.captions?.scan} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={physicsFade()}
          timing={crossfadeTiming}
        />

        <TransitionSeries.Sequence durationInFrames={insightDuration}>
          <InsightScene caption={insightCaption} cues={timingMap?.captions?.insight} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={physicsFade()}
          timing={crossfadeTiming}
        />

        <TransitionSeries.Sequence durationInFrames={takeawayDuration}>
          <TakeawayScene caption={takeawayCaption} cues={timingMap?.captions?.takeaway} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
