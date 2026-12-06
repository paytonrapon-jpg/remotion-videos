import {
  AbsoluteFill,
  Audio,
  Img,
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
import words from "../talking/sienna-words.json";

// Reel « Sienna, le resto italien préféré de Kim à Paris » (06/12/2026).
// Haut : images du restaurant. Bas : l'avatar qui parle. Voix : public/sienna/voix.wav.

export type SiennaProps = {
  // Vidéo de l'avatar avec la bouche synchronisée (dans public/). null = photo animée.
  avatarVideo: string | null;
};

const SPLIT = 1000; // hauteur de la partie images (le reste est pour l'avatar)
export const siennaDuration = 33.4;

// Plans de la vidéo d'origine (src) calés sur la voix française (start/end), en secondes.
const shots: { start: number; end: number; srcStart: number; srcEnd: number }[] = [
  { start: 0, end: 3.6, srcStart: 0, srcEnd: 3.2 }, // Kim arrive
  { start: 3.6, end: 5.0, srcStart: 3.2, srcEnd: 5.0 }, // « Il s'appelle Sienna »
  { start: 5.0, end: 6.45, srcStart: 5.0, srcEnd: 6.0 }, // Kim
  { start: 6.45, end: 7.9, srcStart: 6.0, srcEnd: 7.7 }, // Rihanna
  { start: 7.9, end: 9.8, srcStart: 7.7, srcEnd: 9.9 }, // Rihanna & A$AP
  { start: 9.8, end: 11.5, srcStart: 9.9, srcEnd: 11.85 }, // la table
  { start: 11.5, end: 17.1, srcStart: 11.85, srcEnd: 15.6 }, // raviolis à la truffe
  { start: 17.1, end: 20.1, srcStart: 15.6, srcEnd: 18.4 }, // tiramisu
  { start: 20.1, end: 24.1, srcStart: 18.4, srcEnd: 23.0 }, // ambiance, 22h
  { start: 24.1, end: 29.4, srcStart: 23.0, srcEnd: 28.0 }, // la soirée
  { start: 29.4, end: siennaDuration, srcStart: 3.2, srcEnd: 5.0 }, // « Gardez Sienna en tête »
];

const captions = buildCaptions(words, { maxWords: 3 });

const Broll: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {shots.map((s, i) => {
        const from = Math.round(s.start * fps);
        const duration = Math.round(s.end * fps) - from;
        const rate = (s.srcEnd - s.srcStart) / (s.end - s.start);
        return (
          <Sequence key={i} from={from} durationInFrames={duration} layout="none">
            <OffthreadVideo
              src={staticFile("sienna/broll.mp4")}
              muted
              startFrom={Math.round(s.srcStart * fps)}
              playbackRate={rate}
              style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover" }}
            />
          </Sequence>
        );
      })}
    </>
  );
};

const Avatar: React.FC<SiennaProps> = ({ avatarVideo }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  if (avatarVideo) {
    return (
      <OffthreadVideo
        src={staticFile(avatarVideo)}
        muted
        style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%" }}
      />
    );
  }
  // Photo : léger zoom continu et petit balancement pour la rendre vivante.
  const zoom = interpolate(frame, [0, durationInFrames], [1.08, 1.2]);
  const sway = Math.sin(frame / 38) * 0.6;
  const drift = Math.sin(frame / 55) * 8;
  return (
    <Img
      src={staticFile("sienna/avatar.jpg")}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: "50% 18%",
        transform: `scale(${zoom}) rotate(${sway}deg) translateX(${drift}px)`,
        transformOrigin: "50% 30%",
      }}
    />
  );
};

// Titre français posé sur le titre anglais incrusté dans les premières images.
const Title: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14 } });
  const out = interpolate(frame, [3.3 * fps, 3.6 * fps], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 90, opacity: out }}>
      <div
        style={{
          background: "white",
          padding: "50px 40px",
          borderRadius: 18,
          width: 1040,
          textAlign: "center",
          fontFamily,
          fontWeight: 900,
          fontSize: 72,
          lineHeight: 1.12,
          color: "black",
          textTransform: "uppercase",
          transform: `scale(${pop})`,
          boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
        }}
      >
        Le resto italien préféré de Kim à Paris
      </div>
    </AbsoluteFill>
  );
};

const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 16 } });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <div
        style={{
          fontFamily,
          fontWeight: 900,
          fontSize: 130,
          color: "white",
          letterSpacing: 12,
          textShadow: "0 6px 30px rgba(0,0,0,0.7)",
          transform: `scale(${0.8 + 0.2 * pop})`,
          opacity: pop,
          textAlign: "center",
          lineHeight: 1,
        }}
      >
        SIENNA
        <div style={{ fontSize: 48, letterSpacing: 18, marginTop: 18, fontWeight: 800 }}>PARIS</div>
      </div>
    </AbsoluteFill>
  );
};

export const Sienna: React.FC<SiennaProps> = (props) => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: "#1a1410" }}>
      <AbsoluteFill style={{ height: SPLIT, overflow: "hidden" }}>
        <Broll />
        <Sequence durationInFrames={Math.round(3.6 * fps)} layout="none">
          <Title />
        </Sequence>
        <Sequence from={Math.round(29.6 * fps)} layout="none">
          <EndCard />
        </Sequence>
      </AbsoluteFill>

      <AbsoluteFill style={{ top: SPLIT, height: 1920 - SPLIT, overflow: "hidden", background: "#d7a96c" }}>
        <Avatar {...props} />
      </AbsoluteFill>

      {/* Fine ligne dorée entre les deux moitiés */}
      <AbsoluteFill style={{ top: SPLIT - 3, height: 6, background: "#e8c48a" }} />

      {/* Sous-titres à cheval sur la séparation */}
      <AbsoluteFill style={{ height: SPLIT + 260 }}>
        {captions.map((c, i) => {
          const from = Math.round(c.start * fps);
          return (
            <Sequence key={i} from={from} durationInFrames={Math.max(1, Math.round(c.end * fps) - from)}>
              <CaptionLine text={c.text} start={c.start} words={c.words} />
            </Sequence>
          );
        })}
      </AbsoluteFill>

      <Audio src={staticFile("sienna/voix.wav")} />
    </AbsoluteFill>
  );
};
