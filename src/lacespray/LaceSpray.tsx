import "@fontsource/montserrat/latin-300.css";
import "@fontsource/montserrat/latin-600.css";
import "@fontsource/montserrat/latin-800.css";
import "@fontsource/cinzel/latin-500.css";
import "@fontsource/great-vibes/latin-400.css";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Reel 1080x1920 animé à partir des 9 vignettes de l'affiche EELHOE Lace Melting Spray.

const c = {
  plum: "#5E1747",
  plum2: "#8A2A6B",
  pink: "#F6C9DE",
  blush: "#FBE3EE",
  violet: "#4B2BA8",
  gold: "#E9C98B",
  cream: "#FFF6E0",
};
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const img = (n: string) => staticFile(`lacespray/${n}.jpg`);

const useT = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const pop = (delay = 0, damping = 12) =>
    spring({ frame: frame - delay, fps, config: { damping, mass: 0.7 } });
  return { frame, fps, dur: durationInFrames, pop };
};

// Fond : la vignette floutée, plus un voile rose.
const Backdrop: React.FC<{ src: string }> = ({ src }) => {
  const { frame } = useT();
  return (
    <AbsoluteFill style={{ backgroundColor: c.plum }}>
      <Img
        src={img(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "blur(40px) saturate(1.2)",
          transform: `scale(${1.25 + frame * 0.0008})`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(94,23,71,0.35) 0%, rgba(246,201,222,0.15) 50%, rgba(94,23,71,0.55) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

// Carte photo avec effet Ken Burns.
const Photo: React.FC<{
  src: string;
  width?: number;
  aspect: number;
  zoom?: [number, number];
  pan?: [number, number];
  origin?: string;
  top?: number;
}> = ({ src, width = 960, aspect, zoom = [1.0, 1.12], pan = [0, 0], origin = "center", top }) => {
  const { frame, dur, pop } = useT();
  const enter = pop(0, 16);
  const t = interpolate(frame, [0, dur], [0, 1], clamp);
  const s = interpolate(t, [0, 1], zoom);
  const x = interpolate(t, [0, 1], pan);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: top === undefined ? "center" : "flex-start", paddingTop: top }}>
      <div
        style={{
          width,
          height: width / aspect,
          borderRadius: 44,
          overflow: "hidden",
          boxShadow: "0 30px 80px rgba(60,10,45,0.45)",
          border: "4px solid rgba(255,255,255,0.85)",
          transform: `scale(${interpolate(enter, [0, 1], [0.9, 1])})`,
          opacity: enter,
        }}
      >
        <Img
          src={img(src)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${s}) translateX(${x}px)`,
            transformOrigin: origin,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// Étiquette prune comme sur l'affiche, qui apparaît avec un rebond.
const Pill: React.FC<{
  text: string;
  delay?: number;
  size?: number;
  bottom?: number;
  top?: number;
  step?: string;
  heart?: boolean;
}> = ({ text, delay = 8, size = 72, bottom, top, step, heart }) => {
  const { pop } = useT();
  const p = pop(delay, 9);
  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: top !== undefined ? "flex-start" : "flex-end",
        paddingTop: top,
        paddingBottom: bottom ?? 250,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 26,
          padding: "26px 56px",
          borderRadius: 999,
          background: `linear-gradient(135deg, ${c.plum2}, ${c.plum})`,
          border: "3px solid rgba(255,255,255,0.35)",
          boxShadow: "0 18px 50px rgba(60,10,45,0.5)",
          color: "white",
          fontFamily: "Montserrat",
          fontWeight: 600,
          fontSize: size,
          lineHeight: 1.1,
          textAlign: "center",
          opacity: Math.min(1, p * 1.5),
          transform: `scale(${p}) rotate(${(1 - p) * -6}deg)`,
        }}
      >
        {step ? (
          <span
            style={{
              width: size * 1.2,
              height: size * 1.2,
              borderRadius: "50%",
              background: c.cream,
              color: c.plum,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              fontSize: size * 0.75,
            }}
          >
            {step}
          </span>
        ) : null}
        <span>{text}</span>
        {heart ? <Heart size={size * 0.9} /> : null}
      </div>
    </AbsoluteFill>
  );
};

export const Heart: React.FC<{ size: number; color?: string }> = ({ size, color = "white" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path
      d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.8 4.5c2.2 0 3.6 1.3 4.2 2.4.6-1.1 2-2.4 4.2-2.4 3.8 0 5.9 3.9 4.4 7.3C19.5 16.4 12 21 12 21z"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinejoin="round"
    />
  </svg>
);

// Petites étincelles qui scintillent.
export const Sparkles: React.FC<{ seed?: number; count?: number }> = ({ seed = 1, count = 14 }) => {
  const { frame } = useT();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: count }).map((_, i) => {
        const r = (k: number) => {
          const v = Math.sin((i + 1) * 12.9898 * (seed + k) * 78.233) * 43758.5453;
          return v - Math.floor(v);
        };
        const x = r(1) * 1080;
        const y = r(2) * 1920;
        const tw = Math.max(0, Math.sin(frame / 8 + r(3) * 6.28));
        const s = 18 + r(4) * 30;
        return (
          <svg
            key={i}
            width={s}
            height={s}
            viewBox="-10 -10 20 20"
            style={{ position: "absolute", left: x, top: y - frame * 0.6 * r(5), opacity: tw, transform: `scale(${0.5 + tw})` }}
          >
            <path d="M0 -10 Q1 -1 10 0 Q1 1 0 10 Q-1 1 -10 0 Q-1 -1 0 -10Z" fill={c.cream} />
          </svg>
        );
      })}
    </AbsoluteFill>
  );
};

// Logo @luxbeouty.hair en haut de l'écran.
export const Logo: React.FC<{ scale?: number; delay?: number }> = ({ scale = 0.7, delay = 0 }) => {
  const { frame, pop } = useT();
  const p = pop(delay, 16);
  const sweep = ((frame % 120) / 120) * 260 - 80;
  return (
    <div
      style={{
        opacity: p,
        transform: `translateY(${(1 - p) * -30}px) scale(${scale})`,
        padding: "20px 52px 18px",
        borderRadius: 999,
        background: "rgba(40, 8, 30, 0.55)",
        border: "1.5px solid rgba(233, 201, 139, 0.6)",
        fontFamily: "Montserrat",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div
        style={{
          fontSize: 60,
          fontWeight: 600,
          letterSpacing: "0.22em",
          marginRight: "-0.22em",
          lineHeight: 1,
          backgroundImage: `linear-gradient(100deg, ${c.gold} ${sweep - 20}%, #FFFFFF ${sweep}%, ${c.gold} ${sweep + 20}%)`,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
        }}
      >
        @LUXBEOUTY
      </div>
      <div
        style={{
          marginTop: 10,
          display: "flex",
          alignItems: "center",
          gap: 16,
          color: c.cream,
          fontSize: 26,
          fontWeight: 300,
          letterSpacing: "0.5em",
          marginRight: "-0.5em",
        }}
      >
        <span style={{ width: 40, height: 1.5, background: c.gold }} />
        HAIR
        <span style={{ width: 40, height: 1.5, background: c.gold, marginLeft: "-0.5em" }} />
      </div>
    </div>
  );
};

