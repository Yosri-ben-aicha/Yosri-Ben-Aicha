// Mapping des compétences avec leur contexte d'utilisation spécifique
export const skillContext: Record<string, {
  context: string;
  projectType: string;
  definition?: string;
  usage?: string[];
}> = {
  "LLM": {
    context: "Au cœur de mes stages chez BTP Consultants (agents IA Paie/RH et RAG) et Altametris (génération de documentation).",
    projectType: "Stage",
    definition: "Un LLM (grand modèle de langage) est un modèle d'IA capable de comprendre et de générer du texte.",
    usage: [
      "2 agents IA métiers en production chez BTP Consultants",
      "Génération de documentation technique chez Altametris",
      "Analyse de toxicité d'avis de films chez VERTIGO Research",
    ]
  },
  "RAG": {
    context: "Agent IA RAG pour les collaborateurs de BTP Consultants, accessible depuis Teams.",
    projectType: "Stage",
    definition: "Le RAG (Retrieval-Augmented Generation) complète la réponse d'un LLM avec des documents retrouvés dans une base de connaissances.",
    usage: [
      "Fiches validées par les équipes et vectorisées dans Qdrant",
      "Prompt système à 3 niveaux : socle commun, bloc métier RH, contexte RAG",
      "Alimentation automatique de la base",
    ]
  },
  "Serveurs MCP": {
    context: "Serveur MCP connectant l'agent IA Paie/RH au SIRH Nibelis chez BTP Consultants.",
    projectType: "Stage",
    definition: "Le MCP (Model Context Protocol) est un protocole ouvert qui connecte un LLM à des outils et à des données externes.",
    usage: [
      "Exposition de l'API REST Nibelis en outils LLM",
      "Filtrage des données sensibles",
    ]
  },
  "Tool calling": {
    context: "Utilisé dans l'agent IA Paie/RH développé avec LangChain chez BTP Consultants.",
    projectType: "Stage",
    definition: "Le tool calling permet à un LLM d'appeler des fonctions ou des API pour agir ou chercher une information.",
    usage: [
      "Appel des outils du SIRH Nibelis via le serveur MCP",
    ]
  },
  "Human-in-the-loop": {
    context: "Intégré à l'agent IA Paie/RH de BTP Consultants.",
    projectType: "Stage",
    definition: "Le human-in-the-loop garde une intervention humaine dans le fonctionnement d'un système d'IA.",
    usage: [
      "Agent Paie/RH développé avec LangChain",
    ]
  },
  "A2A": {
    context: "Fait partie de mes compétences en IA générative.",
    projectType: "Compétence",
    definition: "A2A (Agent2Agent) est un protocole ouvert qui permet à des agents IA de communiquer entre eux.",
    usage: []
  },
  "LangChain": {
    context: "Framework de l'agent IA Paie/RH chez BTP Consultants.",
    projectType: "Stage",
    definition: "LangChain est un framework pour construire des applications et des agents basés sur des LLM.",
    usage: [
      "Tool calling, multi-agents et human-in-the-loop",
    ]
  },
  "LangGraph": {
    context: "Utilisé lors de mon stage chez BTP Consultants.",
    projectType: "Stage",
    definition: "LangGraph est un framework pour orchestrer des agents IA sous forme de graphes d'étapes.",
    usage: [
      "Développement d'agents IA",
    ]
  },
  "LangSmith": {
    context: "Suivi et évaluation de l'agent IA Paie/RH chez BTP Consultants.",
    projectType: "Stage",
    definition: "LangSmith est une plateforme de suivi et d'évaluation d'applications basées sur des LLM.",
    usage: [
      "Tracing des exécutions de l'agent",
      "Évaluation LLM-as-a-judge",
    ]
  },
  "Azure Entra ID": {
    context: "Application Azure Entra ID utilisée pour déposer les extractions SIRH sur SharePoint chez BTP Consultants.",
    projectType: "Stage",
    definition: "Microsoft Entra ID est le service de gestion des identités et des accès de Microsoft.",
    usage: [
      "Dépôt automatique des extractions sur SharePoint",
    ]
  },
  "Azure DevOps": {
    context: "Automatisation complète de la génération de documentation chez Altametris.",
    projectType: "Stage",
    definition: "Azure DevOps est la plateforme Microsoft de gestion du code, des pipelines et des livraisons.",
    usage: [
      "Pipelines CI/CD",
      "Gestion des artefacts",
    ]
  },
  "Azure AI Foundry": {
    context: "Comparaison et tests de plusieurs modèles LLM chez Altametris.",
    projectType: "Stage",
    definition: "Azure AI Foundry est une plateforme Microsoft pour développer, évaluer et déployer des applications d'IA.",
    usage: [
      "Évaluation des performances et des coûts",
      "Adéquation avec les besoins internes de l'entreprise",
    ]
  },
  "GitHub Actions": {
    context: "Industrialisation des extractions SIRH chez BTP Consultants.",
    projectType: "Stage",
    definition: "GitHub Actions permet d'automatiser des tâches et des déploiements depuis un dépôt GitHub.",
    usage: [
      "Extractions pour la Paie, les RH et la Comptabilité",
      "100 % des extractions automatisées",
    ]
  },
  "CI/CD": {
    context: "Pipelines mis en place dans Azure DevOps chez Altametris.",
    projectType: "Stage",
    definition: "Le CI/CD automatise les tests, l'intégration et la livraison du code.",
    usage: [
      "Automatisation complète de la génération de documentation",
    ]
  },
  "Docker": {
    context: "Utilisé pour le pipeline NLP de VERTIGO Research.",
    projectType: "Expérience",
    definition: "Docker permet d'empaqueter une application et ses dépendances dans un conteneur.",
    usage: [
      "Pipeline de détection de toxicité",
    ]
  },
  "Kubernetes": {
    context: "Déploiement du pipeline NLP chez VERTIGO Research.",
    projectType: "Expérience",
    definition: "Kubernetes est une plateforme d'orchestration de conteneurs.",
    usage: [
      "Déploiement du pipeline de détection de toxicité",
    ]
  },
  "Argo Workflows": {
    context: "Orchestration du pipeline ML chez VERTIGO Research.",
    projectType: "Expérience",
    definition: "Argo Workflows est un moteur de workflows pour Kubernetes.",
    usage: [
      "Enchaînement des étapes du pipeline ML",
    ]
  },
  "API REST": {
    context: "API du SIRH Nibelis chez BTP Consultants et API connectée à un LLM chez Altametris.",
    projectType: "Stage",
    definition: "Une API REST permet à des applications d'échanger des données via le protocole HTTP.",
    usage: [
      "Exposition de l'API Nibelis en outils LLM",
      "API connectée à Devstral-24B",
    ]
  },
  "Microsoft Graph": {
    context: "Synchronisation des absences vers Outlook chez BTP Consultants.",
    projectType: "Stage",
    definition: "Microsoft Graph est l'API qui donne accès aux données et services de Microsoft 365.",
    usage: [
      "Synchronisation quotidienne des absences Nibelis vers les agendas Outlook de tous les collaborateurs",
    ]
  },
  "SharePoint": {
    context: "Dépôt automatique des extractions SIRH chez BTP Consultants.",
    projectType: "Stage",
    definition: "SharePoint est la plateforme Microsoft de partage et de gestion de documents.",
    usage: [
      "Dépôt automatique via une application Azure Entra ID",
    ]
  },
  "Teams": {
    context: "Point d'accès de l'agent IA RAG pour les collaborateurs de BTP Consultants.",
    projectType: "Stage",
    definition: "Microsoft Teams est la plateforme de collaboration et de messagerie de Microsoft.",
    usage: [
      "Agent IA RAG accessible depuis Teams",
    ]
  },
  "n8n": {
    context: "Orchestration de l'agent IA RAG chez BTP Consultants.",
    projectType: "Stage",
    definition: "n8n est un outil d'automatisation de workflows qui connecte applications, API et modèles d'IA.",
    usage: [
      "Orchestration de l'agent RAG accessible depuis Teams",
    ]
  },
  "Power Automate": {
    context: "Génération de cartes adaptatives de résultats chez Altametris.",
    projectType: "Stage",
    definition: "Power Automate est un service Microsoft d'automatisation de workflows entre applications.",
    usage: [
      "Cartes adaptatives de résultats, en lien avec Azure DevOps",
    ]
  },
  "Python": {
    context: "Langage utilisé dans toutes mes expériences : BTP Consultants, Altametris, VERTIGO Research et Topnet.",
    projectType: "Stage & Projet",
    definition: "Python est un langage de programmation polyvalent, très utilisé en IA, en data science et en automatisation.",
    usage: [
      "Agents IA et automatisation (BTP Consultants)",
      "API et génération de documentation (Altametris)",
      "Pipeline NLP (VERTIGO Research)",
      "Analyse de données (Topnet)",
    ]
  },
  "R": {
    context: "Utilisé dans mon projet de prédiction des récidives du cancer du sein.",
    projectType: "Projet",
    definition: "R est un langage spécialisé dans l'analyse statistique et la visualisation de données.",
    usage: [
      "Analyse exploratoire de données médicales",
      "Modélisation prédictive",
    ]
  },
  "SQL": {
    context: "Utilisé pendant mon stage chez Topnet et dans mon projet de visualisation de données sur l'autisme.",
    projectType: "Stage & Projet",
    definition: "SQL est le langage standard pour interroger des bases de données relationnelles.",
    usage: [
      "Exploration et traitement de données",
    ]
  },
  "MySQL": {
    context: "Fait partie de mes compétences en bases de données.",
    projectType: "Compétence",
    definition: "MySQL est un système de gestion de bases de données relationnelles.",
    usage: []
  },
  "Qdrant": {
    context: "Base vectorielle de l'agent IA RAG chez BTP Consultants.",
    projectType: "Stage",
    definition: "Qdrant est une base de données vectorielle, conçue pour la recherche par similarité.",
    usage: [
      "Vectorisation des fiches validées par les équipes",
    ]
  },
  "CNN": {
    context: "Certification Convolutional Neural Network (Coursera).",
    projectType: "Certification",
    definition: "Un CNN (réseau de neurones convolutif) est un modèle de deep learning très utilisé pour l'analyse d'images.",
    usage: []
  },
  "Tableau": {
    context: "Utilisé chez Topnet et dans mon projet de visualisation de données sur l'autisme.",
    projectType: "Stage & Projet",
    definition: "Tableau est un outil de visualisation qui permet de créer des tableaux de bord interactifs.",
    usage: [
      "Analyse de données chez Topnet",
      "Tableaux de bord sur l'autisme",
    ]
  },
  "Ollama": {
    context: "Exécution locale du LLM Devstral-24B chez Altametris.",
    projectType: "Stage",
    definition: "Ollama permet d'exécuter des LLM en local, sans passer par le cloud.",
    usage: [
      "Confidentialité du code",
      "Absence de coûts cloud",
    ]
  },
  "Devstral-24B": {
    context: "Déployé chez Altametris pour générer la documentation technique à partir du code source.",
    projectType: "Stage",
    definition: "Devstral est un LLM de Mistral AI spécialisé dans le code.",
    usage: [
      "95 % de temps de rédaction documentaire en moins",
      "Exécution locale sous Ollama",
    ]
  },
  "DeepSeek R1": {
    context: "Classification des avis de films chez VERTIGO Research.",
    projectType: "Expérience",
    definition: "DeepSeek R1 est un LLM orienté raisonnement.",
    usage: [
      "Détection de toxicité dans des avis de films",
    ]
  },
  "OpenRouter": {
    context: "Utilisé lors de mon stage chez BTP Consultants.",
    projectType: "Stage",
    definition: "OpenRouter donne accès à de nombreux LLM à travers une seule API.",
    usage: [
      "Accès aux modèles LLM",
    ]
  },
  "Flask": {
    context: "API connectée à un LLM exécuté localement chez Altametris.",
    projectType: "Stage",
    definition: "Flask est un framework web Python léger, adapté à la création d'API.",
    usage: [
      "API connectée à Devstral-24B sous Ollama",
    ]
  },
  "Web Scraping": {
    context: "Utilisé pour le projet de détection de toxicité chez VERTIGO Research.",
    projectType: "Expérience",
    definition: "Le web scraping consiste à extraire automatiquement des données de pages web.",
    usage: [
      "Projet d'analyse d'avis de films",
    ]
  },
  "Matplotlib": {
    context: "Utilisé chez Topnet et dans mon projet de visualisation de données médicales.",
    projectType: "Stage & Projet",
    definition: "Matplotlib est une bibliothèque Python de création de graphiques.",
    usage: [
      "Visualisation de données",
    ]
  },
  "Seaborn": {
    context: "Utilisé chez Topnet et dans mon projet de visualisation de données médicales.",
    projectType: "Stage & Projet",
    definition: "Seaborn est une bibliothèque Python de visualisation statistique.",
    usage: [
      "Visualisation de données",
    ]
  },
  "Plotly": {
    context: "Utilisé lors de mon stage chez Topnet.",
    projectType: "Stage",
    definition: "Plotly est une bibliothèque de graphiques interactifs.",
    usage: [
      "Visualisation de données",
    ]
  },
};

// Fonction helper pour obtenir le contexte d'une compétence
export function getSkillContext(skillName: string) {
  return skillContext[skillName] || {
    context: "Compétence clé dans mon stack technologique",
    projectType: "Compétence",
    definition: "Technologie importante dans mon parcours professionnel et académique.",
    usage: ["Utilisée dans divers projets"]
  };
}

