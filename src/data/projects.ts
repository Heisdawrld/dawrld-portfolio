/**
 * Single source of truth for everything shown in the portfolio.
 * All links, languages and one-liners below come from the live sites,
 * the GitHub API and the repositories' READMEs.
 */

export type ProjectKind = "client" | "demo" | "repo";

export interface Project {
  slug: string;
  name: string;
  kind: ProjectKind;
  tagline: string;
  description: string;
  stack: string[];
  live?: string;
  repo?: string;
  accent: string;
  shot?: string;
}

export const OWNER = {
  name: "DAWRLD",
  handle: "DAWRLD",
  github: "https://github.com/Heisdawrld",
  instagram: "https://www.instagram.com/iam_dawrld/",
};

export const clients: Project[] = [
  {
    slug: "dwell-spaces",
    name: "Dwell Spaces Hospitality",
    kind: "client",
    tagline: "“The Art of Stay”",
    description:
      "The hospitality face of Dwell Spaces — short-stay residences in Yaba. A calm, editorial site built around the idea that a stay can be a craft.",
    stack: ["HTML", "CSS", "JavaScript"],
    live: "https://dwellspaceshospitality.com",
    repo: "https://github.com/Heisdawrld/Dwells",
    accent: "#f5b453",
    shot: "/shots/dwell-spaces.png",
  },
  {
    slug: "engrite",
    name: "Engrite Innovations",
    kind: "client",
    tagline: "“Own An Address That Pays You Back”",
    description:
      "Real-estate investment platform for Engrite Innovations Ltd. Property storytelling with a conversion-first flow and an investor-grade tone.",
    stack: ["TypeScript"],
    live: "https://engriteinnovations.com",
    repo: "https://github.com/Heisdawrld/engrite-innovations-website",
    accent: "#34d399",
    shot: "/shots/engrite.png",
  },
];

export const demos: Project[] = [
  {
    slug: "score-phantom",
    name: "score-phantom",
    kind: "demo",
    tagline: "The edge is in the numbers.",
    description:
      "A premium football prediction web app built on a multi-stage prediction engine: Poisson modelling, odds-based edge detection and a clean match-day interface.",
    stack: ["JavaScript", "Vercel"],
    live: "https://score-phantom.vercel.app",
    repo: "https://github.com/Heisdawrld/score-phantom",
    accent: "#22d3ee",
  },
  {
    slug: "neuralbet",
    name: "Neuralbet",
    kind: "demo",
    tagline: "Decode football before kickoff.",
    description:
      "A TypeScript football intelligence app that turns raw match data into readable signals before the whistle blows.",
    stack: ["TypeScript", "Vercel"],
    live: "https://neuralbet-lovat.vercel.app",
    repo: "https://github.com/Heisdawrld/Neuralbet",
    accent: "#a855f7",
  },
  {
    slug: "aion",
    name: "AION",
    kind: "demo",
    tagline: "One sharp CTO voice.",
    description:
      "An AI lead-CTO command center: approval-first autonomy, execution lanes and a team of specialist agents behind one voice. TypeScript, Next.js, deployed on Vercel.",
    stack: ["TypeScript", "Next.js", "Vercel"],
    live: "https://aion-green-sigma.vercel.app",
    repo: "https://github.com/Heisdawrld/AION",
    accent: "#f472b6",
    shot: "/shots/aion.png",
  },
  {
    slug: "ulsesa",
    name: "ULSESA-",
    kind: "demo",
    tagline: "ULSESA, online.",
    description:
      "The University of Lagos Science Education Students' Association site, with an intelligence assistant for elections, candidates and voting. TypeScript on Vercel.",
    stack: ["TypeScript", "Vercel"],
    live: "https://ulsesa-dusky.vercel.app",
    repo: "https://github.com/Heisdawrld/ULSESA-",
    accent: "#a3e635",
    shot: "/shots/ulsesa.png",
  },
];

