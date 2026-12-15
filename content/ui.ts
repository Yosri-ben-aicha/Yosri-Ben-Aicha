import type { L10n, PageKey } from "./types";

/** Interface strings: navigation, labels, form states. */
export const ui = {
  skipLink: { en: "Skip to content", fr: "Aller au contenu" },
  nav: {
    home: { en: "Home", fr: "Accueil" },
    work: { en: "Work", fr: "Réalisations" },
    about: { en: "About", fr: "À propos" },
    contact: { en: "Contact", fr: "Contact" },
    privacy: { en: "Privacy", fr: "Confidentialité" },
    colophon: { en: "Colophon", fr: "Colophon" },
  } satisfies Record<PageKey, L10n>,
  primaryNavLabel: { en: "Main", fr: "Principale" },
  footerNavLabel: { en: "Footer", fr: "Pied de page" },
  headerCta: { en: "Get in touch", fr: "Me contacter" },
  themeToggle: { en: "Dark mode", fr: "Mode sombre" },
  menu: { en: "Menu", fr: "Menu" },
  close: { en: "Close", fr: "Fermer" },
  homeLink: { en: "YB, Yosri Ben Aicha, home", fr: "YB, Yosri Ben Aicha, accueil" },
  switchLocale: {
    en: { label: "FR", aria: "FR, lire ce site en français" },
    fr: { label: "EN", aria: "EN, read this site in English" },
  },
  scroll: { en: "Scroll", fr: "Défiler" },
  draft: { en: "Draft · hidden in production", fr: "Brouillon · masqué en production" },
  caseStudy: {
    context: { en: "Context", fr: "Contexte" },
    goal: { en: "Goal", fr: "Objectif" },
    built: { en: "What I built", fr: "Ce que j’ai construit" },
    stack: { en: "Stack", fr: "Stack" },
    result: { en: "Result", fr: "Résultat" },
    constraints: {
      en: "Constraints · RGPD & on-prem",
      fr: "Contraintes · RGPD & on-prem",
    },
  },
  notFound: {
    title: { en: "Page not found", fr: "Page introuvable" },
    body: {
      en: "This route doesn’t exist. The prompt is still waiting.",
      fr: "Cette page n’existe pas. Le prompt attend toujours.",
    },
    back: { en: "Back home", fr: "Retour à l’accueil" },
  },
};
