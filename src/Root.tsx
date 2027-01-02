import { Composition } from "remotion";
import { EmptyLeg, emptyLegDuration } from "./emptyleg/EmptyLeg";
import { gvaMpl } from "./emptyleg/gva-mpl";
import { HelloWorld } from "./HelloWorld";
import { Sienna, siennaDuration } from "./sienna/Sienna";
import { SiennaNath, siennaNathDuration } from "./sienna/SiennaNath";
import { Lefkada, lefkadaDuration } from "./lefkada/Lefkada";
import { demo } from "./talking/demo";
import { rdv } from "./talking/rdv";
import { TalkingHead } from "./talking/TalkingHead";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="HelloWorld"
        component={HelloWorld}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ title: "Bonjour Remotion !" }}
      />
      <Composition
        id="TalkingHead"
        component={TalkingHead}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={demo}
        calculateMetadata={({ props }) => ({
          durationInFrames: Math.round(props.durationInSeconds * 30),
        })}
      />
      <Composition
        id="RdvClient"
        component={TalkingHead}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={rdv}
        calculateMetadata={({ props }) => ({
          durationInFrames: Math.round(props.durationInSeconds * 30),
        })}
      />
      <Composition
        id="EmptyLegGvaMpl"
        component={EmptyLeg}
        fps={30}
        width={1080}
        height={1920}
        durationInFrames={emptyLegDuration * 30}
        defaultProps={gvaMpl}
      />
      <Composition
        id="Sienna"
        component={Sienna}
        fps={30}
        width={1080}
        height={1920}
        durationInFrames={Math.round(siennaDuration * 30)}
        defaultProps={{ avatarVideo: "sienna/katy-talking.mp4" as string | null }}
      />
      <Composition
        id="Lefkada"
        component={Lefkada}
        fps={30}
        width={1080}
        height={1920}
        durationInFrames={Math.round(lefkadaDuration * 30)}
      />
      <Composition
        id="SiennaNath"
        component={SiennaNath}
        fps={30}
        width={1080}
        height={1920}
        durationInFrames={Math.round(siennaNathDuration * 30)}
      />
    </>
  );
};
