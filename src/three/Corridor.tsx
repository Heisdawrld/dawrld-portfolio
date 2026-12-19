"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { useApp } from "@/context/AppContext";
import { clients } from "@/data/projects";
import { useSectorFade } from "./useSectorFade";

function Gate({ z, accent, scale = 1 }: { z: number; accent: string; scale?: number }) {
  const w = 15 * scale;
  const h = 9 * scale;
  const beams: { pos: [number, number, number]; size: [number, number, number] }[] = [
    { pos: [0, h / 2, 0], size: [w, 0.05, 0.05] },
    { pos: [0, -h / 2, 0], size: [w, 0.05, 0.05] },
    { pos: [-w / 2, 0, 0], size: [0.05, h, 0.05] },
    { pos: [w / 2, 0, 0], size: [0.05, h, 0.05] },
  ];
  return (
    <group position={[0, 4, z]}>
      {beams.map((b, i) => (
        <mesh key={i} position={b.pos}>
          <boxGeometry args={b.size} />
          <meshBasicMaterial color={accent} transparent opacity={0.28} />
        </mesh>
      ))}
      {[-w / 2 + 1, w / 2 - 1].map((x) => (
        <mesh key={x} position={[x, -h / 2 + 0.15, 0]}>
          <boxGeometry args={[0.9, 0.02, 0.02]} />
          <meshBasicMaterial color={accent} transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  );
}

function Monolith({
  position,
  size,
  accent,
  index,
  name,
  sub,
  rotation = 0,
  fadeRange,
}: {
  position: [number, number, number];
  size: [number, number, number];
  accent: string;
  index: string;
  name: string;
  sub: string;
  rotation?: number;
  fadeRange: [number, number];
}) {
  const ref = useRef<THREE.Group>(null);
  const fade = useRef<HTMLDivElement>(null);
  useSectorFade(fade, fadeRange);

  useFrame((state, dt) => {
    if (!ref.current) return;
    ref.current.rotation.y = THREE.MathUtils.damp(
      ref.current.rotation.y,
      rotation + Math.sin(state.clock.elapsedTime * 0.18 + index.length) * 0.04,
      2,
      dt,
    );
  });

  return (
    <group ref={ref} position={position} rotation={[0, rotation, 0]}>
      <mesh>
        <boxGeometry args={size} />
        <meshStandardMaterial
          color="#0a0712"
          metalness={0.88}
          roughness={0.18}
          emissive={accent}
          emissiveIntensity={0.07}
        />
      </mesh>

      {/* glowing seams */}
      <mesh position={[0, 0, size[2] / 2 + 0.012]}>
        <planeGeometry args={[0.025, size[1] * 0.72]} />
        <meshBasicMaterial color={accent} />
      </mesh>
      <mesh position={[size[0] * 0.28, size[1] / 2 - 0.2, size[2] / 2 + 0.012]}>
        <planeGeometry args={[size[0] * 0.36, 0.02]} />
        <meshBasicMaterial color={accent} transparent opacity={0.7} />
      </mesh>

      {/* edge frame */}
      {[-1, 1].map((s) => (
        <mesh key={`v${s}`} position={[(s * size[0]) / 2, 0, size[2] / 2 + 0.01]}>
          <boxGeometry args={[0.02, size[1], 0.02]} />
          <meshBasicMaterial color={accent} transparent opacity={0.8} />
        </mesh>
      ))}
      {[-1, 1].map((s) => (
        <mesh key={`h${s}`} position={[0, (s * size[1]) / 2, size[2] / 2 + 0.01]}>
          <boxGeometry args={[size[0], 0.02, 0.02]} />
          <meshBasicMaterial color={accent} transparent opacity={0.55} />
        </mesh>
      ))}
      {[0.22, 0.55].map((t) => (
        <mesh key={t} position={[0, (0.5 - t) * size[1], size[2] / 2 + 0.008]}>
          <planeGeometry args={[size[0] * 0.82, 0.006]} />
          <meshBasicMaterial color={accent} transparent opacity={0.3} />
        </mesh>
      ))}

      {/* orbit ring around the slab */}
      <mesh rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[size[0] * 0.85, 0.008, 6, 120]} />
        <meshBasicMaterial color={accent} transparent opacity={0.45} />
      </mesh>

      <Html
        position={[0, size[1] / 2 + 0.7, 0]}
        center
        zIndexRange={[4, 0]}
        style={{ pointerEvents: "none" }}
        transform
        distanceFactor={10}
      >
        <div ref={fade} className="w-64 text-center">
          <p className="font-mono text-[9px] uppercase tracking-[0.4em]" style={{ color: accent }}>
            client / {index}
          </p>
          <p className="mt-2 font-display text-2xl leading-none text-white/90">{name}</p>
          <p className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.3em] text-white/40">{sub}</p>
        </div>
      </Html>
    </group>
  );
}

export function Corridor() {
  const { palette } = useApp();

  return (
    <group>
      <Gate z={-23} accent={palette.accent2} scale={0.94} />
      <Gate z={-37} accent={palette.accent} scale={0.88} />
      <Gate z={-50} accent={palette.accent2} scale={0.8} />

      {clients.map((c, i) => (
        <Monolith
          key={c.slug}
          index={`0${i + 1}`}
          position={i === 0 ? [-5.6, 4.6, -18] : [5.6, 5.1, -32]}
          size={i === 0 ? [4, 9, 1.2] : [4.4, 10, 1.2]}
          accent={c.accent}
          name={c.name}
          sub={i === 0 ? "HOSPITALITY / YABA" : "REAL ESTATE / INVESTMENT"}
          rotation={i === 0 ? 0.16 : -0.16}
          fadeRange={i === 0 ? [0.17, 0.35] : [0.25, 0.43]}
        />
      ))}

      <Sparkles
        count={130}
        scale={[18, 12, 70]}
        position={[0, 4, -34]}
        size={1.4}
        speed={0.2}
        color={palette.stars}
        opacity={0.5}
      />

      {Array.from({ length: 14 }).map((_, i) => {
        const x = Math.sin(i * 12.9898) * 7;
        const y = 1 + ((i * 7) % 8);
        const z = -10 - i * 3.4;
        const s = 0.06 + ((i * 13) % 10) / 60;
        return (
          <mesh key={i} position={[x, y, z]} rotation={[i * 0.7, i * 1.2, 0]}>
            <boxGeometry args={[s, s, s]} />
            <meshBasicMaterial
              color={i % 3 === 0 ? palette.accent : palette.accent2}
              transparent
              opacity={0.7}
            />
          </mesh>
        );
      })}
    </group>
  );
}
