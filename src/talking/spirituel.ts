import { buildCaptions } from "./buildCaptions";
import words from "./spirituel-words.json";
import { Overlay, TalkingHeadProps } from "./types";

// Vidéo avatar HeyGen « L'entrepreneuriat c'est spirituel » (look veste noire).
const overlays: Overlay[] = [
  { type: "title", start: 0.1, end: 3.4, lines: ["L'ENTREPRENEURIAT", "C'EST", "SPIRITUEL"], highlight: 2 },
  { type: "illustration", start: 5.8, end: 9.0, name: "sparkles", label: "Un jeu spirituel" },
  {
    type: "chips",
    start: 12.9,
    end: 18.6,
    title: "Réussir, c'est…",
    items: [
      { text: "Stratégie", at: 0.55 },
      { text: "Marketing", at: 2.0 },
      { text: "Technique de vente", at: 3.25 },
    ],
    strikeAt: 4.3,
  },
  { type: "keyword", start: 19.0, end: 23.9, text: "AUTORISE-TOI", icon: "arrow-up" },
  {
    type: "chips",
    start: 26.5,
    end: 35.6,
    title: "Ce qui te freine",
    items: [
      { text: "Pas légitime", at: 2.2 },
      { text: "Peur d'être vue", at: 4.1 },
      { text: "Pas capable", at: 6.5 },
    ],
  },
  { type: "illustration", start: 35.7, end: 37.4, name: "warning", label: "Auto-sabotage" },
  {
    type: "chips",
    start: 37.4,
    end: 41.1,
    title: "La vraie compétition",
    items: [{ text: "Toi vs les autres", at: 2.6 }],
    strikeAt: 3.1,
  },
  { type: "keyword", start: 41.2, end: 46.2, text: "TOI vs TES PEURS" },
  { type: "keyword", start: 50.6, end: 52.7, text: "PRENDS TA PLACE", icon: "arrow-up" },
  { type: "illustration", start: 52.8, end: 55.2, name: "stairs", label: "Ton prochain palier" },
  {
    type: "chips",
    start: 55.2,
    end: 60.6,
    items: [{ text: "Nouvelle stratégie", at: 0.2 }],
    strikeAt: 4.5,
  },
  { type: "title", start: 60.6, end: 62.8, lines: ["TRANSFORMATION", "INTÉRIEURE"], highlight: 1 },
  { type: "illustration", start: 62.8, end: 65.6, name: "comment-heart", label: "Ça résonne ? Dis-le en commentaire" },
];

export const spirituel: TalkingHeadProps = {
  videoSrc: "spirituel.mp4",
  durationInSeconds: 65.6,
  overlays,
  captions: buildCaptions(words),
};
