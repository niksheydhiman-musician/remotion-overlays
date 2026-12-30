import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  BODY_FONT,
  KineticCaptions,
  LUMINOUS_TOKENS,
  LuminousCanvas,
  SafeArea,
  type LuminousTint,
  type SubtitleCue,
  type SubtitleLanguageProps,
} from '../../components';

export const DEFAULT_RESEARCH_AUDIO_FILE = 'researchnepaya.mp3';

/** Measured duration of public/audio/researchnepaya.mp3 (76.042438s @ 30fps + 20f tail hold). */
export const DEFAULT_RESEARCH_DURATION_FRAMES = Math.ceil(76.042438 * 30) + 20;

/** Crisp bespoke easing curves tuned for fast-cut short-form beats. */
export const SHOT_EASE = {
  punch: Easing.bezier(0.19, 1, 0.22, 1),
  snap: Easing.bezier(0.2, 0.9, 0.25, 1),
  glide: Easing.bezier(0.4, 0, 0.2, 1),
  back: Easing.bezier(0.34, 1.48, 0.64, 1),
} as const;

export type ResearchShotKey =
  | 'shot01'
  | 'shot02'
  | 'shot03'
  | 'shot04'
  | 'shot05'
  | 'shot06'
  | 'shot07'
  | 'shot08'
  | 'shot09'
  | 'shot10'
  | 'shot11'
  | 'shot12'
  | 'shot13'
  | 'shot14'
  | 'shot15'
  | 'shot16'
  | 'shot17'
  | 'shot18'
  | 'shot19'
  | 'shot20';

/**
 * Nominal proportional durations (seconds) matching the 20-shot fast-cut shot list.
 * Scaled proportionally to the exact ffprobe length of `researchnepaya.mp3`.
 * Shot 20 stays locked to the final ~3s + 20f tail hold.
 */
export const SHOT_WEIGHTS: Record<Exclude<ResearchShotKey, 'shot20'>, number> = {
  shot01: 1.5, // Hook A: 17,000+ APPS
  shot02: 1.5, // Hook B: 0 MIC SPIES
  shot03: 3.0, // Story A: Friends chat Shoes
  shot04: 3.0, // Story B: IG Shoes Ad
  shot05: 1.5, // Story C: Phone sun raha hai?
  shot06: 3.0, // Pivot: NO MIC NEEDED
  shot07: 3.0, // Study Intro: NORTHEASTERN • 2018
  shot08: 3.0, // Audio: 0 found vs Screen Activity
  shot09: 3.0, // Signal 1: Search
  shot10: 2.5, // Signal 2: Location
  shot11: 2.5, // Signal 3: Purchases
  shot12: 2.5, // Signal 4: Dwell Time
  shot13: 4.0, // Consumer Reports: 2,230 -> Facebook
  shot14: 4.0, // Shared Wi-Fi
  shot15: 4.0, // Cross-Ad Flow
  shot16: 4.0, // Setting 1: iPhone
  shot17: 4.0, // Setting 2: Android
  shot18: 5.0, // Setting 3: Instagram
  shot19: 3.0, // Reality Check: kam hogi
};

/**
 * Per-shot Hinglish captions updated on every cut so subtitles stay locked to the spoken beat.
 */
export const DEFAULT_SHOT_HINGLISH_CUES: Record<ResearchShotKey, SubtitleCue[]> = {
  shot01: [
    { text: '17,000+ apps test kiye gaye', weight: 1, accentWords: ['17000', 'apps'] },
  ],
  shot02: [
    { text: 'Result? Zero mic spies!', weight: 1, accentWords: ['Zero', 'mic', 'spies'] },
  ],
  shot03: [
    { text: 'Bas doston se shoes ki baat ki…', weight: 1, accentWords: ['shoes', 'baat'] },
  ],
  shot04: [
    { text: 'Aur turant IG pe wahi shoe ad!', weight: 1, accentWords: ['IG', 'shoe', 'ad'] },
  ],
  shot05: [
    { text: 'Lagta hai phone sun raha hai?', weight: 1, accentWords: ['phone', 'sun'] },
  ],
  shot06: [
    { text: 'Sach ye hai — NO mic needed', weight: 1, accentWords: ['NO', 'mic', 'needed'] },
  ],
  shot07: [
    { text: 'Northeastern 2018: 17,260 Android apps', weight: 1, accentWords: ['Northeastern', '2018', '17260'] },
  ],
  shot08: [
    { text: 'Audio 0 mila — par screen activity gayi', weight: 1, accentWords: ['Audio', '0', 'screen', 'activity'] },
  ],
  shot09: [
    { text: 'Signal 1: aap kya search karte ho', weight: 1, accentWords: ['Signal', '1', 'search'] },
  ],
  shot10: [
    { text: 'Signal 2: aapki exact location history', weight: 1, accentWords: ['Signal', '2', 'location'] },
  ],
  shot11: [
    { text: 'Signal 3: online purchases & orders', weight: 1, accentWords: ['Signal', '3', 'purchases'] },
  ],
  shot12: [
    { text: 'Signal 4: kahan scroll rok ke dekhte ho', weight: 1, accentWords: ['Signal', '4', 'scroll'] },
  ],
  shot13: [
    { text: '2,230 companies data Facebook tak bhejti hain', weight: 1, accentWords: ['2230', 'companies', 'Facebook'] },
  ],
  shot14: [
    { text: 'Same Wi-Fi pe do phones link ho jaate hain', weight: 1, accentWords: ['Same', 'WiFi', 'link'] },
  ],
  shot15: [
    { text: 'Dost search kare, shoe ad aapko dikhe', weight: 1, accentWords: ['Dost', 'search', 'shoe', 'ad'] },
  ],
  shot16: [
    { text: 'iPhone: Tracking requests OFF kar do', weight: 1, accentWords: ['iPhone', 'OFF'] },
  ],
  shot17: [
    { text: 'Android: Ads settings → Delete Advertising ID', weight: 1, accentWords: ['Android', 'Delete', 'ID'] },
  ],
  shot18: [
    { text: 'IG: Off-Meta activity clear kar do', weight: 1, accentWords: ['IG', 'OffMeta', 'clear'] },
  ],
  shot19: [
    { text: 'Tracking band nahi hogi, kam hogi', weight: 1, accentWords: ['band', 'nahi', 'kam'] },
  ],
  shot20: [
    {
      text: 'Us dost ko bhejo jo kehta hai "phone sun raha hai"',
      weight: 1,
      accentWords: ['dost', 'bhejo', 'phone'],
    },
  ],
};

