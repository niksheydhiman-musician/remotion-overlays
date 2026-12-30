import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  LUMINOUS_TOKENS,
  springProgress,
  type SubtitleCue,
  type SubtitleLanguageProps,
} from '../../components';

export const DEFAULT_RESEARCH_AUDIO_FILE = 'researchnepaya.mp3';

/** Measured duration of public/audio/researchnepaya.mp3 (76.042438s @ 30fps + 20f tail pad). */
export const DEFAULT_RESEARCH_DURATION_FRAMES = Math.ceil(76.042438 * 30) + 20;

export type ResearchBeatKey =
  | 'hook'
  | 'story'
  | 'pivot'
  | 'apps'
  | 'brokers'
  | 'wifi'
  | 'settings'
  | 'cta';

/**
 * Prop-driven Hinglish cue defaults synced to each segment of `researchnepaya.mp3`:
 * - 0–3s: Hook
 * - 3–10s: Story
 * - 10–15s: Pivot
 * - 15–65s+: Payoff sub-beats (apps, brokers, wifi, settings)
 * - Last 3s: CTA
 */
export const DEFAULT_RESEARCH_HINGLISH_CUES: Record<ResearchBeatKey, SubtitleCue[]> = {
  hook: [
    {
      text: '17,000+ apps check kiye — 0 mic spies mile',
      startSec: 0.15,
      endSec: 2.75,
      accentWords: ['17000', '0', 'mic', 'spies'],
    },
  ],
  story: [
    {
      text: 'Aapne shoes ki baat ki aur turant Instagram pe ad aa gaya',
      startSec: 0.25,
      endSec: 3.6,
      accentWords: ['shoes', 'Instagram', 'ad'],
    },
    {
      text: 'Lagta hai phone sun raha hai — ittefaq ya tracking?',
      startSec: 3.7,
      endSec: 6.7,
      accentWords: ['phone', 'sun', 'tracking'],
    },
  ],
  pivot: [
    {
      text: 'Sach ye hai: ads ke liye mic ki zaroorat hi nahi',
      startSec: 0.2,
      endSec: 4.5,
      accentWords: ['mic', 'zaroorat', 'nahi'],
    },
  ],
  apps: [
    {
      text: 'Northeastern 2018 study ne 17,260 Android apps test kiye',
      weight: 1,
      accentWords: ['Northeastern', '2018', '17260', 'Android'],
    },
    {
      text: 'Kisi ne chupke audio nahi bheja — par screen activity capture hui',
      weight: 1.05,
      accentWords: ['audio', 'screen', 'activity'],
    },
  ],
  brokers: [
    {
      text: 'Consumer Reports: 2,230 companies aapka data track karti hain',
      weight: 1,
      accentWords: ['Consumer', 'Reports', '2230', 'companies'],
    },
    {
      text: 'Search, location, purchases aur dwell time se profile banti hai',
      weight: 1,
      accentWords: ['Search', 'location', 'purchases', 'dwell'],
    },
  ],
  wifi: [
    {
      text: 'Do phones ek hi Wi-Fi pe ho toh same IP se link ho jaate hain',
      weight: 1,
      accentWords: ['Do', 'phones', 'WiFi', 'IP'],
    },
    {
      text: 'Ek ne shoes search kiya, doosre ko bhi wahi ad dikh sakta hai',
      weight: 1.05,
      accentWords: ['shoes', 'search', 'ad'],
    },
  ],
  settings: [
    {
      text: 'Ye 3 settings abhi badlo: iPhone, Android aur Instagram',
      weight: 0.9,
      accentWords: ['3', 'settings', 'iPhone', 'Android', 'Instagram'],
    },
    {
      text: 'Tracking poori band nahi hogi, par kaafi kam ho jayegi',
      weight: 1,
      accentWords: ['band', 'nahi', 'kam'],
    },
  ],
  cta: [
    {
      text: 'Ye reel apne doston ko share karo jo kehte hain phone sun raha hai',
      startSec: 0.1,
      endSec: 2.95,
      accentWords: ['share', 'doston', 'phone'],
    },
  ],
};

export interface ResearchTimingMap {
  /** Override fixed opening/closing beat lengths in seconds. */
  hookSeconds?: number;
  storySeconds?: number;
  pivotSeconds?: number;
  ctaSeconds?: number;
  /** Proportional weights for the 4 payoff sub-beats [apps, brokers, wifi, settings]. */
  payoffWeights?: [number, number, number, number];
  /** Prop-driven Hinglish cues per beat (supports startSec/endSec or weight). */
  hinglishCues?: Partial<Record<ResearchBeatKey, SubtitleCue[]>>;
  /** Optional legacy fallback only when Devanagari cues are explicitly supplied. */
  devanagariCues?: Partial<Record<ResearchBeatKey, SubtitleCue[]>>;
}

export interface ResearchNepayaProps extends SubtitleLanguageProps {
  /** Exact duration in frames injected by ffprobe in GitHub Actions (Math.ceil(dur * fps) + 20). */
  durationInFrames?: number;
  /** Filename inside public/audio/ (defaults to researchnepaya.mp3). */
  audioFile?: string;
  /** Disabled automatically only if no audio file is available during a dry run. */
  hasAudio?: boolean;
  /** Optional beat timings & Hinglish subtitle cue overrides. */
  timingMap?: ResearchTimingMap;
}

export const LightCard: React.FC<{
  children: React.ReactNode;
  delay?: number;
  dark?: boolean;
  accentBorder?: string;
  padding?: string;
  radius?: number;
  style?: React.CSSProperties;
}> = ({
  children,
  delay = 6,
  dark = false,
  accentBorder,
  padding = '28px 30px',
  radius = 28,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = springProgress(frame, fps, { delay, preset: 'gentle' });

  return (
    <div
      style={{
        padding,
        borderRadius: radius,
        backgroundColor: dark ? LUMINOUS_TOKENS.slateCard : LUMINOUS_TOKENS.surface,
        border: `1.5px solid ${accentBorder ?? (dark ? 'rgba(255,255,255,0.10)' : LUMINOUS_TOKENS.border)}`,
        boxShadow: dark ? '0 22px 54px rgba(30, 36, 48, 0.20)' : LUMINOUS_TOKENS.shadow,
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [18, 0])}px) scale(${interpolate(enter, [0, 1], [0.97, 1])})`,
        boxSizing: 'border-box',
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const DriftWrapper: React.FC<{
  children: React.ReactNode;
  amplitudeX?: number;
  amplitudeY?: number;
  phase?: number;
}> = ({ children, amplitudeX = 6, amplitudeY = 8, phase = 0 }) => {
  const frame = useCurrentFrame();
  const x = Math.sin((frame + phase) / 70) * amplitudeX;
  const y = Math.cos((frame + phase) / 88) * amplitudeY;

  return (
    <div style={{ transform: `translate(${x}px, ${y}px)`, width: '100%' }}>
      {children}
    </div>
  );
};
