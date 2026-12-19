"use client";

import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer, Stars } from "@react-three/drei";
import { useApp } from "@/context/AppContext";
import { useIsMobile } from "@/lib/useMedia";
import { journey } from "@/lib/journey";
import { CameraRig } from "./CameraRig";
import { HeroScene } from "./HeroScene";
import { Corridor } from "./Corridor";
import { GalleryRing } from "./GalleryRing";
import { Portal } from "./Portal";
import { Effects } from "./Effects";

export default function BackgroundCanvas() {
  const { palette } = useApp();
  const isMobile = useIsMobile();
  const [active, setActive] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      const p = journey.progress;
      // paused while opaque sections (room + vault) cover the canvas
      setActive(p < 0.64 || p > 0.865);
    }, 150);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
      <Canvas
        frameloop={active ? "always" : "never"}
        dpr={[1, isMobile ? 1.4 : 1.75]}
        camera={{ position: [0, 2.4, 11], fov: 55, near: 0.1, far: 220 }}
        gl={{ antialias: true, powerPreference: "high-performance", alpha: false }}
      >
        <color attach="background" args={[palette.bg]} />
        <fog attach="fog" args={[palette.bg, 26, 150]} />
        <ambientLight intensity={0.3} />
        <pointLight position={[0, 3, 5]} intensity={8} distance={30} color={palette.accent} />
        <pointLight position={[0, 2, -56]} intensity={30} distance={46} color={palette.accent2} />
        <pointLight position={[0, 2, -96]} intensity={24} distance={36} color={palette.accent} />
        <Suspense fallback={null}>
          <Environment resolution={128}>
            <Lightformer
              form="ring"
              intensity={4}
              position={[0, 4, -6]}
              scale={6}
              color={palette.accent}
            />
            <Lightformer
              form="rect"
              intensity={3}
              position={[-6, 2, 3]}
              scale={[5, 10, 1]}
              color={palette.accent2}
            />
            <Lightformer
              form="rect"
              intensity={6}
              position={[6, 1, 4]}
              scale={[4, 6, 1]}
              color="#ffffff"
            />
            <Lightformer
              form="rect"
              intensity={1.5}
              position={[0, -4, 2]}
              scale={[10, 4, 1]}
              color={palette.accent3}
            />
          </Environment>
          <CameraRig />
          <Stars
            radius={90}
            depth={50}
            count={isMobile ? 1300 : 3800}
            factor={3.2}
            saturation={0}
            fade
            speed={0.45}
          />
          <HeroScene />
          <Corridor />
          <GalleryRing />
          <Portal />
          <Effects />
        </Suspense>
      </Canvas>
    </div>
  );
}
