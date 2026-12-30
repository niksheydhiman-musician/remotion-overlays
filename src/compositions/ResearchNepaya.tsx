import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { evolvePath } from '@remotion/paths';
import {
  ArrowRight,
  MessageCircle,
  MicOff,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
} from 'lucide-react';
import {
  BODY_FONT,
  Badge3D,
  ChapterHeader,
  ChapterProgressBar,
  DISPLAY_FONT,
  EASING,
  EditorialCornerMarks,
  KineticCaptions,
  LUMINOUS_TOKENS,
  LuminousCanvas,
  SafeArea,
  SoftScene,
  TransitionSeries,
  physicsFade,
  springProgress,
  usePhysicsTiming,
  type ChapterSegment,
  type SubtitleCue,
} from '../components';
import {
  DEFAULT_RESEARCH_AUDIO_FILE,
  DEFAULT_RESEARCH_DURATION_FRAMES,
  DEFAULT_RESEARCH_HINGLISH_CUES,
  DriftWrapper,
  LightCard,
  type ResearchBeatKey,
  type ResearchNepayaProps,
  type ResearchTimingMap,
} from './research-nepaya/shared';
import {
  AppsStudyScene,
  DataBrokersScene,
  SettingsPathsScene,
  WifiDiagramScene,
} from './research-nepaya/PayoffScenes';

export {
  DEFAULT_RESEARCH_AUDIO_FILE,
  DEFAULT_RESEARCH_DURATION_FRAMES,
  DEFAULT_RESEARCH_HINGLISH_CUES,
  type ResearchBeatKey,
  type ResearchNepayaProps,
  type ResearchTimingMap,
};

interface BeatCues {
  hinglishCues?: SubtitleCue[];
  devanagariCues?: SubtitleCue[];
}

/** 0–3s (Hook): Stat counter/card (17,000+ APPS, 0 MIC SPIES). */
const HookScene: React.FC<BeatCues> = ({ hinglishCues, devanagariCues }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const appsCount = Math.round(
    interpolate(frame, [2, 42], [0, 17000], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: EASING.outCubic,
    }),
  );

  const badgePop = springProgress(frame, fps, { delay: 14, preset: 'gentle' });

  return (
    <SoftScene enterFrames={12} exitFrames={18}>
      <AbsoluteFill>
        <LuminousCanvas tint="teal" phase={0} />

        <SafeArea>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28, paddingTop: 28 }}>
            <ChapterHeader
              theme="luminous"
              indexTag="01 / HOOK"
              accentColor={LUMINOUS_TOKENS.teal}
              align="center"
              title={
                <>
                  Phone Sach Mein
                  <br />
                  <span style={{ color: LUMINOUS_TOKENS.teal }}>Sun Raha</span> Hai?
                </>
              }
            />

            <DriftWrapper amplitudeX={5} amplitudeY={7} phase={0}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 22, alignItems: 'center' }}>
                <Badge3D
                  size={220}
                  shape="octahedron"
                  color={LUMINOUS_TOKENS.teal}
                  accentColor={LUMINOUS_TOKENS.amber}
                  startFrame={0}
                  exitFrames={14}
                  exitBufferFrames={6}
                  spinSpeed={0.55}
                />

                <div style={{ display: 'flex', gap: 20, width: '100%' }}>
                  <LightCard
                    dark
                    delay={4}
                    padding="30px 26px"
                    style={{ flex: 1, textAlign: 'center' }}
                  >
                    <div
                      style={{
                        fontFamily: DISPLAY_FONT,
                        fontSize: 64,
                        fontWeight: 700,
                        lineHeight: 1,
                        color: LUMINOUS_TOKENS.textOnDark,
                      }}
                    >
                      {appsCount.toLocaleString()}+
                    </div>
                    <div
                      style={{
                        fontFamily: BODY_FONT,
                        fontSize: 22,
                        fontWeight: 800,
                        letterSpacing: '0.09em',
                        textTransform: 'uppercase',
                        color: '#8BD3D5',
                        marginTop: 10,
                      }}
                    >
                      APPS TESTED
                    </div>
                  </LightCard>

                  <LightCard
                    delay={10}
                    padding="30px 26px"
                    accentBorder={`${LUMINOUS_TOKENS.sage}66`}
                    style={{
                      flex: 1,
                      textAlign: 'center',
                      opacity: badgePop,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: DISPLAY_FONT,
                        fontSize: 64,
                        fontWeight: 700,
                        lineHeight: 1,
                        color: LUMINOUS_TOKENS.sage,
                      }}
                    >
                      0
                    </div>
                    <div
                      style={{
                        fontFamily: BODY_FONT,
                        fontSize: 22,
                        fontWeight: 800,
                        letterSpacing: '0.09em',
                        textTransform: 'uppercase',
                        color: LUMINOUS_TOKENS.textPrimary,
                        marginTop: 10,
                      }}
                    >
                      MIC SPIES
                    </div>
                  </LightCard>
                </div>
              </div>
            </DriftWrapper>
          </div>
        </SafeArea>

        <KineticCaptions
          theme="luminous"
          hinglishCues={hinglishCues}
          devanagariCues={devanagariCues}
          accentColor={LUMINOUS_TOKENS.teal}
          fontSize={44}
          bottomOffset={76}
          startFrame={4}
          exitFrames={12}
        />
      </AbsoluteFill>
    </SoftScene>
  );
};

