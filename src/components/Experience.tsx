"use client";

import Section from "./Section";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import TechText from "./TechText";
import { Separator } from "@/components/ui/separator";
import { Briefcase, MapPin } from "lucide-react";

const experiences = [
  {
    period: "05/2026 - 10/2026",
    title: "Stage Ingénieur IA de fin d'études",
    company: "BTP Consultants",
    location: "Paris, France",
    country: "FR",
    description:
      "Conception et mise en production d'agents IA pour la Paie, les RH et les collaborateurs, et automatisation des processus autour du SIRH Nibelis. Méthodologie Scrum, livraisons itératives par lots.",
    achievements: [
      "Agent IA Paie/RH connecté au SIRH Nibelis via un serveur MCP exposant l'API REST en outils LLM, avec filtrage des données sensibles, sur LangChain (tool calling, multi-agents, human-in-the-loop), suivi et évalué avec LangSmith (tracing, LLM-as-a-judge)",
      "Agent IA RAG pour les collaborateurs, orchestré sur n8n et accessible depuis Teams : prompt système à 3 niveaux, fiches validées par les équipes, vectorisées dans Qdrant et alimentées automatiquement",
      "Automatisation et industrialisation des extractions SIRH pour la Paie, les RH et la Comptabilité : migration vers GitHub Actions et dépôt automatique sur SharePoint via une application Azure Entra ID",
      "Synchronisation quotidienne des absences Nibelis vers les agendas Outlook de tous les collaborateurs via l'API Microsoft Graph",
      "Diffusion des bonnes pratiques d'usage et de développement autour de l'IA",
      "Résultats : 100 % des extractions automatisées et 2 agents IA métiers en production",
    ],
    technologies: [
      "Python",
      "LangChain",
      "LangGraph",
      "LangSmith",
      "MCP",
      "n8n",
      "Qdrant",
      "LLM",
      "OpenRouter",
      "Microsoft Graph",
      "Azure Entra ID",
      "GitHub Actions",
    ],
    gradient: "from-primary/10 to-cyan-500/10",
    borderColor: "border-primary/30",
    countryColor: "bg-primary/20 text-primary border-primary/30",
  },
  {
    period: "05/2025 - 08/2025",
    title: "Stage Ingénieur IA et DevOps",
    company: "Altametris (filiale de SNCF Réseau)",
    location: "Paris, France",
    country: "FR",
    description:
      "Déploiement du LLM Devstral-24B pour automatiser la génération de documentation technique à partir du code source. Développement d'une API Flask connectée au modèle, exécuté localement sous Ollama, garantissant la confidentialité du code et l'absence de coûts cloud.",
    achievements: [
      "Comparaison et tests de plusieurs modèles LLM sur Azure AI Foundry afin d'évaluer leurs performances, leurs coûts et leur adéquation avec les besoins internes",
      "Automatisation complète du processus dans Azure DevOps : pipelines CI/CD, gestion des artefacts et cartes adaptatives de résultats via Power Automate",
      "Automatisation, analyse, génération et optimisation de la documentation des travaux des développeurs",
      "Résultats : réduction de 95 % du temps de rédaction documentaire, zéro coût cloud et amélioration notable de la traçabilité et de la performance technique",
    ],
    technologies: [
      "Python",
      "Flask",
      "Ollama",
      "Azure DevOps",
      "Azure AI Foundry",
      "Power Automate",
    ],
    gradient: "from-primary/10 to-cyan-500/10",
    borderColor: "border-primary/30",
    countryColor: "bg-primary/20 text-primary border-primary/30",
  },
  {
    period: "10/2025 - 01/2026",
    title: "Ingénieur IA",
    company: "VERTIGO Research",
    location: null,
    country: null,
    description:
      "Conception d'un pipeline NLP pour la détection de toxicité dans des avis de films.",
    achievements: [
      "Implémentation d'une approche basée sur le modèle DeepSeek R1 pour classifier les avis",
      "Déploiement sur Kubernetes et orchestration avec Argo Workflows pour enchaîner les étapes du pipeline ML",
      "Résultats : système LLM pour analyser la toxicité des avis de films",
    ],
    technologies: [
      "Python",
      "Web Scraping",
      "NLP",
      "DeepSeek R1",
      "Docker",
      "Kubernetes",
      "Argo Workflows",
    ],
    gradient: "from-primary/10 to-cyan-500/10",
    borderColor: "border-primary/30",
    countryColor: "",
  },
  {
    period: "06/2024 - 08/2024",
    title: "Stage Ingénieur - Analyste de Données",
    company: "Topnet",
    location: "Monastir, Tunisie",
    country: "TN",
    description:
      "Analyse de données en collaborant avec une équipe de data science pour explorer, traiter et modéliser des données.",
    achievements: [],
    technologies: [
      "Python",
      "Tableau",
      "SQL",
      "Matplotlib",
      "Seaborn",
      "Plotly",
    ],
    gradient: "from-secondary/30",
    borderColor: "border-primary/20",
    countryColor: "bg-cyan-500/20 text-cyan-500 border-cyan-500/30",
  },
];

export default function Experience() {
  return (
    <Section
      id="experience"
      subtitle="Expérience"
      title="Parcours Professionnel"
    >
      <div className="max-w-6xl mx-auto">
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card
              key={index}
              className={`p-6 md:p-8 bg-gradient-to-br ${exp.gradient} ${exp.borderColor} hover:border-primary/50 transition-all hover:scale-[1.01]`}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                <div className="flex-1">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                    <span>{exp.period}</span>
                  </div>
                  <h4 className="text-xl md:text-2xl font-bold mb-2">{exp.title}</h4>
                  <div className="flex flex-wrap items-center gap-2 text-primary mb-4">
                    <Briefcase className="w-4 h-4" />
                    <span className="font-semibold">{exp.company}</span>
                    {exp.location && (
                      <>
                        <Separator orientation="vertical" className="h-4" />
                        <MapPin className="w-4 h-4" />
                        <span>{exp.location}</span>
                      </>
                    )}
                  </div>
                </div>
                {exp.country && (
                  <Badge className={`${exp.countryColor} w-fit mt-4 md:mt-0`}>
                    {exp.country}
                  </Badge>
                )}
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed"><TechText>{exp.description}</TechText></p>

              {exp.achievements.length > 0 && (
                <div className="mb-6">
                  <h5 className="flex items-center gap-2 font-semibold mb-4">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                    Réalisations Clés
                  </h5>
                  <ul className="space-y-3 ml-4">
                    {exp.achievements.map((achievement, achIndex) => (
                      <li key={achIndex} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                        <span className="text-muted-foreground"><TechText>{achievement}</TechText></span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h5 className="text-base font-semibold mb-3">Technologies & Outils</h5>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, techIndex) => (
                    <Badge key={techIndex} className="tech-badge">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}

