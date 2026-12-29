import React from 'react';
import { ThreeCanvas } from '@remotion/three';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { EASING, springProgress } from '../../components';
import { TOKENS } from './shared';

interface DioramaViewportProps {
  width?: number;
  height?: number;
  borderColor?: string;
  cameraPosition?: [number, number, number];
  fov?: number;
  children: React.ReactNode;
}

/**
 * Framed miniature 3D diorama viewport using wrapper opacity + uniform gentle scale
 * so WebGL geometry never flattens or distorts during scene exits.
 */
const DioramaViewport: React.FC<DioramaViewportProps> = ({
  width = 860,
  height = 468,
  borderColor = 'rgba(56, 189, 248, 0.28)',
  cameraPosition = [0, 3.6, 6.2],
  fov = 34,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enter = springProgress(frame, fps, { delay: 3, preset: 'gentle' });
  const exitEnd = Math.max(8, durationInFrames - 8);
  const exitStart = Math.max(4, exitEnd - 18);
  const exit = interpolate(frame, [exitStart, exitEnd], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASING.inOutCubic,
  });

  const opacity =
    interpolate(enter, [0, 1], [0, 1], { easing: EASING.outCubic }) * (1 - exit);
  const scale =
    interpolate(enter, [0, 1], [0.96, 1]) * interpolate(exit, [0, 1], [1, 0.98]);

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 32,
        background:
          'radial-gradient(circle at 50% 20%, rgba(30, 41, 59, 0.55), rgba(8, 12, 22, 0.92) 75%)',
        border: `1.5px solid ${borderColor}`,
        boxShadow: '0 26px 70px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255,255,255,0.08)',
        overflow: 'hidden',
        opacity,
        transform: `scale(${scale})`,
        transformOrigin: 'center center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <ThreeCanvas
        width={width}
        height={height}
        gl={{ alpha: true, antialias: true, preserveDrawingBuffer: true }}
        camera={{ position: cameraPosition, fov }}
        style={{ backgroundColor: 'transparent' }}
      >
        <ambientLight intensity={0.72} />
        <directionalLight position={[5, 8, 6]} intensity={1.7} color="#FFFFFF" />
        <directionalLight position={[-5, 4, -4]} intensity={0.85} color={TOKENS.primary} />
        <pointLight position={[0, 3.2, 2.5]} intensity={0.7} color={TOKENS.secondary} />
        {children}
      </ThreeCanvas>
    </div>
  );
};

