import type { CaseStudy, L10n } from "./types";

/**
 * Professional experience, in the same order as the CV.
 * Source of truth: CV (Dec 2026). "Context" and "Goal" lines only restate what
 * the CV bullets say.
 */
export const experience: CaseStudy[] = [
  {
    id: "btp-consultants",
    company: "BTP Consultants",
    mark: "BTP",
    role: {
      en: "AI Engineer · end-of-studies internship",
      fr: "Ingénieur IA · stage de fin d’études",
    },
    period: { en: "May – Oct 2026", fr: "mai – oct. 2026" },
    location: { en: "Paris, France", fr: "Paris, France" },
    tags: {
      en: ["AI agents", "MCP", "RAG", "HRIS", "Automation"],
      fr: ["Agents IA", "MCP", "RAG", "SIRH", "Automatisation"],
    },
    summary: {
      en: "Payroll & HR agent on a custom MCP server over the Nibelis HRIS, a Teams RAG assistant on n8n + Qdrant, and HRIS extractions industrialised on GitHub Actions.",
      fr: "Agent Paie/RH sur un serveur MCP au-dessus du SIRH Nibelis, assistant RAG dans Teams sur n8n + Qdrant, et extractions SIRH industrialisées sur GitHub Actions.",
    },
    outcome: {
      en: "2 agents in production · 100% of extractions automated",
      fr: "2 agents en production · 100 % des extractions automatisées",
    },
    context: {
      en: "Six-month end-of-studies internship in Paris, run in Scrum with iterative deliveries. Scope: payroll, HR and accounting, around the Nibelis HRIS and Microsoft 365 (Teams, SharePoint, Outlook).",
      fr: "Stage de fin d’études de six mois à Paris, mené en Scrum avec des livraisons itératives par lots. Périmètre : la paie, les RH et la comptabilité, autour du SIRH Nibelis et de Microsoft 365 (Teams, SharePoint, Outlook).",
    },
    goal: {
      en: "Give payroll and HR an AI agent connected to the HRIS without exposing sensitive data, give employees an assistant inside Teams, and automate HRIS extractions and absence updates.",
      fr: "Donner à la paie et aux RH un agent IA connecté au SIRH sans exposer les données sensibles, offrir aux collaborateurs un assistant dans Teams, et automatiser les extractions SIRH et le report des absences.",
    },
    built: {
      en: [
        "Payroll & HR agent connected to the Nibelis HRIS through an MCP server that exposes the REST API as LLM tools, with sensitive-data filtering. Built with LangChain (tool calling, multi-agent, human-in-the-loop), traced and evaluated in LangSmith (LLM-as-a-judge).",
        "RAG assistant for employees, orchestrated in n8n and available in Teams: a three-layer system prompt (shared base, HR block, retrieved context) over knowledge sheets validated by the teams, vectorised in Qdrant and refreshed automatically.",
        "Payroll, HR and accounting extractions migrated to GitHub Actions, with automatic upload to SharePoint through an Azure Entra ID application.",
        "Daily sync of Nibelis absences into every employee’s Outlook calendar via the Microsoft Graph API.",
        "Shared good practices for using and building with AI across the teams.",
      ],
      fr: [
        "Agent Paie/RH connecté au SIRH Nibelis via un serveur MCP qui expose l’API REST en outils LLM, avec filtrage des données sensibles. Construit avec LangChain (tool calling, multi-agents, human-in-the-loop), suivi et évalué dans LangSmith (tracing, LLM-as-a-judge).",
        "Assistant RAG pour les collaborateurs, orchestré sur n8n et accessible depuis Teams : prompt système à trois niveaux (socle commun, bloc métier RH, contexte RAG), fiches validées par les équipes, vectorisées dans Qdrant et alimentées automatiquement.",
        "Extractions Paie, RH et Comptabilité migrées vers GitHub Actions, avec dépôt automatique sur SharePoint via une application Azure Entra ID.",
        "Synchronisation quotidienne des absences Nibelis vers les agendas Outlook de tous les collaborateurs via l’API Microsoft Graph.",
        "Diffusion des bonnes pratiques d’usage et de développement autour de l’IA.",
      ],
    },
    stack: [
      "Python",
      "LangChain",
      "LangGraph",
      "LangSmith",
      "MCP",
      "n8n",
      "Qdrant",
      "OpenRouter",
      "Microsoft Graph",
      "Azure Entra ID",
      "GitHub Actions",
      "Teams",
      "SharePoint",
    ],
    result: {
      en: [
        "2 business AI agents in production",
        "100% of HRIS extractions automated",
        "Delivered in iterative Scrum increments",
      ],
      fr: [
        "2 agents IA métiers en production",
        "100 % des extractions SIRH automatisées",
        "Livraisons itératives par lots, en Scrum",
      ],
    },
    constraints: {
      en: "Payroll and HR records are personal data under RGPD. The MCP server filters sensitive data before it reaches the model, and the agent keeps a human in the loop.",
      fr: "Les données de paie et RH sont des données personnelles au sens du RGPD. Le serveur MCP filtre les données sensibles avant qu’elles n’atteignent le modèle, et l’agent garde un humain dans la boucle (human-in-the-loop).",
    },
  },
  {
    id: "altametris",
    company: "Altametris (SNCF Réseau)",
    mark: "ALT",
    role: {
      en: "AI & DevOps Engineer · internship",
      fr: "Ingénieur IA & DevOps · stage",
    },
    period: { en: "May – Aug 2025", fr: "mai – août 2025" },
    location: { en: "Paris, France", fr: "Paris, France" },
    tags: {
      en: ["Local LLM", "DevOps", "Documentation"],
      fr: ["LLM local", "DevOps", "Documentation"],
    },
    summary: {
      en: "Technical documentation generated from source code by Devstral 24B running locally on Ollama, automated end-to-end in Azure DevOps.",
      fr: "Documentation technique générée à partir du code source par Devstral 24B en local sous Ollama, automatisée de bout en bout dans Azure DevOps.",
    },
    outcome: {
      en: "−95% writing time · zero cloud cost",
      fr: "−95 % de temps de rédaction · zéro coût cloud",
    },
    context: {
      en: "Four-month internship at Altametris, a subsidiary of SNCF Réseau, as an AI & DevOps engineer.",
      fr: "Stage de quatre mois chez Altametris, filiale de SNCF Réseau, en tant qu’ingénieur IA & DevOps.",
    },
    goal: {
      en: "Generate technical documentation automatically from source code, while keeping that code confidential and avoiding cloud costs.",
      fr: "Générer automatiquement la documentation technique à partir du code source, en gardant ce code confidentiel et sans coût cloud.",
    },
    built: {
      en: [
        "Benchmarked several LLMs on Azure AI Foundry for performance, cost and fit with internal needs.",
        "Deployed Devstral 24B to generate technical documentation directly from source code.",
        "Flask API connected to Devstral running locally under Ollama: code stays private, no cloud inference cost.",
        "End-to-end automation in Azure DevOps: CI/CD pipelines, artifact management, and adaptive result cards through Power Automate.",
        "Automated analysis, generation and optimisation of developers’ documentation, for better traceability and productivity.",
      ],
      fr: [
        "Comparaison et tests de plusieurs LLM sur Azure AI Foundry : performances, coûts et adéquation aux besoins internes.",
        "Déploiement de Devstral 24B pour générer la documentation technique directement à partir du code source.",
        "API Flask connectée à Devstral exécuté en local sous Ollama : code confidentiel, aucun coût d’inférence cloud.",
        "Automatisation complète dans Azure DevOps : pipelines CI/CD, gestion des artefacts et cartes adaptatives de résultats via Power Automate.",
        "Automatisation de l’analyse, de la génération et de l’optimisation de la documentation des développeurs, pour une traçabilité et une productivité accrues.",
      ],
    },
    stack: [
      "Python",
      "Flask",
      "Ollama",
      "Devstral 24B",
      "Azure AI Foundry",
      "Azure DevOps",
      "Power Automate",
    ],
    result: {
      en: [
        "95% less time spent writing documentation",
        "Zero cloud cost",
        "Clearly better traceability and technical performance",
      ],
      fr: [
        "95 % de temps de rédaction documentaire en moins",
        "Zéro coût cloud",
        "Traçabilité et performance technique nettement améliorées",
      ],
    },
    constraints: {
      en: "Source code is confidential. The model runs locally under Ollama, so the code stays private.",
      fr: "Le code source est confidentiel. Le modèle tourne en local sous Ollama : le code reste privé.",
    },
  },
  {
    id: "vertigo-research",
    company: "VERTIGO Research",
    mark: "VR",
    role: { en: "AI Engineer", fr: "Ingénieur IA" },
    period: { en: "Oct 2025 – Jan 2026", fr: "oct. 2025 – janv. 2026" },
    tags: {
      en: ["NLP", "LLM", "Kubernetes", "MLOps"],
      fr: ["NLP", "LLM", "Kubernetes", "MLOps"],
    },
    summary: {
      en: "NLP pipeline that classifies the toxicity of film reviews with DeepSeek R1, deployed on Kubernetes and orchestrated with Argo Workflows.",
      fr: "Pipeline NLP qui classe la toxicité d’avis de films avec DeepSeek R1, déployé sur Kubernetes et orchestré avec Argo Workflows.",
    },
    context: {
      en: "AI engineering role on an NLP project: detecting toxicity in film reviews.",
      fr: "Poste d’ingénieur IA sur un projet NLP : la détection de toxicité dans des avis de films.",
    },
    goal: {
      en: "Classify film reviews by toxicity with an LLM, inside a deployed and orchestrated ML pipeline.",
      fr: "Classer des avis de films selon leur toxicité avec un LLM, dans un pipeline ML déployé et orchestré.",
    },
    built: {
      en: [
        "NLP pipeline for toxicity detection, with reviews collected by web scraping.",
        "Classification approach built on the DeepSeek R1 model.",
        "Deployment on Kubernetes, with Argo Workflows chaining the pipeline steps.",
      ],
      fr: [
        "Pipeline NLP de détection de toxicité, avec collecte des avis par web scraping.",
        "Approche de classification fondée sur le modèle DeepSeek R1.",
        "Déploiement sur Kubernetes, avec Argo Workflows pour enchaîner les étapes du pipeline.",
      ],
    },
    stack: [
      "Python",
      "Web scraping",
      "NLP",
      "DeepSeek R1",
      "Docker",
      "Kubernetes",
      "Argo Workflows",
    ],
    result: {
      en: ["An LLM-based system that analyses the toxicity of film reviews"],
      fr: ["Un système LLM qui analyse la toxicité des avis de films"],
    },
  },
  {
    id: "topnet",
    company: "Topnet",
    mark: "TN",
    role: {
      en: "Engineering intern · Data Analyst",
      fr: "Stage ingénieur · Analyste de données",
    },
    period: { en: "Jun – Aug 2024", fr: "juin – août 2024" },
    location: { en: "Monastir, Tunisia", fr: "Monastir, Tunisie" },
    tags: {
      en: ["Data analysis", "Visualisation"],
      fr: ["Analyse de données", "Visualisation"],
    },
    summary: {
      en: "Explored, processed and modelled data alongside a data-science team, with Python, SQL and Tableau.",
      fr: "Exploration, traitement et modélisation de données avec une équipe de data science, en Python, SQL et Tableau.",
    },
    context: {
      en: "Three-month engineering internship, working with a data-science team.",
      fr: "Stage ingénieur de trois mois, en collaboration avec une équipe de data science.",
    },
    built: {
      en: ["Data exploration, processing and modelling with the data-science team."],
      fr: [
        "Exploration, traitement et modélisation de données avec l’équipe de data science.",
      ],
    },
    stack: ["Python", "SQL", "Tableau", "Matplotlib", "Seaborn", "Plotly"],
  },
];

export const workPage = {
  label: { en: "Work", fr: "Réalisations" } satisfies L10n,
  heading: {
    en: "Each entry: the context, the goal, what I built, and what changed.",
    fr: "Pour chaque entrée : le contexte, l’objectif, ce que j’ai construit, et ce qui a changé.",
  } satisfies L10n,
  experienceLabel: { en: "Experience", fr: "Expérience" } satisfies L10n,
  projectsLabel: { en: "Selected projects", fr: "Projets choisis" } satisfies L10n,
  projectsHeading: {
    en: "Side projects and data-science work.",
    fr: "Projets personnels et travaux de data science.",
  } satisfies L10n,
  jumpTo: { en: "Jump to", fr: "Aller à" } satisfies L10n,
};
