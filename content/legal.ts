import type { L10n } from "./types";

type Block = { heading: L10n; body: L10n<string[]> };

/**
 * /privacy — plain-language notice for a site with no cookies and no analytics.
 * Update it if you add analytics, embeds or another form provider.
 */
export const privacy = {
  label: { en: "Privacy", fr: "Confidentialité" } satisfies L10n,
  heading: {
    en: "This site collects almost nothing. Here is exactly what, and why.",
    fr: "Ce site ne collecte presque rien. Voici exactement quoi, et pourquoi.",
  } satisfies L10n,
  updated: {
    en: "Last updated 22 November 2026",
    fr: "Mis à jour le 22 novembre 2026",
  } satisfies L10n,
  blocks: [
    {
      heading: { en: "No cookies, no tracking", fr: "Ni cookies, ni pistage" },
      body: {
        en: [
          "There are no cookies, no analytics, no advertising pixels and no third-party embeds. Fonts are self-hosted, so loading a page does not contact Google or any other font service.",
          'If you use the light/dark switch, your choice (the word "light" or "dark") is saved in your browser’s local storage so the next page opens in the same mode. It never leaves your device, and clearing your browser data removes it.',
        ],
        fr: [
          "Aucun cookie, aucune mesure d’audience, aucun pixel publicitaire et aucun contenu tiers intégré. Les polices sont auto-hébergées : charger une page ne contacte ni Google ni aucun autre service de polices.",
          "Si vous utilisez le bouton clair/sombre, votre choix (le mot « light » ou « dark ») est enregistré dans le stockage local de votre navigateur pour que la page suivante s’ouvre dans le même mode. Il ne quitte jamais votre appareil ; effacer les données du navigateur le supprime.",
        ],
      },
    },
    {
      heading: { en: "Contact form", fr: "Formulaire de contact" },
      body: {
        en: [
          "When you use the form, your name, email address and message are sent to me by email through Resend, an email delivery provider. They are used only to reply to you and are never shared, sold or added to a mailing list.",
          "To limit spam, your IP address is held briefly in server memory to count recent submissions. It is not written to any database.",
          "If you prefer, email me directly instead; the form is optional.",
        ],
        fr: [
          "Lorsque vous utilisez le formulaire, votre nom, votre adresse email et votre message me sont transmis par email via Resend, un service d’envoi d’emails. Ils servent uniquement à vous répondre et ne sont jamais partagés, vendus ni ajoutés à une liste de diffusion.",
          "Pour limiter le spam, votre adresse IP est conservée brièvement en mémoire sur le serveur afin de compter les envois récents. Elle n’est enregistrée dans aucune base de données.",
          "Si vous préférez, écrivez-moi directement par email ; le formulaire est facultatif.",
        ],
      },
    },
    {
      heading: { en: "Hosting", fr: "Hébergement" },
      body: {
        en: [
          "The site is hosted by Vercel. Like any web host, Vercel processes technical request data (such as IP address and user agent) to serve pages and protect the service, under its own privacy policy.",
        ],
        fr: [
          "Le site est hébergé par Vercel. Comme tout hébergeur, Vercel traite des données techniques de requête (adresse IP, user agent…) pour servir les pages et protéger le service, selon sa propre politique de confidentialité.",
        ],
      },
    },
    {
      heading: { en: "Your rights", fr: "Vos droits" },
      body: {
        en: [
          "Under the GDPR (RGPD) you can ask to access, correct or delete anything you sent me. Email me and I will act on it within one month.",
        ],
        fr: [
          "Conformément au RGPD, vous pouvez demander l’accès, la rectification ou la suppression de ce que vous m’avez envoyé. Écrivez-moi par email et j’y donnerai suite sous un mois.",
        ],
      },
    },
  ] satisfies Block[],
  controller: {
    en: "Data controller: Yosri Ben Aicha, Paris, France.",
    fr: "Responsable du traitement : Yosri Ben Aicha, Paris, France.",
  } satisfies L10n,
};

/** /colophon — how the site is made. */
export const colophon = {
  label: { en: "Colophon", fr: "Colophon" } satisfies L10n,
  heading: {
    en: "How this site is made, and what it borrows.",
    fr: "Comment ce site est fait, et ce qu’il emprunte.",
  } satisfies L10n,
  blocks: [
    {
      heading: { en: "Architecture", fr: "Architecture" },
      body: {
        en: [
          "Next.js 16 with the App Router, React 19 and TypeScript. Every page is prerendered at build time; the only server code is the contact route.",
          "Content (experience, projects, skills, every sentence in both languages) lives in typed files under content/, so editing the site never means touching a component.",
        ],
        fr: [
          "Next.js 16 avec l’App Router, React 19 et TypeScript. Chaque page est pré-rendue au build ; le seul code serveur est la route de contact.",
          "Le contenu (expériences, projets, compétences, chaque phrase dans les deux langues) vit dans des fichiers typés sous content/ : modifier le site ne demande jamais de toucher un composant.",
        ],
      },
    },
    {
      heading: { en: "Design & type", fr: "Design & typographie" },
      body: {
        en: [
          "Tailwind CSS 4 with a small set of design tokens: a warm paper background, olive-black ink, and one rust accent reserved for labels.",
          "Set in Geist and Geist Mono, self-hosted through next/font. Mono carries the terminal motifs: bracketed labels, prompt lines and the diff block.",
          "The layout, section rhythm and terminal-style motifs are inspired by Akshay Dongare’s portfolio (akshaydongare.com). All copy, the monogram and the code are my own.",
        ],
        fr: [
          "Tailwind CSS 4 avec un petit jeu de design tokens : un fond papier chaud, une encre noir olive, et un seul accent rouille réservé aux libellés.",
          "Composé en Geist et Geist Mono, auto-hébergées via next/font. La mono porte les motifs terminal : libellés entre crochets, lignes de prompt et bloc de diff.",
          "La mise en page, le rythme des sections et les motifs façon terminal s’inspirent du portfolio d’Akshay Dongare (akshaydongare.com). Tous les textes, le monogramme et le code sont les miens.",
        ],
      },
    },
    {
      heading: { en: "Interactions", fr: "Interactions" },
      body: {
        en: [
          "Motion is limited to a typed prompt line, sections that fade in on scroll, and arrows that nudge on hover. All of it switches off when your system asks for reduced motion.",
          "Everything works with a keyboard, starting with the skip link, and without JavaScript except the mobile menu and the form’s inline feedback.",
        ],
        fr: [
          "Les animations se limitent à une ligne de prompt tapée, des sections qui apparaissent au défilement et des flèches qui glissent au survol. Tout se désactive si votre système demande à réduire les animations.",
          "Tout fonctionne au clavier, à commencer par le lien d’évitement, et sans JavaScript, hormis le menu mobile et les retours instantanés du formulaire.",
        ],
      },
    },
    {
      heading: { en: "Hosting & privacy", fr: "Hébergement & confidentialité" },
      body: {
        en: ["Deployed on Vercel. No cookies, no analytics, no third-party requests."],
        fr: [
          "Déployé sur Vercel. Ni cookies, ni mesure d’audience, ni requêtes vers des tiers.",
        ],
      },
    },
  ] satisfies Block[],
  sourceLabel: { en: "Source", fr: "Code source" } satisfies L10n,
  sourceMissing: {
    en: "The repository will be public on GitHub.",
    fr: "Le dépôt sera public sur GitHub.",
  } satisfies L10n,
};
