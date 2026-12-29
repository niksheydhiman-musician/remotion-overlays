import React from 'react';
import { ThreeCanvas } from '@remotion/three';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { getEnterExit } from './motion';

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
  exitFrames: number;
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
  exitFrames,
  spinSpeed,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const { progress } = getEnterExit(frame, fps, {
    delay: startFrame,
    preset: 'bouncy',
    durationInFrames,
    exitFrames,
  });

  const t = Math.max(0, frame - startFrame) / fps;
  const rotY = t * Math.PI * 0.7 * spinSpeed;
  const rotX = Math.sin(t * 2.1) * 0.18;
  const floatY = Math.sin(t * 2.6) * 0.12;
  const scale = interpolate(progress, [0, 1], [0.001, 1]);

  return (
    <group position={[0, floatY, 0]} rotation={[rotX, rotY, 0]} scale={scale}>
      {children ? (
        children
      ) : (
        <>
          <mesh>
            {shape === 'octahedron' ? (
              <octahedronGeometry args={[1.05, 0]} />
            ) : shape === 'torus' ? (
              <torusGeometry args={[0.78, 0.28, 28, 64]} />
            ) : shape === 'coin' ? (
              <cylinderGeometry args={[0.98, 0.98, 0.22, 48]} />
            ) : (
              <boxGeometry args={[1.25, 1.25, 1.25]} />
            )}
            <meshStandardMaterial
              color={color}
              metalness={metalness}
              roughness={roughness}
            />
          </mesh>

          <mesh rotation={[Math.PI / 2, 0, 0]} scale={shape === 'coin' ? 1.05 : 1.38}>
            <torusGeometry args={[0.96, 0.035, 16, 64]} />
            <meshStandardMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={0.35}
              metalness={0.75}
              roughness={0.2}
            />
          </mesh>
        </>
      )}
    </group>
  );
};

/**
 * Lightweight, transparent-background 3D badge wrapper built with `@remotion/three`.
 * Uses frame-deterministic motion and simple studio lighting for fast CPU renders.
 */
export const Badge3D: React.FC<Badge3DProps> = ({
  size = 340,
  color = '#38BDF8',
  accentColor = '#FACC15',
  shape = 'octahedron',
  metalness = 0.55,
  roughness = 0.24,
  x,
  y,
  startFrame = 0,
  exitFrames = 12,
  spinSpeed = 0.65,
  children,
}) => {
  const positioned = typeof x === 'number' && typeof y === 'number';

  return (
    <div
      style={{
        width: size,
        height: size,
        pointerEvents: 'none',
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
        camera={{ position: [0, 0, 4.4], fov: 36 }}
        style={{ backgroundColor: 'transparent' }}
      >
        <ambientLight intensity={0.75} />
        <directionalLight position={[4, 6, 5]} intensity={1.8} color="#FFFFFF" />
        <directionalLight position={[-4, -2, -3]} intensity={0.9} color={accentColor} />
        <pointLight position={[0, 2, 4]} intensity={0.8} color={color} />
        <FloatingMesh
          color={color}
          accentColor={accentColor}
          shape={shape}
          metalness={metalness}
          roughness={roughness}
          startFrame={startFrame}
          exitFrames={exitFrames}
          spinSpeed={spinSpeed}
        >
          {children}
        </FloatingMesh>
      </ThreeCanvas>
    </div>
  );
};
