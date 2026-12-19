"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { useApp } from "@/context/AppContext";

export function Portal() {
  const { palette } = useApp();
  const ring = useRef<THREE.Group>(null);
  const points = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const n = 700;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.4 + Math.pow(Math.random(), 0.6) * 4.6;
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = Math.sin(a) * r;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 16;
    }
    return arr;
  }, []);

  useFrame((state, dt) => {
    if (ring.current) ring.current.rotation.z += dt * 0.12;
    if (points.current) {
      points.current.rotation.z -= dt * 0.05;
      const t = state.clock.elapsedTime;
      points.current.position.z = Math.sin(t * 0.3) * 0.6;
    }
  });

  return (
    <group position={[0, 1.6, -98]}>
      <group ref={ring}>
        <mesh>
          <torusGeometry args={[3.2, 0.045, 16, 180]} />
          <meshBasicMaterial color={palette.accent} />
        </mesh>
        <mesh rotation={[0, 0, 0.3]}>
          <torusGeometry args={[3.55, 0.012, 8, 180]} />
          <meshBasicMaterial color={palette.accent2} transparent opacity={0.7} />
        </mesh>
        <mesh rotation={[0, 0, -0.5]}>
          <torusGeometry args={[2.85, 0.008, 8, 180]} />
          <meshBasicMaterial color={palette.accent2} transparent opacity={0.4} />
        </mesh>
      </group>

      <mesh>
        <circleGeometry args={[3.1, 80]} />
        <meshBasicMaterial
          color={palette.accent}
          transparent
          opacity={0.1}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <points ref={points}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.035}
          color={palette.accent2}
          transparent
          opacity={0.85}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>

      <Sparkles count={120} scale={[8, 8, 8]} size={2.4} speed={0.5} color={palette.accent} />
    </group>
  );
}
