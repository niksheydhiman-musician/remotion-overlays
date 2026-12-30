import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { evolvePath } from '@remotion/paths';
import {
  Activity,
  Bookmark,
  Heart,
  MapPin,
  Mic,
  MicOff,
  Search,
  Send,
  ShoppingBag,
  Smartphone,
} from 'lucide-react';
import {
  BODY_FONT,
  DISPLAY_FONT,
  LUMINOUS_TOKENS,
} from '../../components';
import { SHOT_EASE, ShotFrame, type ShotCuesProp } from './shared';

/** Shot 1 (~0–1.5s | Hook A): Kinetic counter rolling up to 17,000+ APPS + floating app-tile outlines. */
export const Shot01HookApps: React.FC<ShotCuesProp> = (cues) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progress = interpolate(frame, [0, Math.min(34, durationInFrames - 10)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: SHOT_EASE.punch,
  });
  const count = Math.round(progress * 17000);

  const tiles = [
    { x: -290, y: -240, s: 82, r: -10, c: LUMINOUS_TOKENS.teal },
    { x: 270, y: -220, s: 70, r: 12, c: LUMINOUS_TOKENS.indigo },
    { x: -310, y: 190, s: 74, r: 9, c: LUMINOUS_TOKENS.coral },
    { x: 280, y: 210, s: 88, r: -8, c: LUMINOUS_TOKENS.amber },
    { x: -40, y: -300, s: 62, r: 6, c: LUMINOUS_TOKENS.sage },
    { x: 60, y: 295, s: 68, r: -12, c: LUMINOUS_TOKENS.teal },
  ];

  return (
    <ShotFrame
      shotNumber={1}
      tag="HOOK"
      tint="teal"
      accentColor={LUMINOUS_TOKENS.teal}
      driftDir="in-left"
      {...cues}
    >
      <div style={{ position: 'relative', width: 760, height: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {tiles.map((t, i) => {
          const drift = interpolate(frame, [0, durationInFrames], [0.65, 1.15], {
            easing: SHOT_EASE.glide,
          });
          const pop = interpolate(frame, [i * 2, i * 2 + 12], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: SHOT_EASE.back,
          });
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                width: t.s,
                height: t.s,
                borderRadius: 22,
                border: `2.5px solid ${t.c}66`,
                backgroundColor: `${t.c}12`,
                transform: `translate(${t.x * drift}px, ${t.y * drift}px) rotate(${t.r + frame * 0.25}deg) scale(${pop})`,
                opacity: pop * 0.85,
              }}
            />
          );
        })}

        <div
          style={{
            padding: '54px 48px',
            borderRadius: 42,
            backgroundColor: LUMINOUS_TOKENS.slateCard,
            boxShadow: '0 30px 70px rgba(30, 36, 48, 0.24)',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
            zIndex: 2,
          }}
        >
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontSize: 120,
              fontWeight: 700,
              lineHeight: 0.95,
              letterSpacing: '-0.04em',
              color: LUMINOUS_TOKENS.textOnDark,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {count.toLocaleString()}+
          </div>
          <div
            style={{
              fontFamily: BODY_FONT,
              fontSize: 34,
              fontWeight: 800,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: '#8BD3D5',
            }}
          >
            APPS
          </div>
        </div>
      </div>
    </ShotFrame>
  );
};

