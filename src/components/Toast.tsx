"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useApp } from "@/context/AppContext";

export function Toast() {
  const { toast } = useApp();
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-20 z-[65] flex justify-center">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast}
            className="rounded-full border border-[var(--accent)]/50 bg-black/70 px-5 py-2 font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--accent)] backdrop-blur"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 10, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
