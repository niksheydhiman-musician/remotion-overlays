import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { evolvePath } from '@remotion/paths';
import {
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Receipt,
  Send,
  ShoppingBag,
  Smartphone,
  Trash2,
  Wifi,
} from 'lucide-react';
import {
  BODY_FONT,
  DISPLAY_FONT,
  LUMINOUS_TOKENS,
} from '../../components';
import { SHOT_EASE, ShotFrame, type ShotCuesProp } from './shared';

/** Shot 11 (~25.0–27.5s | Signal 3): Purchases receipt/cart check animation. */
export const Shot11SignalPurchases: React.FC<ShotCuesProp> = (cues) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slideUp = spring({ frame: Math.max(0, frame - 2), fps, config: { damping: 18, stiffness: 180 } });
  const stamp = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 14, stiffness: 220 } });

  return (
    <ShotFrame
      shotNumber={11}
      tag="SIGNAL 03"
      tint="amber"
      accentColor={LUMINOUS_TOKENS.amber}
      driftDir="in-left"
      {...cues}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26 }}>
        <div
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 74,
            fontWeight: 700,
            color: LUMINOUS_TOKENS.textPrimary,
            letterSpacing: '-0.03em',
          }}
        >
          Purchases
        </div>

        <div
          style={{
            position: 'relative',
            width: 560,
            padding: '34px 36px',
            borderRadius: 34,
            backgroundColor: '#FFFFFF',
            border: `2px solid ${LUMINOUS_TOKENS.amber}44`,
            boxShadow: LUMINOUS_TOKENS.shadow,
            transform: `translateY(${interpolate(slideUp, [0, 1], [80, 0])}px)`,
            opacity: slideUp,
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Receipt size={42} color={LUMINOUS_TOKENS.amber} strokeWidth={2.2} />
            <span style={{ fontFamily: BODY_FONT, fontSize: 19, fontWeight: 800, color: LUMINOUS_TOKENS.textSubtle }}>
              ORDER #4821
            </span>
          </div>

          {['Running Shoes', 'Express Delivery', 'Card Paid'].map((line, i) => {
            const p = interpolate(frame, [8 + i * 7, 20 + i * 7], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: SHOT_EASE.snap,
            });
            return (
              <div
                key={line}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: 14,
                  borderBottom: '1.5px dashed rgba(30,36,48,0.12)',
                  opacity: p,
                  transform: `translateX(${interpolate(p, [0, 1], [-18, 0])}px)`,
                }}
              >
                <span style={{ fontFamily: BODY_FONT, fontSize: 28, fontWeight: 700, color: LUMINOUS_TOKENS.textPrimary }}>
                  {line}
                </span>
                <Check size={28} color={LUMINOUS_TOKENS.sage} strokeWidth={2.8} />
              </div>
            );
          })}

          <div
            style={{
              alignSelf: 'center',
              marginTop: 4,
              padding: '10px 26px',
              borderRadius: 999,
              backgroundColor: LUMINOUS_TOKENS.sage,
              color: '#FFFFFF',
              fontFamily: BODY_FONT,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: '0.06em',
              transform: `scale(${interpolate(stamp, [0, 1], [1.4, 1])})`,
              opacity: stamp,
            }}
          >
            LOGGED BY RETAILERS
          </div>
        </div>
      </div>
    </ShotFrame>
  );
};

