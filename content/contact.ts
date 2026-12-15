import type { L10n } from "./types";

/** /contact copy and form strings. */
export const contact = {
  label: { en: "Contact", fr: "Contact" } satisfies L10n,
  heading: {
    en: "Tell me which process you’d like to hand to an agent.",
    fr: "Dites-moi quel processus vous aimeriez confier à un agent.",
  } satisfies L10n,
  intro: {
    en: "Recruiters, engineering leads, or anyone with a workflow that still runs on spreadsheets: email is fastest, LinkedIn works too. I’m available now for a CDI or CDD, in Paris or anywhere in France.",
    fr: "Recruteurs, responsables techniques, ou toute personne avec un processus encore piloté par des tableurs : l’email est le plus rapide, LinkedIn fonctionne aussi. Je suis disponible immédiatement en CDI ou CDD, à Paris et partout en France.",
  } satisfies L10n,
  channelsLabel: { en: "Direct", fr: "En direct" } satisfies L10n,
  channels: {
    email: { en: "Email", fr: "Email" },
    linkedin: { en: "LinkedIn", fr: "LinkedIn" },
    github: { en: "GitHub", fr: "GitHub" },
  } satisfies Record<string, L10n>,
  cvLabel: { en: "CV", fr: "CV" } satisfies L10n,
  cvFr: {
    en: "Download CV (French, PDF)",
    fr: "Télécharger le CV (français, PDF)",
  } satisfies L10n,
  cvEn: {
    en: "Download CV (English, PDF)",
    fr: "Télécharger le CV (anglais, PDF)",
  } satisfies L10n,
  form: {
    label: { en: "Message", fr: "Message" } satisfies L10n,
    name: { en: "Name", fr: "Nom" } satisfies L10n,
    email: { en: "Email", fr: "Email" } satisfies L10n,
    message: { en: "Message", fr: "Message" } satisfies L10n,
    messageHint: {
      en: "What are you building or hiring for? 10 characters minimum.",
      fr: "Que construisez-vous, ou pour quel poste recrutez-vous ? 10 caractères minimum.",
    } satisfies L10n,
    honeypot: {
      en: "Leave this field empty",
      fr: "Laissez ce champ vide",
    } satisfies L10n,
    submit: { en: "Send", fr: "Envoyer" } satisfies L10n,
    sending: { en: "Sending…", fr: "Envoi…" } satisfies L10n,
    privacyNote: {
      en: "Your name, email and message are only used to reply to you.",
      fr: "Vos nom, email et message servent uniquement à vous répondre.",
    } satisfies L10n,
    privacyLink: {
      en: "Privacy details",
      fr: "Détails sur la confidentialité",
    } satisfies L10n,
    status: {
      sent: {
        en: "Message sent. Thank you, I’ll get back to you soon.",
        fr: "Message envoyé. Merci, je reviens vers vous rapidement.",
      },
      invalid: {
        en: "Please check the highlighted fields.",
        fr: "Merci de vérifier les champs indiqués.",
      },
      rateLimited: {
        en: "Too many messages in a short time. Please try again in a few minutes, or email me directly.",
        fr: "Trop de messages en peu de temps. Réessayez dans quelques minutes, ou écrivez-moi directement.",
      },
      unavailable: {
        en: "The form can’t send right now, so your email app should have opened with the message ready. If it didn’t, write to me directly:",
        fr: "Le formulaire ne peut pas envoyer pour l’instant : votre messagerie devrait s’être ouverte avec le message prêt. Sinon, écrivez-moi directement :",
      },
      error: {
        en: "Something went wrong. Please email me directly:",
        fr: "Une erreur est survenue. Écrivez-moi directement :",
      },
    } satisfies Record<string, L10n>,
    errors: {
      name: { en: "Enter your name.", fr: "Indiquez votre nom." },
      email: {
        en: "Enter a valid email address.",
        fr: "Indiquez une adresse email valide.",
      },
      message: {
        en: "Write at least 10 characters.",
        fr: "Écrivez au moins 10 caractères.",
      },
    } satisfies Record<string, L10n>,
    mailSubject: {
      en: "Hello from your portfolio",
      fr: "Bonjour depuis votre portfolio",
    } satisfies L10n,
  },
};
