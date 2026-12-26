import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { colors, fontFamily } from "./theme";

// Grand titre d'accroche sur plusieurs lignes, chaque ligne arrive l'une après l'autre.
export const TitleCard: React.FC<{ lines: string[]; highlight?: number }> = ({
  lines,
  highlight,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const exit = interpolate(frame, [durationInFrames - 8, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 380 }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: exit }}>
        {lines.map((line, i) => {
          const p = spring({ frame: frame - i * 6, fps, config: { damping: 12, stiffness: 150 } });
          const isHighlight = i === highlight;
          return (
            <div
              key={i}
              style={{
                background: isHighlight ? colors.accent : colors.cream,
                color: isHighlight ? colors.cream : colors.ink,
                fontFamily,
                fontWeight: 900,
                fontSize: Math.min(110, Math.floor(1500 / line.length)),
                letterSpacing: -2,
                padding: "10px 34px",
                borderRadius: 18,
                boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
                transform: `translateY(${(1 - p) * 80}px) rotate(${(1 - p) * (i % 2 ? 4 : -4)}deg) scale(${interpolate(p, [0, 1], [0.7, 1])})`,
                opacity: Math.min(1, p * 2),
              }}
            >
              {line}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
