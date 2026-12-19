"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { PALETTES, THEME_ORDER, type Palette, type ThemeId } from "@/lib/palettes";
import { playTone, type SoundKind } from "@/lib/sound";
import type { Project } from "@/data/projects";

interface AppContextValue {
  theme: ThemeId;
  palette: Palette;
  cycleTheme: () => void;
  sound: boolean;
  toggleSound: () => void;
  play: (kind: SoundKind) => void;
  project: Project | null;
  openProject: (p: Project) => void;
  closeProject: () => void;
  shortcutsOpen: boolean;
  setShortcutsOpen: (v: boolean) => void;
  gravityFlipped: boolean;
  flipGravity: () => void;
  toast: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeId>("void");
  const [sound, setSound] = useState(false);
  const [project, setProject] = useState<Project | null>(null);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [gravityFlipped, setGravityFlipped] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const konamiIndex = useRef(0);

  const palette = PALETTES[theme];

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    const p = PALETTES[theme];
    root.style.setProperty("--bg", p.bg);
    root.style.setProperty("--fg", p.fg);
    root.style.setProperty("--accent", p.accent);
    root.style.setProperty("--accent-2", p.accent2);
    root.style.setProperty("--accent-3", p.accent3);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", p.bg);
  }, [theme]);

  const play = useCallback(
    (kind: SoundKind) => {
      if (sound) playTone(kind);
    },
    [sound],
  );

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const cycleTheme = useCallback(() => {
    setTheme((t) => {
      const i = THEME_ORDER.indexOf(t);
      const next = THEME_ORDER[(i + 1) % THEME_ORDER.length];
      return next;
    });
  }, []);

  const toggleSound = useCallback(() => {
    setSound((s) => {
      if (!s) playTone("open");
      return !s;
    });
  }, []);

  const flipGravity = useCallback(() => {
    setGravityFlipped((g) => {
      showToast(g ? "GRAVITY RESTORED" : "GRAVITY INVERTED");
      if (sound) playTone("flip");
      return !g;
    });
  }, [showToast, sound]);

  const openProject = useCallback(
    (p: Project) => {
      setProject(p);
      play("open");
    },
    [play],
  );

  const closeProject = useCallback(() => {
    setProject(null);
    play("close");
  }, [play]);

  // Global keyboard: shortcuts, konami, escape.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && /input|textarea|select/i.test(target.tagName)) return;

      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;

      // Konami
      if (key === KONAMI[konamiIndex.current]) {
        konamiIndex.current += 1;
        if (konamiIndex.current === KONAMI.length) {
          konamiIndex.current = 0;
          flipGravity();
        }
      } else {
        konamiIndex.current = key === KONAMI[0] ? 1 : 0;
      }

      if (e.key === "Escape") {
        setProject(null);
        setShortcutsOpen(false);
      } else if (e.key === "?") {
        setShortcutsOpen((v) => !v);
      } else if (key === "t") {
        cycleTheme();
      } else if (key === "m") {
        toggleSound();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cycleTheme, flipGravity, toggleSound]);

  const value = useMemo<AppContextValue>(
    () => ({
      theme,
      palette,
      cycleTheme,
      sound,
      toggleSound,
      play,
      project,
      openProject,
      closeProject,
      shortcutsOpen,
      setShortcutsOpen,
      gravityFlipped,
      flipGravity,
      toast,
      showToast,
    }),
    [
      theme,
      palette,
      cycleTheme,
      sound,
      toggleSound,
      play,
      project,
      openProject,
      closeProject,
      shortcutsOpen,
      gravityFlipped,
      flipGravity,
      toast,
      showToast,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}
