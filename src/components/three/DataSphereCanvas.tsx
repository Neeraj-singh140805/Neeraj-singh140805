"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface SceneProps {
  isMobile: boolean;
  reducedMotion: boolean;
}

function createNumericGlyphTexture(label: string, color: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 48;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = "600 22px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = color;
    ctx.shadowBlur = 10;
    ctx.fillStyle = color;
    ctx.fillText(label, 64, 24);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function DataSphereRig({ isMobile, reducedMotion }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const outerRing1Ref = useRef<THREE.Mesh>(null);
  const outerRing2Ref = useRef<THREE.Mesh>(null);
  const outerRing3Ref = useRef<THREE.Mesh>(null);
  const satGroupRef = useRef<THREE.Group>(null);
  const waveArcRef = useRef<THREE.Line>(null);
  const barsGroupRef = useRef<THREE.Group>(null);
  const streamGroupRef = useRef<THREE.Group>(null);

  const pointerTarget = useRef({ x: 0, y: 0 });
  const scrollRatio = useRef(0);

  const { camera } = useThree();

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointerTarget.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerTarget.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    const onScroll = () => {
      const h = Math.max(window.innerHeight, 1);
      scrollRatio.current = Math.min(window.scrollY / h, 1.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Build geodesic sphere nodes & interconnected network edges
  const { nodePositions, edgeGeometry, coreSphereGeo } = useMemo(() => {
    const detail = isMobile ? 2 : 3;
    const ico = new THREE.IcosahedronGeometry(2.05, detail);
    const posAttr = ico.getAttribute("position");

    // Deduplicate vertices for crisp nodes
    const uniqueVerts: THREE.Vector3[] = [];
    const seen = new Set<string>();
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vy = posAttr.getY(i);
      const vz = posAttr.getZ(i);
      const key = `${vx.toFixed(3)}_${vy.toFixed(3)}_${vz.toFixed(3)}`;
      if (!seen.has(key)) {
        seen.add(key);
        uniqueVerts.push(new THREE.Vector3(vx, vy, vz));
      }
    }

    const nodePositions = new Float32Array(uniqueVerts.length * 3);
    uniqueVerts.forEach((v, idx) => {
      nodePositions[idx * 3] = v.x;
      nodePositions[idx * 3 + 1] = v.y;
      nodePositions[idx * 3 + 2] = v.z;
    });

    const wire = new THREE.WireframeGeometry(ico);
    return { nodePositions, edgeGeometry: wire, coreSphereGeo: ico };
  }, [isMobile]);

  // Ambient orbiting particle field
  const { particlePositions, particleColors, baseParticlePositions } = useMemo(() => {
    const count = isMobile ? 280 : 720;
    const pos = new Float32Array(count * 3);
    const base = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);

    const palette = [
      new THREE.Color("#38bdf8"),
      new THREE.Color("#06b6d4"),
      new THREE.Color("#2dd4bf"),
      new THREE.Color("#818cf8"),
    ];

    for (let i = 0; i < count; i++) {
      const r = 2.6 + Math.random() * 4.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      base[i * 3] = x;
      base[i * 3 + 1] = y;
      base[i * 3 + 2] = z;

      const c = palette[i % palette.length];
      cols[i * 3] = c.r;
      cols[i * 3 + 1] = c.g;
      cols[i * 3 + 2] = c.b;
    }

    return {
      particlePositions: pos,
      baseParticlePositions: base,
      particleColors: cols,
    };
  }, [isMobile]);

  // Flowing analytical wave arc
  const { waveLineObj } = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const segs = 96;
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const radius = 2.75 + Math.sin(a * 6) * 0.16;
      pts.push(
        new THREE.Vector3(Math.cos(a) * radius, Math.sin(a * 3) * 0.22, Math.sin(a) * radius)
      );
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({
      color: "#22d3ee",
      transparent: true,
      opacity: 0.65,
    });
    const line = new THREE.Line(geo, mat);
    return { waveLineObj: line };
  }, []);

  // Floating 3D analytical bar ring specs
  const analyticalBars = useMemo(() => {
    const total = isMobile ? 16 : 28;
    return Array.from({ length: total }, (_, i) => {
      const angle = (i / total) * Math.PI * 2;
      const baseHeight = 0.22 + ((Math.sin(i * 1.4) + 1) * 0.5) * 0.45;
      return {
        angle,
        radius: 2.58,
        baseHeight,
        phase: i * 0.45,
      };
    });
  }, [isMobile]);

  // Orbiting data nodes
  const satellites = useMemo(
    () => [
      { radius: 3.1, speed: 0.55, tiltX: 0.5, tiltZ: 0.3, color: "#38bdf8", size: 0.08 },
      { radius: 3.35, speed: -0.42, tiltX: -0.7, tiltZ: 0.6, color: "#2dd4bf", size: 0.07 },
      { radius: 2.95, speed: 0.7, tiltX: 0.2, tiltZ: -0.85, color: "#06b6d4", size: 0.065 },
      { radius: 3.55, speed: -0.35, tiltX: 0.9, tiltZ: -0.2, color: "#818cf8", size: 0.075 },
    ],
    []
  );

  // Flowing streams of numerical telemetry sprites
  const streamItems = useMemo(() => {
    if (typeof document === "undefined") return [];
    const tokens = [
      "0x8F4",
      "71.2%",
      "45K+",
      "8,778",
      "p<0.01",
      "σ=0.42",
      "SQL",
      "EDA",
      "R²=.91",
      "10110",
      "26.0m",
      "4.63★",
    ];
    const palette = ["#38bdf8", "#2dd4bf", "#22d3ee", "#93c5fd"];
    const count = isMobile ? 8 : 16;
    return Array.from({ length: count }, (_, i) => {
      const tex = createNumericGlyphTexture(tokens[i % tokens.length], palette[i % palette.length]);
      const angle = (i / count) * Math.PI * 2;
      const radius = 3.15 + (i % 3) * 0.45;
      const yOffset = ((i % 5) - 2) * 0.65;
      return { tex, angle, radius, yOffset, speed: 0.16 + (i % 4) * 0.04 };
    });
  }, [isMobile]);

  useEffect(() => {
    return () => {
      coreSphereGeo.dispose();
      edgeGeometry.dispose();
      waveLineObj.geometry.dispose();
      (waveLineObj.material as THREE.Material).dispose();
      streamItems.forEach((s) => s.tex.dispose());
    };
  }, [coreSphereGeo, edgeGeometry, waveLineObj, streamItems]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const px = pointerTarget.current.x;
    const py = pointerTarget.current.y;
    const scroll = scrollRatio.current;

    // Smooth camera response to cursor & scroll
    const targetCamX = px * 0.65;
    const targetCamY = py * 0.42 - scroll * 1.1;
    const targetCamZ = (isMobile ? 8.8 : 7.2) + scroll * 1.8;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.045);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.045);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.045);
    camera.lookAt(0, -scroll * 0.35, 0);

    if (groupRef.current) {
      if (!reducedMotion) {
        groupRef.current.rotation.y += dt * 0.14;
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          py * 0.28 + scroll * 0.3,
          0.05
        );
        groupRef.current.rotation.z = THREE.MathUtils.lerp(
          groupRef.current.rotation.z,
          -px * 0.18,
          0.05
        );
      }
    }

    if (!reducedMotion) {
      if (outerRing1Ref.current) outerRing1Ref.current.rotation.z += dt * 0.22;
      if (outerRing2Ref.current) outerRing2Ref.current.rotation.x -= dt * 0.18;
      if (outerRing3Ref.current) outerRing3Ref.current.rotation.y += dt * 0.15;

      if (waveArcRef.current) {
        waveArcRef.current.rotation.y -= dt * 0.25;
      }

      if (barsGroupRef.current) {
        barsGroupRef.current.children.forEach((child, idx) => {
          const spec = analyticalBars[idx];
          if (!spec) return;
          const pulse = 0.65 + 0.5 * Math.sin(t * 2.1 + spec.phase);
          child.scale.y = pulse;
        });
      }

      if (satGroupRef.current) {
        satGroupRef.current.children.forEach((sat, idx) => {
          const spec = satellites[idx];
          if (!spec) return;
          const a = t * spec.speed + idx * 1.4;
          const x = Math.cos(a) * spec.radius;
          const z = Math.sin(a) * spec.radius;
          const y = Math.sin(a * 1.2) * 0.9;
          sat.position.set(x, y, z);
        });
      }

      if (streamGroupRef.current) {
        streamGroupRef.current.children.forEach((sprite, idx) => {
          const item = streamItems[idx];
          if (!item) return;
          const a = item.angle + t * item.speed;
          sprite.position.set(
            Math.cos(a) * item.radius,
            item.yOffset + Math.sin(t * 1.3 + idx) * 0.18,
            Math.sin(a) * item.radius
          );
        });
      }

      // Cursor-reactive particle drift
      if (particlesRef.current) {
        particlesRef.current.rotation.y = t * 0.04;
        const attr = particlesRef.current.geometry.getAttribute(
          "position"
        ) as THREE.BufferAttribute;
        const arr = attr.array as Float32Array;
        const influenceX = px * 0.4;
        const influenceY = py * 0.4;
        for (let i = 0; i < arr.length; i += 3) {
          const bx = baseParticlePositions[i];
          const by = baseParticlePositions[i + 1];
          const bz = baseParticlePositions[i + 2];
          arr[i] = bx + Math.sin(t * 0.6 + by) * 0.08 + influenceX * 0.25;
          arr[i + 1] = by + Math.cos(t * 0.5 + bx) * 0.08 + influenceY * 0.25;
          arr[i + 2] = bz;
        }
        attr.needsUpdate = true;
      }
    }
  });

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 6]} intensity={2.2} color="#38bdf8" />
      <pointLight position={[-6, -4, -4]} intensity={1.6} color="#2dd4bf" />
      <pointLight position={[0, 0, 2]} intensity={1.2} color="#06b6d4" />

      <group ref={groupRef}>
        {/* Inner glowing volumetric core */}
        <mesh>
          <sphereGeometry args={[1.32, 32, 32]} />
          <meshStandardMaterial
            color="#071a38"
            emissive="#0ea5e9"
            emissiveIntensity={0.45}
            roughness={0.25}
            metalness={0.8}
            transparent
            opacity={0.72}
          />
        </mesh>

        {/* Inner wireframe pulse core */}
        <mesh>
          <icosahedronGeometry args={[1.65, 1]} />
          <meshBasicMaterial color="#2dd4bf" wireframe transparent opacity={0.22} />
        </mesh>

        {/* Geodesic Data Network Edges */}
        <lineSegments geometry={edgeGeometry}>
          <lineBasicMaterial color="#38bdf8" transparent opacity={0.32} />
        </lineSegments>

        {/* Geodesic Glowing Interconnected Nodes */}
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[nodePositions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            color="#7dd3fc"
            size={isMobile ? 0.07 : 0.058}
            sizeAttenuation
            transparent
            opacity={0.92}
          />
        </points>

        {/* Floating 3D Analytical Bar Ring */}
        <group ref={barsGroupRef} rotation={[0.38, 0, -0.22]}>
          {analyticalBars.map((bar, i) => {
            const x = Math.cos(bar.angle) * bar.radius;
            const z = Math.sin(bar.angle) * bar.radius;
            return (
              <mesh
                key={i}
                position={[x, 0, z]}
                rotation={[0, -bar.angle, 0]}
              >
                <boxGeometry args={[0.045, bar.baseHeight, 0.045]} />
                <meshBasicMaterial
                  color={i % 3 === 0 ? "#2dd4bf" : "#38bdf8"}
                  transparent
                  opacity={0.72}
                />
              </mesh>
            );
          })}
        </group>

        {/* Floating Analytical Wave Graph Arc */}
        <primitive
          object={waveLineObj}
          ref={waveArcRef}
          rotation={[0.45, 0.2, 0.1]}
        />

        {/* Subtle Rotating Orbital Rings */}
        <mesh ref={outerRing1Ref} rotation={[1.15, 0.25, 0]}>
          <torusGeometry args={[2.95, 0.008, 12, 128]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.42} />
        </mesh>

        <mesh ref={outerRing2Ref} rotation={[-0.8, 0.7, 0.3]}>
          <torusGeometry args={[3.3, 0.007, 12, 128]} />
          <meshBasicMaterial color="#2dd4bf" transparent opacity={0.34} />
        </mesh>

        <mesh ref={outerRing3Ref} rotation={[0.3, -1.1, 0.5]}>
          <torusGeometry args={[3.65, 0.006, 12, 128]} />
          <meshBasicMaterial color="#818cf8" transparent opacity={0.28} />
        </mesh>

        {/* Orbiting Data Satellites */}
        <group ref={satGroupRef}>
          {satellites.map((sat, idx) => (
            <mesh key={idx}>
              <sphereGeometry args={[sat.size, 16, 16]} />
              <meshBasicMaterial color={sat.color} />
            </mesh>
          ))}
        </group>

        {/* Flowing Streams of Numerical Information */}
        <group ref={streamGroupRef}>
          {streamItems.map((item, idx) => (
            <sprite
              key={idx}
              position={[
                Math.cos(item.angle) * item.radius,
                item.yOffset,
                Math.sin(item.angle) * item.radius,
              ]}
              scale={[0.85, 0.32, 1]}
            >
              <spriteMaterial
                map={item.tex}
                transparent
                opacity={0.82}
                depthWrite={false}
              />
            </sprite>
          ))}
        </group>
      </group>

      {/* Ambient Data Particle Field */}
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
          size={isMobile ? 0.045 : 0.036}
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

export function DataSphereCanvas({ isMobile, reducedMotion }: SceneProps) {
  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas
        dpr={isMobile ? [1, 1.4] : [1, 2]}
        camera={{ position: [0, 0, isMobile ? 8.8 : 7.2], fov: 46 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <DataSphereRig isMobile={isMobile} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
