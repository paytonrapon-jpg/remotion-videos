import { AbsoluteFill, Img, staticFile } from "remotion";
import { Logo } from "./LaceSpray";

// Affiche EELHOE au format Reel (1080x1920) avec le logo @luxbeouty.hair en haut.
export const LaceSprayPoster: React.FC = () => (
  <AbsoluteFill>
    <Img src={staticFile("lacespray/poster-reel.jpg")} style={{ width: "100%", height: "100%" }} />
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 130 }}>
      <Logo scale={1} />
    </AbsoluteFill>
  </AbsoluteFill>
);
