import React from 'react';
import { ThreeCanvas } from '@remotion/three';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { EASING, springProgress } from './motion';

export type BadgeShape = 'octahedron' | 'torus' | 'coin' | 'cube';

export interface Badge3DProps {
  /** Pixel width and height of the transparent Three.js canvas wrapper. */
  size?: number;
  color?: string;
  accentColor?: string;
  shape?: BadgeShape;
  metalness?: number;
  roughness?: number;
  /** Center X position on the 1080×1920 canvas (or omitted to flow in flex/absolute parent). */
  x?: number;
  y?: number;
  startFrame?: number;
  exitFrames?: number;
  /** Extra frames before scene end to finish fading out cleanly before transitions swap. */
  exitBufferFrames?: number;
  /** Gentle sway speed multiplier (frame-deterministic). */
  spinSpeed?: number;
  /** Optional custom React Three Fiber mesh content to replace the default shape. */
  children?: React.ReactNode;
}

interface FloatingMeshProps {
  color: string;
  accentColor: string;
  shape: BadgeShape;
  metalness: number;
  roughness: number;
  startFrame: number;
  spinSpeed: number;
  children?: React.ReactNode;
}

const FloatingMesh: React.FC<FloatingMeshProps> = ({
  color,
  accentColor,
  shape,
  metalness,
  roughness,
  startFrame,
  spinSpeed,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const t = Math.max(0, frame - startFrame) / fps;
  const rotY = t * Math.PI * 0.55 * spinSpeed;
  const rotX = Math.sin(t * 1.6) * 0.14;
  const floatY = Math.sin(t * 2.0) * 0.08;

  // Keep WebGL group scale locked at 1.0 so meshes never flatten or collapse during exits.
  return (
    <group position={[0, floatY, 0]} rotation={[rotX, rotY, 0]} scale={1}>
      {children ? (
        children
      ) : (
        <>
          <mesh>
            {shape === 'octahedron' ? (
              <octahedronGeometry args={[1.0, 0]} />
            ) : shape === 'torus' ? (
              <torusGeometry args={[0.74, 0.25, 28, 64]} />
            ) : shape === 'coin' ? (
              <cylinderGeometry args={[0.92, 0.92, 0.22, 48]} />
            ) : (
              <boxGeometry args={[1.18, 1.18, 1.18]} />
            )}
            <meshStandardMaterial
              color={color}
              metalness={metalness}
              roughness={roughness}
            />
          </mesh>

          <mesh rotation={[Math.PI / 2, 0, 0]} scale={shape === 'coin' ? 1.06 : 1.34}>
            <torusGeometry args={[0.94, 0.032, 16, 64]} />
            <meshStandardMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={0.3}
              metalness={0.7}
              roughness={0.22}
            />
          </mesh>
        </>
      )}
    </group>
  );
};

/**
 * Lightweight, transparent-background 3D badge wrapper built with `@remotion/three`.
 * Animates entrance/exit purely via wrapper opacity & gentle uniform scale so geometry
 * never flattens or distorts during scene exits.
 */
export const Badge3D: React.FC<Badge3DProps> = ({
  size = 300,
  color = '#38BDF8',
  accentColor = '#FACC15',
  shape = 'octahedron',
  metalness = 0.55,
  roughness = 0.24,
  x,
  y,
  startFrame = 0,
  exitFrames = 18,
  exitBufferFrames = 6,
  spinSpeed = 0.55,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enter = springProgress(frame, fps, {
    delay: startFrame,
    preset: 'gentle',
  });

  const exitEnd = Math.max(startFrame + 2, durationInFrames - exitBufferFrames);
  const exitStart = Math.max(startFrame + 1, exitEnd - exitFrames);
  const exit = interpolate(frame, [exitStart, exitEnd], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASING.inOutCubic,
  });

  const opacity =
    interpolate(enter, [0, 1], [0, 1], { easing: EASING.outCubic }) *
    (1 - exit);
  const wrapperScale =
    interpolate(enter, [0, 1], [0.88, 1]) *
    interpolate(exit, [0, 1], [1, 0.92]);

  const positioned = typeof x === 'number' && typeof y === 'number';

  return (
    <div
      style={{
        width: size,
        height: size,
        pointerEvents: 'none',
        opacity,
        transform: `scale(${wrapperScale})`,
        transformOrigin: 'center center',
        ...(positioned
          ? {
              position: 'absolute',
              left: x - size / 2,
              top: y - size / 2,
            }
          : {}),
      }}
    >
      <ThreeCanvas
        width={size}
        height={size}
        gl={{ alpha: true, antialias: true, preserveDrawingBuffer: true }}
        camera={{ position: [0, 0, 4.6], fov: 36 }}
        style={{ backgroundColor: 'transparent' }}
      >
        <ambientLight intensity={0.78} />
        <directionalLight position={[4, 6, 5]} intensity={1.75} color="#FFFFFF" />
        <directionalLight position={[-4, -2, -3]} intensity={0.85} color={accentColor} />
        <pointLight position={[0, 2, 4]} intensity={0.75} color={color} />
        <FloatingMesh
          color={color}
          accentColor={accentColor}
          shape={shape}
          metalness={metalness}
          roughness={roughness}
          startFrame={startFrame}
          spinSpeed={spinSpeed}
        >
          {children}
        </FloatingMesh>
      </ThreeCanvas>
    </div>
  );
};