/** 3–10s (Story): Shoe-ad coincidence card (Shoes chat -> IG ad). */
const StoryScene: React.FC<BeatCues> = ({ hinglishCues, devanagariCues }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const arrowDraw = interpolate(frame, [28, 72], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASING.outCubic,
  });
  const d = 'M 140 16 L 140 94';
  const evolved = evolvePath(arrowDraw, d);
  const badgePop = springProgress(frame, fps, { delay: 62, preset: 'gentle' });

  return (
    <SoftScene enterFrames={18} exitFrames={18}>
      <AbsoluteFill>
        <LuminousCanvas tint="coral" phase={60} />

        <SafeArea>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24, paddingTop: 22 }}>
            <ChapterHeader
              theme="luminous"
              indexTag="02 / THE STORY"
              accentColor={LUMINOUS_TOKENS.coral}
              title={
                <>
                  Classic <span style={{ color: LUMINOUS_TOKENS.coral }}>Shoe-Ad</span>
                  <br />
                  Coincidence
                </>
              }
            />

            <DriftWrapper amplitudeX={4} amplitudeY={7} phase={24}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <LightCard
                  delay={6}
                  padding="28px 30px"
                  accentBorder={`${LUMINOUS_TOKENS.coral}55`}
                  style={{ width: '100%' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                    <div
                      style={{
                        width: 66,
                        height: 66,
                        borderRadius: 20,
                        backgroundColor: LUMINOUS_TOKENS.coralSoft,
                        color: LUMINOUS_TOKENS.coral,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <MessageCircle size={34} strokeWidth={2.2} />
                    </div>
                    <div>
                      <div
                        style={{
                          fontFamily: BODY_FONT,
                          fontSize: 18,
                          fontWeight: 800,
                          letterSpacing: '0.07em',
                          textTransform: 'uppercase',
                          color: LUMINOUS_TOKENS.coral,
                        }}
                      >
                        Casual Chat
                      </div>
                      <div
                        style={{
                          fontFamily: DISPLAY_FONT,
                          fontSize: 34,
                          fontWeight: 700,
                          color: LUMINOUS_TOKENS.textPrimary,
                          marginTop: 4,
                        }}
                      >
                        “Yaar, naye sneakers lene hain…”
                      </div>
                    </div>
                  </div>
                </LightCard>

                {/* Animated connector arrow */}
                <div
                  style={{
                    height: 112,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 14,
                  }}
                >
                  <svg width={280} height={112} viewBox="0 0 280 112">
                    <path
                      d={d}
                      fill="none"
                      stroke={LUMINOUS_TOKENS.amber}
                      strokeWidth={5}
                      strokeLinecap="round"
                      strokeDasharray={evolved.strokeDasharray}
                      strokeDashoffset={evolved.strokeDashoffset}
                    />
                    <path
                      d="M 126 82 L 140 98 L 154 82"
                      fill="none"
                      stroke={LUMINOUS_TOKENS.amber}
                      strokeWidth={5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      opacity={arrowDraw > 0.7 ? 1 : 0}
                    />
                  </svg>
                </div>

                <LightCard
                  delay={44}
                  dark
                  padding="28px 30px"
                  style={{ width: '100%' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                    <div
                      style={{
                        width: 66,
                        height: 66,
                        borderRadius: 20,
                        backgroundColor: 'rgba(79, 93, 158, 0.28)',
                        color: '#B6C0F0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <ShoppingBag size={34} strokeWidth={2.2} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          fontFamily: BODY_FONT,
                          fontSize: 18,
                          fontWeight: 800,
                          letterSpacing: '0.07em',
                          textTransform: 'uppercase',
                          color: '#B6C0F0',
                        }}
                      >
                        Instagram • Sponsored Ad
                      </div>
                      <div
                        style={{
                          fontFamily: DISPLAY_FONT,
                          fontSize: 34,
                          fontWeight: 700,
                          color: LUMINOUS_TOKENS.textOnDark,
                          marginTop: 4,
                        }}
                      >
                        Running Shoes — 30% Off
                      </div>
                    </div>
                  </div>
                </LightCard>

                <div
                  style={{
                    marginTop: 22,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '12px 24px',
                    borderRadius: 999,
                    backgroundColor: LUMINOUS_TOKENS.amberSoft,
                    border: `1.5px solid ${LUMINOUS_TOKENS.amber}55`,
                    opacity: badgePop,
                    transform: `translateY(${interpolate(badgePop, [0, 1], [12, 0])}px)`,
                  }}
                >
                  <Smartphone size={22} color={LUMINOUS_TOKENS.amber} strokeWidth={2.3} />
                  <span
                    style={{
                      fontFamily: BODY_FONT,
                      fontSize: 23,
                      fontWeight: 700,
                      color: LUMINOUS_TOKENS.textPrimary,
                    }}
                  >
                    Shoes chat <ArrowRight size={18} style={{ verticalAlign: 'middle' }} /> IG ad
                  </span>
                </div>
              </div>
            </DriftWrapper>
          </div>
        </SafeArea>

        <KineticCaptions
          theme="luminous"
          hinglishCues={hinglishCues}
          devanagariCues={devanagariCues}
          accentColor={LUMINOUS_TOKENS.coral}
          fontSize={42}
          bottomOffset={76}
          startFrame={8}
          exitFrames={14}
        />
      </AbsoluteFill>
    </SoftScene>
  );
};

/** 10–15s (Pivot): Clean 3D flip/reveal card ("No mic needed"). */
const PivotScene: React.FC<BeatCues> = ({ hinglishCues, devanagariCues }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const flip = interpolate(frame, [30, 68], [0, 180], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASING.inOutCubic,
  });

  const enter = springProgress(frame, fps, { delay: 4, preset: 'gentle' });

  return (
    <SoftScene enterFrames={18} exitFrames={18}>
      <AbsoluteFill>
        <LuminousCanvas tint="amber" phase={120} />

        <SafeArea>
          <div
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              paddingTop: 28,
              gap: 36,
            }}
          >
            <ChapterHeader
              theme="luminous"
              indexTag="03 / THE PIVOT"
              accentColor={LUMINOUS_TOKENS.amber}
              align="center"
              title={
                <>
                  Wait — What’s The
                  <br />
                  <span style={{ color: LUMINOUS_TOKENS.amber }}>Real</span> Trick?
                </>
              }
            />

            <div
              style={{
                width: 780,
                height: 440,
                perspective: 1400,
                marginTop: 26,
                opacity: enter,
                transform: `scale(${interpolate(enter, [0, 1], [0.94, 1])})`,
              }}
            >
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  transformStyle: 'preserve-3d',
                  transform: `rotateY(${flip}deg)`,
                }}
              >
                {/* Front face */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backfaceVisibility: 'hidden',
                    borderRadius: 36,
                    backgroundColor: LUMINOUS_TOKENS.surface,
                    border: `2px solid ${LUMINOUS_TOKENS.amber}55`,
                    boxShadow: LUMINOUS_TOKENS.shadow,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    padding: 40,
                    gap: 20,
                  }}
                >
                  <div
                    style={{
                      width: 84,
                      height: 84,
                      borderRadius: 26,
                      backgroundColor: LUMINOUS_TOKENS.amberSoft,
                      color: LUMINOUS_TOKENS.amber,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <MicOff size={44} strokeWidth={2.2} />
                  </div>
                  <div
                    style={{
                      fontFamily: DISPLAY_FONT,
                      fontSize: 54,
                      fontWeight: 700,
                      color: LUMINOUS_TOKENS.textPrimary,
                      lineHeight: 1.1,
                    }}
                  >
                    Mic On Hoga?
                  </div>
                  <div
                    style={{
                      fontFamily: BODY_FONT,
                      fontSize: 26,
                      fontWeight: 600,
                      color: LUMINOUS_TOKENS.textMuted,
                    }}
                  >
                    Most people blame secret recording…
                  </div>
                </div>

                {/* Back face (revealed reveal) */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    borderRadius: 36,
                    backgroundColor: LUMINOUS_TOKENS.slateCard,
                    border: `2px solid ${LUMINOUS_TOKENS.teal}88`,
                    boxShadow: '0 26px 64px rgba(30, 36, 48, 0.28)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    padding: 40,
                    gap: 20,
                  }}
                >
                  <div
                    style={{
                      width: 84,
                      height: 84,
                      borderRadius: 26,
                      backgroundColor: 'rgba(31, 138, 140, 0.24)',
                      color: '#8BD3D5',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <ShieldCheck size={44} strokeWidth={2.2} />
                  </div>
                  <div
                    style={{
                      fontFamily: DISPLAY_FONT,
                      fontSize: 64,
                      fontWeight: 700,
                      color: LUMINOUS_TOKENS.textOnDark,
                      lineHeight: 1.05,
                    }}
                  >
                    No mic needed.
                  </div>
                  <div
                    style={{
                      fontFamily: BODY_FONT,
                      fontSize: 26,
                      fontWeight: 600,
                      color: LUMINOUS_TOKENS.textOnDarkMuted,
                    }}
                  >
                    Data brokers &amp; Wi-Fi graphs know enough.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SafeArea>

        <KineticCaptions
          theme="luminous"
          hinglishCues={hinglishCues}
          devanagariCues={devanagariCues}
          accentColor={LUMINOUS_TOKENS.amber}
          fontSize={44}
          bottomOffset={76}
          startFrame={6}
          exitFrames={14}
        />
      </AbsoluteFill>
    </SoftScene>
  );
};

/** Last 3s (+ tail hold): Luminous share CTA card. */
const CtaScene: React.FC<BeatCues> = ({ hinglishCues, devanagariCues }) => {
  return (
    <SoftScene enterFrames={16} exitFrames={12}>
      <AbsoluteFill>
        <LuminousCanvas tint="sage" phase={260} />

        <SafeArea>
          <div
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              paddingBottom: 150,
              gap: 28,
            }}
          >
            <Badge3D
              size={220}
              shape="coin"
              color={LUMINOUS_TOKENS.teal}
              accentColor={LUMINOUS_TOKENS.amber}
              startFrame={0}
              exitFrames={12}
              exitBufferFrames={4}
              spinSpeed={0.5}
            />

            <LightCard
              dark
              delay={4}
              padding="38px 36px"
              style={{
                width: '100%',
                maxWidth: 780,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: 18,
              }}
            >
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: 20,
                  backgroundColor: 'rgba(200, 138, 46, 0.24)',
                  border: '1px solid rgba(200, 138, 46, 0.5)',
                  color: '#E7B96E',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Share2 size={34} strokeWidth={2.2} />
              </div>

              <span
                style={{
                  fontFamily: BODY_FONT,
                  fontSize: 20,
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#8BD3D5',
                }}
              >
                05 / SHARE THIS
              </span>

              <h2
                style={{
                  margin: 0,
                  fontFamily: DISPLAY_FONT,
                  fontSize: 56,
                  lineHeight: 1.08,
                  color: LUMINOUS_TOKENS.textOnDark,
                }}
              >
                Doston Ko <span style={{ color: '#E7B96E' }}>Share</span> Karo
              </h2>

              <p
                style={{
                  margin: 0,
                  fontFamily: BODY_FONT,
                  fontSize: 25,
                  fontWeight: 500,
                  lineHeight: 1.32,
                  color: LUMINOUS_TOKENS.textOnDarkMuted,
                }}
              >
                Aur save kar lo ye 3 privacy settings!
              </p>
            </LightCard>
          </div>
        </SafeArea>

        <KineticCaptions
          theme="luminous"
          hinglishCues={hinglishCues}
          devanagariCues={devanagariCues}
          accentColor={LUMINOUS_TOKENS.sage}
          fontSize={42}
          bottomOffset={76}
          startFrame={4}
          exitFrames={10}
        />
      </AbsoluteFill>
    </SoftScene>
  );
};

