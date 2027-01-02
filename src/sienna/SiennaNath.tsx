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
import words from "./sienna-nath-words.json";

// Reel « Sienna » sans avatar (02/01/2027) : images du restaurant en plein écran,
// voix HeyGen « Nathy » accélérée ×1,1 (public/sienna/voix-nath.wav).

export const siennaNathDuration = 36.0;

// La vidéo d'origine (522x704) est mise à 1080 px de large, centrée, sur un fond flouté.
const VIDEO_H = Math.round((704 / 522) * 1080); // 1457
const VIDEO_TOP = Math.round((1920 - VIDEO_H) / 2);

// Plans de la vidéo d'origine (src) calés sur la voix (start/end), en secondes.
const shots: { start: number; end: number; srcStart: number; srcEnd: number }[] = [
  { start: 0, end: 3.44, srcStart: 0, srcEnd: 3.2 }, // Kim arrive
  { start: 3.44, end: 4.78, srcStart: 3.2, srcEnd: 5.0 }, // « Il s'appelle Sienna »
  { start: 4.78, end: 6.57, srcStart: 5.0, srcEnd: 6.0 }, // Kim
  { start: 6.57, end: 8.62, srcStart: 6.0, srcEnd: 7.7 }, // Rihanna
  { start: 8.62, end: 10.58, srcStart: 7.7, srcEnd: 9.9 }, // Rihanna & A$AP
  { start: 10.58, end: 12.12, srcStart: 9.9, srcEnd: 11.85 }, // la table
  { start: 12.12, end: 18.54, srcStart: 11.85, srcEnd: 15.6 }, // raviolis à la truffe
  { start: 18.54, end: 21.5, srcStart: 15.6, srcEnd: 18.4 }, // tiramisu
  { start: 21.5, end: 25.54, srcStart: 18.4, srcEnd: 23.0 }, // ambiance, 22h
  { start: 25.54, end: 31.98, srcStart: 23.0, srcEnd: 28.0 }, // la soirée
  { start: 31.98, end: siennaNathDuration, srcStart: 3.2, srcEnd: 5.0 }, // « Gardez Sienna en tête »
];

const captions = buildCaptions(words, { maxWords: 3 });

const Broll: React.FC<{ blurred?: boolean }> = ({ blurred }) => {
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
              style={{
                position: "absolute",
                width: "100%",
                height: "100%",
                objectFit: "cover",
                ...(blurred ? { filter: "blur(40px) brightness(0.6)", transform: "scale(1.15)" } : {}),
              }}
            />
          </Sequence>
        );
      })}
    </>
  );
};

// Titre français posé sur le titre anglais incrusté (y 183 à 285 dans la vidéo d'origine).
const Title: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14 } });
  const out = interpolate(frame, [3.15 * fps, 3.44 * fps], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const top = VIDEO_TOP + (175 / 704) * VIDEO_H;
  return (
    <AbsoluteFill style={{ top, alignItems: "center", opacity: out }}>
      <div
        style={{
          background: "white",
          padding: "44px 60px",
          width: 1080,
          textAlign: "center",
          fontFamily,
          fontWeight: 900,
          fontSize: 70,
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
          fontSize: 150,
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
        <div style={{ fontSize: 54, letterSpacing: 18, marginTop: 18, fontWeight: 800 }}>PARIS</div>
      </div>
    </AbsoluteFill>
  );
};

export const SiennaNath: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: "#1a1410" }}>
      {/* Fond : la même vidéo, floutée, pour remplir le haut et le bas */}
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <Broll blurred />
      </AbsoluteFill>
      <AbsoluteFill style={{ top: VIDEO_TOP, height: VIDEO_H, overflow: "hidden", boxShadow: "0 0 60px rgba(0,0,0,0.5)" }}>
        <Broll />
      </AbsoluteFill>

      <Sequence durationInFrames={Math.round(3.44 * fps)} layout="none">
        <Title />
      </Sequence>
      <Sequence from={Math.round(32.18 * fps)} layout="none">
        <EndCard />
      </Sequence>

      {/* Sous-titres en bas de l'image */}
      <AbsoluteFill style={{ height: 1770 }}>
        {captions.map((c, i) => {
          const from = Math.round(c.start * fps);
          return (
            <Sequence key={i} from={from} durationInFrames={Math.max(1, Math.round(c.end * fps) - from)}>
              <CaptionLine text={c.text} start={c.start} words={c.words} />
            </Sequence>
          );
        })}
      </AbsoluteFill>

      <AgenceVoyageBadge top={110} />

      <Audio src={staticFile("sienna/voix-nath.wav")} />
    </AbsoluteFill>
  );
};
