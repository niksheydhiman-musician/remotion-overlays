import { Easing, interpolate, spring, type SpringConfig } from 'remotion';

/**
 * Physics-based spring presets tuned for 30fps vertical explainers.
 */
export const SPRING_PRESETS = {
  snappy: { damping: 18, stiffness: 260, mass: 0.7 },
  smooth: { damping: 24, stiffness: 150, mass: 0.9 },
  bouncy: { damping: 12, stiffness: 220, mass: 0.8 },
  gentle: { damping: 30, stiffness: 90, mass: 1.0 },
} as const satisfies Record<string, Partial<SpringConfig>>;

export type SpringPresetName = keyof typeof SPRING_PRESETS;

export const EASING = {
  outExpo: Easing.bezier(0.16, 1, 0.3, 1),
  outCubic: Easing.bezier(0.33, 1, 0.68, 1),
  inCubic: Easing.bezier(0.32, 0, 0.67, 0),
  inOutCubic: Easing.bezier(0.65, 0, 0.35, 1),
  outBack: Easing.bezier(0.34, 1.56, 0.64, 1),
} as const;

interface EnterOptions {
  delay?: number;
  preset?: SpringPresetName;
  config?: Partial<SpringConfig>;
}

/**
 * Smooth 0 -> 1 spring progression starting at `delay` frames.
 */
export function springProgress(
  frame: number,
  fps: number,
  { delay = 0, preset = 'smooth', config }: EnterOptions = {},
): number {
  return spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: config ?? SPRING_PRESETS[preset],
  });
}

interface EnterExitOptions extends EnterOptions {
  durationInFrames: number;
  exitFrames?: number;
}

/**
 * Returns combined enter/exit motion values without stiff linear slides.
 * `progress` goes 0 -> 1 on enter and 1 -> 0 on exit.
 */
export function getEnterExit(
  frame: number,
  fps: number,
  {
    delay = 0,
    preset = 'smooth',
    config,
    durationInFrames,
    exitFrames = 12,
  }: EnterExitOptions,
): { enter: number; exit: number; progress: number } {
  const enter = springProgress(frame, fps, { delay, preset, config });
  const exitStart = Math.max(delay + 1, durationInFrames - exitFrames);
  const exit = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASING.inCubic,
  });

  return {
    enter,
    exit,
    progress: enter * (1 - exit),
  };
}
