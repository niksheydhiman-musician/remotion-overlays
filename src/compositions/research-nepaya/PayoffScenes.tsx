import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { evolvePath } from '@remotion/paths';
import {
  Activity,
  Building2,
  Clock,
  Layers,
  MapPin,
  MicOff,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Wifi,
} from 'lucide-react';
import {
  BODY_FONT,
  ChapterHeader,
  DISPLAY_FONT,
  EASING,
  KineticCaptions,
  LUMINOUS_TOKENS,
  LuminousCanvas,
  SafeArea,
  SoftScene,
  springProgress,
  type SubtitleCue,
} from '../../components';
import { DriftWrapper, LightCard } from './shared';

interface SubBeatProps {
  hinglishCues?: SubtitleCue[];
  devanagariCues?: SubtitleCue[];
}

/**
 * Payoff 4a: 17,260 Android apps (Northeastern 2018) — clean bar/pill breakdown.
 */
export const AppsStudyScene: React.FC<SubBeatProps> = ({ hinglishCues, devanagariCues }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bar1 = interpolate(frame, [26, 64], [0, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const bar2 = interpolate(frame, [26, 76], [0, 0.78], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASING.outCubic,
  });
  const bar3 = interpolate(frame, [38, 86], [0, 0.62], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASING.outCubic,
  });

  const count = Math.round(
    interpolate(frame, [8, 52], [0, 17260], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: EASING.outCubic,
    }),
  );

  const bars = [
    {
      label: 'Secret audio recording',
      value: '0 apps',
      progress: bar1,
      color: LUMINOUS_TOKENS.sage,
      softBg: LUMINOUS_TOKENS.sageSoft,
      icon: <MicOff size={24} strokeWidth={2.2} />,
      note: 'Zero evidence found',
    },
    {
      label: 'Screen-activity signals',
      value: 'Captured',
      progress: bar2,
      color: LUMINOUS_TOKENS.teal,
      softBg: LUMINOUS_TOKENS.tealSoft,
      icon: <Activity size={24} strokeWidth={2.2} />,
      note: 'Screenshots, video & touch events',
    },
    {
      label: 'Third-party tracker SDKs',
      value: 'Shared',
      progress: bar3,
      color: LUMINOUS_TOKENS.indigo,
      softBg: LUMINOUS_TOKENS.indigoSoft,
      icon: <Layers size={24} strokeWidth={2.2} />,
      note: 'Sent to analytics & ad partners',
    },
  ];

  return (
    <SoftScene enterFrames={18} exitFrames={18}>
      <AbsoluteFill>
        <LuminousCanvas tint="teal" phase={40} />

        <SafeArea>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24, paddingTop: 18 }}>
            <ChapterHeader
              theme="luminous"
              indexTag="04 / PAYOFF • PART 1"
              accentColor={LUMINOUS_TOKENS.teal}
              title={
                <>
                  <span style={{ color: LUMINOUS_TOKENS.teal }}>{count.toLocaleString()}</span> Android Apps
                  <br />
                  Actually Tested
                </>
              }
            />

            <DriftWrapper amplitudeX={4} amplitudeY={6} phase={12}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <LightCard dark padding="24px 28px" delay={6}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 16,
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontFamily: BODY_FONT,
                          fontSize: 18,
                          fontWeight: 700,
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          color: LUMINOUS_TOKENS.textOnDarkMuted,
                        }}
                      >
                        Source Study
                      </div>
                      <div
                        style={{
                          fontFamily: DISPLAY_FONT,
                          fontSize: 32,
                          fontWeight: 700,
                          color: LUMINOUS_TOKENS.textOnDark,
                          marginTop: 4,
                        }}
                      >
                        Northeastern University • 2018
                      </div>
                    </div>
                    <div
                      style={{
                        padding: '10px 18px',
                        borderRadius: 999,
                        backgroundColor: 'rgba(74, 139, 111, 0.24)',
                        border: '1px solid rgba(74, 139, 111, 0.55)',
                        fontFamily: BODY_FONT,
                        fontSize: 20,
                        fontWeight: 800,
                        color: '#A7D7BE',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      0 Mic Spies
                    </div>
                  </div>
                </LightCard>

                {bars.map((item, idx) => {
                  const rowPop = springProgress(frame, fps, {
                    delay: 14 + idx * 10,
                    preset: 'gentle',
                  });
                  return (
                    <LightCard
                      key={item.label}
                      delay={14 + idx * 10}
                      padding="22px 26px"
                      accentBorder={`${item.color}38`}
                      style={{ opacity: rowPop }}
                    >
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 12,
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                            <div
                              style={{
                                width: 46,
                                height: 46,
                                borderRadius: 14,
                                backgroundColor: item.softBg,
                                color: item.color,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                              }}
                            >
                              {item.icon}
                            </div>
                            <div>
                              <div
                                style={{
                                  fontFamily: BODY_FONT,
                                  fontSize: 24,
                                  fontWeight: 800,
                                  color: LUMINOUS_TOKENS.textPrimary,
                                }}
                              >
                                {item.label}
                              </div>
                              <div
                                style={{
                                  fontFamily: BODY_FONT,
                                  fontSize: 19,
                                  fontWeight: 500,
                                  color: LUMINOUS_TOKENS.textMuted,
                                }}
                              >
                                {item.note}
                              </div>
                            </div>
                          </div>

                          <span
                            style={{
                              padding: '6px 14px',
                              borderRadius: 999,
                              backgroundColor: item.softBg,
                              color: item.color,
                              fontFamily: BODY_FONT,
                              fontSize: 20,
                              fontWeight: 800,
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {item.value}
                          </span>
                        </div>

                        <div
                          style={{
                            width: '100%',
                            height: 14,
                            borderRadius: 999,
                            backgroundColor: 'rgba(30, 36, 48, 0.08)',
                            overflow: 'hidden',
                          }}
                        >
                          <div
                            style={{
                              width: `${Math.max(item.progress * 100, item.progress === 0 ? 2 : 0)}%`,
                              height: '100%',
                              borderRadius: 999,
                              backgroundColor: item.color,
                            }}
                          />
                        </div>
                      </div>
                    </LightCard>
                  );
                })}
              </div>
            </DriftWrapper>
          </div>
        </SafeArea>

        <KineticCaptions
          theme="luminous"
          hinglishCues={hinglishCues}
          devanagariCues={devanagariCues}
          accentColor={LUMINOUS_TOKENS.teal}
          fontSize={42}
          bottomOffset={76}
          startFrame={8}
          exitFrames={14}
        />
      </AbsoluteFill>
    </SoftScene>
  );
};

/**
 * Payoff 4b: 2,230 companies (Consumer Reports) — radial/node summary card.
 */
export const DataBrokersScene: React.FC<SubBeatProps> = ({ hinglishCues, devanagariCues }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const count = Math.round(
    interpolate(frame, [6, 52], [0, 2230], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: EASING.outCubic,
    }),
  );

  // Local SVG box coordinates (width: 860, height: 610)
  const cx = 430;
  const cy = 305;

  const nodes = [
    {
      label: 'Search',
      sub: 'Queries & browsing',
      x: 165,
      y: 120,
      color: LUMINOUS_TOKENS.teal,
      softBg: LUMINOUS_TOKENS.tealSoft,
      icon: <Search size={28} strokeWidth={2.2} />,
      delay: 14,
    },
    {
      label: 'Location',
      sub: 'Store & home visits',
      x: 695,
      y: 120,
      color: LUMINOUS_TOKENS.coral,
      softBg: LUMINOUS_TOKENS.coralSoft,
      icon: <MapPin size={28} strokeWidth={2.2} />,
      delay: 22,
    },
    {
      label: 'Purchases',
      sub: 'Receipts & orders',
      x: 165,
      y: 490,
      color: LUMINOUS_TOKENS.amber,
      softBg: LUMINOUS_TOKENS.amberSoft,
      icon: <ShoppingBag size={28} strokeWidth={2.2} />,
      delay: 30,
    },
    {
      label: 'Dwell time',
      sub: 'How long you pause',
      x: 695,
      y: 490,
      color: LUMINOUS_TOKENS.indigo,
      softBg: LUMINOUS_TOKENS.indigoSoft,
      icon: <Clock size={28} strokeWidth={2.2} />,
      delay: 38,
    },
  ];

  const corePop = springProgress(frame, fps, { delay: 4, preset: 'gentle' });

  return (
    <SoftScene enterFrames={18} exitFrames={18}>
      <AbsoluteFill>
        <LuminousCanvas tint="indigo" phase={90} />

        <SafeArea>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22, paddingTop: 18 }}>
            <ChapterHeader
              theme="luminous"
              indexTag="04 / PAYOFF • PART 2"
              accentColor={LUMINOUS_TOKENS.indigo}
              title={
                <>
                  <span style={{ color: LUMINOUS_TOKENS.indigo }}>{count.toLocaleString()}</span> Companies
                  <br />
                  Sharing Your Signals
                </>
              }
            />

            <DriftWrapper amplitudeX={5} amplitudeY={6} phase={30}>
              <div
                style={{
                  position: 'relative',
                  width: 860,
                  height: 610,
                  borderRadius: 32,
                  backgroundColor: LUMINOUS_TOKENS.surface,
                  border: `1.5px solid ${LUMINOUS_TOKENS.border}`,
                  boxShadow: LUMINOUS_TOKENS.shadow,
                  overflow: 'hidden',
                }}
              >
                <svg
                  width={860}
                  height={610}
                  viewBox="0 0 860 610"
                  style={{ position: 'absolute', inset: 0 }}
                >
                  <circle
                    cx={cx}
                    cy={cy}
                    r={182}
                    fill="none"
                    stroke="rgba(30, 36, 48, 0.08)"
                    strokeWidth={2}
                    strokeDasharray="8 10"
                  />
                  {nodes.map((node, idx) => {
                    const draw = interpolate(
                      frame,
                      [node.delay - 4, node.delay + 22],
                      [0, 1],
                      {
                        extrapolateLeft: 'clamp',
                        extrapolateRight: 'clamp',
                        easing: EASING.outCubic,
                      },
                    );
                    const pathD = `M ${cx} ${cy} Q ${(cx + node.x) / 2} ${cy} ${node.x} ${node.y}`;
                    const evolved = evolvePath(draw, pathD);
                    return (
                      <path
                        key={idx}
                        d={pathD}
                        fill="none"
                        stroke={node.color}
                        strokeWidth={4}
                        strokeLinecap="round"
                        strokeDasharray={evolved.strokeDasharray}
                        strokeDashoffset={evolved.strokeDashoffset}
                        opacity={0.72}
                      />
                    );
                  })}
                </svg>

                {/* Center muted-slate hub */}
                <div
                  style={{
                    position: 'absolute',
                    left: cx - 122,
                    top: cy - 122,
                    width: 244,
                    height: 244,
                    borderRadius: 999,
                    backgroundColor: LUMINOUS_TOKENS.slateCard,
                    boxShadow: '0 22px 48px rgba(30, 36, 48, 0.24)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    gap: 6,
                    transform: `scale(${interpolate(corePop, [0, 1], [0.88, 1])})`,
                    opacity: corePop,
                    padding: 20,
                    boxSizing: 'border-box',
                  }}
                >
                  <Building2 size={30} color="#9AD7D8" strokeWidth={2} />
                  <div
                    style={{
                      fontFamily: DISPLAY_FONT,
                      fontSize: 48,
                      fontWeight: 700,
                      lineHeight: 1,
                      color: LUMINOUS_TOKENS.textOnDark,
                    }}
                  >
                    {count.toLocaleString()}
                  </div>
                  <div
                    style={{
                      fontFamily: BODY_FONT,
                      fontSize: 17,
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      color: LUMINOUS_TOKENS.textOnDarkMuted,
                    }}
                  >
                    Consumer Reports
                  </div>
                </div>

                {/* 4 surrounding signal nodes */}
                {nodes.map((node) => {
                  const pop = springProgress(frame, fps, {
                    delay: node.delay,
                    preset: 'gentle',
                  });
                  return (
                    <div
                      key={node.label}
                      style={{
                        position: 'absolute',
                        left: node.x - 135,
                        top: node.y - 62,
                        width: 270,
                        padding: '18px 20px',
                        borderRadius: 24,
                        backgroundColor: '#FFFFFF',
                        border: `1.5px solid ${node.color}55`,
                        boxShadow: LUMINOUS_TOKENS.shadowSoft,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 14,
                        opacity: pop,
                        transform: `scale(${interpolate(pop, [0, 1], [0.9, 1])})`,
                        boxSizing: 'border-box',
                      }}
                    >
                      <div
                        style={{
                          width: 52,
                          height: 52,
                          borderRadius: 16,
                          backgroundColor: node.softBg,
                          color: node.color,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        {node.icon}
                      </div>
                      <div>
                        <div
                          style={{
                            fontFamily: DISPLAY_FONT,
                            fontSize: 26,
                            fontWeight: 700,
                            color: LUMINOUS_TOKENS.textPrimary,
                            lineHeight: 1.1,
                          }}
                        >
                          {node.label}
                        </div>
                        <div
                          style={{
                            fontFamily: BODY_FONT,
                            fontSize: 18,
                            fontWeight: 500,
                            color: LUMINOUS_TOKENS.textMuted,
                            marginTop: 2,
                          }}
                        >
                          {node.sub}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </DriftWrapper>
          </div>
        </SafeArea>

        <KineticCaptions
          theme="luminous"
          hinglishCues={hinglishCues}
          devanagariCues={devanagariCues}
          accentColor={LUMINOUS_TOKENS.indigo}
          fontSize={42}
          bottomOffset={76}
          startFrame={8}
          exitFrames={14}
        />
      </AbsoluteFill>
    </SoftScene>
  );
};

/**
 * Payoff 4c: Two phones on one Wi-Fi diagram.
 */
export const WifiDiagramScene: React.FC<SubBeatProps> = ({ hinglishCues, devanagariCues }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftPhonePop = springProgress(frame, fps, { delay: 6, preset: 'gentle' });
  const routerPop = springProgress(frame, fps, { delay: 14, preset: 'gentle' });
  const rightPhonePop = springProgress(frame, fps, { delay: 24, preset: 'gentle' });

  const leftArcDraw = interpolate(frame, [20, 58], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASING.outCubic,
  });
  const rightArcDraw = interpolate(frame, [52, 92], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASING.outCubic,
  });

  const leftArc = 'M 190 250 Q 305 110 430 165';
  const rightArc = 'M 430 165 Q 555 110 670 250';
  const evolvedLeft = evolvePath(leftArcDraw, leftArc);
  const evolvedRight = evolvePath(rightArcDraw, rightArc);

  const pulse = ((frame % 54) / 54);
  const pulseR = interpolate(pulse, [0, 1], [46, 108], { easing: EASING.outCubic });
  const pulseOp = interpolate(pulse, [0, 0.25, 1], [0, 0.42, 0]);

  const phoneCard = (
    title: string,
    sub: string,
    bubbleTitle: string,
    bubbleBody: string,
    accent: string,
    softBg: string,
    pop: number,
  ) => (
    <div
      style={{
        width: 290,
        padding: 16,
        borderRadius: 42,
        backgroundColor: LUMINOUS_TOKENS.slateCard,
        boxShadow: '0 24px 50px rgba(30, 36, 48, 0.20)',
        opacity: pop,
        transform: `translateY(${interpolate(pop, [0, 1], [24, 0])}px)`,
      }}
    >
      <div
        style={{
          borderRadius: 30,
          backgroundColor: '#FFFFFF',
          padding: '26px 20px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 16,
          minHeight: 330,
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            width: 56,
            height: 8,
            borderRadius: 999,
            backgroundColor: 'rgba(30, 36, 48, 0.14)',
          }}
        />
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 18,
            backgroundColor: softBg,
            color: accent,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Smartphone size={30} strokeWidth={2.2} />
        </div>
        <div>
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontSize: 28,
              fontWeight: 700,
              color: LUMINOUS_TOKENS.textPrimary,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontFamily: BODY_FONT,
              fontSize: 19,
              fontWeight: 600,
              color: LUMINOUS_TOKENS.textMuted,
              marginTop: 2,
            }}
          >
            {sub}
          </div>
        </div>
        <div
          style={{
            width: '100%',
            padding: '14px 12px',
            borderRadius: 18,
            backgroundColor: softBg,
            border: `1.5px solid ${accent}44`,
          }}
        >
          <div
            style={{
              fontFamily: BODY_FONT,
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              color: accent,
            }}
          >
            {bubbleTitle}
          </div>
          <div
            style={{
              fontFamily: BODY_FONT,
              fontSize: 20,
              fontWeight: 700,
              color: LUMINOUS_TOKENS.textPrimary,
              marginTop: 4,
            }}
          >
            {bubbleBody}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <SoftScene enterFrames={18} exitFrames={18}>
      <AbsoluteFill>
        <LuminousCanvas tint="coral" phase={140} />

        <SafeArea>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22, paddingTop: 18 }}>
            <ChapterHeader
              theme="luminous"
              indexTag="04 / PAYOFF • PART 3"
              accentColor={LUMINOUS_TOKENS.coral}
              title={
                <>
                  Two Phones, One{' '}
                  <span style={{ color: LUMINOUS_TOKENS.coral }}>Wi-Fi</span>
                  <br />
                  Shared Ad Graph
                </>
              }
            />

            <DriftWrapper amplitudeX={4} amplitudeY={6} phase={55}>
              <div
                style={{
                  position: 'relative',
                  width: 860,
                  height: 620,
                  borderRadius: 32,
                  backgroundColor: LUMINOUS_TOKENS.surface,
                  border: `1.5px solid ${LUMINOUS_TOKENS.border}`,
                  boxShadow: LUMINOUS_TOKENS.shadow,
                  overflow: 'hidden',
                }}
              >
                <svg
                  width={860}
                  height={620}
                  viewBox="0 0 860 620"
                  style={{ position: 'absolute', inset: 0 }}
                >
                  <circle
                    cx={430}
                    cy={165}
                    r={pulseR}
                    fill="none"
                    stroke={LUMINOUS_TOKENS.teal}
                    strokeWidth={3}
                    opacity={pulseOp}
                  />
                  <path
                    d={leftArc}
                    fill="none"
                    stroke={LUMINOUS_TOKENS.coral}
                    strokeWidth={5}
                    strokeLinecap="round"
                    strokeDasharray={evolvedLeft.strokeDasharray}
                    strokeDashoffset={evolvedLeft.strokeDashoffset}
                  />
                  <path
                    d={rightArc}
                    fill="none"
                    stroke={LUMINOUS_TOKENS.teal}
                    strokeWidth={5}
                    strokeLinecap="round"
                    strokeDasharray={evolvedRight.strokeDasharray}
                    strokeDashoffset={evolvedRight.strokeDashoffset}
                  />
                </svg>

                {/* Shared router node */}
                <div
                  style={{
                    position: 'absolute',
                    left: 430 - 115,
                    top: 66,
                    width: 230,
                    padding: '16px 18px',
                    borderRadius: 24,
                    backgroundColor: LUMINOUS_TOKENS.slateCard,
                    boxShadow: '0 18px 40px rgba(30, 36, 48, 0.22)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 6,
                    opacity: routerPop,
                    transform: `scale(${interpolate(routerPop, [0, 1], [0.9, 1])})`,
                  }}
                >
                  <Wifi size={36} color="#8BD3D5" strokeWidth={2.2} />
                  <div
                    style={{
                      fontFamily: DISPLAY_FONT,
                      fontSize: 22,
                      fontWeight: 700,
                      color: LUMINOUS_TOKENS.textOnDark,
                    }}
                  >
                    Shared Home Wi-Fi
                  </div>
                  <div
                    style={{
                      fontFamily: BODY_FONT,
                      fontSize: 16,
                      fontWeight: 700,
                      color: '#E7B96E',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                    }}
                  >
                    Same Public IP
                  </div>
                </div>

                {/* Two sleek phone frames */}
                <div
                  style={{
                    position: 'absolute',
                    left: 44,
                    right: 44,
                    bottom: 36,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                  }}
                >
                  {phoneCard(
                    'Phone A',
                    'Friend / Family',
                    'Action',
                    'Searches "Running Shoes"',
                    LUMINOUS_TOKENS.coral,
                    LUMINOUS_TOKENS.coralSoft,
                    leftPhonePop,
                  )}
                  {phoneCard(
                    'Phone B',
                    'Your Phone',
                    'Result',
                    'Gets Shoe Ad on IG!',
                    LUMINOUS_TOKENS.teal,
                    LUMINOUS_TOKENS.tealSoft,
                    rightPhonePop,
                  )}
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

/**
 * Payoff 4d: Three exact settings paths + note badge ("Tracking band nahi hogi, kam hogi.").
 */
export const SettingsPathsScene: React.FC<SubBeatProps> = ({ hinglishCues, devanagariCues }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items = [
    {
      num: '1',
      label: 'iPhone:',
      path: 'Tracking requests off',
      color: LUMINOUS_TOKENS.teal,
      softBg: LUMINOUS_TOKENS.tealSoft,
    },
    {
      num: '2',
      label: 'Android:',
      path: 'Ads settings -> Delete Advertising ID',
      color: LUMINOUS_TOKENS.indigo,
      softBg: LUMINOUS_TOKENS.indigoSoft,
    },
    {
      num: '3',
      label: 'Instagram:',
      path: 'Accounts Center -> "Your activity off Meta technologies" -> Clear',
      color: LUMINOUS_TOKENS.coral,
      softBg: LUMINOUS_TOKENS.coralSoft,
    },
  ];

  const notePop = springProgress(frame, fps, { delay: 56, preset: 'gentle' });

  return (
    <SoftScene enterFrames={18} exitFrames={18}>
      <AbsoluteFill>
        <LuminousCanvas tint="sage" phase={200} />

        <SafeArea>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22, paddingTop: 18 }}>
            <ChapterHeader
              theme="luminous"
              indexTag="04 / PAYOFF • ACTION STEPS"
              accentColor={LUMINOUS_TOKENS.sage}
              title={
                <>
                  3 Quick <span style={{ color: LUMINOUS_TOKENS.sage }}>Settings</span>
                  <br />
                  To Trim Tracking
                </>
              }
            />

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 6 }}>
              {items.map((item, idx) => (
                <LightCard
                  key={item.num}
                  delay={12 + idx * 14}
                  padding="24px 26px"
                  accentBorder={`${item.color}44`}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 18 }}>
                    <div
                      style={{
                        width: 52,
                        height: 52,
                        borderRadius: 16,
                        backgroundColor: item.softBg,
                        color: item.color,
                        fontFamily: DISPLAY_FONT,
                        fontSize: 28,
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {item.num}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          fontFamily: DISPLAY_FONT,
                          fontSize: 28,
                          fontWeight: 700,
                          color: item.color,
                        }}
                      >
                        <Settings size={22} strokeWidth={2.2} />
                        {item.num}. {item.label}
                      </div>
                      <div
                        style={{
                          fontFamily: BODY_FONT,
                          fontSize: 25,
                          fontWeight: 600,
                          lineHeight: 1.32,
                          color: LUMINOUS_TOKENS.textPrimary,
                        }}
                      >
                        {item.path}
                      </div>
                    </div>
                  </div>
                </LightCard>
              ))}
            </div>

            {/* Short note badge */}
            <div
              style={{
                alignSelf: 'center',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                padding: '16px 26px',
                borderRadius: 999,
                backgroundColor: LUMINOUS_TOKENS.amberSoft,
                border: `1.5px solid ${LUMINOUS_TOKENS.amber}66`,
                boxShadow: LUMINOUS_TOKENS.shadowSoft,
                opacity: notePop,
                transform: `translateY(${interpolate(notePop, [0, 1], [14, 0])}px)`,
                marginTop: 8,
              }}
            >
              <ShieldCheck size={26} color={LUMINOUS_TOKENS.amber} strokeWidth={2.3} />
              <span
                style={{
                  fontFamily: BODY_FONT,
                  fontSize: 24,
                  fontWeight: 800,
                  color: LUMINOUS_TOKENS.textPrimary,
                }}
              >
                Tracking band nahi hogi, kam hogi.
              </span>
            </div>
          </div>
        </SafeArea>

        <KineticCaptions
          theme="luminous"
          hinglishCues={hinglishCues}
          devanagariCues={devanagariCues}
          accentColor={LUMINOUS_TOKENS.sage}
          fontSize={42}
          bottomOffset={76}
          startFrame={8}
          exitFrames={14}
        />
      </AbsoluteFill>
    </SoftScene>
  );
};