/** Shot 12 (~27.5–30.0s | Signal 4): Dwell Time stopwatch + scroll-pause bar. */
export const Shot12SignalDwell: React.FC<ShotCuesProp> = (cues) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const p = interpolate(frame, [4, Math.max(24, durationInFrames - 16)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: SHOT_EASE.glide,
  });

  const seconds = (p * 4.2).toFixed(1);
  const angle = p * 300;

  return (
    <ShotFrame
      shotNumber={12}
      tag="SIGNAL 04"
      tint="indigo"
      accentColor={LUMINOUS_TOKENS.indigo}
      driftDir="in-right"
      {...cues}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30 }}>
        <div
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 74,
            fontWeight: 700,
            color: LUMINOUS_TOKENS.textPrimary,
            letterSpacing: '-0.03em',
          }}
        >
          Dwell Time
        </div>

        <div
          style={{
            width: 270,
            height: 270,
            borderRadius: 999,
            backgroundColor: '#FFFFFF',
            border: `4px solid ${LUMINOUS_TOKENS.indigo}44`,
            boxShadow: LUMINOUS_TOKENS.shadow,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          <svg width={270} height={270} style={{ position: 'absolute', inset: 0 }}>
            <circle
              cx={135}
              cy={135}
              r={120}
              fill="none"
              stroke={LUMINOUS_TOKENS.indigo}
              strokeWidth={10}
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 120}
              strokeDashoffset={2 * Math.PI * 120 * (1 - p)}
              transform="rotate(-90 135 135)"
            />
          </svg>
          <Clock size={36} color={LUMINOUS_TOKENS.indigo} strokeWidth={2.2} style={{ transform: `rotate(${angle * 0.25}deg)` }} />
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontSize: 64,
              fontWeight: 700,
              color: LUMINOUS_TOKENS.textPrimary,
              fontVariantNumeric: 'tabular-nums',
              marginTop: 6,
            }}
          >
            {seconds}s
          </div>
        </div>

        <div style={{ width: 640, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ fontFamily: BODY_FONT, fontSize: 22, fontWeight: 700, color: LUMINOUS_TOKENS.textMuted, textAlign: 'center' }}>
            Scroll pause measured on screen
          </div>
          <div style={{ width: '100%', height: 18, borderRadius: 999, backgroundColor: 'rgba(30,36,48,0.10)', overflow: 'hidden' }}>
            <div style={{ width: `${p * 100}%`, height: '100%', borderRadius: 999, backgroundColor: LUMINOUS_TOKENS.indigo }} />
          </div>
        </div>
      </div>
    </ShotFrame>
  );
};

/** Shot 13 (~30.0–34.0s | Consumer Reports): 2,230 Companies sending curved arcs inward to central Facebook node. */
export const Shot13BrokersRadial: React.FC<ShotCuesProp> = (cues) => {
  const frame = useCurrentFrame();
  const count = Math.round(
    interpolate(frame, [2, 46], [0, 2230], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: SHOT_EASE.punch,
    }),
  );

  const cx = 390;
  const cy = 340;
  const outerR = 290;
  const arcCount = 12;

  return (
    <ShotFrame
      shotNumber={13}
      tag="CONSUMER REPORTS"
      tint="indigo"
      accentColor={LUMINOUS_TOKENS.indigo}
      driftDir="out-up"
      {...cues}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
        <div
          style={{
            padding: '10px 26px',
            borderRadius: 999,
            backgroundColor: LUMINOUS_TOKENS.surface,
            border: `1.5px solid ${LUMINOUS_TOKENS.indigo}55`,
            fontFamily: BODY_FONT,
            fontSize: 26,
            fontWeight: 800,
            color: LUMINOUS_TOKENS.indigo,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {count.toLocaleString()} Companies
        </div>

        <div style={{ position: 'relative', width: 780, height: 680 }}>
          <svg width={780} height={680} viewBox="0 0 780 680" style={{ position: 'absolute', inset: 0 }}>
            {Array.from({ length: arcCount }).map((_, i) => {
              const angle = (i / arcCount) * Math.PI * 2;
              const sx = cx + Math.cos(angle) * outerR;
              const sy = cy + Math.sin(angle) * outerR;
              const ctrlAngle = angle + 0.35;
              const mx = cx + Math.cos(ctrlAngle) * (outerR * 0.56);
              const my = cy + Math.sin(ctrlAngle) * (outerR * 0.56);
              const pathD = `M ${sx} ${sy} Q ${mx} ${my} ${cx} ${cy}`;
              const draw = interpolate(frame, [i * 2, i * 2 + 28], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: SHOT_EASE.glide,
              });
              const ev = evolvePath(draw, pathD);
              const colors = [LUMINOUS_TOKENS.teal, LUMINOUS_TOKENS.indigo, LUMINOUS_TOKENS.coral, LUMINOUS_TOKENS.amber];
              const col = colors[i % colors.length];
              const pkt = ((frame + i * 7) % 36) / 36;
              const px = (1 - pkt) * (1 - pkt) * sx + 2 * (1 - pkt) * pkt * mx + pkt * pkt * cx;
              const py = (1 - pkt) * (1 - pkt) * sy + 2 * (1 - pkt) * pkt * my + pkt * pkt * cy;

              return (
                <g key={i}>
                  <path
                    d={pathD}
                    fill="none"
                    stroke={col}
                    strokeWidth={3}
                    strokeDasharray={ev.strokeDasharray}
                    strokeDashoffset={ev.strokeDashoffset}
                    opacity={0.62}
                  />
                  <circle cx={sx} cy={sy} r={11} fill={col} opacity={0.9} />
                  <circle cx={px} cy={py} r={6} fill={LUMINOUS_TOKENS.slateCard} opacity={draw > 0.35 ? 1 : 0} />
                </g>
              );
            })}
          </svg>

          {/* Central Facebook node */}
          <div
            style={{
              position: 'absolute',
              left: cx - 108,
              top: cy - 108,
              width: 216,
              height: 216,
              borderRadius: 999,
              backgroundColor: LUMINOUS_TOKENS.slateCard,
              border: '5px solid #FFFFFF',
              boxShadow: '0 24px 60px rgba(30, 36, 48, 0.28)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
            }}
          >
            <div style={{ fontFamily: DISPLAY_FONT, fontSize: 64, fontWeight: 700, color: '#8BD3D5', lineHeight: 1 }}>
              f
            </div>
            <div style={{ fontFamily: BODY_FONT, fontSize: 22, fontWeight: 800, color: LUMINOUS_TOKENS.textOnDark }}>
              Facebook
            </div>
          </div>
        </div>
      </div>
    </ShotFrame>
  );
};

