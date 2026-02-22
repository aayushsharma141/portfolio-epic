import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshTransmissionMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';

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

function Scene() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={0.8} color="#c084fc" />
      <pointLight position={[-5, -3, 3]} intensity={0.4} color="#22d3ee" />

      <GlassOrb position={[-2.5, 1, -1]} scale={0.7} />
      <GlassOrb position={[2, -0.5, -2]} scale={0.5} />
      <GlassOrb position={[0, 1.5, -1.5]} scale={0.4} />
      <GlassOrb position={[-1, -1.5, -0.5]} scale={0.35} />
      <GlassOrb position={[3, 1, -3]} scale={0.6} />
    </>
  );
}

/**
 * R3F floating translucent glass orbs scene.
 * Renders behind the Experience Lab intro text.
 */
export function GlassOrbs3D() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
      <Suspense fallback={null}>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 5], fov: 45 }}
          gl={{ antialias: true, alpha: true }}
          style={{ background: 'transparent' }}
        >
          <Scene />
        </Canvas>
      </Suspense>
    </div>
  );
}
