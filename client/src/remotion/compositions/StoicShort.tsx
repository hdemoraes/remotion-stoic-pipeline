import React, { useState, useEffect } from "react";
import { AbsoluteFill, Sequence, delayRender, continueRender, staticFile } from "remotion";
import { z } from "zod";
import { StoicTheme, StoicGradients, KenBurnsPresets } from "../themes/stoic";
import { ImageScene, KenBurnsImage } from "../components/ImageScene";
import { TextOverlay, Title } from "../components/TextOverlay";
import type { VideoScript } from "@shared/types";

const PRESET_CYCLE: (keyof typeof KenBurnsPresets)[] = [
  "mediumZoomIn",
  "zoomOut",
  "zoomInPan",
  "subtleZoomIn",
  "gentlePanRight",
  "gentlePanLeft",
  "dramaticZoomIn",
];

export const stoicShortSchema = z.object({
  scriptPath: z.string(),
});

export const StoicShortComposition: React.FC<z.infer<typeof stoicShortSchema>> = ({
  scriptPath,
}) => {
  const [videoScript, setVideoScript] = useState<VideoScript | null>(null);
  const [handle] = useState(() => delayRender());

  useEffect(() => {
    const path = scriptPath.startsWith("/") ? scriptPath.slice(1) : scriptPath;
    fetch(staticFile(path))
      .then((res) => res.json())
      .then((data) => {
        setVideoScript(data);
        continueRender(handle);
      })
      .catch((err) => {
        console.error("Failed to load script:", err);
        continueRender(handle);
      });
  }, [scriptPath, handle]);

  if (!videoScript) {
    return (
      <AbsoluteFill
        style={{
          background: StoicTheme.colors.dark,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: StoicTheme.colors.light,
          fontSize: 24,
        }}
      >
        Loading video script...
      </AbsoluteFill>
    );
  }

  let currentFrame = 0;

  return (
    <AbsoluteFill
      style={{
        background: StoicGradients.marbleDark,
        overflow: "hidden",
      }}
    >
      {videoScript.scenes.map((scene: any, index: number) => {
        const sceneStartFrame = currentFrame;
        const sceneDuration = scene.duration;
        currentFrame += sceneDuration;

        if (scene.type === "image") {
          const imageData = scene.data as any;
          return (
            <Sequence
              key={`scene-${index}`}
              from={sceneStartFrame}
              durationInFrames={sceneDuration}
            >
              <KenBurnsImage
                src={imageData.url}
                startFrame={0}
                endFrame={sceneDuration}
                preset={imageData.preset ?? PRESET_CYCLE[index % PRESET_CYCLE.length]}
              />
              {imageData.textOverlays?.map((textOverlay: any, textIndex: number) => (
                <TextOverlay
                  key={`text-${index}-${textIndex}`}
                  content={textOverlay.content}
                  startFrame={0}
                  endFrame={sceneDuration}
                  fontSize={textOverlay.fontSize}
                  fontFamily={textOverlay.fontFamily}
                  color={textOverlay.color}
                  alignment={textOverlay.alignment}
                  animation={textOverlay.animation}
                  animationDuration={textOverlay.animationDuration}
                />
              ))}
            </Sequence>
          );
        }

        if (scene.type === "title") {
          const titleData = scene.data as any;
          return (
            <Sequence
              key={`scene-${index}`}
              from={sceneStartFrame}
              durationInFrames={sceneDuration}
            >
              <AbsoluteFill style={{ background: titleData.background }} />
              <Title
                text={titleData.title}
                startFrame={0}
                endFrame={sceneDuration}
                subtitle={titleData.subtitle}
              />
            </Sequence>
          );
        }

        return null;
      })}
    </AbsoluteFill>
  );
};
