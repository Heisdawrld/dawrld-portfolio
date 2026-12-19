"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useApp } from "@/context/AppContext";

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

/** Pulls its child toward the pointer, then springs back. */
export function Magnetic({ children, strength = 0.35, className }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const xTo = useRef<((v: number) => void) | null>(null);
  const yTo = useRef<((v: number) => void) | null>(null);
  const { play } = useApp();

  const ensure = () => {
    if (!ref.current || xTo.current) return;
    xTo.current = gsap.quickTo(ref.current, "x", { duration: 0.45, ease: "power3.out" });
    yTo.current = gsap.quickTo(ref.current, "y", { duration: 0.45, ease: "power3.out" });
  };

  return (
    <div
      ref={ref}
      className={className}
      onMouseEnter={() => {
        ensure();
        play("hover");
      }}
      onMouseMove={(e) => {
        ensure();
        if (!ref.current || !xTo.current || !yTo.current) return;
        const r = ref.current.getBoundingClientRect();
        xTo.current((e.clientX - (r.left + r.width / 2)) * strength);
        yTo.current((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onMouseLeave={() => {
        xTo.current?.(0);
        yTo.current?.(0);
      }}
    >
      {children}
    </div>
  );
}
