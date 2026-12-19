"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Center, Float, Html, MeshDistortMaterial, Sparkles, Text3D } from "@react-three/drei";
import * as THREE from "three";
import { useApp } from "@/context/AppContext";
import { heroOrbit } from "@/lib/journey";
import { useSectorFade } from "./useSectorFade";

const FONT = "/fonts/helvetiker_bold.typeface.json";

function PreviewWindow({
  position,
  domain,
  accent,
}: {
  position: [number, number, number];
  domain: string;
  accent: string;
}) {
  const fade = useRef<HTMLDivElement>(null);
  useSectorFade(fade, [0, 0.12]);

  return (
    <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.6} position={position}>
      <Html transform distanceFactor={4.5} zIndexRange={[4, 0]} style={{ pointerEvents: "none" }}>
        <div ref={fade} className="hidden w-40 rounded-xl border border-white/15 bg-black/60 p-3 shadow-2xl backdrop-blur-md md:block">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
            <span className="ml-auto font-mono text-[7px] uppercase tracking-[0.2em] text-white/40">
              live
            </span>
          </div>
          <p className="mt-3 truncate font-mono text-[9px] text-white/80">{domain}</p>
          <div className="mt-2.5 space-y-1.5">
            <div className="h-8 rounded-md" style={{ background: `linear-gradient(120deg, ${accent}44, transparent)` }} />
            <div className="h-1 w-2/3 rounded bg-white/15" />
            <div className="h-1 w-1/2 rounded bg-white/10" />
          </div>
          <div className="mt-3 flex gap-1">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-3 flex-1 rounded-sm bg-white/5" />
            ))}
          </div>
        </div>
      </Html>
    </Float>
  );
}

export function HeroScene() {
  const { palette } = useApp();
  const { size } = useThree();
  const group = useRef<THREE.Group>(null);
  const orb = useRef<THREE.Group>(null);

  const scale = THREE.MathUtils.clamp(size.width / 1800, 0.36, 0.68);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      const targetY = heroOrbit.y + Math.sin(t * 0.22) * 0.07;
      const targetX = heroOrbit.x + Math.sin(t * 0.37) * 0.03;
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, targetY, 4, dt);
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, targetX, 4, dt);
      group.current.position.y = 4.0 + Math.sin(t * 0.7) * 0.06;
    }
    if (orb.current) {
      orb.current.rotation.z = t * 0.15;
      orb.current.rotation.x = Math.sin(t * 0.3) * 0.15;
    }
  });

  return (
    <group ref={group} position={[0, 4.0, 0]} scale={scale}>
      <group ref={orb} position={[-1.35, 0.55, -2.1]}>
        <mesh>
          <sphereGeometry args={[0.85, 48, 48]} />
          <MeshDistortMaterial
            color={palette.accent}
            emissive={palette.accent}
            emissiveIntensity={0.55}
            roughness={0.12}
            metalness={0.5}
            distort={0.42}
            speed={1.6}
            transparent
            opacity={0.92}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.32, 24, 24]} />
          <meshStandardMaterial
            color={palette.accent2}
            emissive={palette.accent2}
            emissiveIntensity={2.4}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.15, 0, 0]}>
          <torusGeometry args={[1.35, 0.012, 8, 140]} />
          <meshBasicMaterial color={palette.accent2} transparent opacity={0.75} />
        </mesh>
        <mesh rotation={[Math.PI / 1.65, 0.45, 0]}>
          <torusGeometry args={[1.7, 0.007, 8, 140]} />
          <meshBasicMaterial color={palette.accent2} transparent opacity={0.4} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[1.02, 1]} />
          <meshBasicMaterial color={palette.accent2} wireframe transparent opacity={0.16} />
        </mesh>
        <Sparkles count={60} scale={[4.6, 4.6, 4.6]} size={2.2} speed={0.35} color={palette.accent2} />
      </group>

      <Center position={[0, 0, 0.6]}>
        <Text3D
          font={FONT}
          size={1.05}
          height={0.28}
          curveSegments={10}
          bevelEnabled
          bevelSize={0.016}
          bevelThickness={0.03}
          bevelSegments={4}
          letterSpacing={-0.01}
        >
          DAWRLD
          <meshStandardMaterial
            color="#120c1c"
            metalness={1}
            roughness={0.18}
            emissive={palette.accent}
            emissiveIntensity={0.15}
            envMapIntensity={1.6}
          />
        </Text3D>
      </Center>

      <PreviewWindow position={[-5.5, 1.6, -1.0]} domain="dwellspaceshospitality.com" accent="#f5b453" />
      <PreviewWindow position={[5.4, 1.0, -1.0]} domain="score-phantom.vercel.app" accent="#22d3ee" />

      {[
        [-2.8, -1.2, 0.4],
        [2.7, -1.4, -0.2],
        [-1.4, 1.9, -0.8],
      ].map((p, i) => (
        <Float key={i} speed={2 + i} floatIntensity={1.4} rotationIntensity={1.5} position={p as [number, number, number]}>
          <mesh>
            <icosahedronGeometry args={[0.09 + i * 0.03, 0]} />
            <meshBasicMaterial color={i % 2 ? palette.accent2 : palette.accent} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}