/** Shot 14 (~34.0–38.0s | Shared Wi-Fi): Two sleek phones connected by animated shared Wi-Fi router arc. */
export const Shot14SharedWifi: React.FC<ShotCuesProp> = (cues) => {
  const frame = useCurrentFrame();
  const arcD = 'M 170 290 Q 390 60 610 290';
  const draw = interpolate(frame, [6, 44], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: SHOT_EASE.glide,
  });
  const ev = evolvePath(draw, arcD);
  const pulse = (frame % 36) / 36;

  return (
    <ShotFrame
      shotNumber={14}
      tag="SHARED NETWORK"
      tint="teal"
      accentColor={LUMINOUS_TOKENS.teal}
      driftDir="in-left"
      {...cues}
    >
      <div style={{ position: 'relative', width: 780, height: 560 }}>
        <svg width={780} height={560} viewBox="0 0 780 560" style={{ position: 'absolute', inset: 0 }}>
          <circle
            cx={390}
            cy={165}
            r={interpolate(pulse, [0, 1], [48, 125])}
            fill="none"
            stroke={LUMINOUS_TOKENS.teal}
            strokeWidth={3.5}
            opacity={interpolate(pulse, [0, 0.25, 1], [0, 0.5, 0])}
          />
          <path
            d={arcD}
            fill="none"
            stroke={LUMINOUS_TOKENS.teal}
            strokeWidth={6}
            strokeLinecap="round"
            strokeDasharray={ev.strokeDasharray}
            strokeDashoffset={ev.strokeDashoffset}
          />
        </svg>

        {/* Router center pill */}
        <div
          style={{
            position: 'absolute',
            left: 390 - 120,
            top: 90,
            width: 240,
            padding: '18px 20px',
            borderRadius: 28,
            backgroundColor: LUMINOUS_TOKENS.slateCard,
            boxShadow: '0 20px 44px rgba(30, 36, 48, 0.24)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <Wifi size={42} color="#8BD3D5" strokeWidth={2.3} />
          <div style={{ fontFamily: BODY_FONT, fontSize: 19, fontWeight: 800, color: LUMINOUS_TOKENS.textOnDark }}>
            Same Wi-Fi / Location
          </div>
        </div>

        {/* Left & Right phones */}
        {[
          { label: 'Friend', sub: 'Phone A', left: 50, color: LUMINOUS_TOKENS.coral },
          { label: 'You', sub: 'Phone B', left: 490, color: LUMINOUS_TOKENS.teal },
        ].map((ph) => (
          <div
            key={ph.label}
            style={{
              position: 'absolute',
              left: ph.left,
              bottom: 40,
              width: 240,
              height: 290,
              borderRadius: 38,
              backgroundColor: '#FFFFFF',
              border: `4px solid ${LUMINOUS_TOKENS.slateCard}`,
              boxShadow: LUMINOUS_TOKENS.shadow,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
            }}
          >
            <Smartphone size={64} color={ph.color} strokeWidth={2} />
            <div style={{ fontFamily: DISPLAY_FONT, fontSize: 34, fontWeight: 700, color: LUMINOUS_TOKENS.textPrimary }}>
              {ph.label}
            </div>
            <div style={{ fontFamily: BODY_FONT, fontSize: 20, fontWeight: 700, color: ph.color }}>
              {ph.sub}
            </div>
          </div>
        ))}
      </div>
    </ShotFrame>
  );
};

/** Shot 15 (~38.0–42.0s | Cross-Ad Flow): Close-up pan Friend Shoes Search -> Wi-Fi jump -> Ad on Your phone. */
export const Shot15CrossAdFlow: React.FC<ShotCuesProp> = (cues) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const panX = interpolate(frame, [0, durationInFrames], [90, -90], {
    easing: SHOT_EASE.glide,
  });

  const jumpT = interpolate(frame, [20, Math.max(54, durationInFrames - 28)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: SHOT_EASE.punch,
  });

  const arcD = 'M 190 250 Q 470 50 750 250';
  const ev = evolvePath(jumpT, arcD);
  const bx = (1 - jumpT) * (1 - jumpT) * 190 + 2 * (1 - jumpT) * jumpT * 470 + jumpT * jumpT * 750;
  const by = (1 - jumpT) * (1 - jumpT) * 250 + 2 * (1 - jumpT) * jumpT * 50 + jumpT * jumpT * 250;

  return (
    <ShotFrame
      shotNumber={15}
      tag="CROSS-AD JUMP"
      tint="coral"
      accentColor={LUMINOUS_TOKENS.coral}
      driftDir="in-right"
      {...cues}
    >
      <div
        style={{
          position: 'relative',
          width: 940,
          height: 520,
          transform: `translateX(${panX}px)`,
        }}
      >
        <svg width={940} height={520} viewBox="0 0 940 520" style={{ position: 'absolute', inset: 0 }}>
          <path
            d={arcD}
            fill="none"
            stroke={LUMINOUS_TOKENS.coral}
            strokeWidth={6}
            strokeLinecap="round"
            strokeDasharray={ev.strokeDasharray}
            strokeDashoffset={ev.strokeDashoffset}
          />
          <circle cx={bx} cy={by} r={16} fill={LUMINOUS_TOKENS.amber} stroke="#FFFFFF" strokeWidth={4} />
        </svg>

        {/* Wi-Fi bridge node */}
        <div
          style={{
            position: 'absolute',
            left: 470 - 44,
            top: 96,
            width: 88,
            height: 88,
            borderRadius: 999,
            backgroundColor: LUMINOUS_TOKENS.slateCard,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: LUMINOUS_TOKENS.shadow,
          }}
        >
          <Wifi size={42} color="#8BD3D5" />
        </div>

        {/* Friend phone: Shoes Search */}
        <div
          style={{
            position: 'absolute',
            left: 40,
            bottom: 30,
            width: 300,
            padding: '28px 24px',
            borderRadius: 34,
            backgroundColor: '#FFFFFF',
            border: `2.5px solid ${LUMINOUS_TOKENS.coral}`,
            boxShadow: LUMINOUS_TOKENS.shadow,
            textAlign: 'center',
          }}
        >
          <div style={{ fontFamily: BODY_FONT, fontSize: 18, fontWeight: 800, color: LUMINOUS_TOKENS.coral }}>
            FRIEND’S PHONE
          </div>
          <div style={{ fontFamily: DISPLAY_FONT, fontSize: 34, fontWeight: 700, color: LUMINOUS_TOKENS.textPrimary, marginTop: 8 }}>
            Shoes Search
          </div>
        </div>

        {/* Your phone: Shoe Ad popped! */}
        <div
          style={{
            position: 'absolute',
            right: 40,
            bottom: 30,
            width: 300,
            padding: '28px 24px',
            borderRadius: 34,
            backgroundColor: LUMINOUS_TOKENS.slateCard,
            border: `2.5px solid ${LUMINOUS_TOKENS.teal}`,
            boxShadow: '0 24px 56px rgba(30, 36, 48, 0.25)',
            textAlign: 'center',
            transform: `scale(${jumpT > 0.85 ? 1.06 : 0.96})`,
          }}
        >
          <div style={{ fontFamily: BODY_FONT, fontSize: 18, fontWeight: 800, color: '#8BD3D5' }}>
            YOUR PHONE
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginTop: 8 }}>
            <ShoppingBag size={30} color="#E7B96E" />
            <span style={{ fontFamily: DISPLAY_FONT, fontSize: 34, fontWeight: 700, color: LUMINOUS_TOKENS.textOnDark }}>
              Shoe Ad!
            </span>
          </div>
        </div>
      </div>
    </ShotFrame>
  );
};

