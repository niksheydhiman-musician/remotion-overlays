import React from 'react';
import { AbsoluteFill, Audio, staticFile, useVideoConfig } from 'remotion';
import {
  ChapterProgressBar,
  EditorialCornerMarks,
  LUMINOUS_TOKENS,
  TransitionSeries,
  physicsFade,
  usePhysicsTiming,
  type ChapterSegment,
} from '../components';
import {
  DEFAULT_RESEARCH_AUDIO_FILE,
  DEFAULT_RESEARCH_DURATION_FRAMES,
  DEFAULT_SHOT_HINGLISH_CUES,
  SHOT_WEIGHTS,
  type ResearchNepayaProps,
  type ResearchShotKey,
  type ResearchTimingMap,
  type ShotCuesProp,
} from './research-nepaya/shared';
import {
  Shot01HookApps,
  Shot02HookMic,
  Shot03StoryChat,
  Shot04StoryIgAd,
  Shot05StoryWave,
  Shot06PivotFlip,
  Shot07StudyIntro,
  Shot08AudioVsScreen,
  Shot09SignalSearch,
  Shot10SignalLocation,
} from './research-nepaya/ShotsPart1';
import {
  Shot11SignalPurchases,
  Shot12SignalDwell,
  Shot13BrokersRadial,
  Shot14SharedWifi,
  Shot15CrossAdFlow,
  Shot16SettingIphone,
  Shot17SettingAndroid,
  Shot18SettingInstagram,
  Shot19RealityCheck,
  Shot20CtaShare,
} from './research-nepaya/ShotsPart2';

export {
  DEFAULT_RESEARCH_AUDIO_FILE,
  DEFAULT_RESEARCH_DURATION_FRAMES,
  DEFAULT_SHOT_HINGLISH_CUES,
  type ResearchNepayaProps,
  type ResearchShotKey,
  type ResearchTimingMap,
};

const ORDERED_BODY_KEYS: Array<Exclude<ResearchShotKey, 'shot20'>> = [
  'shot01',
  'shot02',
  'shot03',
  'shot04',
  'shot05',
  'shot06',
  'shot07',
  'shot08',
  'shot09',
  'shot10',
  'shot11',
  'shot12',
  'shot13',
  'shot14',
  'shot15',
  'shot16',
  'shot17',
  'shot18',
  'shot19',
];

const SHOT_COMPONENTS: Record<ResearchShotKey, React.FC<ShotCuesProp>> = {
  shot01: Shot01HookApps,
  shot02: Shot02HookMic,
  shot03: Shot03StoryChat,
  shot04: Shot04StoryIgAd,
  shot05: Shot05StoryWave,
  shot06: Shot06PivotFlip,
  shot07: Shot07StudyIntro,
  shot08: Shot08AudioVsScreen,
  shot09: Shot09SignalSearch,
  shot10: Shot10SignalLocation,
  shot11: Shot11SignalPurchases,
  shot12: Shot12SignalDwell,
  shot13: Shot13BrokersRadial,
  shot14: Shot14SharedWifi,
  shot15: Shot15CrossAdFlow,
  shot16: Shot16SettingIphone,
  shot17: Shot17SettingAndroid,
  shot18: Shot18SettingInstagram,
  shot19: Shot19RealityCheck,
  shot20: Shot20CtaShare,
};

/**
 * Fast-cut 20-shot Luminous-Editorial explainer synced to `public/audio/researchnepaya.mp3`.
 * Every beat gets its own bespoke micro-scene with continuous 1.03x->1.08x camera drift,
 * rapid 10f soft crossfades, and exact audio-driven durationInFrames (+20f tail hold).
 */
