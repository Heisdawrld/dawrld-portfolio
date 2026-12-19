"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Grid, Html, PointerLockControls, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { useApp } from "@/context/AppContext";
import { setCursorHover } from "@/lib/cursor";
import { roomInput } from "@/lib/roomInput";
import type { LanguageFilter } from "@/data/projects";

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#eab308",
  Python: "#3b82a0",
  SQL: "#336791",
  CSS: "#a855f7",
  Other: "#64748b",
};

const LANGS = ["TypeScript", "JavaScript", "Python", "SQL", "CSS", "Other"];

const TROPHIES = [
  { skill: "TypeScript", pos: [-5.4, 0, 0.2], color: "#3178c6" },
  { skill: "Python", pos: [-2.7, 0, 1.2], color: "#3b82a0" },
  { skill: "WebGL", pos: [2.7, 0, 1.2], color: "#a855f7" },
  { skill: "SQL", pos: [5.4, 0, 0.2], color: "#336791" },
] as const;

type Book = {
  x: number;
  y: number;
  z: number;
  w: number;
  h: number;
  d: number;
  lang: string;
};

function buildBooks(): Book[] {
  const arr: Book[] = [];
  const units = [-4.4, 4.4];
  units.forEach((ux, ui) => {
    for (let level = 0; level < 4; level++) {
      const shelfY = 0.49 + level * 0.85;
      let x = ux - 1.45;
      for (let b = 0; b < 11; b++) {
        const w = 0.1 + ((b * 7 + level * 3 + ui) % 5) * 0.028;
        const h = 0.5 + ((b * 5 + level) % 4) * 0.06;
        arr.push({
          x: x + w / 2,
          y: shelfY + h / 2,
          z: -7.48,
          w,
          h,
          d: 0.3,
          lang: LANGS[(b + level + ui) % LANGS.length],
        });
        x += w + 0.045;
      }
    }
  });
  return arr;
}

function ShelfUnit({ x, accent }: { x: number; accent: string }) {
  const H = 3.9;
  const W = 3.3;
  const D = 0.45;
  return (
    <group position={[x, 0, -7.75]}>
      {[-W / 2, W / 2].map((sx) => (
        <mesh key={sx} position={[sx, H / 2, 0]}>
          <boxGeometry args={[0.06, H, D]} />
          <meshStandardMaterial color="#151022" metalness={0.6} roughness={0.4} />
        </mesh>
      ))}
      {[0.45, 1.3, 2.15, 3.0, 3.85].map((sy) => (
        <mesh key={sy} position={[0, sy, 0]}>
          <boxGeometry args={[W, 0.04, D]} />
          <meshStandardMaterial color="#151022" metalness={0.6} roughness={0.4} />
        </mesh>
      ))}
      <mesh position={[0, H / 2, -D / 2]}>
        <boxGeometry args={[W, H, 0.02]} />
        <meshStandardMaterial color="#0a0712" roughness={0.9} />
      </mesh>
      <mesh position={[0, H + 0.05, 0.1]}>
        <boxGeometry args={[W + 0.2, 0.02, 0.02]} />
        <meshBasicMaterial color={accent} />
      </mesh>
    </group>
  );
}

function Trophy({
  skill,
  pos,
  color,
}: {
  skill: string;
  pos: readonly [number, number, number];
  color: string;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state, dt) => {
    if (!ref.current) return;
    ref.current.rotation.y += dt * 0.6;
    ref.current.position.y = 1.42 + Math.sin(state.clock.elapsedTime * 1.4 + pos[0]) * 0.06;
  });
  return (
    <group position={pos as unknown as [number, number, number]}>
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.42, 0.55, 0.9, 6]} />
        <meshStandardMaterial color="#1d1530" metalness={0.7} roughness={0.3} emissive={color} emissiveIntensity={0.08} />
      </mesh>
      <mesh position={[0, 0.92, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.5, 0.012, 6, 40]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <mesh ref={ref} position={[0, 1.42, 0]}>
        <icosahedronGeometry args={[0.26, 0]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.6} roughness={0.2} />
      </mesh>
      <Html
        transform
        distanceFactor={4}
        center
        position={[0, 2.05, 0]}
        zIndexRange={[4, 0]}
        style={{ pointerEvents: "none" }}
      >
        <div className="rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[8px] uppercase tracking-[0.3em] text-white/80 backdrop-blur">
          {skill}
        </div>
      </Html>
    </group>
  );
}

