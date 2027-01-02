import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { fontFamily } from "../talking/theme";

// Logo des vidéos voyage : @beautytravel.concierge, toujours au milieu, côté droit.
export const BeautyTravelBadge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: frame - 6, fps, config: { damping: 16 } });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "flex-end", paddingRight: 36, pointerEvents: "none" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "10px 24px 10px 10px",
          borderRadius: 999,
          background: "rgba(255,255,255,0.92)",
          boxShadow: "0 6px 24px rgba(0,0,0,0.25)",
          fontFamily,
          fontWeight: 800,
          fontSize: 34,
          color: "#111",
          opacity: pop,
          transform: `translateX(${(1 - pop) * 40}px)`,
        }}
      >
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 999,
            background: "linear-gradient(135deg, #d4a373, #b5838d)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 28,
          }}
        >
          ✈️
        </div>
        @beautytravel.concierge
      </div>
    </AbsoluteFill>
  );
};