/** Minimalist miniature laptop mesh on a studio plinth (locked scale=1). */
const LaptopCore: React.FC<{
  position?: [number, number, number];
  screenGlowColor?: string;
  showScanBeam?: boolean;
}> = ({
  position = [0, 0, 0],
  screenGlowColor = TOKENS.primary,
  showScanBeam = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const beamY = Math.sin(t * 2.2) * 0.48;

  return (
    <group position={position} scale={1}>
      {/* Base plinth */}
      <mesh position={[0, -0.22, 0]}>
        <cylinderGeometry args={[1.65, 1.82, 0.22, 48]} />
        <meshStandardMaterial color="#131B2E" metalness={0.4} roughness={0.62} />
      </mesh>
      <mesh position={[0, -0.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.65, 0.022, 12, 64]} />
        <meshStandardMaterial
          color={screenGlowColor}
          emissive={screenGlowColor}
          emissiveIntensity={0.4}
        />
      </mesh>

      {/* Laptop lower deck */}
      <mesh position={[0, 0.06, 0.14]}>
        <boxGeometry args={[2.05, 0.11, 1.38]} />
        <meshStandardMaterial color="#1E293B" metalness={0.65} roughness={0.32} />
      </mesh>
      {/* Subtle keyboard inset */}
      <mesh position={[0, 0.122, 0.04]}>
        <boxGeometry args={[1.76, 0.018, 0.78]} />
        <meshStandardMaterial color="#0F172A" metalness={0.2} roughness={0.8} />
      </mesh>
      {/* Trackpad */}
      <mesh position={[0, 0.122, 0.58]}>
        <boxGeometry args={[0.56, 0.015, 0.26]} />
        <meshStandardMaterial color="#334155" metalness={0.4} roughness={0.4} />
      </mesh>

      {/* Hinged lid & display */}
      <group position={[0, 0.1, -0.52]} rotation={[-0.22, 0, 0]}>
        <mesh position={[0, 0.68, -0.04]}>
          <boxGeometry args={[2.05, 1.34, 0.08]} />
          <meshStandardMaterial color="#1E293B" metalness={0.68} roughness={0.3} />
        </mesh>
        {/* Display panel */}
        <mesh position={[0, 0.68, 0.01]}>
          <planeGeometry args={[1.84, 1.14]} />
          <meshStandardMaterial
            color="#0B1324"
            emissive={screenGlowColor}
            emissiveIntensity={0.22}
            roughness={0.25}
          />
        </mesh>

        {/* Subtle UI bar silhouettes inside display */}
        <mesh position={[-0.22, 0.94, 0.02]}>
          <planeGeometry args={[1.1, 0.08]} />
          <meshStandardMaterial color={TOKENS.primary} emissive={TOKENS.primary} emissiveIntensity={0.55} />
        </mesh>
        <mesh position={[-0.1, 0.74, 0.02]}>
          <planeGeometry args={[1.34, 0.06]} />
          <meshStandardMaterial color="#475569" emissive="#475569" emissiveIntensity={0.2} />
        </mesh>
        <mesh position={[-0.32, 0.56, 0.02]}>
          <planeGeometry args={[0.92, 0.06]} />
          <meshStandardMaterial color="#475569" emissive="#475569" emissiveIntensity={0.2} />
        </mesh>

        {showScanBeam ? (
          <mesh position={[0, 0.68 + beamY, 0.045]}>
            <planeGeometry args={[1.9, 0.055]} />
            <meshStandardMaterial
              color={TOKENS.secondary}
              emissive={TOKENS.secondary}
              emissiveIntensity={1.1}
              transparent
              opacity={0.88}
            />
          </mesh>
        ) : null}
      </group>
    </group>
  );
};

/** Miniature worker/drone bot used around the laptop diorama. */
const MiniWorkerDrone: React.FC<{
  position: [number, number, number];
  accent?: string;
  bobOffset?: number;
}> = ({ position, accent = TOKENS.primary, bobOffset = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const bob = Math.sin(t * 2.4 + bobOffset) * 0.09;

  return (
    <group position={[position[0], position[1] + bob, position[2]]} scale={1}>
      <mesh>
        <sphereGeometry args={[0.2, 24, 24]} />
        <meshStandardMaterial color="#E2E8F0" metalness={0.35} roughness={0.35} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.27, 0.032, 12, 32]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.45} />
      </mesh>
      {/* Tiny visor dot */}
      <mesh position={[0, 0.03, 0.19]}>
        <boxGeometry args={[0.14, 0.06, 0.03]} />
        <meshStandardMaterial color="#0F172A" emissive={accent} emissiveIntensity={0.7} />
      </mesh>
    </group>
  );
};

/** Beat 1: Miniature workers/drones around a dark laptop with a subtle scan beam. */
const ClaimDioramaMesh: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const orbitAngle = t * 0.32;

  return (
    <group rotation={[0, Math.sin(t * 0.55) * 0.16, 0]} scale={1}>
      <LaptopCore screenGlowColor={TOKENS.primary} showScanBeam />

      <MiniWorkerDrone
        position={[Math.cos(orbitAngle) * 2.25, 0.72, Math.sin(orbitAngle) * 1.35]}
        accent={TOKENS.secondary}
        bobOffset={0}
      />
      <MiniWorkerDrone
        position={[Math.cos(orbitAngle + 2.15) * 2.15, 0.96, Math.sin(orbitAngle + 2.15) * 1.2]}
        accent={TOKENS.primary}
        bobOffset={1.6}
      />
      <MiniWorkerDrone
        position={[Math.cos(orbitAngle + 4.25) * 2.05, 0.56, Math.sin(orbitAngle + 4.25) * 1.25]}
        accent={TOKENS.primary}
        bobOffset={3.1}
      />
    </group>
  );
};