/** Shot 16 (~42.0–46.0s | Setting 1 — iPhone): Custom spring toggle snapping Tracking requests -> OFF. */
export const Shot16SettingIphone: React.FC<ShotCuesProp> = (cues) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const toggleOff = spring({
    frame: Math.max(0, frame - 28),
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });

  const knobX = interpolate(toggleOff, [0, 1], [68, 8]);
  const isOff = toggleOff > 0.5;

  return (
    <ShotFrame
      shotNumber={16}
      tag="SETTING 1 / 3"
      tint="teal"
      accentColor={LUMINOUS_TOKENS.teal}
      driftDir="in-up"
      {...cues}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30 }}>
        <div style={{ fontFamily: DISPLAY_FONT, fontSize: 64, fontWeight: 700, color: LUMINOUS_TOKENS.textPrimary }}>
          iPhone
        </div>

        <div
          style={{
            width: 780,
            padding: '44px 40px',
            borderRadius: 40,
            backgroundColor: '#FFFFFF',
            border: `2px solid ${LUMINOUS_TOKENS.borderStrong}`,
            boxShadow: LUMINOUS_TOKENS.shadow,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 24,
          }}
        >
          <div>
            <div style={{ fontFamily: DISPLAY_FONT, fontSize: 38, fontWeight: 700, color: LUMINOUS_TOKENS.textPrimary }}>
              Tracking requests
            </div>
            <div style={{ fontFamily: BODY_FONT, fontSize: 24, fontWeight: 700, color: isOff ? LUMINOUS_TOKENS.sage : LUMINOUS_TOKENS.coral, marginTop: 6 }}>
              {isOff ? 'Status: OFF' : 'Status: Allowed'}
            </div>
          </div>

          {/* Custom spring toggle */}
          <div
            style={{
              position: 'relative',
              width: 136,
              height: 76,
              borderRadius: 999,
              backgroundColor: isOff ? LUMINOUS_TOKENS.sage : LUMINOUS_TOKENS.coral,
              flexShrink: 0,
              boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.16)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: 8,
                left: knobX,
                width: 60,
                height: 60,
                borderRadius: 999,
                backgroundColor: '#FFFFFF',
                boxShadow: '0 6px 14px rgba(0,0,0,0.2)',
              }}
            />
          </div>
        </div>
      </div>
    </ShotFrame>
  );
};