/**
 * 1080×1920 @ 30fps Luminous-Editorial explainer synced to `public/audio/researchnepaya.mp3`.
 * Exact duration is driven by ffprobe (+20f tail hold) via calculateMetadata.
 */
export const ResearchNepaya: React.FC<ResearchNepayaProps> = ({
  audioFile = DEFAULT_RESEARCH_AUDIO_FILE,
  hasAudio = true,
  timingMap,
  hinglishCues: topLevelHinglish,
  devanagariCues: topLevelDevanagari,
}) => {
  const { durationInFrames, fps } = useVideoConfig();

  const T = 20;
  const crossfadeTiming = usePhysicsTiming({
    preset: 'gentle',
    durationInFrames: T,
  });

  // Exact timeline allocation across 8 scenes (7 crossfades * 20f overlap = 140f).
  const hookVis = Math.min(Math.round((timingMap?.hookSeconds ?? 3) * fps), Math.round(durationInFrames * 0.1));
  const storyVis = Math.min(Math.round((timingMap?.storySeconds ?? 7) * fps), Math.round(durationInFrames * 0.15));
  const pivotVis = Math.min(Math.round((timingMap?.pivotSeconds ?? 5) * fps), Math.round(durationInFrames * 0.12));
  // Last 3s (+20f tail hold) reserved for CTA.
  const ctaVis = Math.min(
    Math.round((timingMap?.ctaSeconds ?? 3) * fps) + 20,
    Math.round(durationInFrames * 0.12),
  );

  const payoffVis = Math.max(240, durationInFrames - hookVis - storyVis - pivotVis - ctaVis);
  const [wApps, wBrokers, wWifi, wSettings] = timingMap?.payoffWeights ?? [0.24, 0.22, 0.24, 0.30];
  const wSum = wApps + wBrokers + wWifi + wSettings || 1;

  const appsVis = Math.round((wApps / wSum) * payoffVis);
  const brokersVis = Math.round((wBrokers / wSum) * payoffVis);
  const wifiVis = Math.round((wWifi / wSum) * payoffVis);
  const settingsVis = payoffVis - appsVis - brokersVis - wifiVis;

  // Compensate exact overlap at interior boundaries so rendered total === durationInFrames.
  const seqHook = hookVis + T / 2;
  const seqStory = storyVis + T;
  const seqPivot = pivotVis + T;
  const seqApps = appsVis + T;
  const seqBrokers = brokersVis + T;
  const seqWifi = wifiVis + T;
  const seqSettings = settingsVis + T;
  const seqCta = ctaVis + T / 2;

  const chapters: ChapterSegment[] = [
    { label: '01 / HOOK', weight: hookVis, accentColor: LUMINOUS_TOKENS.teal },
    { label: '02 / STORY', weight: storyVis, accentColor: LUMINOUS_TOKENS.coral },
    { label: '03 / PIVOT', weight: pivotVis, accentColor: LUMINOUS_TOKENS.amber },
    { label: '04 / APPS', weight: appsVis, accentColor: LUMINOUS_TOKENS.teal },
    { label: '04 / BROKERS', weight: brokersVis, accentColor: LUMINOUS_TOKENS.indigo },
    { label: '04 / WI-FI', weight: wifiVis, accentColor: LUMINOUS_TOKENS.coral },
    { label: '04 / SETTINGS', weight: settingsVis, accentColor: LUMINOUS_TOKENS.sage },
    { label: '05 / SHARE', weight: ctaVis, accentColor: LUMINOUS_TOKENS.sage },
  ];

  const cuesFor = (beat: ResearchBeatKey): BeatCues => {
    const beatH = timingMap?.hinglishCues?.[beat];
    const beatD = timingMap?.devanagariCues?.[beat];
    if (beatH && beatH.length > 0) return { hinglishCues: beatH };
    if (beatD && beatD.length > 0) return { devanagariCues: beatD };
    if (topLevelDevanagari && topLevelDevanagari.length > 0 && !topLevelHinglish) {
      return { devanagariCues: topLevelDevanagari };
    }
    return { hinglishCues: DEFAULT_RESEARCH_HINGLISH_CUES[beat] };
  };

  return (
    <AbsoluteFill style={{ backgroundColor: LUMINOUS_TOKENS.bgStart }}>
      {hasAudio ? <Audio src={staticFile(`audio/${audioFile}`)} /> : null}

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={seqHook}>
          <HookScene {...cuesFor('hook')} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={physicsFade()} timing={crossfadeTiming} />

        <TransitionSeries.Sequence durationInFrames={seqStory}>
          <StoryScene {...cuesFor('story')} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={physicsFade()} timing={crossfadeTiming} />

        <TransitionSeries.Sequence durationInFrames={seqPivot}>
          <PivotScene {...cuesFor('pivot')} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={physicsFade()} timing={crossfadeTiming} />

        <TransitionSeries.Sequence durationInFrames={seqApps}>
          <AppsStudyScene {...cuesFor('apps')} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={physicsFade()} timing={crossfadeTiming} />

        <TransitionSeries.Sequence durationInFrames={seqBrokers}>
          <DataBrokersScene {...cuesFor('brokers')} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={physicsFade()} timing={crossfadeTiming} />

        <TransitionSeries.Sequence durationInFrames={seqWifi}>
          <WifiDiagramScene {...cuesFor('wifi')} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={physicsFade()} timing={crossfadeTiming} />

        <TransitionSeries.Sequence durationInFrames={seqSettings}>
          <SettingsPathsScene {...cuesFor('settings')} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={physicsFade()} timing={crossfadeTiming} />

        <TransitionSeries.Sequence durationInFrames={seqCta}>
          <CtaScene {...cuesFor('cta')} />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <EditorialCornerMarks color="rgba(30, 36, 48, 0.22)" />
      <ChapterProgressBar theme="luminous" chapters={chapters} bottomOffset={10} />
    </AbsoluteFill>
  );
};