const TopLogo: React.FC = () => (
  <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 90 }}>
    <Logo />
  </AbsoluteFill>
);

/* ---------- Scènes ---------- */

const Hook: React.FC = () => {
  const { pop } = useT();
  const p = pop(14, 13);
  return (
    <AbsoluteFill>
      <Backdrop src="p1" />
      <Photo src="p1" aspect={1158 / 1332} zoom={[1.05, 1.22]} origin="65% 45%" top={250} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-end", paddingBottom: 200 }}>
        <div
          style={{
            fontFamily: "Montserrat",
            fontWeight: 800,
            fontSize: 84,
            color: "white",
            textAlign: "center",
            lineHeight: 1.08,
            textShadow: "0 6px 30px rgba(60,10,45,0.7)",
            opacity: p,
            transform: `translateY(${(1 - p) * 50}px)`,
          }}
        >
          Une lace
          <br />
          <span style={{ fontFamily: "Great Vibes", fontWeight: 400, fontSize: 150, color: c.pink }}>
            invisible
          </span>
        </div>
      </AbsoluteFill>
      <Sparkles seed={1} />
      <TopLogo />
    </AbsoluteFill>
  );
};

const Product: React.FC = () => {
  const { frame, pop } = useT();
  const p = pop(0, 15);
  const shine = interpolate(frame, [20, 55], [-40, 140], clamp);
  return (
    <AbsoluteFill>
      <Backdrop src="p2" />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            width: 1000,
            height: 1000 / (1254 / 1332),
            borderRadius: 44,
            overflow: "hidden",
            position: "relative",
            border: "4px solid rgba(255,255,255,0.85)",
            boxShadow: "0 30px 80px rgba(60,10,45,0.45)",
            transform: `translateY(${(1 - p) * 500}px) rotate(${(1 - p) * 8}deg) scale(${1 + frame * 0.0012})`,
          }}
        >
          <Img src={img("p2")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(110deg, transparent ${shine - 15}%, rgba(255,255,255,0.55) ${shine}%, transparent ${shine + 15}%)`,
            }}
          />
        </div>
      </AbsoluteFill>
      <Pill text="Lace Melting Spray" delay={18} size={66} bottom={190} />
      <Sparkles seed={2} />
    </AbsoluteFill>
  );
};

const Step: React.FC<{ src: string; aspect: number; step: string; text: string; origin: string; heart?: boolean; pan?: [number, number] }> = ({
  src,
  aspect,
  step,
  text,
  origin,
  heart,
  pan,
}) => (
  <AbsoluteFill>
    <Backdrop src={src} />
    <Photo src={src} aspect={aspect} zoom={[1.0, 1.18]} origin={origin} pan={pan} />
    <Pill text={text} step={step} delay={10} size={text.length > 14 ? 58 : 76} bottom={220} heart={heart} />
    <TopLogo />
  </AbsoluteFill>
);

const Spray: React.FC = () => (
  <Step src="p3clean" aspect={1155 / 1122} step="1" text="Vaporisez" origin="70% 30%" />
);

const Benefits: React.FC = () => {
  const { pop } = useT();
  const rows = [
    { n: "p6row0", a: 690 / 288 },
    { n: "p6row1", a: 690 / 288 },
    { n: "p6row2", a: 690 / 270 },
    { n: "p6row3", a: 690 / 252 },
  ];
  const t = pop(0, 14);
  return (
    <AbsoluteFill>
      <Backdrop src="p6" />
      <AbsoluteFill style={{ background: "rgba(251,227,238,0.35)" }} />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 330, gap: 34 }}>
        <div
          style={{
            fontFamily: "Cinzel",
            fontWeight: 500,
            fontSize: 70,
            color: c.plum,
            letterSpacing: "0.08em",
            marginBottom: 20,
            opacity: t,
            transform: `translateY(${(1 - t) * -40}px)`,
          }}
        >
          Ses atouts
        </div>
        {rows.map((r, i) => {
          const p = pop(10 + i * 14, 11);
          return (
            <div
              key={r.n}
              style={{
                width: 860,
                height: 250,
                borderRadius: 36,
                overflow: "hidden",
                boxShadow: "0 16px 40px rgba(94,23,71,0.3)",
                border: "3px solid white",
                background: c.blush,
                display: "flex",
                justifyContent: "flex-start",
                paddingLeft: 30,
                opacity: Math.min(1, p * 1.4),
                transform: `translateX(${(1 - p) * (i % 2 ? 900 : -900)}px)`,
              }}
            >
              <Img
                src={img(r.n)}
                style={{
                  height: "100%",
                  width: 250 * r.a,
                  objectFit: "cover",
                  maskImage: "linear-gradient(90deg, black 88%, transparent)",
                  WebkitMaskImage: "linear-gradient(90deg, black 88%, transparent)",
                }}
              />
            </div>
          );
        })}
      </AbsoluteFill>
      <TopLogo />
    </AbsoluteFill>
  );
};

const BeforeAfter: React.FC = () => {
  const { frame, pop } = useT();
  const W = 960;
  const H = W / (1161 / 1164);
  // Le rideau balaie la photo puis se fixe au milieu
  const pos = interpolate(frame, [10, 40, 55, 68], [0, 1, 0.4, 0.494], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const p = pop(0, 16);
  return (
    <AbsoluteFill>
      <Backdrop src="p7" />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            width: W,
            height: H,
            borderRadius: 44,
            overflow: "hidden",
            position: "relative",
            border: "4px solid white",
            boxShadow: "0 30px 80px rgba(60,10,45,0.45)",
            opacity: p,
            transform: `scale(${interpolate(p, [0, 1], [0.9, 1])})`,
          }}
        >
          <Img src={img("p7")} style={{ width: "100%", height: "100%", transform: `scale(${1 + frame * 0.0012})` }} />
          {/* Voile qui cache la moitié « Avec » jusqu'au passage du rideau */}
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: W * Math.max(pos, 0.5),
              right: 0,
              background: "rgba(94,23,71,0.55)",
              backdropFilter: "blur(14px)",
              opacity: interpolate(pos, [0.5, 1], [1, 0], clamp) * interpolate(frame, [40, 60], [1, 0], clamp),
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: W * pos - 4,
              width: 8,
              background: "white",
              boxShadow: "0 0 30px rgba(255,255,255,0.9)",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: H / 2 - 45,
                left: -41,
                width: 90,
                height: 90,
                borderRadius: "50%",
                background: c.plum,
                border: "5px solid white",
                color: "white",
                fontFamily: "Montserrat",
                fontWeight: 800,
                fontSize: 40,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              ‹ ›
            </div>
          </div>
        </div>
      </AbsoluteFill>
      <Pill text="Avant / Après" top={290} size={66} delay={6} />
      <TopLogo />
    </AbsoluteFill>
  );
};

const Slogan: React.FC = () => (
  <AbsoluteFill>
    <Backdrop src="p8" />
    <Photo src="p8" width={1000} aspect={1464 / 1164} zoom={[1.0, 1.15]} origin="30% 40%" pan={[0, 20]} top={300} />
    <Sparkles seed={3} count={20} />
    <TopLogo />
    <SloganText />
  </AbsoluteFill>
);

const SloganText: React.FC = () => {
  const { pop } = useT();
  const words = ["Du matin", "au soir !"];
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-end", paddingBottom: 230 }}>
      {words.map((w, i) => {
        const p = pop(12 + i * 9, 11);
        return (
          <div
            key={w}
            style={{
              fontFamily: "Great Vibes",
              fontSize: 150,
              lineHeight: 1.05,
              color: "white",
              textShadow: "0 6px 30px rgba(60,10,45,0.85)",
              opacity: p,
              transform: `translateY(${(1 - p) * 40}px) scale(${0.8 + p * 0.2})`,
            }}
          >
            {w}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const EndCard: React.FC = () => {
  const { frame, pop } = useT();
  const a = pop(4, 14);
  const b = pop(14, 14);
  const btn = pop(26, 10);
  const pulse = 1 + Math.sin(Math.max(0, frame - 40) / 6) * 0.03;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 35%, #C2509A 0%, ${c.plum2} 45%, ${c.plum} 100%)`,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Sparkles seed={4} count={22} />
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: -120 }}>
        <div
          style={{
            fontFamily: "Cinzel",
            fontWeight: 500,
            fontSize: 150,
            color: "white",
            letterSpacing: "0.06em",
            opacity: a,
            transform: `scale(${0.8 + a * 0.2})`,
          }}
        >
          EELHOE
        </div>
        <div
          style={{
            fontFamily: "Cinzel",
            fontWeight: 500,
            fontSize: 88,
            color: c.blush,
            textAlign: "center",
            lineHeight: 1.1,
            marginTop: 10,
            opacity: b,
            transform: `translateY(${(1 - b) * 40}px)`,
          }}
        >
          Lace Melting
          <br />
          Spray
        </div>
        <div
          style={{
            marginTop: 70,
            padding: "30px 56px",
            borderRadius: 999,
            background: `linear-gradient(135deg, ${c.plum2}, #3E0D2F)`,
            border: `3px solid ${c.gold}`,
            color: "white",
            fontFamily: "Montserrat",
            fontWeight: 600,
            fontSize: 46,
            textAlign: "center",
            lineHeight: 1.25,
            display: "flex",
            alignItems: "center",
            gap: 20,
            opacity: btn,
            transform: `scale(${btn * pulse})`,
          }}
        >
          <span>
            Adoptez la perfection,
            <br />
            sublimez votre beauté !
          </span>
          <Heart size={50} color={c.gold} />
        </div>
      </div>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-end", paddingBottom: 150 }}>
        <Logo scale={1} delay={34} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- Montage ---------- */

