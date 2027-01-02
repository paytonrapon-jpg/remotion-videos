import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { fontFamily } from "../talking/theme";

// Marque de la page voyage : @agence.voyage.suisse (pas encore de logo en image).
export const AgenceVoyageBadge: React.FC<{ top?: number }> = ({ top = 150 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: frame - 6, fps, config: { damping: 16 } });
  return (
    <AbsoluteFill style={{ top, alignItems: "center", pointerEvents: "none" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "12px 28px 12px 14px",
          borderRadius: 999,
          background: "rgba(255,255,255,0.92)",
          boxShadow: "0 6px 24px rgba(0,0,0,0.25)",
          fontFamily,
          fontWeight: 800,
          fontSize: 40,
          color: "#111",
          opacity: pop,
          transform: `translateY(${(1 - pop) * -20}px)`,
        }}
      >
        <div
          style={{
            width: 58,
            height: 58,
            borderRadius: 999,
            background: "#d52b1e",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          {/* Croix suisse */}
          <div style={{ position: "absolute", width: 34, height: 10, background: "white" }} />
          <div style={{ position: "absolute", width: 10, height: 34, background: "white" }} />
        </div>
        @agence.voyage.suisse
      </div>
    </AbsoluteFill>
  );
};
