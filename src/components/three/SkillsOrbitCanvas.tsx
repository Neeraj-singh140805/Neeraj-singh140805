"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SKILL_CATEGORIES, type SkillCategory } from "@/data/portfolio";

interface SkillsOrbitProps {
  activeCategory: SkillCategory["id"];
  onSelectCategory: (id: SkillCategory["id"]) => void;
  isMobile: boolean;
  reducedMotion: boolean;
}

function OrbitRig({
  activeCategory,
  onSelectCategory,
  reducedMotion,
}: Omit<SkillsOrbitProps, "isMobile">) {
  const orbitRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  const nodes = useMemo(() => {
    const radius = 2.15;
    return SKILL_CATEGORIES.map((cat, idx) => {
      const angle = (idx / SKILL_CATEGORIES.length) * Math.PI * 2;
      return {
        cat,
        position: new THREE.Vector3(
          Math.cos(angle) * radius,
          idx % 2 === 0 ? 0.32 : -0.32,
          Math.sin(angle) * radius
        ),
      };
    });
  }, []);

  const connectorLines = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    nodes.forEach((n) => {
      pts.push(new THREE.Vector3(0, 0, 0));
      pts.push(n.position.clone());
    });
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [nodes]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!reducedMotion && orbitRef.current) {
      orbitRef.current.rotation.y += dt * 0.22;
    }
    if (!reducedMotion && coreRef.current) {
      coreRef.current.rotation.x += dt * 0.35;
      coreRef.current.rotation.y -= dt * 0.28;
    }
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 4, 4]} intensity={2} color="#38bdf8" />
      <pointLight position={[-4, -3, -4]} intensity={1.5} color="#2dd4bf" />

      {/* Central Analytical Core */}
      <mesh ref={coreRef}>
        <octahedronGeometry args={[0.72, 1]} />
        <meshStandardMaterial
          color="#0a1f44"
          emissive="#38bdf8"
          emissiveIntensity={0.65}
          wireframe
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.46, 24, 24]} />
        <meshStandardMaterial
          color="#082f49"
          emissive="#22d3ee"
          emissiveIntensity={0.85}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Orbital Path Ring */}
      <mesh rotation={[Math.PI / 2 - 0.16, 0, 0]}>
        <torusGeometry args={[2.15, 0.012, 12, 96]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.35} />
      </mesh>

      <group ref={orbitRef}>
        <lineSegments geometry={connectorLines}>
          <lineBasicMaterial color="#38bdf8" transparent opacity={0.28} />
        </lineSegments>

        {nodes.map(({ cat, position }) => {
          const isActive = cat.id === activeCategory;
          return (
            <group
              key={cat.id}
              position={[position.x, position.y, position.z]}
              onClick={(e) => {
                e.stopPropagation();
                onSelectCategory(cat.id);
              }}
            >
              {/* Outer halo when active */}
              {isActive ? (
                <mesh>
                  <sphereGeometry args={[0.52, 24, 24]} />
                  <meshBasicMaterial
                    color={cat.accent}
                    transparent
                    opacity={0.22}
                    wireframe
                  />
                </mesh>
              ) : null}

              <mesh scale={isActive ? 1.28 : 1}>
                <icosahedronGeometry args={[0.34, 1]} />
                <meshStandardMaterial
                  color={cat.accent}
                  emissive={cat.accent}
                  emissiveIntensity={isActive ? 0.95 : 0.45}
                  roughness={0.2}
                  metalness={0.6}
                />
              </mesh>
            </group>
          );
        })}
      </group>
    </>
  );
}

export function SkillsOrbitCanvas({
  activeCategory,
  onSelectCategory,
  isMobile,
  reducedMotion,
}: SkillsOrbitProps) {
  return (
    <div className="h-full w-full cursor-pointer">
      <Canvas
        dpr={isMobile ? [1, 1.3] : [1, 1.8]}
        camera={{ position: [0, 1.5, 5.4], fov: 44 }}
        gl={{ antialias: true, alpha: true }}
      >
        <OrbitRig
          activeCategory={activeCategory}
          onSelectCategory={onSelectCategory}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  );
}
