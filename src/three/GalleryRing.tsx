"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { useApp } from "@/context/AppContext";
import { demos, STATS, VAULT_COUNT } from "@/data/projects";
import { useSectorFade } from "./useSectorFade";

type RingCardData = {
  key: string;
  title: string;
  sub: string;
  accent: string;
  meta: string;
};

const EXTRA: RingCardData[] = [
  {
    key: "repos",
    title: `${STATS.publicRepos} PUBLIC REPOS`,
    sub: "the open shelf",
    accent: "#94a3b8",
    meta: "github / heisdawrld",
  },
  {
    key: "vault",
    title: `${VAULT_COUNT} VAULTED`,
    sub: "kept in the dark",
    accent: "#64748b",
    meta: "access / restricted",
  },
];

function RingCard({ c, index, total }: { c: RingCardData; index: number; total: number }) {
  const fade = useRef<HTMLDivElement>(null);
  useSectorFade(fade, [0.4, 0.66]);

  const angle = (index / Math.max(1, total - 1) - 0.5) * 2.4;
  const R = 6.2;
  const y = Math.sin(index * 2.1) * 2.2;

  return (
    <group position={[Math.sin(angle) * R, y, Math.cos(angle) * R]}>
      <mesh>
        <boxGeometry args={[0.05, 0.05, 0.05]} />
        <meshBasicMaterial color={c.accent} />
      </mesh>
      <Html
        transform
        distanceFactor={10}
        center
        zIndexRange={[8, 0]}
        style={{ pointerEvents: "none" }}
      >
        <div
          ref={fade}
          className="w-52 rounded-xl border border-white/15 bg-black/55 px-4 py-3 backdrop-blur-md"
          style={{ boxShadow: `0 0 40px -18px ${c.accent}` }}
        >
          <div className="flex items-center justify-between">
            <span
              className="font-mono text-[7px] uppercase tracking-[0.3em]"
              style={{ color: c.accent }}
            >
              {c.sub}
            </span>
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: c.accent }} />
          </div>
          <p className="mt-2 font-display text-lg leading-none text-white/90">{c.title}</p>
          <p className="mt-2 truncate font-mono text-[7px] uppercase tracking-[0.2em] text-white/35">
            {c.meta}
          </p>
        </div>
      </Html>
    </group>
  );
}

export function GalleryRing() {
  const { palette } = useApp();
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);

  const cards: RingCardData[] = [
    ...demos.map((d) => ({
      key: d.slug,
      title: d.name,
      sub: d.tagline,
      accent: d.accent,
      meta: (d.live ?? "").replace(/^https?:\/\//, ""),
    })),
    ...EXTRA,
  ];

  useFrame((state, dt) => {
    if (group.current) group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.12) * 0.16;
    if (inner.current) {
      inner.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.3;
      inner.current.rotation.y += dt * 0.25;
    }
  });

  return (
    <group position={[0, 1.7, -60]}>
      <group ref={group}>
        {cards.map((c, i) => (
          <RingCard key={c.key} c={c} index={i} total={cards.length} />
        ))}
      </group>

      {/* concentric orbit lines */}
      {[4.2, 6.8, 8.6].map((r, i) => (
        <mesh key={r} rotation={[Math.PI / 2 + (i - 1) * 0.18, 0, i * 0.4]}>
          <torusGeometry args={[r, 0.006, 6, 160]} />
          <meshBasicMaterial
            color={i === 1 ? palette.accent : palette.accent2}
            transparent
            opacity={i === 1 ? 0.5 : 0.25}
          />
        </mesh>
      ))}

      <group ref={inner}>
        <mesh>
          <icosahedronGeometry args={[1.15, 1]} />
          <meshBasicMaterial color={palette.accent} wireframe transparent opacity={0.4} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.42, 24, 24]} />
          <meshStandardMaterial
            color={palette.accent2}
            emissive={palette.accent2}
            emissiveIntensity={1.4}
            roughness={0.2}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.4, 0, 0]}>
          <torusGeometry args={[1.7, 0.01, 6, 120]} />
          <meshBasicMaterial color={palette.accent2} transparent opacity={0.5} />
        </mesh>
      </group>

      <Sparkles count={90} scale={[18, 8, 18]} size={1.6} speed={0.25} color={palette.stars} opacity={0.5} />
    </group>
  );
}