export const ClaimDiorama3D: React.FC = () => (
  <DioramaViewport cameraPosition={[0, 2.35, 6.1]} fov={36} borderColor="rgba(56, 189, 248, 0.32)">
    <ClaimDioramaMesh />
  </DioramaViewport>
);

/** Beat 2: Overhead macro view of folder tiles with a scanner sweep highlighting one hidden snippet node. */
const ThreadDioramaMesh: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const sweepCycle = (t * 0.42) % 1;
  const sweepZ = interpolate(sweepCycle, [0, 1], [-2.1, 2.1]);

  const coords: Array<{ x: number; z: number; highlight: boolean }> = [];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      coords.push({
        x: (col - 1) * 1.48,
        z: (row - 1) * 1.18,
        highlight: row === 1 && col === 2,
      });
    }
  }

  return (
    <group rotation={[0, Math.sin(t * 0.35) * 0.08, 0]} scale={1}>
      {/* Slate board */}
      <mesh position={[0, -0.18, 0]}>
        <boxGeometry args={[5.2, 0.18, 4.1]} />
        <meshStandardMaterial color="#0F172A" metalness={0.35} roughness={0.72} />
      </mesh>

      {coords.map((tile, idx) => {
        const lift = tile.highlight ? 0.24 + Math.sin(t * 2.8) * 0.05 : 0;
        const dist = Math.abs(sweepZ - tile.z);
        const lit = tile.highlight || dist < 0.48;
        return (
          <group key={idx} position={[tile.x, lift, tile.z]} scale={1}>
            {/* Folder body */}
            <mesh>
              <boxGeometry args={[1.18, 0.18, 0.88]} />
              <meshStandardMaterial
                color={tile.highlight ? '#3B2F0B' : lit ? '#172E4A' : '#1E293B'}
                emissive={tile.highlight ? TOKENS.secondary : lit ? TOKENS.primary : '#000000'}
                emissiveIntensity={tile.highlight ? 0.38 : lit ? 0.18 : 0}
                metalness={0.42}
                roughness={0.38}
              />
            </mesh>
            {/* Folder tab */}
            <mesh position={[-0.32, 0.08, -0.34]}>
              <boxGeometry args={[0.42, 0.08, 0.2]} />
              <meshStandardMaterial
                color={tile.highlight ? TOKENS.secondary : TOKENS.primary}
                emissive={tile.highlight ? TOKENS.secondary : TOKENS.primary}
                emissiveIntensity={tile.highlight ? 0.65 : 0.25}
              />
            </mesh>
            {tile.highlight ? (
              <mesh position={[0, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.78, 0.032, 12, 48]} />
                <meshStandardMaterial
                  color={TOKENS.secondary}
                  emissive={TOKENS.secondary}
                  emissiveIntensity={0.85}
                />
              </mesh>
            ) : null}
          </group>
        );
      })}

      {/* Translucent scanner sweep bar */}
      <mesh position={[0, 0.32, sweepZ]}>
        <boxGeometry args={[5.05, 0.06, 0.16]} />
        <meshStandardMaterial
          color={TOKENS.primary}
          emissive={TOKENS.primary}
          emissiveIntensity={0.95}
          transparent
          opacity={0.78}
        />
      </mesh>
    </group>
  );
};

export const ThreadDiorama3D: React.FC = () => (
  <DioramaViewport cameraPosition={[0, 5.1, 3.8]} fov={38} borderColor="rgba(250, 204, 21, 0.32)">
    <ThreadDioramaMesh />
  </DioramaViewport>
);

