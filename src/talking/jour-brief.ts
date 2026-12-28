import { buildCaptions } from "./buildCaptions";
import words from "./jour-brief-words.json";
import { Overlay, TalkingHeadProps } from "./types";

// Vidéo HeyGen du 27/12/2026 « brief » (tâche du matin), avec le design Remotion.
const dictation = { start: 20.2, end: 30.3 };

const overlays: Overlay[] = [
  { type: "title", start: 0.1, end: 2.6, lines: ["RÉPONSES", "BANALES ?"], highlight: 1 },
  { type: "illustration", start: 2.7, end: 5.2, name: "warning", label: "L'erreur" },
  { type: "chips", start: 5.3, end: 8.1, title: "Ta demande", items: [{ text: "Un texte en une ligne", at: 0.8 }] },
  {
    type: "chips",
    start: 8.2,
    end: 12.9,
    title: "Claude ne connaît pas…",
    items: [
      { text: "Ton client", at: 1.2 },
      { text: "Ton offre", at: 2.4 },
      { text: "Ton objectif", at: 3.5 },
    ],
  },
  { type: "illustration", start: 13.0, end: 15.7, name: "question", label: "Alors il devine" },
  { type: "keyword", start: 15.8, end: 18.7, text: "INTERVIEW", icon: "chat" },
  {
    type: "screen",
    start: 18.8,
    end: 33.6,
    title: "Claude",
    typing: [
      { text: "Je veux écrire la présentation de mon activité. ", start: 1.4, end: 4.1 },
      {
        text: "Avant de commencer, pose-moi 5 questions, une par une, pour bien comprendre mon client et mon objectif.",
        start: 4.4,
        end: 11.4,
      },
    ],
    sendAt: 11.8,
    response: {
      intro: "Avec plaisir ! Commençons :",
      sections: [{ heading: "Question 1 sur 5", items: ["Qui est ton client idéal, et quel est son plus gros problème ?"] }],
      start: 12.2,
      end: 14.2,
    },
  },
  {
    type: "chips",
    start: 34.2,
    end: 39.3,
    title: "Claude écrit avec…",
    items: [
      { text: "Tes mots", at: 1.7 },
      { text: "Tes exemples", at: 2.4 },
      { text: "Ta réalité", at: 3.7 },
    ],
  },
  { type: "keyword", start: 39.5, end: 42.5, text: "ÇA TE RESSEMBLE", icon: "check" },
  { type: "illustration", start: 42.6, end: 48.68, name: "comment-heart", label: "Écris « BRIEF » en commentaire" },
];

export const jourBrief: TalkingHeadProps = {
  videoSrc: "jour-brief.mp4",
  durationInSeconds: 48.68,
  overlays,
  captions: buildCaptions(words, { hide: [dictation] }),
  handle: "@taliaroyales",
};
