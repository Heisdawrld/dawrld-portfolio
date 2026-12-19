"use client";

import dynamic from "next/dynamic";
import type { LanguageFilter } from "@/data/projects";

const RoomCanvas = dynamic(() => import("@/three/RoomCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[62vh] min-h-[420px] items-center justify-center font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--dim)]">
      loading the room…
    </div>
  ),
});

export function RoomScene({ filter }: { filter: LanguageFilter }) {
  return <RoomCanvas filter={filter} />;
}
