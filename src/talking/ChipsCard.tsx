import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { colors, fontFamily } from "./theme";

// Étiquettes qui apparaissent une à une, puis peuvent être barrées.
// Temps en secondes, par rapport au début de la carte.
export const ChipsCard: React.FC<{
  title?: string;
  items: { text: string; at: number }[];
  strikeAt?: number;
}> = ({ title, items, strikeAt }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const exit = interpolate(frame, [durationInFrames - 8, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleIn = spring({ frame, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 380 }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, opacity: exit, width: "90%" }}>
        {title ? (
          <div
            style={{
              fontFamily,
              fontWeight: 900,
              fontSize: 54,
              color: "white",
              WebkitTextStroke: "8px black",
              paintOrder: "stroke fill",
              textTransform: "uppercase",
              opacity: titleIn,
              transform: `translateY(${(1 - titleIn) * 30}px)`,
            }}
          >
            {title}
          </div>
        ) : null}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 18 }}>
          {items.map((item, i) => {
            const p = spring({ frame: frame - Math.round(item.at * fps), fps, config: { damping: 11, stiffness: 170 } });
            const strike =
              strikeAt === undefined
                ? 0
                : interpolate(t, [strikeAt + i * 0.12, strikeAt + i * 0.12 + 0.3], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  });
            return (
              <div
                key={i}
                style={{
                  position: "relative",
                  background: colors.cream,
                  color: colors.ink,
                  fontFamily,
                  fontWeight: 900,
                  fontSize: 58,
                  padding: "16px 34px",
                  borderRadius: 999,
                  boxShadow: "0 16px 40px rgba(0,0,0,0.3)",
                  opacity: Math.min(1, p * 2) * interpolate(strike, [0, 1], [1, 0.75]),
                  transform: `scale(${p})`,
                }}
              >
                {item.text}
                <div
                  style={{
                    position: "absolute",
                    left: 24,
                    top: "50%",
                    height: 9,
                    borderRadius: 5,
                    width: `calc((100% - 48px) * ${strike})`,
                    background: colors.accent,
                    transform: "rotate(-4deg)",
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