/** Shot 17 (~46.0–50.0s | Setting 2 — Android): Stepped breadcrumb pills Ads settings -> Delete Advertising ID. */
export const Shot17SettingAndroid: React.FC<ShotCuesProp> = (cues) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p1 = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 18, stiffness: 200 } });
  const p2 = spring({ frame: Math.max(0, frame - 26), fps, config: { damping: 18, stiffness: 200 } });
  const check = spring({ frame: Math.max(0, frame - 48), fps, config: { damping: 14, stiffness: 220 } });

  return (
    <ShotFrame
      shotNumber={17}
      tag="SETTING 2 / 3"
      tint="indigo"
      accentColor={LUMINOUS_TOKENS.indigo}
      driftDir="in-left"
      {...cues}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28 }}>
        <div style={{ fontFamily: DISPLAY_FONT, fontSize: 64, fontWeight: 700, color: LUMINOUS_TOKENS.textPrimary }}>
          Android
        </div>

        <div
          style={{
            padding: '24px 38px',
            borderRadius: 999,
            backgroundColor: '#FFFFFF',
            border: `2px solid ${LUMINOUS_TOKENS.indigo}44`,
            boxShadow: LUMINOUS_TOKENS.shadowSoft,
            fontFamily: DISPLAY_FONT,
            fontSize: 38,
            fontWeight: 700,
            color: LUMINOUS_TOKENS.textPrimary,
            opacity: p1,
            transform: `translateY(${interpolate(p1, [0, 1], [24, 0])}px)`,
          }}
        >
          Ads settings
        </div>

        <ChevronRight
          size={44}
          color={LUMINOUS_TOKENS.indigo}
          style={{ transform: 'rotate(90deg)', opacity: p2 }}
        />

        <div
          style={{
            padding: '28px 38px',
            borderRadius: 30,
            backgroundColor: LUMINOUS_TOKENS.slateCard,
            boxShadow: '0 24px 54px rgba(30, 36, 48, 0.24)',
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            opacity: p2,
            transform: `scale(${interpolate(p2, [0, 1], [0.9, 1])})`,
          }}
        >
          <Trash2 size={38} color="#E7B96E" strokeWidth={2.2} />
          <span style={{ fontFamily: DISPLAY_FONT, fontSize: 38, fontWeight: 700, color: LUMINOUS_TOKENS.textOnDark }}>
            Delete Advertising ID
          </span>
        </div>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '12px 26px',
            borderRadius: 999,
            backgroundColor: LUMINOUS_TOKENS.sageSoft,
            border: `1.5px solid ${LUMINOUS_TOKENS.sage}`,
            opacity: check,
            transform: `scale(${interpolate(check, [0, 1], [0.85, 1])})`,
          }}
        >
          <CheckCircle2 size={28} color={LUMINOUS_TOKENS.sage} strokeWidth={2.5} />
          <span style={{ fontFamily: BODY_FONT, fontSize: 22, fontWeight: 800, color: LUMINOUS_TOKENS.sage }}>
            ID RESET COMPLETE
          </span>
        </div>
      </div>
    </ShotFrame>
  );
};

