"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import { journey, SECTORS, sectorLabel } from "@/lib/journey";
import { scrollToId } from "@/lib/lenis";
import { Magnetic } from "./Magnetic";

const NAV = [
  { id: "work", label: "Work" },
  { id: "gallery", label: "Gallery" },
  { id: "room", label: "Room" },
  { id: "vault", label: "Vault" },
  { id: "contact", label: "Contact" },
];

export function HUD() {
  const { palette, cycleTheme, sound, toggleSound, setShortcutsOpen, play } = useApp();
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setPct(Math.round(journey.progress * 100));
    }, 90);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-4 px-5 py-4 md:px-8 md:py-6">
        <Magnetic strength={0.2} className="pointer-events-auto">
          <button
            onClick={() => {
              play("click");
              scrollToId("hero");
            }}
            className="group flex items-center gap-2.5"
            aria-label="Back to top"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
            </span>
            <span className="font-display text-sm font-medium tracking-[0.2em]">DAWRLD</span>
            <span className="hidden font-mono text-[9px] uppercase tracking-[0.3em] text-[var(--dim)] md:inline">
              / portfolio
            </span>
          </button>
        </Magnetic>

        <nav className="pointer-events-auto hidden items-center gap-1 rounded-full border border-[var(--line)] bg-black/20 px-2 py-1.5 backdrop-blur-md md:flex">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => {
                play("click");
                scrollToId(n.id);
              }}
              className="rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--dim)] transition hover:bg-white/5 hover:text-[var(--fg)]"
            >
              {n.label}
            </button>
          ))}
        </nav>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            onClick={cycleTheme}
            className="group flex h-9 items-center gap-2 rounded-full border border-[var(--line)] bg-black/20 px-3.5 font-mono text-[10px] uppercase tracking-[0.2em] backdrop-blur-md transition hover:border-[var(--accent)]/60"
            aria-label={`Theme: ${palette.label}`}
          >
            <span
              className="h-2 w-2 rounded-full transition"
              style={{ background: palette.accent, boxShadow: `0 0 10px ${palette.accent}` }}
            />
            <span className="hidden sm:inline">{palette.label}</span>
          </button>
          <button
            onClick={toggleSound}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-black/20 backdrop-blur-md transition hover:border-[var(--accent)]/60"
            aria-label={sound ? "Mute sound" : "Enable sound"}
            title={sound ? "Sound on" : "Sound off"}
          >
            <span className="font-mono text-[11px]">{sound ? "◉" : "○"}</span>
          </button>
          <button
            onClick={() => setShortcutsOpen(true)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-black/20 font-mono text-[11px] backdrop-blur-md transition hover:border-[var(--accent)]/60"
            aria-label="Keyboard shortcuts"
          >
            ?
          </button>
        </div>
      </header>

      <div className="pointer-events-none fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex">
        {SECTORS.map((s, i) => {
          const p = pct / 100;
          const active =
            p >= s.range[0] && (p < s.range[1] || i === SECTORS.length - 1);
          return (
            <button
              key={s.id}
              onClick={() => {
                play("click");
                scrollToId(s.id);
              }}
              className="group pointer-events-auto flex items-center justify-end gap-3"
              aria-label={`Go to ${s.label}`}
            >
              <span
                className={`font-mono text-[8px] uppercase tracking-[0.25em] transition ${
                  active
                    ? "text-[var(--accent)]"
                    : "text-[var(--dim)] opacity-0 group-hover:opacity-100"
                }`}
              >
                {s.label}
              </span>
              <span
                className={`h-px transition-all duration-300 ${
                  active
                    ? "w-6 bg-[var(--accent)]"
                    : "w-2.5 bg-white/25 group-hover:w-4 group-hover:bg-white/50"
                }`}
              />
            </button>
          );
        })}
      </div>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex items-end justify-between px-5 pb-4 font-mono text-[9px] uppercase tracking-[0.28em] text-[var(--dim)] md:px-8 md:pb-6">
        <div className="flex items-center gap-4">
          <span className="text-[var(--accent)]">{sectorLabel(pct / 100)}</span>
          <span className="hidden h-px w-24 bg-white/15 sm:block">
            <span
              className="block h-px bg-[var(--accent)]"
              style={{ width: `${pct}%` }}
            />
          </span>
          <span className="tabular-nums">{String(pct).padStart(3, "0")}%</span>
        </div>
        <div className="hidden items-center gap-4 sm:flex">
          <span>19 repos</span>
          <span className="h-1 w-1 rounded-full bg-white/30" />
          <span>04 live</span>
          <span className="h-1 w-1 rounded-full bg-white/30" />
          <span>DAWRLD / 2026</span>
        </div>
      </div>
    </>
  );
}