function Poster({
  position,
  title,
  sub,
  accent,
}: {
  position: [number, number, number];
  title: string;
  sub: string;
  accent: string;
}) {
  return (
    <group position={position} rotation={[0, Math.PI / 2, 0]}>
      <mesh>
        <boxGeometry args={[2.7, 1.75, 0.06]} />
        <meshStandardMaterial color="#0d0916" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0, 0.035]}>
        <planeGeometry args={[2.5, 1.55]} />
        <meshBasicMaterial color="#0a0712" />
      </mesh>
      <Html
        transform
        distanceFactor={3}
        center
        position={[0, 0, 0.05]}
        zIndexRange={[4, 0]}
        style={{ pointerEvents: "none" }}
      >
        <div className="w-52 text-center">
          <p className="font-display text-3xl leading-none text-white/90">{title}</p>
          <p
            className="mt-2 font-mono text-[8px] uppercase tracking-[0.3em]"
            style={{ color: accent }}
          >
            {sub}
          </p>
        </div>
      </Html>
    </group>
  );
}

const CONFETTI_COUNT = 220;

interface Particle {
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  rot: THREE.Euler;
  rv: THREE.Vector3;
  life: number;
}

export function Room({
  filter,
  onLockChange,
  touch = false,
}: {
  filter: LanguageFilter;
  onLockChange: (locked: boolean) => void;
  touch?: boolean;
}) {
  const { palette, play, showToast, gravityFlipped } = useApp();
  const { camera } = useThree();

  const roomRef = useRef<THREE.Group>(null);
  const cubeRef = useRef<THREE.Mesh>(null);
  const keys = useRef<Record<string, boolean>>({});
  const lockedRef = useRef(false);

  const books = useMemo(buildBooks, []);

  const bookMesh = useMemo(() => {
    const geo = new THREE.BoxGeometry(1, 1, 1);
    const mat = new THREE.MeshStandardMaterial({ roughness: 0.45, metalness: 0.25 });
    const mesh = new THREE.InstancedMesh(geo, mat, books.length);
    const dummy = new THREE.Object3D();
    books.forEach((b, i) => {
      dummy.position.set(b.x, b.y, b.z);
      dummy.scale.set(b.w, b.h, b.d);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, new THREE.Color(LANG_COLORS[b.lang] ?? LANG_COLORS.Other));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    return mesh;
  }, [books]);

  useEffect(() => {
    const dim = new THREE.Color();
    const base = new THREE.Color();
    const lit = new THREE.Color("#ffffff");
    books.forEach((b, i) => {
      base.set(LANG_COLORS[b.lang] ?? LANG_COLORS.Other);
      const match = filter === "All" || b.lang === filter;
      dim.copy(base).multiplyScalar(match ? 1 : 0.16);
      if (match && filter !== "All") dim.lerp(lit, 0.3);
      bookMesh.setColorAt(i, dim);
    });
    if (bookMesh.instanceColor) bookMesh.instanceColor.needsUpdate = true;
  }, [filter, books, bookMesh]);

  // confetti
  const particles = useRef<Particle[]>(
    Array.from({ length: CONFETTI_COUNT }, () => ({
      pos: new THREE.Vector3(),
      vel: new THREE.Vector3(),
      rot: new THREE.Euler(),
      rv: new THREE.Vector3(),
      life: 0,
    })),
  );
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const confetti = useMemo(() => {
    const geo = new THREE.BoxGeometry(0.055, 0.13, 0.02);
    const mat = new THREE.MeshBasicMaterial({ toneMapped: false });
    const mesh = new THREE.InstancedMesh(geo, mat, CONFETTI_COUNT);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.frustumCulled = false;
    mesh.visible = false;
    dummy.scale.setScalar(0);
    dummy.updateMatrix();
    for (let i = 0; i < CONFETTI_COUNT; i++) mesh.setMatrixAt(i, dummy.matrix);
    return mesh;
  }, [dummy]);

  useEffect(() => {
    const cols = [palette.accent, palette.accent2, palette.accent3, "#ffffff"];
    const c = new THREE.Color();
    for (let i = 0; i < CONFETTI_COUNT; i++) {
      c.set(cols[i % cols.length]);
      confetti.setColorAt(i, c);
    }
    if (confetti.instanceColor) confetti.instanceColor.needsUpdate = true;
  }, [confetti, palette]);

  const burst = () => {
    particles.current.forEach((p, i) => {
      if (i < 150) {
        p.pos.set((Math.random() - 0.5) * 0.4, 1.5 + (Math.random() - 0.5) * 0.4, 1.5 + (Math.random() - 0.5) * 0.4);
        p.vel.set((Math.random() - 0.5) * 6, Math.random() * 5 + 1, (Math.random() - 0.5) * 6);
      } else {
        p.pos.set((Math.random() - 0.5) * 15, 5.8, (Math.random() - 0.5) * 15);
        p.vel.set((Math.random() - 0.5) * 1.4, -0.4 - Math.random(), (Math.random() - 0.5) * 1.4);
      }
      p.rot.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      p.rv.set((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 9, (Math.random() - 0.5) * 9);
      p.life = 2.6 + Math.random() * 2.2;
    });
    confetti.visible = true;
    play("egg");
    showToast("CONFETTI.EXE");
    setCursorHover(false);
  };

  // gravity flip: rotate the whole room around its centre
  const flippedRef = useRef(false);
  useEffect(() => {
    flippedRef.current = gravityFlipped;
    const group = roomRef.current;
    if (!group) return;
    gsap.to(group.rotation, {
      z: gravityFlipped ? Math.PI : 0,
      duration: 1.5,
      ease: "power3.inOut",
    });
  }, [gravityFlipped]);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      keys.current[e.code] = true;
      if (
        lockedRef.current &&
        ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)
      ) {
        e.preventDefault();
      }
    };
    const up = (e: KeyboardEvent) => {
      keys.current[e.code] = false;
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  const fwd = useMemo(() => new THREE.Vector3(), []);
  const right = useMemo(() => new THREE.Vector3(), []);
  const move = useMemo(() => new THREE.Vector3(), []);
  const up = useMemo(() => new THREE.Vector3(0, 1, 0), []);
  const lookEuler = useMemo(() => new THREE.Euler(0, 0, 0, "YXZ"), []);

  useFrame((state, dt) => {
    const d = Math.min(dt, 0.05);
    const cam = state.camera;

    // touch look (right-side drag pad)
    if (touch && (roomInput.lookX !== 0 || roomInput.lookY !== 0)) {
      lookEuler.setFromQuaternion(cam.quaternion);
      lookEuler.y -= roomInput.lookX * 0.0026;
      lookEuler.x -= roomInput.lookY * 0.0026;
      lookEuler.x = THREE.MathUtils.clamp(lookEuler.x, -1.45, 1.45);
      cam.quaternion.setFromEuler(lookEuler);
      roomInput.lookX = 0;
      roomInput.lookY = 0;
    }

    const canMove = lockedRef.current || touch;
    if (canMove) {
      cam.getWorldDirection(fwd);
      fwd.y = 0;
      fwd.normalize();
      right.crossVectors(fwd, up);

      const forwardInput =
        (keys.current.KeyW || keys.current.ArrowUp ? 1 : 0) -
          (keys.current.KeyS || keys.current.ArrowDown ? 1 : 0) +
        roomInput.moveY;
      const strafeInput =
        (keys.current.KeyD || keys.current.ArrowRight ? 1 : 0) -
          (keys.current.KeyA || keys.current.ArrowLeft ? 1 : 0) +
        roomInput.moveX;

      move.set(0, 0, 0).addScaledVector(fwd, Math.max(-1, Math.min(1, forwardInput)));
      move.addScaledVector(right, Math.max(-1, Math.min(1, strafeInput)));

      if (move.lengthSq() > 0.001) {
        const speed = keys.current.ShiftLeft ? 5.2 : 2.9;
        move.normalize().multiplyScalar(speed * d);
        cam.position.add(move);
        cam.position.x = THREE.MathUtils.clamp(cam.position.x, -7.2, 7.2);
        cam.position.z = THREE.MathUtils.clamp(cam.position.z, -6.3, 7.2);
      }
    }

    const targetY = flippedRef.current ? 4.4 : 1.6;
    cam.position.y = THREE.MathUtils.damp(cam.position.y, targetY, 4, d);

    if (cubeRef.current) {
      cubeRef.current.rotation.x += d * 0.7;
      cubeRef.current.rotation.y += d * 0.9;
    }

    let alive = false;
    particles.current.forEach((p, i) => {
      if (p.life <= 0) return;
      alive = true;
      p.life -= d;
      p.vel.y -= 9.8 * d;
      p.pos.addScaledVector(p.vel, d);
      if (p.pos.y < 0.06) {
        p.pos.y = 0.06;
        p.vel.y *= -0.35;
        p.vel.x *= 0.8;
        p.vel.z *= 0.8;
      }
      p.rot.x += p.rv.x * d;
      p.rot.y += p.rv.y * d;
      p.rot.z += p.rv.z * d;
      dummy.position.copy(p.pos);
      dummy.rotation.copy(p.rot);
      dummy.scale.setScalar(Math.min(1, Math.max(0, p.life)) * 0.9 + 0.1);
      dummy.updateMatrix();
      confetti.setMatrixAt(i, dummy.matrix);
    });
    if (alive) {
      confetti.instanceMatrix.needsUpdate = true;
      confetti.visible = true;
    } else if (confetti.visible) {
      confetti.visible = false;
    }
  });

  return (
    <>
      {!touch && (
        <PointerLockControls
          selector="#room-canvas"
          onLock={() => {
            lockedRef.current = true;
            onLockChange(true);
          }}
          onUnlock={() => {
            lockedRef.current = false;
            onLockChange(false);
          }}
        />
      )}

      <group ref={roomRef}>
        {/* shell */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
          <planeGeometry args={[16, 16]} />
          <meshStandardMaterial color="#07040d" roughness={0.85} metalness={0.3} />
        </mesh>
        <Grid
          position={[0, 0.015, 0]}
          args={[16, 16]}
          cellSize={0.5}
          cellThickness={0.6}
          cellColor={palette.accent}
          sectionSize={2}
          sectionThickness={1}
          sectionColor={palette.accent2}
          fadeDistance={16}
          fadeStrength={1.4}
          infiniteGrid={false}
        />
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 6, 0]}>
          <planeGeometry args={[16, 16]} />
          <meshStandardMaterial color="#05030a" roughness={1} />
        </mesh>
        <mesh position={[0, 3, -8]}>
          <planeGeometry args={[16, 6]} />
          <meshStandardMaterial color="#0b0714" roughness={0.9} metalness={0.2} />
        </mesh>
        <mesh position={[-8, 3, 0]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[16, 6]} />
          <meshStandardMaterial color="#0b0714" roughness={0.9} metalness={0.2} />
        </mesh>
        <mesh position={[8, 3, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[16, 6]} />
          <meshStandardMaterial color="#0b0714" roughness={0.9} metalness={0.2} />
        </mesh>
        <mesh position={[0, 3, 8]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[16, 6]} />
          <meshStandardMaterial color="#0b0714" roughness={0.9} metalness={0.2} />
        </mesh>

        {/* corner light columns */}
        {[
          [-7.9, -7.9],
          [7.9, -7.9],
          [-7.9, 7.9],
          [7.9, 7.9],
        ].map(([cx, cz]) => (
          <mesh key={`${cx}${cz}`} position={[cx, 3, cz]}>
            <boxGeometry args={[0.03, 5.6, 0.03]} />
            <meshBasicMaterial color={palette.accent2} transparent opacity={0.5} />
          </mesh>
        ))}

        {/* neon skirting */}
        <mesh position={[0, 0.1, -7.94]}>
          <boxGeometry args={[15.7, 0.025, 0.025]} />
          <meshBasicMaterial color={palette.accent} />
        </mesh>
        <mesh position={[-7.94, 0.1, 0]} rotation={[0, Math.PI / 2, 0]}>
          <boxGeometry args={[15.7, 0.025, 0.025]} />
          <meshBasicMaterial color={palette.accent} />
        </mesh>
        <mesh position={[7.94, 0.1, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <boxGeometry args={[15.7, 0.025, 0.025]} />
          <meshBasicMaterial color={palette.accent} />
        </mesh>
        <mesh position={[0, 5.94, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <boxGeometry args={[10, 0.02, 0.02]} />
          <meshBasicMaterial color={palette.accent2} transparent opacity={0.8} />
        </mesh>

        <ShelfUnit x={-4.4} accent={palette.accent} />
        <ShelfUnit x={4.4} accent={palette.accent} />
        <primitive object={bookMesh} />

        {TROPHIES.map((t) => (
          <Trophy key={t.skill} skill={t.skill} pos={t.pos} color={t.color} />
        ))}

        <Poster
          position={[-7.9, 2.9, -2.5]}
          title="19 REPOS"
          sub="public shelf"
          accent={palette.accent}
        />
        <Poster
          position={[-7.9, 2.9, 2.5]}
          title="04 LIVE"
          sub="demos in orbit"
          accent={palette.accent2}
        />

        {/* the easter egg cube */}
        <group position={[-2.6, 0, 1.2]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
            <ringGeometry args={[0.9, 1.0, 48]} />
            <meshBasicMaterial color={palette.accent} transparent opacity={0.35} />
          </mesh>
          <mesh position={[0, 0.4, 0]}>
            <cylinderGeometry args={[0.5, 0.65, 0.8, 6]} />
            <meshStandardMaterial
              color="#151022"
              metalness={0.7}
              roughness={0.3}
              emissive={palette.accent}
              emissiveIntensity={0.06}
            />
          </mesh>
          <mesh
            ref={cubeRef}
            position={[0, 1.25, 0]}
            onClick={burst}
            onPointerOver={() => setCursorHover(true)}
            onPointerOut={() => setCursorHover(false)}
          >
            <boxGeometry args={[0.55, 0.55, 0.55]} />
            <meshBasicMaterial color={palette.accent} wireframe />
          </mesh>
          <mesh position={[0, 1.25, 0]}>
            <icosahedronGeometry args={[0.15, 0]} />
            <meshStandardMaterial color={palette.accent2} emissive={palette.accent2} emissiveIntensity={2} />
          </mesh>
          <pointLight position={[0, 1.4, 0]} intensity={4} distance={3.5} color={palette.accent} />
        </group>

        <primitive object={confetti} />

        <Sparkles
          count={70}
          scale={[14, 5, 14]}
          position={[0, 3, 0]}
          size={1.6}
          speed={0.18}
          color={palette.accent2}
          opacity={0.35}
        />
      </group>

      <ambientLight intensity={0.55} />
      <pointLight position={[0, 4.8, 0]} intensity={26} distance={16} color={palette.accent} />
      <pointLight position={[0, 2, -6]} intensity={16} distance={13} color={palette.accent2} />
      <pointLight position={[0, 2.2, 6]} intensity={9} distance={10} color="#ffffff" />
      <pointLight position={[camera.position.x, 3, camera.position.z]} intensity={4} distance={6} color={palette.accent2} />
    </>
  );
}
