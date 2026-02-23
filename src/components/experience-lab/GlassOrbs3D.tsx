import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshTransmissionMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';
import { useGPUTier } from '@/hooks/useGPUTier';

function GlassOrb({ position, scale }: { position: [number, number, number]; scale: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.05;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.08;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={1.5} floatingRange={[-0.3, 0.3]}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 3]} />
        <MeshTransmissionMaterial
          backside
          samples={6}
          thickness={0.5}
          chromaticAberration={0.1}
          anisotropy={0.2}
          distortion={0.3}
          distortionScale={0.2}
          temporalDistortion={0.1}
          color="#7c3aed"
          roughness={0.3}
          transmission={0.95}
          ior={1.5}
        />
      </mesh>
    </Float>
  );
}

function Scene({ orbCount = 5 }: { orbCount?: number }) {
  const orbs: { position: [number, number, number]; scale: number }[] = [
    { position: [-2.5, 1, -1], scale: 0.7 },
    { position: [2, -0.5, -2], scale: 0.5 },
    { position: [0, 1.5, -1.5], scale: 0.4 },
    { position: [-1, -1.5, -0.5], scale: 0.35 },
    { position: [3, 1, -3], scale: 0.6 },
  ];

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={0.8} color="#c084fc" />
      <pointLight position={[-5, -3, 3]} intensity={0.4} color="#22d3ee" />

      {orbs.slice(0, orbCount).map((orb, i) => (
        <GlassOrb key={i} position={orb.position} scale={orb.scale} />
      ))}
    </>
  );
}

/**
 * R3F floating translucent glass orbs scene.
 * Renders behind the Experience Lab intro text.
 */
export function GlassOrbs3D() {
  const gpuTier = useGPUTier();

  // Scale complexity: high GPU = 5 orbs full DPR, medium = 3 orbs lower DPR
  const orbCount = gpuTier === 'high' ? 5 : 3;
  const dpr: [number, number] = gpuTier === 'high' ? [1, 1.5] : [1, 1];

  return (
    <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
      <Suspense fallback={null}>
        <Canvas
          dpr={dpr}
          camera={{ position: [0, 0, 5], fov: 45 }}
          gl={{ antialias: gpuTier === 'high', alpha: true }}
          style={{ background: 'transparent' }}
        >
          <Scene orbCount={orbCount} />
        </Canvas>
      </Suspense>
    </div>
  );
}
