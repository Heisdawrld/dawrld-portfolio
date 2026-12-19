"use client";

import { Magnetic } from "@/components/Magnetic";
import { OWNER } from "@/data/projects";
import { scrollToId } from "@/lib/lenis";

export function Contact() {
  return (
    <section id="contact" className="relative z-10 px-5 pt-[16vh] md:px-10">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/60 to-transparent" />
      <div className="mx-auto flex min-h-[96vh] max-w-7xl flex-col justify-between pb-8">
        <div>
          <p className="eyebrow">05 / The portal</p>
          <h2 className="mt-6 font-display text-[clamp(3.4rem,12vw,11rem)] leading-[0.85] tracking-tight">
            OPEN A
            <br />
            <span className="serif-accent text-glow">CHANNEL.</span>
          </h2>
          <p className="mt-8 max-w-md text-sm leading-relaxed text-[var(--dim)]">
            Building something strange? Say hello where the light is.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Magnetic strength={0.3}>
              <a href={OWNER.github} target="_blank" rel="noreferrer" className="btn-mega">
                GitHub ↗
              </a>
            </Magnetic>
            <Magnetic strength={0.3}>
              <a href={OWNER.instagram} target="_blank" rel="noreferrer" className="btn-mega">
                Instagram ↗
              </a>
            </Magnetic>
          </div>
        </div>

        <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pb-16 pt-6 font-mono text-[9px] uppercase tracking-[0.28em] text-[var(--dim)] md:pb-12">
          <span>© 2026 DAWRLD</span>
          <span className="hidden sm:inline">built with NEXT.JS + R3F</span>
          <button
            onClick={() => scrollToId("hero")}
            className="transition hover:text-[var(--accent)]"
          >
            back to orbit ↑
          </button>
        </footer>
      </div>
    </section>
  );
}
