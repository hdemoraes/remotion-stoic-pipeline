import React from "react";
import { Composition } from "remotion";
import { StoicShortComposition } from "./compositions/StoicShort";
import { StoicVideoComposition } from "./compositions/StoicVideo";

/**
 * Root Remotion composition registry
 * All compositions must be registered here to be available for rendering
 */
export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Shorts composition (9:16, 30-60 seconds) */}
      <Composition
        id="stoic-short"
        component={StoicShortComposition}
        durationInFrames={1800} // 60 seconds at 30fps
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          scriptPath: "/scripts/sample-short.json",
        }}
      />

      {/* Long-form video composition (16:9, 10-15 minutes) */}
      <Composition
        id="stoic-video"
        component={StoicVideoComposition}
        durationInFrames={27000} // 15 minutes at 30fps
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
