import type { Project } from "./types";

/**
 * "Selected projects" on /work. Set `draft: true` on an entry to show it in
 * `next dev` only, never in production.
 */
export const projects: Project[] = [
  {
    id: "breast-cancer-recurrence",
    title: {
      en: "Breast-cancer recurrence prediction",
      fr: "Prédiction des récidives du cancer du sein",
    },
    period: { en: "Feb 2025", fr: "févr. 2025" },
    kind: { en: "Machine learning · R", fr: "Machine learning · R" },
    summary: {
      en: "Exploratory analysis, outlier handling (IQR, z-score) and missing-data imputation with MICE and XGBoost, then a cross-validated Random Forest.",
      fr: "Analyse exploratoire, traitement des valeurs aberrantes (IQR, z-score) et imputation des données manquantes avec MICE et XGBoost, puis une Random Forest validée par validation croisée.",
    },
    outcome: { en: "82% accuracy", fr: "82 % de précision (accuracy)" },
    stack: ["R", "RStudio", "ggplot2", "MICE", "XGBoost", "Random Forest"],
  },
  {
    id: "medical-data-visualiser",
    title: { en: "Medical data visualiser", fr: "Visualiseur de données médicales" },
    period: { en: "Jan 2025", fr: "janv. 2025" },
    kind: { en: "Data analysis · Python", fr: "Analyse de données · Python" },
    summary: {
      en: "Extraction, cleaning and transformation of medical data, then visualisations of the relationships between clinical variables.",
      fr: "Extraction, nettoyage et transformation de données médicales, puis visualisations des relations entre variables cliniques.",
    },
    stack: ["Python", "pandas", "Matplotlib", "Seaborn", "Power BI"],
  },
  {
    id: "autism-data-dashboards",
    title: { en: "Autism data dashboards", fr: "Tableaux de bord sur l’autisme" },
    period: { en: "Dec 2024", fr: "déc. 2024" },
    kind: { en: "Data visualisation", fr: "Visualisation de données" },
    summary: {
      en: "Interactive dashboards to explore and analyse a dataset on autism.",
      fr: "Tableaux de bord interactifs pour explorer et analyser un jeu de données sur l’autisme.",
    },
    stack: ["Tableau", "SQL", "Power BI"],
  },
];
