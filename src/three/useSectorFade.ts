"use client";

import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { journey } from "@/lib/journey";
import type { RefObject } from "react";

/**
 * Fades a DOM node (drei Html) in and out based on the scroll journey,
 * so labels from far sectors never bleed into the current view.
 */
export function useSectorFade(
  ref: RefObject<HTMLDivElement | null>,
  range: [number, number],
  feather = 0.02,
) {
  useFrame(() => {
    const el = ref.current;
    if (!el) return;
    const p = journey.progress;
    const fadeIn = THREE.MathUtils.smoothstep(p, range[0] - feather, range[0] + feather);
    const fadeOut = 1 - THREE.MathUtils.smoothstep(p, range[1] - feather, range[1] + feather);
    el.style.opacity = String(Math.min(fadeIn, fadeOut));
  });
}
