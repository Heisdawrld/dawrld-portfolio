"use client";

import dynamic from "next/dynamic";

const Canvas = dynamic(() => import("@/three/BackgroundCanvas"), {
  ssr: false,
  loading: () => null,
});

export function BackgroundScene() {
  return <Canvas />;
}
