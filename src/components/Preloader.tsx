"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const LINES = [
  "> booting dawrld.os",
  "> mounting 19 repositories",
  "> loading neon shaders",
  "> calibrating gravity",
  "> opening the portal",
];

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [lineCount, setLineCount] = useState(1);
  const done = useRef(false);

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    const started = performance.now();
    const duration = 2300;
    let raf = 0;
    let exitTimer: ReturnType<typeof setTimeout>;

    const finish = () => {
      if (done.current) return;
      done.current = true;
      document.documentElement.style.overflow = "";
      setProgress(100);
      exitTimer = setTimeout(() => setVisible(false), 250);
    };

    const tick = (now: number) => {
      const p = Math.min(1, (now - started) / duration);
      const eased = 1 - Math.pow(1 - p, 2.4);
      setProgress(Math.round(eased * 100));
      setLineCount(1 + Math.floor(eased * (LINES.length - 1)));
      if (p < 1) raf = requestAnimationFrame(tick);
      else finish();
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(exitTimer);
      document.documentElement.style.overflow = "";
    };
  }, []);

  const skip = () => {
    if (done.current) return;
    done.current = true;
    document.documentElement.style.overflow = "";
    setProgress(100);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[70] flex cursor-pointer flex-col justify-between overflow-hidden bg-[var(--bg)] px-6 py-6 md:px-10 md:py-8"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          onClick={skip}
        >
          <div className="flex items-start justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--dim)]">
            <div className="space-y-1.5">
              {LINES.slice(0, lineCount).map((l) => (
                <p key={l} className="text-[var(--accent)]/80">
                  {l}
                </p>
              ))}
            </div>
            <span>DAWRLD.OS / v3.0</span>
          </div>

          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <motion.p
              className="font-display text-[13vw] leading-none tracking-tight text-[var(--fg)] md:text-[9vw]"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            >
              DAWRLD
            </motion.p>
          </div>

          <div>
            <div className="mb-3 flex items-end justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--dim)]">
                {progress < 100 ? "entering orbit" : "welcome"}
              </span>
              <span className="font-display text-5xl tabular-nums leading-none md:text-7xl">
                {String(progress).padStart(3, "0")}
                <span className="text-[var(--accent)]">%</span>
              </span>
            </div>
            <div className="h-px w-full bg-white/15">
              <div
                className="h-px bg-[var(--accent)] transition-[width] duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
