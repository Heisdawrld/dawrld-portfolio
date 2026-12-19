"use client";

import { Reveal, SectionHead } from "@/components/Reveal";
import { VAULT_COUNT } from "@/data/projects";

const cards = Array.from({ length: VAULT_COUNT }, (_, i) => ({
  i,
  height: 120 + ((i * 37) % 100),
  hue: (i * 47) % 360,
  blur: 5 + ((i * 13) % 7),
}));

export function Vault() {
  return (
    <section id="vault" className="relative z-10 overflow-hidden bg-[var(--bg)] px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHead
            index="04"
            kicker="The vault"
            title={
              <>
                Off the
                <br />
                <span className="serif-accent">record.</span>
              </>
            }
            blurb="Private builds, client work and experiments that aren't public yet. Eighteen doors, no keys."
          />
          <Reveal className="font-mono text-[9px] uppercase tracking-[0.3em] text-[var(--dim)] md:text-right">
            <p>{VAULT_COUNT} sealed entries</p>
            <p>clearance / none</p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-6">
          {cards.map((c) => (
            <Reveal key={c.i} delay={(c.i % 6) * 0.04}>
              <div
                className="group relative overflow-hidden rounded-xl border border-[var(--line)] bg-white/[0.02] transition duration-300 hover:border-[var(--accent)]/40"
                style={{ height: c.height }}
                data-cursor
              >
                <div
                  className="absolute inset-0 opacity-40 blur-[1px] transition duration-500 group-hover:opacity-60"
                  style={{
                    background: `radial-gradient(120% 120% at 30% 20%, hsla(${c.hue}, 70%, 60%, 0.5), transparent 60%)`,
                    filter: `blur(${c.blur}px)`,
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-transparent to-transparent" />
                <span className="absolute left-3 top-3 font-mono text-[8px] tracking-[0.2em] text-white/25">
                  #{String(c.i + 1).padStart(2, "0")}
                </span>
                <span className="absolute bottom-3 left-3 font-mono text-[8px] uppercase tracking-[0.3em] text-[var(--dim)] transition group-hover:text-[var(--accent)]">
                  locked
                </span>
                <span className="absolute bottom-3 right-3 text-[10px] text-white/25">
                  ⌁
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.3em] text-[var(--dim)]">
          <span className="h-px flex-1 bg-[var(--line)]" />
          <span>request access via GitHub</span>
          <span className="h-px flex-1 bg-[var(--line)]" />
        </Reveal>
      </div>
    </section>
  );
}