/** Shot 2 (~1.5–3.0s | Hook B): Punch-in mic scanned & stamped 0 MIC SPIES. */
export const Shot02HookMic: React.FC<ShotCuesProp> = (cues) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const scanY = interpolate(frame, [2, Math.max(18, Math.round(durationInFrames * 0.52))], [18, 282], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: SHOT_EASE.glide,
  });

  const stampSpring = spring({
    frame: Math.max(0, frame - Math.round(durationInFrames * 0.36)),
    fps,
    config: { damping: 14, stiffness: 240, mass: 0.75 },
  });

  return (
    <ShotFrame
      shotNumber={2}
      tag="HOOK"
      tint="sage"
      accentColor={LUMINOUS_TOKENS.sage}
      driftDir="in-right"
      {...cues}
    >
      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 36 }}>
        <div
          style={{
            position: 'relative',
            width: 300,
            height: 300,
            borderRadius: 72,
            backgroundColor: LUMINOUS_TOKENS.surface,
            border: `2px solid ${LUMINOUS_TOKENS.sage}55`,
            boxShadow: LUMINOUS_TOKENS.shadow,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <Mic size={136} color={LUMINOUS_TOKENS.textPrimary} strokeWidth={1.9} />

          {/* Clean vertical scan bar */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: scanY,
              height: 6,
              background: `linear-gradient(90deg, transparent, ${LUMINOUS_TOKENS.teal}, transparent)`,
              boxShadow: `0 0 22px ${LUMINOUS_TOKENS.teal}`,
              opacity: frame < durationInFrames * 0.62 ? 1 : 0,
            }}
          />
        </div>

        {/* Crisp stamped badge */}
        <div
          style={{
            padding: '22px 44px',
            borderRadius: 24,
            backgroundColor: LUMINOUS_TOKENS.sage,
            boxShadow: '0 20px 44px rgba(74, 139, 111, 0.30)',
            transform: `rotate(-3deg) scale(${interpolate(stampSpring, [0, 1], [1.6, 1])})`,
            opacity: stampSpring,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <MicOff size={36} color="#FFFFFF" strokeWidth={2.4} />
          <span
            style={{
              fontFamily: DISPLAY_FONT,
              fontSize: 48,
              fontWeight: 700,
              letterSpacing: '0.02em',
              color: '#FFFFFF',
            }}
          >
            0 MIC SPIES
          </span>
        </div>
      </div>
    </ShotFrame>
  );
};

/** Shot 3 (~3.0–6.0s | Story A): Two friends chatting about Shoes. */
export const Shot03StoryChat: React.FC<ShotCuesProp> = (cues) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const b1 = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 18, stiffness: 200 } });
  const b2 = spring({ frame: Math.max(0, frame - 22), fps, config: { damping: 18, stiffness: 200 } });
  const b3 = spring({ frame: Math.max(0, frame - 42), fps, config: { damping: 18, stiffness: 200 } });

  const bubble = (
    align: 'left' | 'right',
    sender: string,
    text: React.ReactNode,
    bg: string,
    color: string,
    p: number,
  ) => (
    <div
      style={{
        alignSelf: align === 'left' ? 'flex-start' : 'flex-end',
        maxWidth: '84%',
        padding: '22px 28px',
        borderRadius: 30,
        borderBottomLeftRadius: align === 'left' ? 8 : 30,
        borderBottomRightRadius: align === 'right' ? 8 : 30,
        backgroundColor: bg,
        boxShadow: LUMINOUS_TOKENS.shadowSoft,
        transform: `translateY(${interpolate(p, [0, 1], [28, 0])}px) scale(${interpolate(p, [0, 1], [0.9, 1])})`,
        opacity: p,
      }}
    >
      <div
        style={{
          fontFamily: BODY_FONT,
          fontSize: 17,
          fontWeight: 800,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          opacity: 0.72,
          color,
          marginBottom: 4,
        }}
      >
        {sender}
      </div>
      <div
        style={{
          fontFamily: DISPLAY_FONT,
          fontSize: 34,
          fontWeight: 700,
          lineHeight: 1.18,
          color,
        }}
      >
        {text}
      </div>
    </div>
  );

  return (
    <ShotFrame
      shotNumber={3}
      tag="STORY"
      tint="coral"
      accentColor={LUMINOUS_TOKENS.coral}
      driftDir="in-up"
      {...cues}
    >
      <div
        style={{
          width: 780,
          padding: '38px 34px',
          borderRadius: 40,
          backgroundColor: LUMINOUS_TOKENS.surface,
          border: `1.5px solid ${LUMINOUS_TOKENS.border}`,
          boxShadow: LUMINOUS_TOKENS.shadow,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        {bubble(
          'left',
          'Rohan',
          <>
            Yaar naye <span style={{ color: LUMINOUS_TOKENS.coral }}>shoes</span> lene hain
          </>,
          LUMINOUS_TOKENS.coralSoft,
          LUMINOUS_TOKENS.textPrimary,
          b1,
        )}
        {bubble(
          'right',
          'Aap',
          <>
            Haan white <span style={{ color: '#8BD3D5' }}>running shoes</span> best rahenge!
          </>,
          LUMINOUS_TOKENS.slateCard,
          LUMINOUS_TOKENS.textOnDark,
          b2,
        )}
        {bubble(
          'left',
          'Rohan',
          'Kal mall ya online dekhte hain',
          'rgba(30, 36, 48, 0.06)',
          LUMINOUS_TOKENS.textPrimary,
          b3,
        )}
      </div>
    </ShotFrame>
  );
};

/** Shot 4 (~6.0–9.0s | Story B): Snap-cut IG feed card popping up with the exact Shoes ad. */
export const Shot04StoryIgAd: React.FC<ShotCuesProp> = (cues) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 2), fps, config: { damping: 16, stiffness: 220 } });
  const heartBeat = interpolate(frame, [26, 34, 42], [1, 1.32, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: SHOT_EASE.snap,
  });

  return (
    <ShotFrame
      shotNumber={4}
      tag="STORY"
      tint="indigo"
      accentColor={LUMINOUS_TOKENS.indigo}
      driftDir="in-left"
      {...cues}
    >
      <div
        style={{
          width: 680,
          borderRadius: 40,
          backgroundColor: '#FFFFFF',
          border: `1.5px solid ${LUMINOUS_TOKENS.borderStrong}`,
          boxShadow: '0 28px 64px rgba(30, 36, 48, 0.14)',
          overflow: 'hidden',
          transform: `scale(${interpolate(cardPop, [0, 1], [0.84, 1])}) translateY(${interpolate(cardPop, [0, 1], [40, 0])}px)`,
          opacity: cardPop,
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '22px 26px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 999,
                background: `linear-gradient(135deg, ${LUMINOUS_TOKENS.coral}, ${LUMINOUS_TOKENS.indigo})`,
              }}
            />
            <div>
              <div style={{ fontFamily: BODY_FONT, fontSize: 22, fontWeight: 800, color: LUMINOUS_TOKENS.textPrimary }}>
                stride.sneakers
              </div>
              <div style={{ fontFamily: BODY_FONT, fontSize: 17, fontWeight: 700, color: LUMINOUS_TOKENS.indigo }}>
                Sponsored
              </div>
            </div>
          </div>
          <span
            style={{
              padding: '6px 14px',
              borderRadius: 999,
              backgroundColor: LUMINOUS_TOKENS.indigoSoft,
              color: LUMINOUS_TOKENS.indigo,
              fontFamily: BODY_FONT,
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: '0.06em',
            }}
          >
            EXACT MATCH
          </span>
        </div>

        {/* Hero ad tile */}
        <div
          style={{
            height: 360,
            background: `linear-gradient(135deg, ${LUMINOUS_TOKENS.slateCard} 0%, #2F3B52 100%)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            position: 'relative',
          }}
        >
          <ShoppingBag size={116} color="#E7B96E" strokeWidth={1.7} />
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontSize: 44,
              fontWeight: 700,
              color: LUMINOUS_TOKENS.textOnDark,
            }}
          >
            Running Shoes
          </div>
          <div
            style={{
              padding: '8px 22px',
              borderRadius: 999,
              backgroundColor: LUMINOUS_TOKENS.coral,
              color: '#FFFFFF',
              fontFamily: BODY_FONT,
              fontSize: 22,
              fontWeight: 800,
            }}
          >
            30% OFF • SHOP NOW
          </div>
        </div>

        {/* Footer actions */}
        <div
          style={{
            padding: '20px 26px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            color: LUMINOUS_TOKENS.textPrimary,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            <Heart
              size={30}
              color={frame >= 28 ? LUMINOUS_TOKENS.coral : LUMINOUS_TOKENS.textPrimary}
              fill={frame >= 28 ? LUMINOUS_TOKENS.coral : 'none'}
              style={{ transform: `scale(${heartBeat})` }}
            />
            <Send size={28} />
          </div>
          <Bookmark size={28} />
        </div>
      </div>
    </ShotFrame>
  );
};

/** Shot 5 (~9.0–10.5s | Story C): Pulsing waveform rings around a phone ("Phone sun raha hai?"). */
export const Shot05StoryWave: React.FC<ShotCuesProp> = (cues) => {
  const frame = useCurrentFrame();

  const rings = [0, 14, 28];

  return (
    <ShotFrame
      shotNumber={5}
      tag="SUSPICION"
      tint="coral"
      accentColor={LUMINOUS_TOKENS.coral}
      driftDir="in-right"
      {...cues}
    >
      <div style={{ position: 'relative', width: 640, height: 640, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        {rings.map((offset, idx) => {
          const cycle = ((frame + offset) % 42) / 42;
          const size = interpolate(cycle, [0, 1], [180, 560], { easing: SHOT_EASE.glide });
          const op = interpolate(cycle, [0, 0.2, 1], [0, 0.55, 0]);
          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                width: size,
                height: size,
                borderRadius: 999,
                border: `4px solid ${idx % 2 === 0 ? LUMINOUS_TOKENS.coral : LUMINOUS_TOKENS.amber}`,
                opacity: op,
              }}
            />
          );
        })}

        <div
          style={{
            width: 190,
            height: 190,
            borderRadius: 52,
            backgroundColor: LUMINOUS_TOKENS.slateCard,
            boxShadow: '0 24px 56px rgba(30, 36, 48, 0.26)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2,
          }}
        >
          <Smartphone size={96} color="#FFFFFF" strokeWidth={1.8} />
        </div>

        <div
          style={{
            marginTop: 58,
            padding: '16px 32px',
            borderRadius: 999,
            backgroundColor: '#FFFFFF',
            border: `2px solid ${LUMINOUS_TOKENS.coral}66`,
            boxShadow: LUMINOUS_TOKENS.shadowSoft,
            fontFamily: DISPLAY_FONT,
            fontSize: 40,
            fontWeight: 700,
            color: LUMINOUS_TOKENS.textPrimary,
            zIndex: 3,
          }}
        >
          “Phone sun raha hai?”
        </div>
      </div>
    </ShotFrame>
  );
};

/** Shot 6 (~10.5–13.5s | Pivot): Diagonal split + 3D card flip reveal -> NO MIC NEEDED. */
export const Shot06PivotFlip: React.FC<ShotCuesProp> = (cues) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const flip = interpolate(frame, [10, Math.min(44, durationInFrames - 20)], [0, 180], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: SHOT_EASE.punch,
  });

  const slash = interpolate(frame, [0, 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: SHOT_EASE.snap,
  });

  return (
    <ShotFrame
      shotNumber={6}
      tag="PIVOT"
      tint="amber"
      accentColor={LUMINOUS_TOKENS.amber}
      driftDir="out-up"
      {...cues}
    >
      <div style={{ position: 'relative', width: 780, height: 470, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* Diagonal ribbon behind card */}
        <div
          style={{
            position: 'absolute',
            width: 1100,
            height: 150,
            background: `linear-gradient(90deg, ${LUMINOUS_TOKENS.tealSoft}, ${LUMINOUS_TOKENS.amberSoft})`,
            transform: `rotate(-12deg) scaleX(${slash})`,
            borderRadius: 999,
          }}
        />

        <div style={{ width: 740, height: 390, perspective: 1400, zIndex: 2 }}>
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              transformStyle: 'preserve-3d',
              transform: `rotateY(${flip}deg)`,
            }}
          >
            {/* Front */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backfaceVisibility: 'hidden',
                borderRadius: 38,
                backgroundColor: LUMINOUS_TOKENS.surface,
                border: `2px solid ${LUMINOUS_TOKENS.coral}55`,
                boxShadow: LUMINOUS_TOKENS.shadow,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 14,
              }}
            >
              <Mic size={82} color={LUMINOUS_TOKENS.coral} strokeWidth={2} />
              <div style={{ fontFamily: DISPLAY_FONT, fontSize: 52, fontWeight: 700, color: LUMINOUS_TOKENS.textPrimary }}>
                Mic Secretly On?
              </div>
            </div>

            {/* Back */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
                borderRadius: 38,
                backgroundColor: LUMINOUS_TOKENS.slateCard,
                border: `2.5px solid ${LUMINOUS_TOKENS.teal}`,
                boxShadow: '0 28px 64px rgba(30, 36, 48, 0.28)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 16,
              }}
            >
              <MicOff size={84} color="#8BD3D5" strokeWidth={2.2} />
              <div
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontSize: 66,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: LUMINOUS_TOKENS.textOnDark,
                }}
              >
                NO MIC NEEDED
              </div>
            </div>
          </div>
        </div>
      </div>
    </ShotFrame>
  );
};

/** Shot 7 (~13.5–16.5s | Study Intro): NORTHEASTERN • 2018 + ticking 17,260 Android Apps Tested. */
export const Shot07StudyIntro: React.FC<ShotCuesProp> = (cues) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const count = Math.round(
    interpolate(frame, [6, Math.max(26, durationInFrames - 22)], [0, 17260], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: SHOT_EASE.punch,
    }),
  );

  return (
    <ShotFrame
      shotNumber={7}
      tag="STUDY"
      tint="indigo"
      accentColor={LUMINOUS_TOKENS.indigo}
      driftDir="in-up"
      {...cues}
    >
      <div
        style={{
          width: 790,
          padding: '54px 44px',
          borderRadius: 42,
          backgroundColor: LUMINOUS_TOKENS.surface,
          border: `2px solid ${LUMINOUS_TOKENS.indigo}44`,
          boxShadow: LUMINOUS_TOKENS.shadow,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 26,
        }}
      >
        <div
          style={{
            padding: '10px 26px',
            borderRadius: 999,
            backgroundColor: LUMINOUS_TOKENS.indigoSoft,
            color: LUMINOUS_TOKENS.indigo,
            fontFamily: BODY_FONT,
            fontSize: 24,
            fontWeight: 800,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
          }}
        >
          NORTHEASTERN • 2018
        </div>

        <div
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 112,
            fontWeight: 700,
            lineHeight: 0.95,
            letterSpacing: '-0.04em',
            color: LUMINOUS_TOKENS.textPrimary,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {count.toLocaleString()}
        </div>

        <div
          style={{
            padding: '14px 32px',
            borderRadius: 20,
            backgroundColor: LUMINOUS_TOKENS.slateCard,
            color: LUMINOUS_TOKENS.textOnDark,
            fontFamily: BODY_FONT,
            fontSize: 28,
            fontWeight: 700,
          }}
        >
          Android Apps Tested
        </div>
      </div>
    </ShotFrame>
  );
};

/** Shot 8 (~16.5–19.5s | Audio vs Screen): Audio fades back while Screen Activity emits outbound packets. */
export const Shot08AudioVsScreen: React.FC<ShotCuesProp> = (cues) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const shift = interpolate(frame, [16, Math.round(durationInFrames * 0.52)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: SHOT_EASE.glide,
  });

  const paths = [
    'M 210 110 Q 340 40 460 70',
    'M 210 140 Q 350 130 480 140',
    'M 210 170 Q 340 230 460 210',
  ];

  return (
    <ShotFrame
      shotNumber={8}
      tag="FINDING"
      tint="teal"
      accentColor={LUMINOUS_TOKENS.teal}
      driftDir="in-left"
      {...cues}
    >
      <div style={{ width: 820, display: 'flex', flexDirection: 'column', gap: 26 }}>
        {/* Audio row fades back */}
        <div
          style={{
            padding: '28px 34px',
            borderRadius: 28,
            backgroundColor: LUMINOUS_TOKENS.surface,
            border: `1.5px solid ${LUMINOUS_TOKENS.border}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            opacity: interpolate(shift, [0, 1], [1, 0.42]),
            transform: `scale(${interpolate(shift, [0, 1], [1, 0.94])})`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <MicOff size={44} color={LUMINOUS_TOKENS.sage} strokeWidth={2.2} />
            <span style={{ fontFamily: DISPLAY_FONT, fontSize: 38, fontWeight: 700, color: LUMINOUS_TOKENS.textPrimary }}>
              Audio: 0 found
            </span>
          </div>
          <span style={{ fontFamily: BODY_FONT, fontSize: 22, fontWeight: 800, color: LUMINOUS_TOKENS.sage }}>
            CLEAN
          </span>
        </div>

        {/* Screen Activity lights up + outbound packets */}
        <div
          style={{
            position: 'relative',
            height: 290,
            padding: '32px 34px',
            borderRadius: 34,
            backgroundColor: LUMINOUS_TOKENS.slateCard,
            boxShadow: '0 24px 58px rgba(30, 36, 48, 0.25)',
            display: 'flex',
            alignItems: 'center',
            overflow: 'hidden',
            transform: `scale(${interpolate(shift, [0, 1], [0.94, 1.02])})`,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 340, zIndex: 2 }}>
            <Activity size={52} color="#8BD3D5" strokeWidth={2.2} />
            <div style={{ fontFamily: DISPLAY_FONT, fontSize: 44, fontWeight: 700, lineHeight: 1.05, color: LUMINOUS_TOKENS.textOnDark }}>
              Screen Activity
            </div>
            <div style={{ fontFamily: BODY_FONT, fontSize: 22, fontWeight: 600, color: LUMINOUS_TOKENS.textOnDarkMuted }}>
              Outbound data packets
            </div>
          </div>

          <svg
            width={520}
            height={280}
            viewBox="0 0 520 280"
            style={{ position: 'absolute', right: 0, top: 5 }}
          >
            {paths.map((p, idx) => {
              const draw = interpolate(frame, [20 + idx * 6, 62 + idx * 6], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: SHOT_EASE.glide,
              });
              const ev = evolvePath(draw, p);
              const pktT = ((frame + idx * 14) % 40) / 40;
              const px = interpolate(pktT, [0, 1], [210, 465]);
              const py = idx === 0 ? interpolate(pktT, [0, 1], [110, 70]) : idx === 1 ? 140 : interpolate(pktT, [0, 1], [170, 210]);
              return (
                <g key={idx}>
                  <path
                    d={p}
                    fill="none"
                    stroke="#8BD3D5"
                    strokeWidth={3.5}
                    strokeDasharray={ev.strokeDasharray}
                    strokeDashoffset={ev.strokeDashoffset}
                    opacity={0.7}
                  />
                  <circle cx={px} cy={py} r={9} fill="#E7B96E" opacity={draw > 0.25 ? 1 : 0} />
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </ShotFrame>
  );
};

/** Shot 9 (~19.5–22.5s | Signal 1): Search bar query pulse. */
export const Shot09SignalSearch: React.FC<ShotCuesProp> = (cues) => {
  const frame = useCurrentFrame();
  const fullQuery = 'running shoes price';
  const chars = Math.min(fullQuery.length, Math.max(0, Math.floor((frame - 4) * 0.42)));
  const shown = fullQuery.slice(0, chars);
  const pulse = ((frame % 30) / 30);

  return (
    <ShotFrame
      shotNumber={9}
      tag="SIGNAL 01"
      tint="teal"
      accentColor={LUMINOUS_TOKENS.teal}
      driftDir="in-right"
      {...cues}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 36 }}>
        <div
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 78,
            fontWeight: 700,
            color: LUMINOUS_TOKENS.textPrimary,
            letterSpacing: '-0.03em',
          }}
        >
          Search
        </div>

        <div
          style={{
            position: 'relative',
            width: 780,
            padding: '32px 36px',
            borderRadius: 999,
            backgroundColor: '#FFFFFF',
            border: `2.5px solid ${LUMINOUS_TOKENS.teal}`,
            boxShadow: `0 22px 54px rgba(31, 138, 140, 0.18), 0 0 0 ${interpolate(pulse, [0, 1], [0, 20])}px rgba(31, 138, 140, ${interpolate(pulse, [0, 1], [0.22, 0])})`,
            display: 'flex',
            alignItems: 'center',
            gap: 22,
          }}
        >
          <Search size={48} color={LUMINOUS_TOKENS.teal} strokeWidth={2.5} />
          <span style={{ fontFamily: BODY_FONT, fontSize: 40, fontWeight: 700, color: LUMINOUS_TOKENS.textPrimary }}>
            {shown}
            <span style={{ opacity: frame % 16 < 8 ? 1 : 0, color: LUMINOUS_TOKENS.teal }}>|</span>
          </span>
        </div>
      </div>
    </ShotFrame>
  );
};

