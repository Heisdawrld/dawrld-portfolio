"use client";

import { useEffect, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { AppProvider } from "@/context/AppContext";
import { journey, SECTORS, setJourneyProgress } from "@/lib/journey";
import { setLenis } from "@/lib/lenis";
import { Cursor } from "@/components/Cursor";
import { Preloader } from "@/components/Preloader";
import { ProjectModal } from "@/components/ProjectModal";
import { ShortcutsOverlay } from "@/components/ShortcutsOverlay";
import { Toast } from "@/components/Toast";

function mapProgressToJourney() {
  const vh = window.innerHeight;
  const center = window.scrollY + vh / 2;
  const els = SECTORS.map((s) => ({
    ...s,
    el: document.getElementById(s.id),
  })).filter((s) => s.el) as (typeof SECTORS[number] & { el: HTMLElement })[];

  if (els.length === 0) return;

  const firstRect = els[0].el.getBoundingClientRect();
  const firstTop = firstRect.top + window.scrollY;
  const lastEl = els[els.length - 1].el;
  const lastRect = lastEl.getBoundingClientRect();
  const lastBottom = lastRect.top + window.scrollY + lastEl.offsetHeight;

  if (center <= firstTop) {
    setJourneyProgress(els[0].range[0]);
    return;
  }
  if (center >= lastBottom) {
    setJourneyProgress(els[els.length - 1].range[1]);
    return;
  }

  for (const s of els) {
    const r = s.el.getBoundingClientRect();
    const top = r.top + window.scrollY;
    const bottom = top + r.height;
    if (center >= top && center < bottom) {
      const local = (center - top) / Math.max(1, r.height);
      setJourneyProgress(s.range[0] + local * (s.range[1] - s.range[0]));
      return;
    }
  }
}

export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let lenis: Lenis | null = null;
    let raf: ((time: number) => void) | null = null;

    if (!reduce) {
      lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      setLenis(lenis);
      lenis.on("scroll", ScrollTrigger.update);
      raf = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }

    gsap.registerPlugin(ScrollTrigger);
    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        journey.velocity = self.getVelocity();
        mapProgressToJourney();
      },
    });
    mapProgressToJourney();

    const onResize = () => mapProgressToJourney();
    window.addEventListener("resize", onResize);

    const onPointer = (e: PointerEvent) => {
      journey.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      journey.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      trigger.kill();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointer);
      if (raf) gsap.ticker.remove(raf);
      lenis?.destroy();
      setLenis(null);
    };
  }, []);

  return (
    <AppProvider>
      {children}
      <Cursor />
      <Preloader />
      <ProjectModal />
      <ShortcutsOverlay />
      <Toast />
    </AppProvider>
  );
}
