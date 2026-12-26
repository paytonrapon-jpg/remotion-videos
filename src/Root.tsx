import { Composition } from "remotion";
import { EmptyLeg, emptyLegDuration } from "./emptyleg/EmptyLeg";
import { gvaMpl } from "./emptyleg/gva-mpl";
import { HelloWorld } from "./HelloWorld";
import { demo } from "./talking/demo";
import { rdv } from "./talking/rdv";
import { spirituel } from "./talking/spirituel";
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
        id="Spirituel"
        component={TalkingHead}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={spirituel}
        calculateMetadata={({ props }) => ({
          durationInFrames: Math.round(props.durationInSeconds * 30),
        })}
      />
    </>
  );
};