/** Shot 10 (~22.5–25.0s | Signal 2): Map pin drop + radius ring. */
export const Shot10SignalLocation: React.FC<ShotCuesProp> = (cues) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const drop = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 12, stiffness: 200, mass: 0.9 },
  });
  const pinY = interpolate(drop, [0, 1], [-180, 0]);
  const rCycle = (Math.max(0, frame - 12) % 36) / 36;

  return (
    <ShotFrame
      shotNumber={10}
      tag="SIGNAL 02"
      tint="coral"
      accentColor={LUMINOUS_TOKENS.coral}
      driftDir="in-up"
      {...cues}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28 }}>
        <div
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 78,
            fontWeight: 700,
            color: LUMINOUS_TOKENS.textPrimary,
            letterSpacing: '-0.03em',
          }}
        >
          Location
        </div>

        <div
          style={{
            position: 'relative',
            width: 560,
            height: 360,
            borderRadius: 42,
            backgroundColor: '#FFFFFF',
            border: `2px solid ${LUMINOUS_TOKENS.coral}44`,
            boxShadow: LUMINOUS_TOKENS.shadow,
            backgroundImage:
              'linear-gradient(rgba(30,36,48,0.06) 2px, transparent 2px), linear-gradient(90deg, rgba(30,36,48,0.06) 2px, transparent 2px)',
            backgroundSize: '56px 56px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {/* Expanding radius ring */}
          <div
            style={{
              position: 'absolute',
              width: interpolate(rCycle, [0, 1], [60, 320]),
              height: interpolate(rCycle, [0, 1], [60, 320]),
              borderRadius: 999,
              border: `3.5px solid ${LUMINOUS_TOKENS.coral}`,
              backgroundColor: 'rgba(217, 107, 82, 0.10)',
              opacity: interpolate(rCycle, [0, 0.25, 1], [0, 0.85, 0]),
            }}
          />
          <div style={{ transform: `translateY(${pinY}px)`, zIndex: 2 }}>
            <MapPin
              size={112}
              color={LUMINOUS_TOKENS.coral}
              fill={LUMINOUS_TOKENS.coralSoft}
              strokeWidth={2.2}
            />
          </div>
        </div>
      </div>
    </ShotFrame>
  );
};