export const repos: Project[] = [
  {
    slug: "tactico",
    name: "Tactico",
    kind: "repo",
    tagline: "The most immersive football manager game.",
    description:
      "A football manager built to feel like the touchline: FIFA-grade physics, a PWA shell and a squad of systems underneath.",
    stack: ["TypeScript", "PWA"],
    repo: "https://github.com/Heisdawrld/Tactico",
    accent: "#4ade80",
  },
  {
    slug: "war",
    name: "WAR",
    kind: "repo",
    tagline: "A what-if engine for warfare.",
    description:
      "Browser-native conflict simulation: procedural terrain, a scenario engine and a playground for asking what if.",
    stack: ["JavaScript", "WebGL"],
    repo: "https://github.com/Heisdawrld/WAR",
    accent: "#f87171",
  },
  {
    slug: "inside-life",
    name: "INSIDE-LIFE",
    kind: "repo",
    tagline: "A Nigerian social world.",
    description:
      "A social world set in Nigeria. First playable chapter: “Moving In”.",
    stack: ["TypeScript"],
    repo: "https://github.com/Heisdawrld/INSIDE-LIFE",
    accent: "#fbbf24",
  },
  {
    slug: "cinewave",
    name: "Cinewave",
    kind: "repo",
    tagline: "CINEVYNE, a premium streaming prototype.",
    description:
      "A private static prototype for a premium streaming service named CINEVYNE, backed by PostgreSQL data work.",
    stack: ["PostgreSQL", "SQL"],
    repo: "https://github.com/Heisdawrld/Cinewave",
    accent: "#818cf8",
  },
  {
    slug: "clarityforge",
    name: "ClarityForge",
    kind: "repo",
    tagline: "An AI-powered thinking partner.",
    description:
      "A Python tool that helps you sharpen ideas: an AI-powered thinking partner for structure, clarity and critique.",
    stack: ["Python"],
    repo: "https://github.com/Heisdawrld/ClarityForge",
    accent: "#2dd4bf",
  },
  {
    slug: "unilag-marketplace",
    name: "UNILAG-MARKETPLACE",
    kind: "repo",
    tagline: "Buy, sell and run errands on campus.",
    description:
      "A Next.js campus marketplace for UNILAG: student-to-student commerce plus errands in one flow.",
    stack: ["TypeScript", "Next.js"],
    repo: "https://github.com/Heisdawrld/UNILAG-MARKETPLACE",
    accent: "#60a5fa",
  },
  {
    slug: "gents-of-lagos",
    name: "Gents-Of-Lagos",
    kind: "repo",
    tagline: "Dark and gold, sharp as a blade.",
    description:
      "A premium barbershop site for Gents of Lagos: dark surfaces, gold accents and a strong editorial rhythm.",
    stack: ["CSS"],
    repo: "https://github.com/Heisdawrld/Gents-Of-Lagos",
    accent: "#eab308",
  },
  {
    slug: "ardent-developers",
    name: "ardent-developers",
    kind: "repo",
    tagline: "A home for a developer community.",
    description:
      "A community site for Ardent Developers, written in TypeScript.",
    stack: ["TypeScript"],
    repo: "https://github.com/Heisdawrld/ardent-developers",
    accent: "#fb7185",
  },
  {
    slug: "xscore",
    name: "Xscore",
    kind: "repo",
    tagline: "AI-driven analysis.",
    description:
      "An analysis tool that leans on AI to read the game: scores, patterns and edges.",
    stack: ["TypeScript"],
    repo: "https://github.com/Heisdawrld/Xscore",
    accent: "#38bdf8",
  },
  {
    slug: "desco",
    name: "Desco",
    kind: "repo",
    tagline: "A Next.js experiment.",
    description: "A TypeScript Next.js app: one of the building blocks in the lab.",
    stack: ["TypeScript"],
    repo: "https://github.com/Heisdawrld/Desco",
    accent: "#c084fc",
  },
  {
    slug: "merrivale",
    name: "Merrivale",
    kind: "repo",
    tagline: "A Next.js experiment.",
    description: "A quiet side project and a place to try ideas out.",
    stack: ["Next.js"],
    repo: "https://github.com/Heisdawrld/Merrivale",
    accent: "#94a3b8",
  },
  {
    slug: "teachme",
    name: "TeachMe",
    kind: "repo",
    tagline: "Learning, by building.",
    description: "A learning playground: small experiments that teach by doing.",
    stack: ["Next.js"],
    repo: "https://github.com/Heisdawrld/TeachMe",
    accent: "#f0abfc",
  },
  {
    slug: "xg-vantage",
    name: "XG-VANTAGE",
    kind: "repo",
    tagline: "Expected goals, up close.",
    description:
      "Shot-quality analysis and expected-goals vantage points for football data.",
    stack: ["TypeScript"],
    repo: "https://github.com/Heisdawrld/XG-VANTAGE",
    accent: "#34d399",
  },
];

export const allProjects: Project[] = [...clients, ...demos, ...repos];

export const VAULT_COUNT = 18;

export const SKILLS = [
  "TypeScript",
  "JavaScript",
  "Python",
  "SQL",
  "CSS",
  "WebGL",
] as const;

export const STATS = {
  publicRepos: 19,
  liveDemos: demos.length,
  clients: clients.length,
  vaulted: VAULT_COUNT,
};

export const LANGUAGES = [
  "All",
  "TypeScript",
  "JavaScript",
  "Python",
  "SQL",
  "CSS",
] as const;

export type LanguageFilter = (typeof LANGUAGES)[number];

export function findProject(slug: string): Project | undefined {
  return allProjects.find((p) => p.slug === slug);
}
