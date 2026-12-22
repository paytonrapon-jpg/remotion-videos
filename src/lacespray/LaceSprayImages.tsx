import "@fontsource/montserrat/latin-300.css";
import "@fontsource/montserrat/latin-600.css";
import "@fontsource/montserrat/latin-800.css";
import "@fontsource/cinzel/latin-500.css";
import "@fontsource/great-vibes/latin-400.css";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Heart, Logo, Sparkles } from "./LaceSpray";

// Visuels fixes 1080x1920 (Reel / Story) pour EELHOE Lace Melting Spray, avec le logo @luxbeouty.hair.

export type LaceImageVariant = "etapes" | "avantapres" | "atouts" | "produit" | "accroche" | "cta";

const c = {
  plum: "#5E1747",
  plum2: "#8A2A6B",
  pink: "#F6C9DE",
  blush: "#FBE3EE",
  gold: "#E9C98B",
  cream: "#FFF6E0",
};
const img = (n: string) => staticFile(`lacespray/${n}.jpg`);

const Bg: React.FC<{ src?: string; light?: boolean }> = ({ src, light }) => (
  <AbsoluteFill
    style={{
      background: light
        ? `linear-gradient(180deg, ${c.blush} 0%, #F3C6DA 100%)`
        : `radial-gradient(circle at 50% 30%, #B4448C 0%, ${c.plum2} 45%, ${c.plum} 100%)`,
    }}
  >
    {src ? (
      <>
        <Img
          src={img(src)}
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(40px) saturate(1.2)", transform: "scale(1.3)" }}
        />
        <AbsoluteFill
          style={{ background: "linear-gradient(180deg, rgba(94,23,71,0.45), rgba(246,201,222,0.1) 50%, rgba(94,23,71,0.6))" }}
        />
      </>
    ) : null}
  </AbsoluteFill>
);

const TopLogo: React.FC = () => (
  <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 110 }}>
    <Logo scale={0.8} />
  </AbsoluteFill>
);

const Card: React.FC<{
  src: string;
  w: number;
  h: number;
  pos?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({ src, w, h, pos = "center", style, children }) => (
  <div
    style={{
      width: w,
      height: h,
      borderRadius: 40,
      overflow: "hidden",
      position: "relative",
      border: "4px solid rgba(255,255,255,0.9)",
      boxShadow: "0 24px 70px rgba(60,10,45,0.45)",
      flexShrink: 0,
      ...style,
    }}
  >
    <Img src={img(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos }} />
    {children}
  </div>
);

const Title: React.FC<{ children: React.ReactNode; color?: string; size?: number }> = ({ children, color = "white", size = 84 }) => (
  <div
    style={{
      fontFamily: "Cinzel",
      fontWeight: 500,
      fontSize: size,
      color,
      textAlign: "center",
      lineHeight: 1.1,
      letterSpacing: "0.04em",
      textShadow: color === "white" ? "0 6px 30px rgba(60,10,45,0.6)" : undefined,
    }}
  >
    {children}
  </div>
);

const Script: React.FC<{ children: React.ReactNode; size?: number; color?: string }> = ({ children, size = 120, color = "white" }) => (
  <div
    style={{
      fontFamily: "Great Vibes",
      fontSize: size,
      lineHeight: 1.05,
      color,
      textAlign: "center",
      textShadow: "0 6px 30px rgba(60,10,45,0.7)",
    }}
  >
    {children}
  </div>
);

const Pill: React.FC<{ children: React.ReactNode; size?: number; gold?: boolean }> = ({ children, size = 50, gold }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 20,
      padding: "24px 50px",
      borderRadius: 999,
      background: `linear-gradient(135deg, ${c.plum2}, ${c.plum})`,
      border: gold ? `3px solid ${c.gold}` : "3px solid rgba(255,255,255,0.4)",
      boxShadow: "0 16px 44px rgba(60,10,45,0.45)",
      color: "white",
      fontFamily: "Montserrat",
      fontWeight: 600,
      fontSize: size,
      lineHeight: 1.2,
      textAlign: "center",
    }}
  >
    {children}
  </div>
);

const Badge: React.FC<{ n: string }> = ({ n }) => (
  <div
    style={{
      width: 84,
      height: 84,
      borderRadius: "50%",
      background: c.cream,
      color: c.plum,
      fontFamily: "Montserrat",
      fontWeight: 800,
      fontSize: 48,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    {n}
  </div>
);

const Col: React.FC<{ top: number; gap?: number; children: React.ReactNode }> = ({ top, gap = 30, children }) => (
  <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: top, gap }}>{children}</AbsoluteFill>
);

/* ---------- Visuels ---------- */

