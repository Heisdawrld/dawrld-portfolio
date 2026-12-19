"use client";

import { useState } from "react";
import { Reveal, SectionHead } from "@/components/Reveal";
import { useApp } from "@/context/AppContext";
import { demos, repos, type Project } from "@/data/projects";

function CardShot({ p }: { p: Project }) {
  const [broken, setBroken] = useState(false);

  if (p.shot && !broken) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={p.shot}
        alt={`${p.name} homepage`}
        className="absolute inset-0 h-full w-full object-cover object-top opacity-60 transition duration-700 group-hover:scale-[1.04] group-hover:opacity-85"
        onError={() => setBroken(true)}
      />
    );
  }

  return (
    <span
      className="absolute -bottom-7 left-4 font-display text-[8.5rem] leading-none opacity-[0.16] transition duration-500 group-hover:opacity-30"
      style={{ color: p.accent }}
    >
      {p.name.slice(0, 1)}
    </span>
  );
}

function DemoCard({ p }: { p: Project }) {
  const { openProject } = useApp();
  const domain = (p.live ?? "").replace(/^https?:\/\//, "");

  return (
    <Reveal>
      <button
        onClick={() => openProject(p)}
        className="group relative w-full overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--panel)] text-left backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--accent)_45%,transparent)]"
        data-cursor
      >
        <div
          className="relative h-44 overflow-hidden md:h-52"
          style={{
            background: `radial-gradient(120% 130% at 15% 0%, ${p.accent}3d 0%, transparent 55%), radial-gradient(100% 100% at 100% 100%, #0b0614 0%, #05020a 70%)`,
          }}
        >
          <CardShot p={p} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/30" />

          <div className="absolute inset-x-4 top-4 z-10 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
            <span className="ml-2 truncate rounded-full border border-white/10 bg-black/30 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.2em] text-white/50">
              {domain}
            </span>
          </div>
          <span className="absolute right-4 top-4 z-10 rounded-full border border-white/15 bg-black/30 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.25em] text-white/60">
            live
          </span>
          <span className="absolute bottom-3 right-4 z-10 font-mono text-[9px] uppercase tracking-[0.25em] text-white/40 transition group-hover:text-white/80">
            zoom in ↗
          </span>
        </div>

        <div className="p-5 md:p-6">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-display text-xl md:text-2xl">{p.name}</h3>
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full transition group-hover:scale-150"
              style={{ background: p.accent }}
            />
          </div>
          <p className="mt-1 text-xs text-[var(--dim)]">{p.tagline}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <span key={s} className="chip">
                {s}
              </span>
            ))}
          </div>
        </div>
      </button>
    </Reveal>
  );
}

function ShelfRow({ p }: { p: Project }) {
  return (
    <a
      href={p.repo}
      target="_blank"
      rel="noreferrer"
      className="group flex items-center gap-4 border-b border-[var(--line)] py-3.5 transition hover:bg-white/[0.03] md:gap-6 md:px-3"
      data-cursor
    >
      <span
        className="h-1.5 w-1.5 shrink-0 rounded-full transition group-hover:scale-150"
        style={{ background: p.accent }}
      />
      <span className="w-32 shrink-0 truncate font-display text-sm md:w-44 md:text-base">
        {p.name}
      </span>
      <span className="hidden flex-1 truncate text-xs text-[var(--dim)] sm:block">
        {p.tagline}
      </span>
      <span className="ml-auto hidden shrink-0 font-mono text-[8px] uppercase tracking-[0.2em] text-[var(--dim)] md:block">
        {p.stack[0]}
      </span>
      <span className="shrink-0 font-mono text-[10px] text-[var(--dim)] transition group-hover:text-[var(--accent)]">
        ↗
      </span>
    </a>
  );
}

export function Gallery() {
  return (
    <section id="gallery" className="relative z-10 px-5 py-[14vh] md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHead
          index="02"
          kicker="Live demos"
          title={
            <>
              In <span className="serif-accent">orbit</span>,
              <br />
              all of them live.
            </>
          }
          blurb="Four deployments spinning around the same core. Open one to zoom in on the stack and the story."
        />

        <div className="mt-16 grid gap-5 md:mt-20 md:grid-cols-2 md:gap-6">
          {demos.map((d) => (
            <DemoCard key={d.slug} p={d} />
          ))}
        </div>

        <Reveal className="mt-24">
          <div className="flex items-end justify-between gap-6">
            <p className="eyebrow">The shelf / public repos</p>
            <a
              href="https://github.com/Heisdawrld"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[9px] uppercase tracking-[0.25em] text-[var(--dim)] transition hover:text-[var(--accent)]"
            >
              all on GitHub ↗
            </a>
          </div>
          <div className="mt-4 border-t border-[var(--line)]">
            {repos.map((r) => (
              <ShelfRow key={r.slug} p={r} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