export const ResearchNepaya: React.FC<ResearchNepayaProps> = ({
  audioFile = DEFAULT_RESEARCH_AUDIO_FILE,
  hasAudio = true,
  timingMap,
  hinglishCues: topLevelHinglish,
  devanagariCues: topLevelDevanagari,
}) => {
  const { durationInFrames, fps } = useVideoConfig();

  // Rapid, clean 10-frame (0.33s) soft crossfades between all 20 shots.
  const T = 10;
  const crossfadeTiming = usePhysicsTiming({
    preset: 'gentle',
    durationInFrames: T,
  });

  // Final ~3s + 20f tail hold reserved for Shot 20 CTA.
  const ctaVis = Math.min(
    Math.round((timingMap?.ctaSeconds ?? 3) * fps) + 20,
    Math.round(durationInFrames * 0.12),
  );
  const bodyVisTotal = Math.max(380, durationInFrames - ctaVis);

  const weightSum = ORDERED_BODY_KEYS.reduce((s, k) => s + SHOT_WEIGHTS[k], 0);
  const bodyVis: number[] = [];
  let allocated = 0;

  ORDERED_BODY_KEYS.forEach((key, idx) => {
    if (idx === ORDERED_BODY_KEYS.length - 1) {
      bodyVis.push(bodyVisTotal - allocated);
    } else {
      const f = Math.max(24, Math.round((SHOT_WEIGHTS[key] / weightSum) * bodyVisTotal));
      bodyVis.push(f);
      allocated += f;
    }
  });

  const allVis = [...bodyVis, ctaVis];

  // Compensate exact transition overlap so rendered duration === durationInFrames.
  const allSeqs = allVis.map((vis, idx) => {
    if (idx === 0 || idx === allVis.length - 1) return vis + T / 2;
    return vis + T;
  });

  const chapters: ChapterSegment[] = [
    { label: '01 / HOOK', weight: allVis[0] + allVis[1], accentColor: LUMINOUS_TOKENS.teal },
    { label: '02 / STORY', weight: allVis[2] + allVis[3] + allVis[4], accentColor: LUMINOUS_TOKENS.coral },
    { label: '03 / PIVOT', weight: allVis[5], accentColor: LUMINOUS_TOKENS.amber },
    { label: '04 / RESEARCH', weight: allVis[6] + allVis[7], accentColor: LUMINOUS_TOKENS.indigo },
    {
      label: '05 / SIGNALS',
      weight: allVis[8] + allVis[9] + allVis[10] + allVis[11] + allVis[12],
      accentColor: LUMINOUS_TOKENS.teal,
    },
    { label: '06 / WI-FI', weight: allVis[13] + allVis[14], accentColor: LUMINOUS_TOKENS.coral },
    {
      label: '07 / SETTINGS',
      weight: allVis[15] + allVis[16] + allVis[17] + allVis[18],
      accentColor: LUMINOUS_TOKENS.sage,
    },
    { label: '08 / SHARE', weight: allVis[19], accentColor: LUMINOUS_TOKENS.sage },
  ];

  const cuesFor = (key: ResearchShotKey): ShotCuesProp => {
    const h = timingMap?.hinglishCues?.[key];
    const d = timingMap?.devanagariCues?.[key];
    if (h && h.length > 0) return { hinglishCues: h };
    if (d && d.length > 0) return { devanagariCues: d };
    if (topLevelDevanagari && topLevelDevanagari.length > 0 && !topLevelHinglish) {
      return { devanagariCues: topLevelDevanagari };
    }
    return { hinglishCues: DEFAULT_SHOT_HINGLISH_CUES[key] };
  };

  const allKeys: ResearchShotKey[] = [...ORDERED_BODY_KEYS, 'shot20'];

  return (
    <AbsoluteFill style={{ backgroundColor: LUMINOUS_TOKENS.bgStart }}>
      {hasAudio ? <Audio src={staticFile(`audio/${audioFile}`)} /> : null}

      <TransitionSeries>
        {allKeys.map((key, idx) => {
          const ShotComponent = SHOT_COMPONENTS[key];
          return (
            <React.Fragment key={key}>
              <TransitionSeries.Sequence durationInFrames={allSeqs[idx]}>
                <ShotComponent {...cuesFor(key)} />
              </TransitionSeries.Sequence>
              {idx < allKeys.length - 1 ? (
                <TransitionSeries.Transition
                  presentation={physicsFade()}
                  timing={crossfadeTiming}
                />
              ) : null}
            </React.Fragment>
          );
        })}
      </TransitionSeries>

      <EditorialCornerMarks color="rgba(30, 36, 48, 0.22)" />
      <ChapterProgressBar theme="luminous" chapters={chapters} bottomOffset={10} />
    </AbsoluteFill>
  );
};
