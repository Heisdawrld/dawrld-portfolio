"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { journey } from "@/lib/journey";

type Key = { p: number; pos: [number, number, number]; look: [number, number, number] };

const KEYS: Key[] = [
  { p: 0.0, pos: [0, 2.4, 11], look: [0, 1.8, 0] },
  { p: 0.1, pos: [0, 2.2, 8.6], look: [0, 1.7, 0] },
  { p: 0.16, pos: [0, 2.1, 5], look: [0, 1.7, -20] },
  { p: 0.24, pos: [-2.6, 2.6, -6], look: [0, 2.4, -26] },
  { p: 0.32, pos: [2.4, 2.5, -15], look: [0, 2.6, -32] },
  { p: 0.4, pos: [0, 2.1, -25], look: [0, 2.2, -42] },
  { p: 0.48, pos: [0, 1.7, -40], look: [0, 1.5, -56] },
  { p: 0.55, pos: [0, 1.5, -50], look: [0, 1.4, -60] },
  { p: 0.62, pos: [6.5, 1.8, -54], look: [0, 1.4, -60] },
  { p: 0.7, pos: [0, 2.4, -70], look: [0, 1.5, -84] },
  { p: 0.86, pos: [0, 1.8, -80], look: [0, 1.6, -96] },
  { p: 1.0, pos: [0, 1.6, -93], look: [0, 1.6, -100] },
];

const smooth = (t: number) => t * t * (3 - 2 * t);

const tmpPos = new THREE.Vector3();
const tmpLook = new THREE.Vector3();
const aPos = new THREE.Vector3();
const bPos = new THREE.Vector3();
const aLook = new THREE.Vector3();
const bLook = new THREE.Vector3();

export function CameraRig() {
  const { camera } = useThree();
  const look = useRef(new THREE.Vector3(0, 1.8, 0));

  useFrame((_, dt) => {
    const p = THREE.MathUtils.clamp(journey.progress, 0, 1);
    journey.smoothed = THREE.MathUtils.damp(journey.smoothed, p, 3.5, Math.min(dt, 0.05));
    const sp = journey.smoothed;

    let i = 0;
    while (i < KEYS.length - 2 && sp > KEYS[i + 1].p) i++;
    const a = KEYS[i];
    const b = KEYS[i + 1];
    const t = smooth(THREE.MathUtils.clamp((sp - a.p) / (b.p - a.p || 1), 0, 1));

    aPos.set(...a.pos);
    bPos.set(...b.pos);
    aLook.set(...a.look);
    bLook.set(...b.look);

    tmpPos.copy(aPos).lerp(bPos, t);
    tmpLook.copy(aLook).lerp(bLook, t);

    tmpPos.x += journey.pointerX * 0.7;
    tmpPos.y += -journey.pointerY * 0.4;

    const k = 1 - Math.exp(-4.5 * dt);
    camera.position.lerp(tmpPos, k);
    look.current.lerp(tmpLook, k);
    camera.lookAt(look.current);
  });

  return null;
}
