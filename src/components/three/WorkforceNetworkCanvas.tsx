"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface WorkforceNetworkProps {
  isMobile: boolean;
  reducedMotion: boolean;
}

function WorkforceNetworkRig({ isMobile, reducedMotion }: WorkforceNetworkProps) {
  const groupRef = useRef<THREE.Group>(null);

  const { nodePos, edgeGeo, particleColors } = useMemo(() => {
    const count = isMobile ? 28 : 54;
    const pts: THREE.Vector3[] = [];
    const cols = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#2678FF"),
      new THREE.Color("#27D9E8"),
      new THREE.Color("#8067FF"),
    ];

    for (let i = 0; i < count; i++) {
      pts.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 8.2,
          (Math.random() - 0.5) * 4.8,
          (Math.random() - 0.5) * 3.6
        )
      );
      const c = palette[i % palette.length];
      cols[i * 3] = c.r;
      cols[i * 3 + 1] = c.g;
      cols[i * 3 + 2] = c.b;
    }

    const nodePos = new Float32Array(count * 3);
    pts.forEach((p, idx) => {
      nodePos[idx * 3] = p.x;
      nodePos[idx * 3 + 1] = p.y;
      nodePos[idx * 3 + 2] = p.z;
    });

    const edges: THREE.Vector3[] = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < 2.35) {
          edges.push(pts[i], pts[j]);
        }
      }
    }

    return {
      nodePos,
      edgeGeo: new THREE.BufferGeometry().setFromPoints(edges),
      particleColors: cols,
    };
  }, [isMobile]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y += dt * 0.08;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.09;
    }
  });

  return (
    <group ref={groupRef}>
      <lineSegments geometry={edgeGeo}>
        <lineBasicMaterial color="#27D9E8" transparent opacity={0.22} />
      </lineSegments>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePos, 3]} />
          <bufferAttribute attach="attributes-color" args={[particleColors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.11}
          vertexColors
          transparent
          opacity={0.9}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export function WorkforceNetworkCanvas({
  isMobile,
  reducedMotion,
}: WorkforceNetworkProps) {
  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas
        dpr={isMobile ? [1, 1.3] : [1, 1.6]}
        camera={{ position: [0, 0, 5.8], fov: 48 }}
        gl={{ antialias: true, alpha: true }}
      >
        <WorkforceNetworkRig isMobile={isMobile} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
