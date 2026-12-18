"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ContactNetworkProps {
  isMobile: boolean;
  reducedMotion: boolean;
}

function NetworkRig({ isMobile, reducedMotion }: ContactNetworkProps) {
  const groupRef = useRef<THREE.Group>(null);

  const { nodePos, edgeGeo } = useMemo(() => {
    const count = isMobile ? 24 : 44;
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      pts.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 8.5,
          (Math.random() - 0.5) * 5.2,
          (Math.random() - 0.5) * 4.2
        )
      );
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
        if (pts[i].distanceTo(pts[j]) < 2.6) {
          edges.push(pts[i], pts[j]);
        }
      }
    }

    return {
      nodePos,
      edgeGeo: new THREE.BufferGeometry().setFromPoints(edges),
    };
  }, [isMobile]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y += dt * 0.07;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.25) * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      <lineSegments geometry={edgeGeo}>
        <lineBasicMaterial color="#0ea5e9" transparent opacity={0.22} />
      </lineSegments>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePos, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#38bdf8"
          size={0.095}
          transparent
          opacity={0.85}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export function ContactNetworkCanvas({ isMobile, reducedMotion }: ContactNetworkProps) {
  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas
        dpr={isMobile ? [1, 1.3] : [1, 1.6]}
        camera={{ position: [0, 0, 6.2], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <NetworkRig isMobile={isMobile} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
