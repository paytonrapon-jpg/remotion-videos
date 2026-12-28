import { buildCaptions } from "./buildCaptions";
import words from "./jour-recycle-words.json";
import { Overlay, TalkingHeadProps } from "./types";

// Vidéo HeyGen du 28/12/2026 « recycle » (tâche du matin), avec le design Remotion.
const dictation = { start: 19.8, end: 31.4 };

const overlays: Overlay[] = [
  { type: "title", start: 0.1, end: 3.3, lines: ["ARRÊTE DE CRÉER", "TOUS LES JOURS"], highlight: 0 },
  {
    type: "chips",
    start: 3.4,
    end: 9.3,
    title: "Chaque jour…",
    items: [
      { text: "Un beau post", at: 1.1 },
      { text: "Publié", at: 2.4 },
      { text: "Retour à zéro", at: 4.7 },
    ],
  },
  { type: "keyword", start: 9.4, end: 10.8, text: "ÉPUISANT", icon: "warning" },
  { type: "illustration", start: 10.9, end: 14.5, name: "lightbulb", label: "Ton idée peut encore servir" },
  { type: "keyword", start: 14.6, end: 17.3, text: "RECYCLE", icon: "sparkles" },
  {
    type: "screen",
    start: 17.4,
    end: 35.0,
    title: "Claude",
    typing: [
      { text: "Voici mon meilleur post. ", start: 2.4, end: 3.6 },
      {
        text: "Transforme-le en script de Reel de 30 secondes, en carrousel de 6 slides et en 3 stories. ",
        start: 4.5,
        end: 10.7,
      },
      { text: "Garde mon ton et n'invente rien.", start: 10.8, end: 13.6 },
    ],
    sendAt: 13.9,
    response: {
      intro: "Voici tes 3 formats :",
      sections: [
        { heading: "Reel de 30 secondes", items: ["Accroche · 3 idées clés · appel à l'action"] },
        { heading: "Carrousel de 6 slides", items: ["Slide 1 : la promesse"] },
        { heading: "3 stories", items: ["Story 1 : une question à ton audience"] },
      ],
      start: 14.2,
      end: 16.5,
    },
  },
  {
    type: "chips",
    start: 35.1,
    end: 38.5,
    items: [
      { text: "Tu relis", at: 0.1 },
      { text: "Ta touche", at: 1.2 },
      { text: "Tu publies", at: 2.6 },
    ],
  },
  { type: "title", start: 38.6, end: 42.7, lines: ["1 IDÉE", "PLUSIEURS", "CONTENUS"], highlight: 1 },
  { type: "illustration", start: 42.8, end: 49.8, name: "comment-heart", label: "Écris « RECYCLE » en commentaire" },
];

export const jourRecycle: TalkingHeadProps = {
  videoSrc: "jour-recycle.mp4",
  durationInSeconds: 49.8,
  overlays,
  captions: buildCaptions(words, { hide: [dictation] }),
  handle: "@taliaroyales",
};
