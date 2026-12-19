"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useApp } from "@/context/AppContext";

const KEYS: { key: string; action: string }[] = [
  { key: "?", action: "toggle this panel" },
  { key: "T", action: "switch theme" },
  { key: "M", action: "toggle sound" },
  { key: "ESC", action: "close overlays" },
  { key: "DRAG", action: "orbit the hero" },
  { key: "WASD", action: "walk the room" },
  { key: "↑↑↓↓←→←→BA", action: "something happens" },
];

export function ShortcutsOverlay() {
  const { shortcutsOpen, setShortcutsOpen } = useApp();

  return (
    <AnimatePresence>
      {shortcutsOpen && (
        <motion.div
          className="fixed inset-0 z-[62] flex items-center justify-center p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
            onClick={() => setShortcutsOpen(false)}
          />
          <motion.div
            className="pointer-events-auto relative w-full max-w-md rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-7"
            initial={{ y: 24, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 16, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between">
              <p className="eyebrow">CONTROL DECK</p>
              <button
                className="text-[var(--dim)] transition hover:text-[var(--fg)]"
                onClick={() => setShortcutsOpen(false)}
                aria-label="Close shortcuts"
              >
                ✕
              </button>
            </div>
            <ul className="mt-6 divide-y divide-[var(--line)]">
              {KEYS.map((k) => (
                <li key={k.key} className="flex items-center justify-between py-3">
                  <span className="font-mono text-xs text-[var(--fg)]">{k.key}</span>
                  <span className="text-xs text-[var(--dim)]">{k.action}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
