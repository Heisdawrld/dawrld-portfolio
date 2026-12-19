"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { useApp } from "@/context/AppContext";
import { useIsMobile, useMediaQuery } from "@/lib/useMedia";
import { resetRoomInput, roomInput } from "@/lib/roomInput";
import { Room } from "./Room";
import type { LanguageFilter } from "@/data/projects";

function Joystick() {
  const base = useRef<HTMLDivElement>(null);
  const knob = useRef<HTMLDivElement>(null);
  const active = useRef<number | null>(null);

  const update = (e: React.PointerEvent) => {
    const el = base.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    let dx = e.clientX - cx;
    let dy = e.clientY - cy;
    const max = r.width / 2 - 16;
    const len = Math.hypot(dx, dy);
    if (len > max) {
      dx = (dx / len) * max;
      dy = (dy / len) * max;
    }
    if (knob.current) {
      knob.current.style.transform = `translate(-50%, -50%) translate(${dx}px, ${dy}px)`;
    }
    roomInput.moveX = dx / max;
    roomInput.moveY = -dy / max;
  };

  const end = () => {
    active.current = null;
    roomInput.moveX = 0;
    roomInput.moveY = 0;
    if (knob.current) knob.current.style.transform = "translate(-50%, -50%)";
  };

  return (
    <div
      ref={base}
      className="pointer-events-auto absolute bottom-14 left-5 z-20 h-28 w-28 touch-none rounded-full border border-white/20 bg-black/35 backdrop-blur-md"
      onPointerDown={(e) => {
        active.current = e.pointerId;
        e.currentTarget.setPointerCapture(e.pointerId);
        update(e);
      }}
      onPointerMove={(e) => {
        if (active.current === e.pointerId) update(e);
      }}
      onPointerUp={end}
      onPointerCancel={end}
    >
      <div
        ref={knob}
        className="absolute left-1/2 top-1/2 h-12 w-12 rounded-full border border-[var(--accent)]/70 bg-[var(--accent)]/25"
        style={{ transform: "translate(-50%, -50%)" }}
      />
      <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 font-mono text-[8px] uppercase tracking-[0.25em] text-white/40">
        move
      </span>
    </div>
  );
}

function LookPad() {
  const look = useRef<{ id: number; x: number; y: number } | null>(null);

  return (
    <div
      className="pointer-events-auto absolute inset-y-0 right-0 z-10 w-1/2 touch-none"
      onPointerDown={(e) => {
        look.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!look.current || look.current.id !== e.pointerId) return;
        roomInput.lookX += (e.clientX - look.current.x) * 1.5;
        roomInput.lookY += (e.clientY - look.current.y) * 1.5;
        look.current.x = e.clientX;
        look.current.y = e.clientY;
      }}
      onPointerUp={() => {
        look.current = null;
      }}
      onPointerCancel={() => {
        look.current = null;
      }}
    >
      <span className="absolute right-5 top-1/2 -translate-y-1/2 font-mono text-[8px] uppercase tracking-[0.25em] text-white/30">
        look
      </span>
    </div>
  );
}

export default function RoomCanvas({ filter }: { filter: LanguageFilter }) {
  const [locked, setLocked] = useState(false);
  const [inView, setInView] = useState(false);
  const [fallback, setFallback] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const { palette } = useApp();
  const isMobile = useIsMobile();
  const touch = useMediaQuery("(pointer: coarse)");
  const handsOn = touch || fallback;

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "160px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      resetRoomInput();
    };
  }, []);

  // If the browser refuses pointer lock, fall back to drag-to-look.
  useEffect(() => {
    const onError = () => setFallback(true);
    document.addEventListener("pointerlockerror", onError);
    return () => document.removeEventListener("pointerlockerror", onError);
  }, []);

  return (
    <div ref={wrap} className="relative h-[62vh] min-h-[420px] w-full md:h-[68vh]">
      <Canvas
        frameloop={inView ? "always" : "never"}
        dpr={[1, isMobile ? 1.3 : 1.6]}
        camera={{ position: [0, 1.6, 6.5], fov: 72, near: 0.05, far: 60 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={[palette.bg]} />
        <fog attach="fog" args={[palette.bg, 7, 28]} />
        <Room filter={filter} onLockChange={setLocked} touch={handsOn} />
      </Canvas>

      {handsOn ? (
        <>
          <LookPad />
          {touch && <Joystick />}
          <div className="pointer-events-none absolute inset-x-0 top-4 flex justify-center">
            <div className="rounded-full border border-white/15 bg-black/50 px-4 py-2 font-mono text-[8px] uppercase tracking-[0.25em] text-white/60 backdrop-blur">
              drag to look · {touch ? "joystick" : "wasd"} to move
            </div>
          </div>
        </>
      ) : (
        !locked && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/25">
            <div className="rounded-xl border border-white/15 bg-black/55 px-6 py-5 text-center backdrop-blur-md">
              <p className="font-mono text-[9px] uppercase tracking-[0.35em] text-[var(--accent)]">
                The Room
              </p>
              <p className="mt-2 font-display text-2xl">Click to explore</p>
              <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.25em] text-white/45">
                WASD move · mouse look · shift sprint · esc exit
              </p>
            </div>
          </div>
        )
      )}

      <div className="pointer-events-none absolute inset-x-4 bottom-4 flex justify-between font-mono text-[9px] uppercase tracking-[0.25em] text-white/40">
        <span>{handsOn ? (touch ? "● touch mode" : "● drag mode") : locked ? "● exploring" : "○ idle"}</span>
        <span className="hidden sm:inline">tap the cube · type the code</span>
      </div>
    </div>
  );
}
