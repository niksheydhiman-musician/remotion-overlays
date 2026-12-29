import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  TransitionSeries,
  springTiming,
  type TransitionPresentation,
} from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide, type SlideDirection } from '@remotion/transitions/slide';
import { wipe, type WipeDirection } from '@remotion/transitions/wipe';
import { CameraMotionBlur } from '@remotion/motion-blur';
import { EASING, SPRING_PRESETS, type SpringPresetName } from './motion';

export { TransitionSeries };

export interface SpringTransitionOptions {
  preset?: SpringPresetName;
  durationInFrames?: number;
}

/**
 * Returns a spring-based timing curve for `@remotion/transitions` (no linear slides).
 * Defaults to `gentle` with a generous overlap for soft crossfades.
 */
export function usePhysicsTiming({
  preset = 'gentle',
  durationInFrames = 24,
}: SpringTransitionOptions = {}) {
  return springTiming({
    config: SPRING_PRESETS[preset],
    durationInFrames,
  });
}

export function physicsSlide(
  direction: SlideDirection = 'from-bottom',
): TransitionPresentation<{ direction: SlideDirection }> {
  return slide({ direction });
}

export function physicsWipe(
  direction: WipeDirection = 'from-left',
): TransitionPresentation<{ direction: WipeDirection }> {
  return wipe({ direction });
}

export function physicsFade() {
  return fade();
}

export interface SoftSceneProps {
  children: React.ReactNode;
  enterFrames?: number;
  exitFrames?: number;
}

/**
 * Gentle scale/opacity breathing envelope for scenes paired with TransitionSeries crossfades.
 */
export const SoftScene: React.FC<SoftSceneProps> = ({
  children,
  enterFrames = 18,
  exitFrames = 18,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const enterProgress = interpolate(frame, [0, enterFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASING.outCubic,
  });

  const exitStart = Math.max(enterFrames, durationInFrames - exitFrames);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASING.inOutCubic,
  });

  const opacity = interpolate(enterProgress, [0, 1], [0.92, 1]) * interpolate(exitProgress, [0, 1], [1, 0.94]);
  const scale =
    interpolate(enterProgress, [0, 1], [0.985, 1]) *
    interpolate(exitProgress, [0, 1], [1, 1.012]);

  return (
    <AbsoluteFill style={{ opacity, transform: `scale(${scale})`, transformOrigin: 'center center' }}>
      {children}
    </AbsoluteFill>
  );
};

export interface MotionBlurSceneProps {
  children: React.ReactNode;
  shutterAngle?: number;
  samples?: number;
}

/**
 * Optional wrapper adding subtle camera motion blur to fast kinetic scenes.
 */
export const MotionBlurScene: React.FC<MotionBlurSceneProps> = ({
  children,
  shutterAngle = 110,
  samples = 4,
}) => {
  return (
    <CameraMotionBlur shutterAngle={shutterAngle} samples={samples}>
      {children}
    </CameraMotionBlur>
  );
};