const Etapes: React.FC = () => {
  const steps = [
    { src: "p3clean", n: "1", t: "Vaporisez", pos: "60% 40%" },
    { src: "p4clean", n: "2", t: "Appuyez", pos: "50% 35%" },
    { src: "p5clean", n: "3", t: "Admirez !", pos: "50% 30%" },
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <Sparkles seed={5} />
      <TopLogo />
      <Col top={320} gap={34}>
        <Title>
          3 gestes pour
          <br />
          une lace invisible
        </Title>
        {steps.map((s) => (
          <Card key={s.n} src={s.src} w={900} h={390} pos={s.pos}>
            <div
              style={{
                position: "absolute",
                left: 28,
                bottom: 28,
                display: "flex",
                alignItems: "center",
                gap: 22,
                padding: "14px 40px 14px 14px",
                borderRadius: 999,
                background: `linear-gradient(135deg, ${c.plum2}, ${c.plum})`,
                color: "white",
                fontFamily: "Montserrat",
                fontWeight: 600,
                fontSize: 56,
                boxShadow: "0 10px 30px rgba(60,10,45,0.5)",
              }}
            >
              <Badge n={s.n} />
              {s.t}
            </div>
          </Card>
        ))}
      </Col>
    </AbsoluteFill>
  );
};

const AvantApres: React.FC = () => (
  <AbsoluteFill>
    <Bg src="p7" />
    <TopLogo />
    <Col top={330} gap={50}>
      <Title size={96}>Avant / Après</Title>
      <Card src="p7" w={960} h={962}>
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: 480 - 4,
            width: 8,
            background: "white",
            boxShadow: "0 0 24px rgba(255,255,255,0.9)",
          }}
        />
      </Card>
      <Pill size={52}>
        La lace qui se fond dans ta peau <Heart size={48} />
      </Pill>
    </Col>
  </AbsoluteFill>
);

const Atouts: React.FC = () => {
  const rows = [
    { n: "p6row0", a: 690 / 288 },
    { n: "p6row1", a: 690 / 288 },
    { n: "p6row2", a: 690 / 270 },
    { n: "p6row3", a: 690 / 252 },
  ];
  return (
    <AbsoluteFill>
      <Bg light />
      <Sparkles seed={6} count={10} />
      <TopLogo />
      <Col top={320} gap={26}>
        <Title color={c.plum} size={80}>
          Ses atouts
        </Title>
        <Card src="p2" w={700} h={744} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, marginTop: 14 }}>
          {rows.map((r) => (
            <div
              key={r.n}
              style={{
                width: 450,
                height: 180,
                borderRadius: 30,
                overflow: "hidden",
                background: c.blush,
                border: "3px solid white",
                boxShadow: "0 12px 30px rgba(94,23,71,0.25)",
                display: "flex",
                alignItems: "center",
                paddingLeft: 10,
              }}
            >
              <Img
                src={img(r.n)}
                style={{
                  height: Math.min(170, 425 / r.a),
                  width: Math.min(170, 425 / r.a) * r.a,
                  objectFit: "cover",
                  maskImage: "linear-gradient(90deg, black 88%, transparent)",
                  WebkitMaskImage: "linear-gradient(90deg, black 88%, transparent)",
                }}
              />
            </div>
          ))}
        </div>
      </Col>
    </AbsoluteFill>
  );
};

const Produit: React.FC = () => (
  <AbsoluteFill>
    <Bg src="p2" />
    <Sparkles seed={7} count={18} />
    <TopLogo />
    <Col top={330} gap={44}>
      <Title size={78}>
        EELHOE
        <br />
        Lace Melting Spray
      </Title>
      <Card src="p2" w={940} h={999} />
      <Pill size={50} gold>
        Fixation extrême · Fini naturel
      </Pill>
    </Col>
  </AbsoluteFill>
);

const Accroche: React.FC = () => (
  <AbsoluteFill>
    <Bg src="p1" />
    <Sparkles seed={8} count={18} />
    <TopLogo />
    <Col top={330} gap={40}>
      <Card src="p1" w={940} h={1081} />
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div
          style={{
            fontFamily: "Montserrat",
            fontWeight: 800,
            fontSize: 80,
            color: "white",
            textShadow: "0 6px 30px rgba(60,10,45,0.7)",
            lineHeight: 1,
          }}
        >
          Une lace
        </div>
        <Script size={150} color={c.pink}>
          invisible
        </Script>
      </div>
    </Col>
  </AbsoluteFill>
);

const Cta: React.FC = () => (
  <AbsoluteFill>
    <Bg src="p5" />
    <Sparkles seed={9} count={20} />
    <TopLogo />
    <Col top={330} gap={44}>
      <Card src="p5clean" w={940} h={778} pos="50% 30%" />
      <Script size={118}>
        Une perruque parfaite,
        <br />
        toute la journée !
      </Script>
      <Pill size={46} gold>
        <span>
          Adoptez la perfection,
          <br />
          commandez en DM
        </span>
        <Heart size={50} color={c.gold} />
      </Pill>
    </Col>
  </AbsoluteFill>
);

export const LaceSprayImage: React.FC<{ variant: LaceImageVariant }> = ({ variant }) => {
  switch (variant) {
    case "etapes":
      return <Etapes />;
    case "avantapres":
      return <AvantApres />;
    case "atouts":
      return <Atouts />;
    case "produit":
      return <Produit />;
    case "accroche":
      return <Accroche />;
    case "cta":
      return <Cta />;
  }
};

export const laceImageVariants: LaceImageVariant[] = ["etapes", "avantapres", "atouts", "produit", "accroche", "cta"];
