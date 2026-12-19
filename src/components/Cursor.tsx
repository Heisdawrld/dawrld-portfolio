"use client";

import { useEffect, useRef, useState } from "react";
import { CURSOR_EVENT } from "@/lib/cursor";
import { useHasFinePointer } from "@/lib/useMedia";

export function Cursor() {
  const fine = useHasFinePointer();
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const hoverRef = useRef(false);

  useEffect(() => {
    if (!fine) return;
    let raf = 0;
    const pos = { x: -100, y: -100 };
    const target = { x: -100, y: -100 };

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX - 3}px, ${e.clientY - 3}px, 0)`;
      }
      const el = e.target as HTMLElement | null;
      const interactive = Boolean(
        el?.closest?.("a,button,[data-cursor]"),
      );
      if (interactive !== hoverRef.current) {
        hoverRef.current = interactive;
        setHover(interactive);
      }
    };

    const loop = () => {
      pos.x += (target.x - pos.x) * 0.16;
      pos.y += (target.y - pos.y) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(loop);
    };

    const onHoverEvent = (e: Event) => {
      const on = Boolean((e as CustomEvent).detail);
      hoverRef.current = on;
      setHover(on);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener(CURSOR_EVENT, onHoverEvent);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener(CURSOR_EVENT, onHoverEvent);
      cancelAnimationFrame(raf);
    };
  }, [fine]);

  if (!fine) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[80] hidden md:block">
      <div
        ref={ringRef}
        className="absolute left-0 top-0 rounded-full border transition-[width,height,background-color,border-color] duration-200"
        style={{
          width: hover ? 56 : 34,
          height: hover ? 56 : 34,
          borderColor: hover ? "var(--accent)" : "rgba(255,255,255,0.5)",
          backgroundColor: hover ? "color-mix(in srgb, var(--accent) 14%, transparent)" : "transparent",
          mixBlendMode: "difference",
        }}
      />
      <div
        ref={dotRef}
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-white"
        style={{ mixBlendMode: "difference" }}
      />
    </div>
  );
}