const T = 14; // durée des transitions (images)
const scenes = [75, 80, 80, 75, 85, 105, 90, 85, 110];
export const laceSprayDuration = scenes.reduce((s, d) => s + d, 0) - T * (scenes.length - 1);

export const LaceSpray: React.FC = () => {
  const tm = linearTiming({ durationInFrames: T });
  return (
    <AbsoluteFill style={{ backgroundColor: c.plum }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes[0]}>
          <Hook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={tm} />
        <TransitionSeries.Sequence durationInFrames={scenes[1]}>
          <Product />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={tm} />
        <TransitionSeries.Sequence durationInFrames={scenes[2]}>
          <Spray />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={tm} />
        <TransitionSeries.Sequence durationInFrames={scenes[3]}>
          <Step src="p4clean" aspect={1158 / 1116} step="2" text="Appuyez" origin="40% 30%" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={tm} />
        <TransitionSeries.Sequence durationInFrames={scenes[4]}>
          <Step src="p5clean" aspect={1254 / 1038} step="3" text="Admirez le résultat" origin="50% 35%" heart />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={tm} />
        <TransitionSeries.Sequence durationInFrames={scenes[5]}>
          <Benefits />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={tm} />
        <TransitionSeries.Sequence durationInFrames={scenes[6]}>
          <BeforeAfter />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={tm} />
        <TransitionSeries.Sequence durationInFrames={scenes[7]}>
          <Slogan />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={tm} />
        <TransitionSeries.Sequence durationInFrames={scenes[8]}>
          <EndCard />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
