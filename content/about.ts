import type { L10n } from "./types";

/** Product and technology names that don’t translate. */
const sameInBoth = (items: string[]): L10n<string[]> => ({ en: items, fr: items });

/** /about — sources: CV (Dec 2026) and V1 portfolio. */
export const about = {
  label: { en: "About", fr: "À propos" } satisfies L10n,
  heading: {
    en: "I build AI that plugs into the tools a company already runs.",
    fr: "Je construis une IA qui se branche sur les outils qu’une entreprise utilise déjà.",
  } satisfies L10n,
  bio: {
    en: [
      "I’m Yosri Ben Aicha, an AI engineer specialised in designing and deploying generative-AI solutions in production: AI agents and process automation.",
      "My work sits where generative AI meets company systems: agents with tool calling and MCP servers, RAG over knowledge that the business has validated, and the automation that keeps data moving between an HRIS, Microsoft 365 and the rest. I have also run a model locally when code had to stay private, and filtered sensitive data in the tools an agent uses.",
      "I trained at ESIEA (2024–2026), engineering degree with a specialisation in Artificial Intelligence & Data Science, after IPEIN in Nabeul and a first engineering year at EPI Digital School in Sousse.",
      "I’m autonomous, rigorous and determined, with a strong team spirit. I’m available now for a CDI or CDD, in Paris or anywhere in France.",
    ],
    fr: [
      "Je suis Yosri Ben Aicha, ingénieur IA spécialisé dans la conception et le déploiement de solutions d’IA générative en production : agents IA et automatisation des processus.",
      "Mon travail se situe là où l’IA générative rencontre les systèmes de l’entreprise : des agents avec tool calling et serveurs MCP, du RAG sur des connaissances validées par les métiers, et l’automatisation qui fait circuler les données entre un SIRH, Microsoft 365 et le reste. J’ai aussi fait tourner un modèle en local quand le code devait rester confidentiel, et filtré les données sensibles dans les outils d’un agent.",
      "J’ai été formé à l’ESIEA (2024–2026), diplôme d’ingénieur avec une spécialisation en Intelligence Artificielle et Data Science, après l’IPEIN de Nabeul et une première année de cycle ingénieur à l’EPI Digital School de Sousse.",
      "Autonome, rigoureux et déterminé, je suis doté d’un fort esprit d’équipe. Je suis disponible immédiatement pour un CDI ou un CDD, à Paris et partout en France.",
    ],
  } satisfies L10n<string[]>,

  timelineLabel: { en: "Timeline", fr: "Parcours" } satisfies L10n,
  timeline: [
    {
      period: "2026",
      title: {
        en: "BTP Consultants · AI Engineer intern",
        fr: "BTP Consultants · stage Ingénieur IA",
      },
      place: "Paris",
    },
    {
      period: "2025–26",
      title: {
        en: "VERTIGO Research · AI Engineer",
        fr: "VERTIGO Research · Ingénieur IA",
      },
      place: undefined,
    },
    {
      period: "2025",
      title: {
        en: "Altametris (SNCF Réseau) · AI & DevOps intern",
        fr: "Altametris (SNCF Réseau) · stage IA & DevOps",
      },
      place: "Paris",
    },
    {
      period: "2024–26",
      title: {
        en: "ESIEA · Engineering degree, AI & Data Science",
        fr: "ESIEA · Diplôme d’ingénieur, IA & Data Science",
      },
      place: "Ivry-sur-Seine",
    },
    {
      period: "2024",
      title: {
        en: "Topnet · Engineering intern, Data Analyst",
        fr: "Topnet · stage ingénieur, Analyste de données",
      },
      place: "Monastir",
    },
    {
      period: "2023–24",
      title: {
        en: "EPI Digital School · 1st year of engineering cycle",
        fr: "EPI Digital School · 1re année du cycle ingénieur",
      },
      place: "Sousse",
    },
    {
      period: "2021–23",
      title: {
        en: "IPEIN · Preparatory classes for engineering schools",
        fr: "IPEIN · Classes préparatoires aux études d’ingénieur",
      },
      place: "Nabeul",
    },
  ] satisfies { period: string; title: L10n; place: string | undefined }[],

  skillsLabel: { en: "Skills", fr: "Compétences" } satisfies L10n,
  /** Every item below is on the CV (skills column or experience bullets). */
  skills: [
    {
      title: { en: "Generative AI & RAG", fr: "IA générative & RAG" },
      items: sameInBoth([
        "LLM",
        "RAG",
        "Qdrant",
        "OpenRouter",
        "Ollama",
        "Devstral 24B",
        "DeepSeek R1",
      ]),
    },
    {
      title: { en: "Agents & MCP", fr: "Agents & MCP" },
      items: {
        en: [
          "MCP servers",
          "Tool calling",
          "Multi-agent",
          "Human-in-the-loop",
          "A2A",
          "LangChain",
          "LangGraph",
          "LangSmith",
        ],
        fr: [
          "Serveurs MCP",
          "Tool calling",
          "Multi-agents",
          "Human-in-the-loop",
          "A2A",
          "LangChain",
          "LangGraph",
          "LangSmith",
        ],
      },
    },
    {
      title: { en: "Cloud & DevOps", fr: "Cloud & DevOps" },
      items: sameInBoth([
        "Azure Entra ID",
        "Azure DevOps",
        "Azure AI Foundry",
        "GitHub Actions",
        "CI/CD",
        "Docker",
        "Kubernetes",
        "Argo Workflows",
      ]),
    },
    {
      title: { en: "Integration & automation", fr: "Intégration & automatisation" },
      items: {
        en: [
          "REST APIs",
          "Microsoft Graph",
          "SharePoint",
          "Teams",
          "n8n",
          "Power Automate",
        ],
        fr: [
          "API REST",
          "Microsoft Graph",
          "SharePoint",
          "Teams",
          "n8n",
          "Power Automate",
        ],
      },
    },
    {
      title: { en: "Data & machine learning", fr: "Data & machine learning" },
      items: sameInBoth([
        "Python",
        "R",
        "SQL",
        "MySQL",
        "CNN",
        "pandas",
        "Tableau",
        "Matplotlib",
        "Seaborn",
        "Plotly",
        "Web scraping",
      ]),
    },
    {
      title: { en: "Security & confidentiality", fr: "Sécurité & confidentialité" },
      items: {
        en: [
          "Sensitive-data filtering",
          "Entra ID app authentication",
          "Local inference",
          "Agent evaluation & tracing",
        ],
        fr: [
          "Filtrage des données sensibles",
          "Authentification Entra ID",
          "Inférence locale",
          "Évaluation & tracing des agents",
        ],
      },
    },
  ] satisfies { title: L10n; items: L10n<string[]> }[],

  qualitiesLabel: { en: "Strengths", fr: "Qualités professionnelles" } satisfies L10n,
  qualities: {
    en: [
      "Agile / Scrum",
      "Analytical skills",
      "Attention to detail",
      "Fast learner",
      "Rigorous and committed",
    ],
    fr: [
      "Agile / Scrum",
      "Compétences analytiques",
      "Souci du détail",
      "Capacité d’apprentissage rapide",
      "Investi avec rigueur",
    ],
  } satisfies L10n<string[]>,

  languagesLabel: { en: "Languages", fr: "Langues" } satisfies L10n,
  languages: [
    { name: { en: "French", fr: "Français" }, level: "C2" },
    { name: { en: "English", fr: "Anglais" }, level: "C2" },
    { name: { en: "Spanish", fr: "Espagnol" }, level: "A2" },
  ] satisfies { name: L10n; level: string }[],

  certificationsLabel: { en: "Certifications", fr: "Certifications" } satisfies L10n,
  certifications: [
    { title: "Machine Learning with Python", issuer: "freeCodeCamp" },
    { title: "Data Analysis with Python", issuer: "freeCodeCamp" },
    { title: "Data Cleaning and Preprocessing with pandas", issuer: "365 Data Science" },
    { title: "Mathematics for Machine Learning Specialization", issuer: "Coursera" },
    { title: "Power Query and Data Modeling", issuer: "365 Data Science" },
    { title: "Convolutional Neural Network", issuer: "Coursera" },
  ],
  inProgressLabel: { en: "In progress", fr: "En cours" } satisfies L10n,
  // The block is hidden while empty.
  certificationsInProgress: [] as { title: string; issuer: string }[],
};