/** Shot 18 (~50.0–55.0s | Setting 3 — Instagram): Layered sheet reveal Accounts Center -> Your activity off Meta technologies -> Clear. */
export const Shot18SettingInstagram: React.FC<ShotCuesProp> = (cues) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s1 = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 20, stiffness: 180 } });
  const s2 = spring({ frame: Math.max(0, frame - 30), fps, config: { damping: 20, stiffness: 180 } });
  const s3 = spring({ frame: Math.max(0, frame - 58), fps, config: { damping: 16, stiffness: 220 } });

  return (
    <ShotFrame
      shotNumber={18}
      tag="SETTING 3 / 3"
      tint="coral"
      accentColor={LUMINOUS_TOKENS.coral}
      driftDir="in-right"
      {...cues}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, width: 790 }}>
        <div style={{ fontFamily: DISPLAY_FONT, fontSize: 60, fontWeight: 700, color: LUMINOUS_TOKENS.textPrimary, marginBottom: 6 }}>
          Instagram
        </div>

        <div
          style={{
            width: '100%',
            padding: '24px 32px',
            borderRadius: 28,
            backgroundColor: '#FFFFFF',
            border: `1.5px solid ${LUMINOUS_TOKENS.borderStrong}`,
            boxShadow: LUMINOUS_TOKENS.shadowSoft,
            opacity: s1,
            transform: `translateY(${interpolate(s1, [0, 1], [40, 0])}px)`,
          }}
        >
          <div style={{ fontFamily: BODY_FONT, fontSize: 17, fontWeight: 800, color: LUMINOUS_TOKENS.textSubtle }}>
            STEP 1
          </div>
          <div style={{ fontFamily: DISPLAY_FONT, fontSize: 34, fontWeight: 700, color: LUMINOUS_TOKENS.textPrimary }}>
            Accounts Center
          </div>
        </div>

        <div
          style={{
            width: '94%',
            padding: '26px 32px',
            borderRadius: 28,
            backgroundColor: '#FFFFFF',
            border: `2px solid ${LUMINOUS_TOKENS.coral}55`,
            boxShadow: LUMINOUS_TOKENS.shadow,
            opacity: s2,
            transform: `translateY(${interpolate(s2, [0, 1], [48, 0])}px)`,
          }}
        >
          <div style={{ fontFamily: BODY_FONT, fontSize: 17, fontWeight: 800, color: LUMINOUS_TOKENS.coral }}>
            STEP 2
          </div>
          <div style={{ fontFamily: DISPLAY_FONT, fontSize: 32, fontWeight: 700, color: LUMINOUS_TOKENS.textPrimary, lineHeight: 1.2 }}>
            Your activity off Meta technologies
          </div>
        </div>

        <div
          style={{
            width: '84%',
            padding: '24px 32px',
            borderRadius: 28,
            backgroundColor: LUMINOUS_TOKENS.slateCard,
            boxShadow: '0 22px 50px rgba(30, 36, 48, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            opacity: s3,
            transform: `translateY(${interpolate(s3, [0, 1], [50, 0])}px) scale(${interpolate(s3, [0, 1], [0.92, 1])})`,
          }}
        >
          <span style={{ fontFamily: DISPLAY_FONT, fontSize: 38, fontWeight: 700, color: LUMINOUS_TOKENS.textOnDark }}>
            Clear
          </span>
          <span
            style={{
              padding: '8px 20px',
              borderRadius: 999,
              backgroundColor: LUMINOUS_TOKENS.sage,
              color: '#FFFFFF',
              fontFamily: BODY_FONT,
              fontSize: 20,
              fontWeight: 800,
            }}
          >
            TAP
          </span>
        </div>
      </div>
    </ShotFrame>
  );
};

