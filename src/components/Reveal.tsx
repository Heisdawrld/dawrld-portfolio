"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHead({
  index,
  kicker,
  title,
  blurb,
}: {
  index: string;
  kicker: string;
  title: ReactNode;
  blurb?: string;
}) {
  return (
    <Reveal className="max-w-2xl">
      <p className="eyebrow eyebrow-line">
        {index} / {kicker}
      </p>
      <h2 className="mt-4 font-display text-4xl leading-[0.95] tracking-tight md:text-6xl">
        {title}
      </h2>
      {blurb && <p className="mt-5 max-w-lg text-sm leading-relaxed text-[var(--dim)]">{blurb}</p>}
    </Reveal>
  );
}
