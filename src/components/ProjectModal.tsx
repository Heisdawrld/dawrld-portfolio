"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useApp } from "@/context/AppContext";
import type { Project } from "@/data/projects";

function Shot({ project }: { project: Project }) {
  const [broken, setBroken] = useState(false);
  const domain = (project.live ?? project.repo ?? "").replace(/^https?:\/\//, "").replace(/\/$/, "");

  if (project.shot && !broken) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={project.shot}
        alt={`${project.name} screenshot`}
        className="h-full w-full object-cover object-top"
        onError={() => setBroken(true)}
      />
    );
  }

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{
        background: `radial-gradient(120% 120% at 20% 0%, ${project.accent}55 0%, transparent 55%), radial-gradient(120% 120% at 100% 100%, #0b0614 0%, #05020a 70%)`,
      }}
    >
      <span
        className="font-display text-[13rem] leading-none opacity-20"
        style={{ color: project.accent }}
      >
        {project.name.slice(0, 1)}
      </span>
      <span className="absolute bottom-4 left-5 font-mono text-[10px] uppercase tracking-[0.3em] text-white/50">
        {domain}
      </span>
    </div>
  );
}

export function ProjectModal() {
  const { project, closeProject } = useApp();

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center md:items-center md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            onClick={closeProject}
          />
          <motion.div
            className="pointer-events-auto relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-[var(--line)] bg-[var(--bg)] md:rounded-3xl"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative h-52 shrink-0 md:h-64">
              <Shot project={project} />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-transparent to-transparent" />
              <button
                onClick={closeProject}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white/80 backdrop-blur transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="overflow-y-auto p-6 md:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip" style={{ borderColor: `${project.accent}66`, color: project.accent }}>
                  {project.kind === "client" ? "CLIENT PLATFORM" : project.kind === "demo" ? "LIVE DEMO" : "PUBLIC REPO"}
                </span>
                {project.stack.map((s) => (
                  <span key={s} className="chip">{s}</span>
                ))}
              </div>
              <h3 className="mt-5 font-display text-3xl md:text-4xl">{project.name}</h3>
              <p className="mt-1 text-sm" style={{ color: project.accent }}>{project.tagline}</p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--dim)]">
                {project.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer" className="btn-primary">
                    Visit live ↗
                  </a>
                )}
                {project.repo && (
                  <a href={project.repo} target="_blank" rel="noreferrer" className="btn-ghost">
                    Source ⌁
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
