import React from "react";
import { Composition, registerRoot } from "remotion";
import { StoicShortComposition, stoicShortSchema } from "./remotion/compositions/StoicShort";
import { StoicVideoComposition, stoicVideoSchema } from "./remotion/compositions/StoicVideo";

const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="stoic-short"
        component={StoicShortComposition}
        schema={stoicShortSchema}
        durationInFrames={1800}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          scriptPath: "/scripts/sample-short.json",
        }}
      />

      <Composition
        id="stoic-video"
        component={StoicVideoComposition}
        schema={stoicVideoSchema}
        durationInFrames={27000}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          scriptPath: "/scripts/sample-video.json",
        }}
      />
    </>
  );
};

registerRoot(Root);

export default Root;
