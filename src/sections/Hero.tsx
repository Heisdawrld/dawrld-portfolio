"use client";

import { useRef } from "react";
import { heroOrbit } from "@/lib/journey";
import { scrollToId } from "@/lib/lenis";
import { Magnetic } from "@/components/Magnetic";
import { useApp } from "@/context/AppContext";
import { OWNER, STATS } from "@/data/projects";

const STAT_ROWS = [
  [String(STATS.publicRepos).padStart(2, "0"), "public repos"],
  [String(STATS.liveDemos).padStart(2, "0"), "live demos"],
  [String(STATS.clients).padStart(2, "0"), "client platforms"],
  [String(STATS.vaulted), "vaulted"],
];

export function Hero() {
  const { play } = useApp();
  const drag = useRef<{ x: number; y: number; oy: number; ox: number } | null>(null);

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    drag.current = {
      x: e.clientX,
      y: e.clientY,
      oy: heroOrbit.y,
      ox: heroOrbit.x,
    };
    heroOrbit.dragging = true;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    const dy = e.clientY - drag.current.y;
    heroOrbit.y = drag.current.oy + dx * 0.0045;
    heroOrbit.x = Math.max(-0.45, Math.min(0.45, drag.current.ox + dy * 0.0025));
  };

  const onUp = () => {
    drag.current = null;
    heroOrbit.dragging = false;
  };

  return (
    <section id="hero" className="relative min-h-[100svh] overflow-hidden">
      {/* drag layer for the 3D hero */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 z-0 h-[74vh] cursor-grab touch-pan-y active:cursor-grabbing"
        style={{ touchAction: "pan-y" }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      />

      <div className="pointer-events-none relative z-10 mx-auto flex min-h-[100svh] w-full max-w-7xl flex-col justify-end px-5 pb-24 pt-28 md:px-10 md:pb-28">
        <div className="flex items-end justify-between gap-10">
          <div className="pointer-events-auto max-w-md">
            <p className="eyebrow eyebrow-line">Portfolio / 2026</p>
            <h1 className="sr-only">DAWRLD</h1>
            <p className="mt-5 font-display text-2xl leading-snug md:text-3xl">
              Immersive web experiences,
              <br />
              built in <span className="serif-accent">orbit</span>.
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--dim)]">
              I&apos;m DAWRLD. I design and build 3D interfaces, live products and the occasional
              world.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.3}>
                <button
                  className="btn-primary"
                  onClick={() => {
                    play("click");
                    scrollToId("work");
                  }}
                >
                  Explore the work ↓
                </button>
              </Magnetic>
              <Magnetic strength={0.25}>
                <button
                  className="btn-ghost"
                  onClick={() => {
                    play("click");
                    scrollToId("room");
                  }}
                >
                  Enter the room
                </button>
              </Magnetic>
            </div>

            <div className="mt-8 flex items-center gap-5 font-mono text-[9px] uppercase tracking-[0.25em] text-[var(--dim)]">
              <a
                href={OWNER.github}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-[var(--accent)]"
                data-cursor
              >
                GitHub ↗
              </a>
              <a
                href={OWNER.instagram}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-[var(--accent)]"
                data-cursor
              >
                Instagram ↗
              </a>
            </div>
          </div>

          <div className="hidden shrink-0 md:block">
            <div className="glass divide-y divide-[var(--line)] rounded-2xl px-6 py-4">
              {STAT_ROWS.map(([n, l]) => (
                <div key={l} className="flex items-baseline justify-between gap-8 py-2">
                  <span className="font-display text-2xl tabular-nums">{n}</span>
                  <span className="font-mono text-[8px] uppercase tracking-[0.25em] text-[var(--dim)]">
                    {l}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.3em] text-[var(--dim)]">
          <span>drag to orbit · scroll to fly</span>
          <span className="hidden items-center gap-2 sm:flex">
            <span className="h-1 w-1 rounded-full bg-[var(--accent)]" />
            sector 01 / origin
          </span>
        </div>
      </div>
    </section>
  );
}
