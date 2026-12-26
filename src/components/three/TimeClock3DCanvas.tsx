"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { getPhaseForHour } from "@/data/timeWellSpent";

interface TimeClock3DProps {
  selectedHour: number;
  onSelectHour: (hour: number) => void;
  isMobile: boolean;
  reducedMotion: boolean;
}

function createHourLabelTexture(text: string, color: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 96;
  canvas.height = 48;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = "700 22px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = color;
    ctx.fillText(text, 48, 24);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function ClockRig({
  selectedHour,
  onSelectHour,
  isMobile,
  reducedMotion,
}: TimeClock3DProps) {
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const handGroupRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const hourglassRef = useRef<THREE.Group>(null);

  // 24-hour marker coordinates (00 at top, clockwise)
  const hourMarkers = useMemo(() => {
    const radius = 2.15;
    return Array.from({ length: 24 }, (_, hour) => {
      const angle = Math.PI / 2 - (hour / 24) * Math.PI * 2;
      const phase = getPhaseForHour(hour);
      return {
        hour,
        angle,
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
        phase,
      };
    });
  }, []);

  // Floating key hour sprites (00, 04, 07, 10, 17, 22)
  const keySprites = useMemo(() => {
    if (typeof document === "undefined") return [];
    const specs = [
      { hour: 0, label: "00h", color: "#5FA8D3" },
      { hour: 4, label: "04h", color: "#5FA8D3" },
      { hour: 7, label: "07h", color: "#2E86C1" },
      { hour: 10, label: "10h", color: "#0C2340" },
      { hour: 17, label: "17h", color: "#D97724" },
      { hour: 22, label: "22h", color: "#1B4F72" },
    ];
    const r = 2.58;
    return specs.map((s) => {
      const angle = Math.PI / 2 - (s.hour / 24) * Math.PI * 2;
      return {
        ...s,
        x: Math.cos(angle) * r,
        y: Math.sin(angle) * r,
        tex: createHourLabelTexture(s.label, s.color),
      };
    });
  }, []);

  // Subtle ambient gold/light-blue sand particles
  const particlePositions = useMemo(() => {
    const count = isMobile ? 70 : 140;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.1 + Math.random() * 2.1;
      const a = Math.random() * Math.PI * 2;
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = Math.sin(a) * r;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 0.9;
    }
    return arr;
  }, [isMobile]);

  useEffect(() => {
    return () => {
      keySprites.forEach((s) => s.tex.dispose());
    };
  }, [keySprites]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    // Smoothly point indicator hand toward selectedHour
    if (handGroupRef.current) {
      const targetAngle = -(selectedHour / 24) * Math.PI * 2;
      handGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        handGroupRef.current.rotation.z,
        targetAngle,
        0.12
      );
    }

    if (!reducedMotion) {
      if (outerRingRef.current) outerRingRef.current.rotation.z += dt * 0.08;
      if (innerRingRef.current) innerRingRef.current.rotation.z -= dt * 0.12;
      if (hourglassRef.current) {
        hourglassRef.current.rotation.y = Math.sin(t * 0.6) * 0.25;
      }
      if (particlesRef.current) {
        particlesRef.current.rotation.z += dt * 0.04;
      }
    }
  });

  return (
    <>
      <ambientLight intensity={0.85} />
      <pointLight position={[3, 4, 5]} intensity={1.8} color="#FAF6EF" />
      <pointLight position={[-4, -3, 3]} intensity={1.4} color="#5FA8D3" />
      <pointLight position={[0, 0, 3]} intensity={1.0} color="#D97724" />

      {/* Outer Warm Gold / Orange Precision Ring */}
      <mesh ref={outerRingRef}>
        <torusGeometry args={[2.38, 0.015, 16, 120]} />
        <meshBasicMaterial color="#D97724" transparent opacity={0.55} />
      </mesh>

      {/* Main Deep Navy Dial Ring */}
      <mesh>
        <torusGeometry args={[2.15, 0.045, 20, 120]} />
        <meshStandardMaterial
          color="#0C2340"
          roughness={0.3}
          metalness={0.5}
        />
      </mesh>

      {/* Animated Light Blue Inner Orbital Ring */}
      <mesh ref={innerRingRef}>
        <torusGeometry args={[1.65, 0.018, 16, 96]} />
        <meshBasicMaterial color="#5FA8D3" transparent opacity={0.75} />
      </mesh>

      {/* Central Hourglass Sculpture */}
      <group ref={hourglassRef}>
        <mesh position={[0, 0.42, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.46, 0.72, 24, 1, true]} />
          <meshStandardMaterial
            color="#5FA8D3"
            emissive="#0C2340"
            emissiveIntensity={0.35}
            transparent
            opacity={0.42}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh position={[0, -0.42, 0]}>
          <coneGeometry args={[0.46, 0.72, 24, 1, true]} />
          <meshStandardMaterial
            color="#D97724"
            emissive="#D97724"
            emissiveIntensity={0.35}
            transparent
            opacity={0.45}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Top & Bottom Hourglass Caps */}
        <mesh position={[0, 0.79, 0]}>
          <cylinderGeometry args={[0.5, 0.5, 0.06, 28]} />
          <meshStandardMaterial color="#0C2340" metalness={0.6} roughness={0.25} />
        </mesh>
        <mesh position={[0, -0.79, 0]}>
          <cylinderGeometry args={[0.5, 0.5, 0.06, 28]} />
          <meshStandardMaterial color="#0C2340" metalness={0.6} roughness={0.25} />
        </mesh>
        {/* Glowing Sand Core */}
        <mesh>
          <sphereGeometry args={[0.11, 16, 16]} />
          <meshBasicMaterial color="#E09F3E" />
        </mesh>
      </group>

      {/* Rotating Time Indicator Hand */}
      <group ref={handGroupRef}>
        <mesh position={[0, 0.95, 0.08]}>
          <boxGeometry args={[0.045, 1.85, 0.03]} />
          <meshBasicMaterial color="#D97724" />
        </mesh>
        <mesh position={[0, 1.88, 0.1]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshBasicMaterial color="#D97724" />
        </mesh>
      </group>

      {/* 24 Interactive Hour Markers */}
      {hourMarkers.map((m) => {
        const isSelected = m.hour === selectedHour;
        return (
          <group
            key={m.hour}
            position={[m.x, m.y, 0.06]}
            onPointerOver={(e) => {
              e.stopPropagation();
              onSelectHour(m.hour);
            }}
            onClick={(e) => {
              e.stopPropagation();
              onSelectHour(m.hour);
            }}
          >
            {isSelected ? (
              <mesh>
                <ringGeometry args={[0.14, 0.2, 24]} />
                <meshBasicMaterial color="#D97724" side={THREE.DoubleSide} />
              </mesh>
            ) : null}
            <mesh scale={isSelected ? 1.55 : 1}>
              <sphereGeometry args={[0.075, 16, 16]} />
              <meshStandardMaterial
                color={isSelected ? "#D97724" : m.phase.color}
                emissive={isSelected ? "#D97724" : m.phase.color}
                emissiveIntensity={isSelected ? 0.9 : 0.35}
              />
            </mesh>
          </group>
        );
      })}

      {/* Floating Hour Key Sprites */}
      {keySprites.map((s) => (
        <sprite
          key={s.hour}
          position={[s.x, s.y, 0.12]}
          scale={[0.52, 0.26, 1]}
        >
          <spriteMaterial map={s.tex} transparent depthWrite={false} />
        </sprite>
      ))}

      {/* Subtle Glowing Time Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#E09F3E"
          size={0.045}
          transparent
          opacity={0.7}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </>
  );
}

export function TimeClock3DCanvas(props: TimeClock3DProps) {
  return (
    <div className="h-full w-full cursor-pointer">
      <Canvas
        dpr={props.isMobile ? [1, 1.35] : [1, 1.8]}
        camera={{ position: [0, 0, 6.1], fov: 46 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ClockRig {...props} />
      </Canvas>
    </div>
  );
}
