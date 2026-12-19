"use client";

import { useMemo } from "react";
import * as THREE from "three";
import {
  Bloom,
  ChromaticAberration,
  EffectComposer,
  Noise,
  Vignette,
} from "@react-three/postprocessing";
import { useIsMobile } from "@/lib/useMedia";

export function Effects() {
  const isMobile = useIsMobile();
  const offset = useMemo(() => new THREE.Vector2(0.0006, 0.0009), []);

  return (
    <EffectComposer multisampling={0}>
      <Bloom
        intensity={isMobile ? 0.7 : 1.05}
        luminanceThreshold={0.16}
        luminanceSmoothing={0.32}
        mipmapBlur
      />
      <ChromaticAberration offset={offset} radialModulation={false} modulationOffset={0} />
      <Noise opacity={0.04} />
      <Vignette offset={0.24} darkness={0.78} />
    </EffectComposer>
  );
}
