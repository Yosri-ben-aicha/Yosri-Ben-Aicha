import type { L10n, PageKey } from "./types";

/**
 * Identity, links and global copy.
 * Sources: CV (Dec 2026) and V1 portfolio (LinkedIn / GitHub URLs).
 */
export const site = {
  name: "Yosri Ben Aicha",
  monogram: "YB",
  /** Override with NEXT_PUBLIC_SITE_URL when using a custom domain. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://yosri-ben-aicha.vercel.app").replace(
    /\/$/,
    "",
  ),
  role: { en: "AI Engineer", fr: "Ingénieur IA" } satisfies L10n,
  /** Prompt-line tagline: `[ Yosri Ben Aicha ]-> ai engineer · agentic ai · process automation` (CV headline) */
  tagline: {
    en: "ai engineer · agentic ai · process automation",
    fr: "ingénieur ia · ia agentique · automatisation des processus",
  } satisfies L10n,
  location: {
    en: "Paris, open to relocating anywhere in France",
    fr: "Paris et mobilité nationale",
  } satisfies L10n,
  email: "yosribenaicha1111@gmail.com",
  links: {
    github: "https://github.com/Yosri-ben-aicha",
    linkedin: "https://www.linkedin.com/in/yosri-ben-aicha-43b7a8262/",
    /** Source repo URL, shown on /colophon when set. */
    source: undefined as string | undefined,
  },
  cv: {
    fr: "/cv/yosri-ben-aicha-cv-fr.pdf",
    /** Path of the English CV; its links are hidden while unset. */
    en: undefined as string | undefined,
  },
  /** CV: "Disponible immédiatement pour un CDI ou un CDD" · "Paris et mobilité nationale". */
  availability: {
    en: "Available now · CDI or CDD · Paris or anywhere in France",
    fr: "Disponible immédiatement · CDI ou CDD · Paris et mobilité nationale",
  } satisfies L10n,
  /** Footer slogan, kept in English in both locales on purpose. */
  slogan: ["DATA IN,", "AGENTS OUT."] as const,
  year: 2026,
} as const;

export const pagePaths: Record<PageKey, string> = {
  home: "/",
  work: "/work",
  about: "/about",
  contact: "/contact",
  privacy: "/privacy",
  colophon: "/colophon",
};

/** Per-page <title> and meta description. */
export const pageMeta: Record<PageKey, { title: L10n; description: L10n }> = {
  home: {
    title: {
      en: "Yosri Ben Aicha · AI Engineer, agentic AI & automation",
      fr: "Yosri Ben Aicha · Ingénieur IA, IA agentique & automatisation",
    },
    description: {
      en: "AI engineer building AI agents, MCP servers, RAG and process automation in production. Available now for a CDI or CDD, in Paris or anywhere in France.",
      fr: "Ingénieur IA : agents IA, serveurs MCP, RAG et automatisation des processus, en production. Disponible immédiatement en CDI ou CDD, Paris et mobilité nationale.",
    },
  },
  work: {
    title: { en: "Work", fr: "Réalisations" },
    description: {
      en: "Case studies: an HR/payroll agent on an MCP server, a Teams RAG assistant, local LLM documentation at Altametris (SNCF Réseau), an LLM toxicity pipeline on Kubernetes.",
      fr: "Études de cas : agent Paie/RH sur serveur MCP, assistant RAG dans Teams, documentation par LLM local chez Altametris (SNCF Réseau), pipeline de détection de toxicité sur Kubernetes.",
    },
  },
  about: {
    title: { en: "About", fr: "À propos" },
    description: {
      en: "ESIEA engineer in AI & Data Science. Skills, languages, education and certifications.",
      fr: "Ingénieur ESIEA, spécialisation IA & Data Science. Compétences, langues, formation et certifications.",
    },
  },
  contact: {
    title: { en: "Contact", fr: "Contact" },
    description: {
      en: "Email, LinkedIn, GitHub, CV download, or a short message through the form.",
      fr: "Email, LinkedIn, GitHub, téléchargement du CV, ou un message via le formulaire.",
    },
  },
  privacy: {
    title: { en: "Privacy", fr: "Confidentialité" },
    description: {
      en: "What this site collects (very little), why, and how to ask for deletion.",
      fr: "Ce que ce site collecte (très peu), pourquoi, et comment demander la suppression.",
    },
  },
  colophon: {
    title: { en: "Colophon", fr: "Colophon" },
    description: {
      en: "How this site is built: stack, typography, design references, hosting.",
      fr: "Comment ce site est construit : stack, typographie, références de design, hébergement.",
    },
  },
};
