"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface NetflixRingProps {
  isMobile: boolean;
  reducedMotion: boolean;
}

function NetflixRingRig({ isMobile, reducedMotion }: NetflixRingProps) {
  const ringGroupRef = useRef<THREE.Group>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const { particlePositions, particleColors } = useMemo(() => {
    const count = isMobile ? 160 : 380;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const reds = [
      new THREE.Color("#E50914"),
      new THREE.Color("#ff4d5a"),
      new THREE.Color("#991b1b"),
      new THREE.Color("#ffffff"),
    ];

    for (let i = 0; i < count; i++) {
      const r = 1.6 + Math.random() * 3.2;
      const a = Math.random() * Math.PI * 2;
      const z = (Math.random() - 0.5) * 2.2;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = Math.sin(a) * r;
      pos[i * 3 + 2] = z;

      const c = reds[i % reds.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { particlePositions: pos, particleColors: col };
  }, [isMobile]);

  // 24 segmented telemetry ticks along analytics ring
  const ticks = useMemo(() => {
    const total = isMobile ? 24 : 36;
    return Array.from({ length: total }, (_, i) => {
      const angle = (i / total) * Math.PI * 2;
      const radius = 2.2;
      const height = 0.14 + ((Math.sin(i * 1.1) + 1) * 0.5) * 0.34;
      return {
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
        angle,
        height,
      };
    });
  }, [isMobile]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (!reducedMotion) {
      if (ringGroupRef.current) {
        ringGroupRef.current.rotation.z += dt * 0.18;
        ringGroupRef.current.rotation.y = Math.sin(t * 0.4) * 0.25;
      }
      if (innerRingRef.current) {
        innerRingRef.current.rotation.z -= dt * 0.26;
      }
      if (particlesRef.current) {
        particlesRef.current.rotation.z += dt * 0.06;
      }
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[3, 3, 4]} intensity={2.4} color="#E50914" />
      <pointLight position={[-4, -3, 2]} intensity={1.2} color="#ff4d5a" />

      <group ref={ringGroupRef} rotation={[0.42, -0.25, 0]}>
        {/* Primary Netflix Red Analytics Ring */}
        <mesh>
          <torusGeometry args={[2.2, 0.025, 16, 128]} />
          <meshStandardMaterial
            color="#E50914"
            emissive="#E50914"
            emissiveIntensity={0.85}
          />
        </mesh>

        {/* Secondary Charcoal Outer Ring */}
        <mesh>
          <torusGeometry args={[2.65, 0.012, 12, 128]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.22} />
        </mesh>

        {/* 69.6% Movies Arc Highlight */}
        <mesh rotation={[0, 0, 0.3]}>
          <torusGeometry args={[1.85, 0.045, 16, 96, Math.PI * 2 * 0.696]} />
          <meshStandardMaterial
            color="#E50914"
            emissive="#E50914"
            emissiveIntensity={0.7}
          />
        </mesh>

        {/* 30.4% TV Shows Arc Highlight */}
        <mesh rotation={[0, 0, 0.3 + Math.PI * 2 * 0.696]}>
          <torusGeometry args={[1.85, 0.032, 16, 64, Math.PI * 2 * 0.28]} />
          <meshBasicMaterial color="#e5e5e5" transparent opacity={0.75} />
        </mesh>

        {/* Inner Counter-Rotating Wireframe Ring */}
        <mesh ref={innerRingRef}>
          <torusGeometry args={[1.42, 0.01, 12, 96]} />
          <meshBasicMaterial color="#ff4d5a" transparent opacity={0.45} />
        </mesh>

        {/* Analytical Equalizer Ticks */}
        {ticks.map((tk, idx) => (
          <mesh
            key={idx}
            position={[tk.x, tk.y, 0]}
            rotation={[0, 0, tk.angle + Math.PI / 2]}
          >
            <boxGeometry args={[0.03, tk.height, 0.03]} />
            <meshBasicMaterial
              color={idx % 3 === 0 ? "#ffffff" : "#E50914"}
              transparent
              opacity={0.78}
            />
          </mesh>
        ))}
      </group>

      {/* Animated Red Data Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[particleColors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.05 : 0.038}
          vertexColors
          transparent
          opacity={0.78}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </>
  );
}

export function NetflixRingCanvas({ isMobile, reducedMotion }: NetflixRingProps) {
  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas
        dpr={isMobile ? [1, 1.35] : [1, 1.8]}
        camera={{ position: [0, 0, 6.2], fov: 46 }}
        gl={{ antialias: true, alpha: true }}
      >
        <NetflixRingRig isMobile={isMobile} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