/** Beat 3: Neutral verification/audit scene with workers beside an UNVERIFIED marker monolith. */
const ProofDioramaMesh: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  return (
    <group rotation={[0, Math.sin(t * 0.4) * 0.14, 0]} scale={1}>
      <LaptopCore position={[-1.08, 0, 0]} screenGlowColor={TOKENS.neutral} />

      {/* Neutral audit marker plinth (calm slate/amber—no scare graphics) */}
      <group position={[1.42, 0, 0.1]} scale={1}>
        <mesh position={[0, -0.2, 0]}>
          <cylinderGeometry args={[0.82, 0.92, 0.24, 36]} />
          <meshStandardMaterial color="#1E293B" metalness={0.35} roughness={0.62} />
        </mesh>
        {/* Monolith pillar */}
        <mesh position={[0, 0.56, 0]}>
          <boxGeometry args={[0.92, 1.28, 0.22]} />
          <meshStandardMaterial color="#334155" metalness={0.45} roughness={0.38} />
        </mesh>
        {/* Neutral status ring */}
        <mesh position={[0, 0.72, 0.14]}>
          <torusGeometry args={[0.24, 0.045, 16, 40]} />
          <meshStandardMaterial
            color={TOKENS.secondary}
            emissive={TOKENS.secondary}
            emissiveIntensity={0.55}
          />
        </mesh>
        {/* Horizontal neutral bar inside indicator */}
        <mesh position={[0, 0.24, 0.13]}>
          <boxGeometry args={[0.52, 0.08, 0.04]} />
          <meshStandardMaterial color={TOKENS.neutral} emissive={TOKENS.neutral} emissiveIntensity={0.35} />
        </mesh>
      </group>

      {/* Two audit workers inspecting calmly */}
      <MiniWorkerDrone position={[0.45, 1.15, 0.85]} accent={TOKENS.secondary} bobOffset={0.4} />
      <MiniWorkerDrone position={[2.22, 0.88, 0.55]} accent={TOKENS.neutral} bobOffset={2.2} />
    </group>
  );
};

export const ProofDiorama3D: React.FC = () => (
  <DioramaViewport cameraPosition={[0, 2.25, 6.2]} fov={36} borderColor="rgba(148, 163, 184, 0.36)">
    <ProofDioramaMesh />
  </DioramaViewport>
);

/** Beat 4: Permission-boundary diorama separating local files (inner) from AI context (outer). */
const ScopeDioramaMesh: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const outerAngle = t * 0.28;

  return (
    <group rotation={[0, Math.sin(t * 0.35) * 0.12, 0]} scale={1}>
      <LaptopCore position={[0, 0, 0]} screenGlowColor={TOKENS.emerald} />

      {/* Outer permission-boundary ring */}
      <mesh position={[0, -0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.32, 0.045, 16, 72]} />
        <meshStandardMaterial
          color={TOKENS.primary}
          emissive={TOKENS.primary}
          emissiveIntensity={0.55}
        />
      </mesh>
      <mesh position={[0, 0.08, 0]} rotation={[Math.PI / 2, 0, outerAngle]}>
        <torusGeometry args={[2.32, 0.025, 12, 48, Math.PI * 0.7]} />
        <meshStandardMaterial
          color={TOKENS.secondary}
          emissive={TOKENS.secondary}
          emissiveIntensity={0.75}
        />
      </mesh>

      {/* Inner local-file cubes (safe emerald scope) */}
      <mesh position={[-1.4, 0.34, 0.92]}>
        <boxGeometry args={[0.34, 0.34, 0.34]} />
        <meshStandardMaterial color={TOKENS.emerald} emissive={TOKENS.emerald} emissiveIntensity={0.32} />
      </mesh>
      <mesh position={[1.42, 0.28, 0.88]}>
        <boxGeometry args={[0.32, 0.32, 0.32]} />
        <meshStandardMaterial color={TOKENS.emerald} emissive={TOKENS.emerald} emissiveIntensity={0.32} />
      </mesh>

      {/* Outer AI context nodes beyond the boundary ring */}
      <MiniWorkerDrone
        position={[Math.cos(outerAngle) * 2.85, 0.78, Math.sin(outerAngle) * 1.65]}
        accent={TOKENS.primary}
        bobOffset={0.3}
      />
      <MiniWorkerDrone
        position={[Math.cos(outerAngle + Math.PI) * 2.85, 0.68, Math.sin(outerAngle + Math.PI) * 1.65]}
        accent={TOKENS.secondary}
        bobOffset={1.9}
      />
    </group>
  );
};

export const ScopeDiorama3D: React.FC = () => (
  <DioramaViewport cameraPosition={[0, 3.05, 6.4]} fov={38} borderColor="rgba(52, 211, 153, 0.32)">
    <ScopeDioramaMesh />
  </DioramaViewport>
);
