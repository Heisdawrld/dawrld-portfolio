"use client";

import { useState } from "react";
import { Reveal, SectionHead } from "@/components/Reveal";
import { RoomScene } from "@/components/RoomScene";
import { useApp } from "@/context/AppContext";
import { LANGUAGES, SKILLS, STATS, type LanguageFilter } from "@/data/projects";

export function RoomSection() {
  const [filter, setFilter] = useState<LanguageFilter>("All");
  const { play } = useApp();

  return (
    <section id="room" className="relative z-10 bg-[var(--bg)] px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHead
            index="03"
            kicker="The room"
            title={
              <>
                Walk inside
                <br />
                the <span className="serif-accent">archive</span>.
              </>
            }
            blurb="Every public repo, as a book on the shelf. Click in, move with WASD, look with the mouse. Something in here reacts to being touched."
          />
          <Reveal className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.3em] text-[var(--dim)] md:text-right">
            <p>click to explore</p>
            <p>wasd + mouse</p>
            <p>esc to exit</p>
          </Reveal>
        </div>

        <Reveal className="mt-12">
          <div
            id="room-canvas"
            className="overflow-hidden rounded-2xl border border-[var(--line)] bg-black/40"
          >
            <RoomScene filter={filter} />
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="mr-2 font-mono text-[9px] uppercase tracking-[0.25em] text-[var(--dim)]">
              shelf filter
            </span>
            {LANGUAGES.map((l) => (
              <button
                key={l}
                onClick={() => {
                  setFilter(l);
                  play("click");
                }}
                className={`chip transition ${
                  filter === l
                    ? "border-[var(--accent)] text-[var(--accent)]"
                    : "hover:border-white/30 hover:text-[var(--fg)]"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] md:grid-cols-4">
          {[
            [String(STATS.publicRepos), "public repos"],
            ["04", "live demos"],
            ["02", "client platforms"],
            [String(STATS.vaulted), "vaulted"],
          ].map(([n, l]) => (
            <div key={l} className="bg-[var(--bg)] p-6">
              <p className="font-display text-4xl">{n}</p>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.25em] text-[var(--dim)]">
                {l}
              </p>
            </div>
          ))}
        </Reveal>

        <Reveal className="mt-6 flex flex-wrap items-center gap-2">
          <span className="mr-2 font-mono text-[9px] uppercase tracking-[0.25em] text-[var(--dim)]">
            trophies
          </span>
          {SKILLS.map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
