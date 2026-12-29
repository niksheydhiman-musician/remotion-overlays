import React from 'react';
import {
  TransitionSeries,
  springTiming,
  type TransitionPresentation,
} from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide, type SlideDirection } from '@remotion/transitions/slide';
import { wipe, type WipeDirection } from '@remotion/transitions/wipe';
import { CameraMotionBlur } from '@remotion/motion-blur';
import { SPRING_PRESETS, type SpringPresetName } from './motion';

export { TransitionSeries };

export interface SpringTransitionOptions {
  preset?: SpringPresetName;
  durationInFrames?: number;
}

/**
 * Returns a spring-based timing curve for `@remotion/transitions` (no linear slides).
 */
export function usePhysicsTiming({
  preset = 'smooth',
  durationInFrames = 18,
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
  shutterAngle = 140,
  samples = 6,
}) => {
  return (
    <CameraMotionBlur shutterAngle={shutterAngle} samples={samples}>
      {children}
    </CameraMotionBlur>
  );
};
