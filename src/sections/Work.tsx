"use client";

import { Reveal, SectionHead } from "@/components/Reveal";
import { useApp } from "@/context/AppContext";
import { clients, type Project } from "@/data/projects";

function ClientCard({ p, i }: { p: Project; i: number }) {
  const { openProject } = useApp();

  return (
    <Reveal className={i % 2 === 1 ? "md:ml-auto" : ""}>
      <article className="glass group relative w-full max-w-xl overflow-hidden rounded-2xl p-7 md:p-10">
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{ background: `linear-gradient(90deg, transparent, ${p.accent}, transparent)` }}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute -right-3 -top-10 font-display text-[9rem] leading-none text-white/[0.04]"
        >
          0{i + 1}
        </span>

        <div className="flex items-center justify-between">
          <span
            className="chip"
            style={{ borderColor: `${p.accent}55`, color: p.accent }}
          >
            Client / 0{i + 1}
          </span>
          <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.25em] text-[var(--dim)]">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: p.accent }} />
            live
          </span>
        </div>

        <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--dim)]">
          {p.tagline}
        </p>
        <h3 className="mt-3 font-display text-3xl md:text-4xl">{p.name}</h3>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--dim)]">{p.description}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href={p.live} target="_blank" rel="noreferrer" className="btn-primary">
            Visit live ↗
          </a>
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noreferrer" className="btn-ghost">
              Source
            </a>
          )}
          <button
            onClick={() => openProject(p)}
            className="ml-auto font-mono text-[9px] uppercase tracking-[0.25em] text-[var(--dim)] transition hover:text-[var(--accent)]"
          >
            Details +
          </button>
        </div>
      </article>
    </Reveal>
  );
}

export function Work() {
  return (
    <section id="work" className="relative z-10 px-5 py-[14vh] md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHead
          index="01"
          kicker="Past work"
          title={
            <>
              Shipped,
              <br />
              and still running.
            </>
          }
          blurb="Two client platforms live on the open web. Fly the corridor and they pass you like monoliths."
        />
        <div className="mt-24 space-y-[26vh] md:mt-32">
          {clients.map((c, i) => (
            <ClientCard key={c.slug} p={c} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
