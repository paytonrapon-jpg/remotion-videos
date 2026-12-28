import { buildCaptions } from "./buildCaptions";
import words from "./jour-bio-words.json";
import { Overlay, TalkingHeadProps } from "./types";

// Vidéo HeyGen du 28/12/2026 « bio » (tâche du matin), avec le design Remotion.
const dictation = { start: 16.7, end: 27.5 };

const overlays: Overlay[] = [
  { type: "title", start: 0.1, end: 3.7, lines: ["TA BIO", "FAIT FUIR", "TES CLIENTS ?"], highlight: 1 },
  {
    type: "chips",
    start: 3.8,
    end: 8.2,
    title: "Sur ton profil",
    items: [
      { text: "3 mots vagues", at: 2.5 },
      { text: "On repart", at: 3.7 },
    ],
  },
  { type: "illustration", start: 8.3, end: 11.0, name: "question", label: "Le problème" },
  { type: "keyword", start: 11.1, end: 13.3, text: "CE QUE TU APPORTES" },
  { type: "keyword", start: 13.4, end: 16.1, text: "CLAUDE", icon: "arrow-up" },
  {
    type: "screen",
    start: 16.2,
    end: 32.6,
    title: "Claude",
    typing: [
      { text: "Voici ma bio Instagram actuelle. ", start: 0.5, end: 2.1 },
      { text: "Réécris-la en 5 versions de 150 caractères maximum. ", start: 2.5, end: 6.7 },
      { text: "Dis clairement qui j'aide, quel résultat j'apporte et quoi faire ensuite.", start: 7.1, end: 11.2 },
    ],
    sendAt: 11.6,
    response: {
      intro: "Voici 5 versions de ta bio :",
      sections: [
        { heading: "Version 1", items: ["J'aide [qui] à [résultat] · Réserve ton appel ↓"] },
        { heading: "Version 2", items: ["[Résultat] pour [qui] · Le guide gratuit ↓"] },
      ],
      start: 12.0,
      end: 14.5,
    },
  },
  {
    type: "chips",
    start: 32.7,
    end: 37.0,
    items: [
      { text: "Tu compares", at: 0.1 },
      { text: "Tu mélanges", at: 1.2 },
      { text: "Tu gardes la tienne", at: 2.4 },
    ],
  },
  { type: "keyword", start: 37.1, end: 41.2, text: "ON TE SUIT", icon: "thumbs-up" },
  { type: "illustration", start: 41.3, end: 47.49, name: "comment-heart", label: "Écris « BIO » en commentaire" },
];

export const jourBio: TalkingHeadProps = {
  videoSrc: "jour-bio.mp4",
  durationInSeconds: 47.49,
  overlays,
  captions: buildCaptions(words, { hide: [dictation] }),
  handle: "@taliaroyales",
};
