/**
 * Mutable, render-loop friendly state for the scroll journey.
 * GSAP ScrollTrigger writes `progress`; the R3F camera rig reads it
 * every frame without triggering React re-renders.
 */
export const journey = {
  progress: 0,
  smoothed: 0,
  velocity: 0,
  pointerX: 0,
  pointerY: 0,
};

export function setJourneyProgress(p: number) {
  journey.progress = Math.min(1, Math.max(0, p));
}

/** Hero drag-to-orbit targets, written by the DOM drag layer. */
export const heroOrbit = {
  x: 0,
  y: 0,
  dragging: false,
};

export const SECTORS: { id: string; range: [number, number]; label: string }[] = [
  { id: "hero", range: [0.0, 0.1], label: "ORIGIN" },
  { id: "work", range: [0.1, 0.42], label: "THE CORRIDOR" },
  { id: "gallery", range: [0.42, 0.62], label: "THE ORBIT" },
  { id: "room", range: [0.62, 0.78], label: "THE ROOM" },
  { id: "vault", range: [0.78, 0.86], label: "THE VAULT" },
  { id: "contact", range: [0.86, 1.0], label: "THE PORTAL" },
];

export function sectorLabel(p: number): string {
  for (const s of SECTORS) {
    if (p <= s.range[1]) return s.label;
  }
  return "THE PORTAL";
}