/** Shot 19 (~55.0–58.0s | Reality Check): Downward meter/slider animation. */
export const Shot19RealityCheck: React.FC<ShotCuesProp> = (cues) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const level = interpolate(frame, [10, Math.max(36, durationInFrames - 22)], [100, 34], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: SHOT_EASE.punch,
  });

  return (
    <ShotFrame
      shotNumber={19}
      tag="REALITY CHECK"
      tint="amber"
      accentColor={LUMINOUS_TOKENS.amber}
      driftDir="out-up"
      {...cues}
    >
      <div
        style={{
          width: 780,
          padding: '48px 42px',
          borderRadius: 40,
          backgroundColor: '#FFFFFF',
          border: `2px solid ${LUMINOUS_TOKENS.amber}55`,
          boxShadow: LUMINOUS_TOKENS.shadow,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 32,
        }}
      >
        <div
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 52,
            fontWeight: 700,
            lineHeight: 1.12,
            color: LUMINOUS_TOKENS.textPrimary,
          }}
        >
          Tracking band nahi hogi,
          <br />
          <span style={{ color: LUMINOUS_TOKENS.sage }}>kam hogi.</span>
        </div>

        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: BODY_FONT, fontSize: 22, fontWeight: 800 }}>
            <span style={{ color: LUMINOUS_TOKENS.textMuted }}>Tracking Level</span>
            <span style={{ color: LUMINOUS_TOKENS.amber }}>{Math.round(level)}%</span>
          </div>
          <div style={{ width: '100%', height: 28, borderRadius: 999, backgroundColor: 'rgba(30,36,48,0.09)', overflow: 'hidden', position: 'relative' }}>
            <div
              style={{
                width: `${level}%`,
                height: '100%',
                borderRadius: 999,
                background: `linear-gradient(90deg, ${LUMINOUS_TOKENS.sage}, ${LUMINOUS_TOKENS.amber})`,
              }}
            />
          </div>
        </div>
      </div>
    </ShotFrame>
  );
};

/** Shot 20 (Final ~3s + tail hold | CTA): Share card with pulsing send-arrow icon. */
export const Shot20CtaShare: React.FC<ShotCuesProp> = (cues) => {
  const frame = useCurrentFrame();
  const pulse = (frame % 32) / 32;

  return (
    <ShotFrame
      shotNumber={20}
      tag="SHARE"
      tint="sage"
      accentColor={LUMINOUS_TOKENS.sage}
      driftDir="in-up"
      {...cues}
    >
      <div
        style={{
          width: 780,
          padding: '50px 42px',
          borderRadius: 42,
          backgroundColor: LUMINOUS_TOKENS.slateCard,
          boxShadow: '0 28px 64px rgba(30, 36, 48, 0.28)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 30,
        }}
      >
        <div style={{ position: 'relative', width: 150, height: 150, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div
            style={{
              position: 'absolute',
              width: interpolate(pulse, [0, 1], [100, 178]),
              height: interpolate(pulse, [0, 1], [100, 178]),
              borderRadius: 999,
              border: '3px solid #E7B96E',
              opacity: interpolate(pulse, [0, 0.25, 1], [0, 0.7, 0]),
            }}
          />
          <div
            style={{
              width: 112,
              height: 112,
              borderRadius: 999,
              backgroundColor: 'rgba(200, 138, 46, 0.26)',
              border: '2px solid #E7B96E',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${interpolate(pulse, [0, 0.5, 1], [1, 1.08, 1])})`,
            }}
          >
            <Send size={50} color="#E7B96E" strokeWidth={2.2} />
          </div>
        </div>

        <div
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 48,
            fontWeight: 700,
            lineHeight: 1.18,
            color: LUMINOUS_TOKENS.textOnDark,
          }}
        >
          Us dost ko bhejo jo kehta hai{' '}
          <span style={{ color: '#8BD3D5' }}>“phone sun raha hai”</span>
        </div>
      </div>
    </ShotFrame>
  );
};
