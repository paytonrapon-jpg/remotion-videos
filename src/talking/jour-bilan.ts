import { buildCaptions } from "./buildCaptions";
import words from "./jour-bilan-words.json";
import { Overlay, TalkingHeadProps } from "./types";

// Vidéo HeyGen du 27/12/2026 « bilan » (tâche du matin), avec le design Remotion.
const dictation = { start: 20.2, end: 28.1 };

const overlays: Overlay[] = [
  { type: "title", start: 0.1, end: 3.5, lines: ["NOUVELLE ANNÉE ?", "FAIS ÇA D'ABORD"], highlight: 1 },
  {
    type: "chips",
    start: 3.6,
    end: 9.8,
    title: "Chaque fin d'année",
    items: [{ text: "10 objectifs", at: 2.5 }],
    strikeAt: 4.9,
  },
  { type: "illustration", start: 9.9, end: 13.9, name: "question", label: "Qu'est-ce qui a marché ?" },
  { type: "keyword", start: 14.0, end: 16.2, text: "BILAN", icon: "chart" },
  {
    type: "screen",
    start: 16.3,
    end: 31.0,
    title: "Claude",
    typing: [
      { text: "Voici mes notes de l'année. ", start: 3.9, end: 5.5 },
      {
        text: "Dis-moi ce qui a marché, ce que je dois arrêter, et propose-moi 3 priorités pour les 3 prochains mois.",
        start: 5.5,
        end: 11.7,
      },
    ],
    sendAt: 12.0,
    response: {
      intro: "Voici ton bilan :",
      sections: [
        { heading: "Ce qui a marché", items: ["Ce qui t'a apporté des clients"] },
        { heading: "À arrêter", items: ["Ce qui t'a pris du temps pour rien"] },
        { heading: "3 priorités", items: ["Priorité 1 · Priorité 2 · Priorité 3"] },
      ],
      start: 12.3,
      end: 14.2,
    },
  },
  { type: "title", start: 31.1, end: 33.3, lines: ["3 PRIORITÉS", "PAS 10"], highlight: 0 },
  { type: "illustration", start: 33.4, end: 35.2, name: "stairs", label: "Tu sais par où commencer" },
  { type: "illustration", start: 35.3, end: 41.49, name: "comment-heart", label: "Écris « BILAN » en commentaire" },
];

export const jourBilan: TalkingHeadProps = {
  videoSrc: "jour-bilan.mp4",
  durationInSeconds: 41.49,
  overlays,
  captions: buildCaptions(words, { hide: [dictation] }),
  handle: "@taliaroyales",
};
