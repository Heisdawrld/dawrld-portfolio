export type ThemeId = "void" | "acid" | "ember";

export interface Palette {
  id: ThemeId;
  label: string;
  hint: string;
  bg: string;
  fg: string;
  accent: string;
  accent2: string;
  accent3: string;
  stars: string;
}

export const PALETTES: Record<ThemeId, Palette> = {
  void: {
    id: "void",
    label: "VOID",
    hint: "violet / cyan",
    bg: "#050208",
    fg: "#f3eeff",
    accent: "#a855f7",
    accent2: "#22d3ee",
    accent3: "#f472b6",
    stars: "#cbd5ff",
  },
  acid: {
    id: "acid",
    label: "ACID",
    hint: "lime / fuchsia",
    bg: "#030805",
    fg: "#effff1",
    accent: "#a3e635",
    accent2: "#f0abfc",
    accent3: "#34d399",
    stars: "#eaffd6",
  },
  ember: {
    id: "ember",
    label: "EMBER",
    hint: "orange / rose",
    bg: "#0a0403",
    fg: "#fff4ec",
    accent: "#fb923c",
    accent2: "#f43f5e",
    accent3: "#facc15",
    stars: "#ffe4d1",
  },
};

export const THEME_ORDER: ThemeId[] = ["void", "acid", "ember"];
