import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { buildCaptions } from "../talking/buildCaptions";
import { CaptionLine } from "../talking/Captions";
import { fontFamily } from "../talking/theme";
import { AgenceVoyageBadge } from "../brand/AgenceVoyageBadge";
import words from "./lefkada-words.json";

// Reel « Lefkada, l'île blanche » (02/01/2027), d'après un Reel italien en deux parties.
// Les textes italiens incrustés sont floutés et remplacés par les textes français.
// Voix off : public/lefkada/voix.wav (voix HeyGen « Nathy », accélérée ×1,1).

export const lefkadaDuration = 26.4;

type Clip = { src: string; height: number; bands: [number, number][] };

// Vidéos mises à 1080 px de large ; bands = zones de texte italien, en pixels de la vidéo d'origine (hauteur 1280).
const part1: Clip = {
  src: "lefkada/part1.mp4",
  height: 2550,
  bands: [
    [355, 520], // titre « UNA SETTIMANA SULL'ISOLA… 223€ incluso »
    [755, 830], // sous-titres italiens
  ],
};
const part2: Clip = {
  src: "lefkada/part2.mp4",
  height: 2628,
  bands: [
    [345, 450], // « Commenta INFO per ricevere tutto nei DM »
    [715, 790], // sous-titres italiens
  ],
};

// Plans calés sur la voix française (start/end) ; srcStart/srcEnd dans la vidéo d'origine, en secondes.
const shots: { clip: Clip; start: number; end: number; srcStart: number; srcEnd: number }[] = [
  { clip: part1, start: 0, end: 1.2, srcStart: 0, srcEnd: 0.7 }, // « l'île blanche »
  { clip: part1, start: 1.2, end: 4.05, srcStart: 0.75, srcEnd: 2.25 }, // l'escalier vers la plage
  { clip: part1, start: 4.05, end: 6.5, srcStart: 2.3, srcEnd: 3.52 }, // coucher de soleil, « vacances d'été »
  { clip: part1, start: 6.5, end: 8.6, srcStart: 3.58, srcEnd: 4.65 }, // la terrasse, « en réservant maintenant »
  { clip: part1, start: 8.6, end: 11.8, srcStart: 4.72, srcEnd: 6.4 }, // la falaise, « 223 € »
  { clip: part1, start: 11.8, end: 14.5, srcStart: 6.46, srcEnd: 8.6 }, // les rochers, « vols inclus »
  { clip: part2, start: 14.5, end: 17.25, srcStart: 0, srcEnd: 2.1 }, // plages spectaculaires, mer cristalline
  { clip: part2, start: 17.25, end: 19.9, srcStart: 2.15, srcEnd: 3.42 }, // nature à explorer
  { clip: part2, start: 19.9, end: 22.4, srcStart: 3.47, srcEnd: 4.62 }, // « Lefkada, en Grèce »
  { clip: part2, start: 22.4, end: 24.9, srcStart: 4.67, srcEnd: 6.34 }, // « Commente INFO »
  { clip: part2, start: 24.9, end: lefkadaDuration, srcStart: 6.4, srcEnd: 7.7 },
];

// Position à l'écran (1080x1920) d'une ligne de la vidéo d'origine.
const toScreen = (clip: Clip, y: number) => (y / 1280) * clip.height + (1920 - clip.height) / 2;

const captions = buildCaptions(words, { maxWords: 3 });

const Shot: React.FC<{ clip: Clip; srcStart: number; rate: number }> = ({ clip, srcStart, rate }) => {
  const { fps } = useVideoConfig();
  const video = (extra: React.CSSProperties = {}) => (
    <OffthreadVideo
      src={staticFile(clip.src)}
      muted
      startFrom={Math.round(srcStart * fps)}
      playbackRate={rate}
      style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", ...extra }}
    />
  );
  return (
    <>
      {video()}
      {clip.bands.map(([a, b], i) => {
        // Bord adouci pour que la zone floutée ne fasse pas un rectangle net.
        const top = toScreen(clip, a);
        const bottom = toScreen(clip, b);
        const mask = `linear-gradient(to bottom, transparent ${top - 30}px, black ${top + 15}px, black ${bottom - 15}px, transparent ${bottom + 30}px)`;
        return (
          <AbsoluteFill key={i} style={{ maskImage: mask, WebkitMaskImage: mask }}>
            {video({ filter: "blur(28px) brightness(0.92)", transform: "scale(1.08)" })}
          </AbsoluteFill>
        );
      })}
    </>
  );
};

// Titre français à la place du titre italien (partie 1).
const Title: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14 } });
  const top = toScreen(part1, 370);
  return (
    <AbsoluteFill style={{ top, alignItems: "center" }}>
      <div
        style={{
          fontFamily,
          fontWeight: 800,
          color: "white",
          textAlign: "center",
          textShadow: "0 4px 18px rgba(0,0,0,0.55)",
          transform: `scale(${0.85 + 0.15 * pop})`,
          opacity: pop,
          lineHeight: 1.1,
        }}
      >
        <div style={{ fontSize: 52, letterSpacing: 1 }}>UNE SEMAINE SUR L'ÎLE BLANCHE</div>
        <div style={{ fontSize: 110, marginTop: 14 }}>223€ ✈️ inclus</div>
      </div>
    </AbsoluteFill>
  );
};

// Appel à l'action à la place de « Commenta INFO… » (partie 2).
const Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 15 } });
  const highlight = frame >= (22.4 - 15.5) * fps;
  return (
    <AbsoluteFill style={{ top: toScreen(part2, 355), alignItems: "center" }}>
      <div
        style={{
          fontFamily,
          fontWeight: 800,
          fontSize: 62,
          lineHeight: 1.15,
          color: "white",
          textAlign: "center",
          textShadow: "0 4px 18px rgba(0,0,0,0.55)",
          opacity: pop,
          transform: `translateY(${interpolate(pop, [0, 1], [30, 0])}px)`,
        }}
      >
        Commente{" "}
        <span
          style={{
            background: highlight ? "#ffd24a" : "white",
            color: "black",
            padding: "2px 18px",
            borderRadius: 14,
          }}
        >
          INFO
        </span>{" "}
        pour
        <br />
        tout recevoir en DM
      </div>
    </AbsoluteFill>
  );
};

export const Lefkada: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: "black" }}>
      {shots.map((s, i) => {
        const from = Math.round(s.start * fps);
        const duration = Math.round(s.end * fps) - from;
        const rate = (s.srcEnd - s.srcStart) / (s.end - s.start);
        return (
          <Sequence key={i} from={from} durationInFrames={duration} layout="none">
            <Shot clip={s.clip} srcStart={s.srcStart} rate={rate} />
          </Sequence>
        );
      })}

      <Sequence durationInFrames={Math.round(14.5 * fps)} layout="none">
        <Title />
      </Sequence>
      <Sequence from={Math.round(15.5 * fps)} layout="none">
        <Cta />
      </Sequence>

      {/* Sous-titres français à la place des sous-titres italiens */}
      <AbsoluteFill style={{ height: 1480 }}>
        {captions.map((c, i) => {
          const from = Math.round(c.start * fps);
          return (
            <Sequence key={i} from={from} durationInFrames={Math.max(1, Math.round(c.end * fps) - from)}>
              <CaptionLine text={c.text} start={c.start} words={c.words} />
            </Sequence>
          );
        })}
      </AbsoluteFill>

      <AgenceVoyageBadge top={150} />

      <Audio src={staticFile("lefkada/voix.wav")} />
    </AbsoluteFill>
  );
};
