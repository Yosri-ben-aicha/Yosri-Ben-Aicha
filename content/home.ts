import type { L10n } from "./types";

/**
 * Home page copy. All lines are original; facts come from the CV (Dec 2026).
 */
export const home = {
  hero: {
    headline: {
      en: "I turn complex problems into AI agents that run in production.",
      fr: "Je transforme des problèmes complexes en agents IA qui tournent en production.",
    },
    builtAtLabel: { en: "Built at", fr: "Réalisé chez" },
    builtAt: ["BTP Consultants", "Altametris (SNCF Réseau)", "VERTIGO Research"],
    statusLabel: { en: "Status", fr: "Statut" },
    chipsLabel: { en: "Focus areas", fr: "Domaines" },
    chips: {
      en: ["RAG pipelines", "MCP servers", "Agent orchestration"],
      fr: ["Pipelines RAG", "Serveurs MCP", "Orchestration d’agents"],
    } satisfies L10n<string[]>,
    portraitAlt: {
      en: "Portrait of Yosri Ben Aicha, smiling, in an office",
      fr: "Portrait de Yosri Ben Aicha, souriant, dans un bureau",
    },
  },

  /** Source: CV, BTP Consultants — "2 agents IA métiers en production". */
  stat: {
    label: { en: "In production", fr: "En production" },
    value: "2",
    text: {
      en: "AI agents in production at BTP Consultants: a payroll & HR agent wired to the HRIS through an MCP server, and a RAG assistant employees reach from Teams.",
      fr: "agents IA en production chez BTP Consultants : un agent Paie/RH branché au SIRH via un serveur MCP, et un assistant RAG accessible aux collaborateurs depuis Teams.",
    },
  },

  aboutTeaser: {
    label: { en: "About", fr: "À propos" },
    text: {
      en: "AI engineer specialised in designing and deploying generative-AI solutions in production: AI agents and process automation. ESIEA engineering degree in Artificial Intelligence & Data Science.",
      fr: "Ingénieur IA spécialisé dans la conception et le déploiement de solutions d’IA générative en production : agents IA et automatisation des processus. Diplôme d’ingénieur ESIEA, spécialisation Intelligence Artificielle & Data Science.",
    },
    cta: { en: "More about me", fr: "En savoir plus" },
  },

  work: {
    label: { en: "Selected work", fr: "Réalisations" },
    heading: {
      en: "Agents, pipelines, and the systems they plug into.",
      fr: "Des agents, des pipelines, et les systèmes auxquels ils se branchent.",
    },
    cardTag: { en: "Work", fr: "Projet" },
    allWork: { en: "All work", fr: "Toutes les réalisations" },
  },

  philosophy: {
    label: { en: "Where enterprise AI breaks", fr: "Là où l’IA d’entreprise casse" },
    heading: {
      en: "In a company, the hard part of AI isn’t the prompt. It’s access: which data, for whom, under which rules.",
      fr: "En entreprise, le plus dur en IA n’est pas le prompt. C’est l’accès : quelles données, pour qui, selon quelles règles.",
    },
    body: {
      en: "HRIS APIs, SharePoint libraries, Outlook calendars, personal data under RGPD. An agent is only as useful as the systems it can reach safely, so that is where most of my engineering time goes.",
      fr: "API de SIRH, bibliothèques SharePoint, agendas Outlook, données personnelles soumises au RGPD. Un agent ne vaut que par les systèmes qu’il peut atteindre en sécurité ; c’est là que je passe l’essentiel de mon temps d’ingénierie.",
    },
    approachLabel: { en: "Approach", fr: "Approche" },
    principles: [
      {
        title: {
          en: "Sensitive data stays on-prem",
          fr: "Les données sensibles restent on-prem",
        },
        body: {
          en: "When code or personal data can’t leave the building, the model comes to the data. At Altametris the documentation LLM ran locally under Ollama: no code sent to a third-party API, no cloud bill.",
          fr: "Quand le code ou les données personnelles ne peuvent pas sortir, c’est le modèle qui vient aux données. Chez Altametris, le LLM de documentation tournait en local sous Ollama : aucun code envoyé à une API tierce, aucune facture cloud.",
        },
      },
      {
        title: { en: "Least-privilege tools", fr: "Des outils au moindre privilège" },
        body: {
          en: "An agent gets narrow, typed tools, never raw API access. Inputs are validated, endpoints allow-listed, sensitive fields filtered before the model reads them, and a human stays in the loop where it matters.",
          fr: "Un agent reçoit des outils étroits et typés, jamais un accès brut à l’API. Entrées validées, endpoints en liste blanche, champs sensibles filtrés avant que le modèle ne les lise, et un humain dans la boucle là où c’est nécessaire.",
        },
      },
      {
        title: { en: "Ship, then measure", fr: "Livrer, puis mesurer" },
        body: {
          en: "Small iterative releases, then traces and LLM-as-a-judge evaluations in LangSmith to see what the agent actually does with real questions.",
          fr: "Des livraisons courtes et itératives, puis du tracing et des évaluations LLM-as-a-judge dans LangSmith pour voir ce que l’agent fait vraiment face aux vraies questions.",
        },
      },
      {
        title: { en: "Provider-agnostic by default", fr: "Indépendant du fournisseur" },
        body: {
          en: "Models change every quarter. I benchmark them on cost and fit (Azure AI Foundry), route through OpenRouter or a local runtime, and keep switching a configuration change rather than a rewrite.",
          fr: "Les modèles changent chaque trimestre. Je les compare sur le coût et l’adéquation (Azure AI Foundry), je passe par OpenRouter ou un runtime local, et changer de modèle reste un changement de configuration, pas une réécriture.",
        },
      },
    ] satisfies { title: L10n; body: L10n }[],
  },

  code: {
    label: { en: "From the toolbox", fr: "Dans la boîte à outils" },
    heading: {
      en: "Hardening an MCP tool: allow-list the endpoints, validate every input, redact before the model reads.",
      fr: "Durcir un outil MCP : endpoints en liste blanche, chaque entrée validée, données masquées avant lecture par le modèle.",
    },
    disclaimer: {
      en: "Illustrative example written for this site. It shows the pattern, not client code: no real endpoints, fields or data.",
      fr: "Exemple illustratif écrit pour ce site. Il montre le principe, pas du code client : aucun endpoint, champ ou donnée réels.",
    },
    githubCta: { en: "More on GitHub", fr: "Plus sur GitHub" },
    ariaLabel: {
      en: "Code diff: an MCP tool before and after hardening, followed by its tests",
      fr: "Diff de code : un outil MCP avant et après durcissement, suivi de ses tests",
    },
  },

  cta: {
    heading: {
      en: "Got a workflow that still runs on copy-paste?",
      fr: "Un processus qui tourne encore au copier-coller ?",
    },
    button: { en: "Connect", fr: "Échangeons" },
  },
};