export interface ResearchTimingMap {
  /** Override CTA final duration in seconds (default 3.0s + 20f tail pad). */
  ctaSeconds?: number;
  /** Optional custom per-shot Hinglish cues keyed by `shot01`..`shot20`. */
  hinglishCues?: Partial<Record<ResearchShotKey, SubtitleCue[]>>;
  /** Optional legacy Devanagari fallback keyed by shot. */
  devanagariCues?: Partial<Record<ResearchShotKey, SubtitleCue[]>>;
}

export interface ResearchNepayaProps extends SubtitleLanguageProps {
  /** Exact duration in frames injected by ffprobe in GitHub Actions (Math.ceil(dur * fps) + 20). */
  durationInFrames?: number;
  /** Filename inside public/audio/ (defaults to researchnepaya.mp3). */
  audioFile?: string;
  /** Disabled automatically only if no audio file is available during a dry run. */
  hasAudio?: boolean;
  /** Optional per-shot cue overrides or CTA tail tuning. */
  timingMap?: ResearchTimingMap;
}

export interface ShotCuesProp {
  hinglishCues?: SubtitleCue[];
  devanagariCues?: SubtitleCue[];
}

export interface ShotFrameProps {
  shotNumber: number;
  tag: string;
  tint: LuminousTint;
  accentColor: string;
  hinglishCues?: SubtitleCue[];
  devanagariCues?: SubtitleCue[];
  /** Alternates subtle camera drift vector so every cut feels fresh. */
  driftDir?: 'in-left' | 'in-right' | 'out-up' | 'in-up';
  children: React.ReactNode;
}

/**
 * Shared fast-cut micro-scene shell:
 * - Luminous warm-ivory canvas with parallax wash
 * - Continuous 1.03x -> 1.08x camera drift + crisp punch-in settle
 * - Compact shot pill (`01/20 • HOOK`) tucked inside top SafeArea
 * - Centered visual stage clear of Hinglish subtitles and bottom progress bar
 */
export const ShotFrame: React.FC<ShotFrameProps> = ({
  shotNumber,
  tag,
  tint,
  accentColor,
  hinglishCues,
  devanagariCues,
  driftDir = 'in-left',
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const punch = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: SHOT_EASE.punch,
  });

  const driftProgress = interpolate(frame, [0, Math.max(1, durationInFrames)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: SHOT_EASE.glide,
  });

  const zoom =
    driftDir === 'out-up'
      ? interpolate(driftProgress, [0, 1], [1.08, 1.03])
      : interpolate(driftProgress, [0, 1], [1.03, 1.08]);

  const tx =
    driftDir === 'in-left'
      ? interpolate(driftProgress, [0, 1], [8, -10])
      : driftDir === 'in-right'
        ? interpolate(driftProgress, [0, 1], [-8, 10])
        : 0;

  const ty =
    driftDir === 'out-up'
      ? interpolate(driftProgress, [0, 1], [10, -8])
      : interpolate(driftProgress, [0, 1], [6, -6]);

  const entryScale = interpolate(punch, [0, 1], [0.96, 1]);
  const numLabel = String(shotNumber).padStart(2, '0');

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <LuminousCanvas tint={tint} phase={shotNumber * 37} />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate(${tx}px, ${ty}px) scale(${zoom * entryScale})`,
          transformOrigin: 'center center',
        }}
      >
        <SafeArea>
          <div
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'flex-start',
              paddingTop: 18,
              paddingBottom: 235,
              boxSizing: 'border-box',
            }}
          >
            {/* Compact numbered shot tag */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '7px 18px',
                borderRadius: 999,
                backgroundColor: LUMINOUS_TOKENS.surface,
                border: `1.5px solid ${accentColor}55`,
                boxShadow: LUMINOUS_TOKENS.shadowSoft,
                marginBottom: 16,
              }}
            >
              <span
                style={{
                  fontFamily: BODY_FONT,
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  color: accentColor,
                }}
              >
                {numLabel}/20
              </span>
              <span
                style={{
                  width: 4,
                  height: 4,
                  borderRadius: 999,
                  backgroundColor: LUMINOUS_TOKENS.textSubtle,
                }}
              />
              <span
                style={{
                  fontFamily: BODY_FONT,
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: '0.09em',
                  textTransform: 'uppercase',
                  color: LUMINOUS_TOKENS.textPrimary,
                }}
              >
                {tag}
              </span>
            </div>

            {/* Dedicated single-focus shot stage */}
            <div
              style={{
                flex: 1,
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}
            >
              {children}
            </div>
          </div>
        </SafeArea>
      </div>

      <KineticCaptions
        theme="luminous"
        hinglishCues={hinglishCues}
        devanagariCues={devanagariCues}
        accentColor={accentColor}
        fontSize={42}
        bottomOffset={76}
        startFrame={2}
        exitFrames={8}
      />
    </AbsoluteFill>
  );
};
