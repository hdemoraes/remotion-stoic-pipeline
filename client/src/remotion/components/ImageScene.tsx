import React from "react";
import {
  AbsoluteFill,
  Img,
  useCurrentFrame,
  interpolate,
  Easing,
  staticFile,
} from "remotion";
import type { SceneImage } from "@shared/types";
import { StoicTheme, KenBurnsPresets } from "../themes/stoic";

interface ImageSceneProps {
  scene: SceneImage;
  startFrame: number;
}

export const ImageScene: React.FC<ImageSceneProps> = ({ scene, startFrame }) => {
  const frame = useCurrentFrame();
  const isActive = frame >= startFrame && frame < startFrame + (scene.url ? 60 : 0);

  if (!isActive) return null;

  const frameInScene = frame - startFrame;

  let scale = 1;
  if (scene.zoom) {
    scale = interpolate(frameInScene, [0, 60], [scene.zoom.start, scene.zoom.end], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  let translateX = 0;
  let translateY = 0;
  if (scene.pan) {
    translateX = interpolate(frameInScene, [0, 60], [scene.pan.startX, scene.pan.endX], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    translateY = interpolate(frameInScene, [0, 60], [scene.pan.startY, scene.pan.endY], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  let opacity = 1;
  if (scene.opacity) {
    opacity = interpolate(
      frameInScene,
      [0, 60],
      [scene.opacity.startOpacity, scene.opacity.endOpacity],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
  }

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Img
        src={scene.url}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale}) translate(${translateX}px, ${translateY}px)`,
          opacity,
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Ken Burns Effect Component
 * Uses the actual scene duration so every preset works at any length.
 */
export const KenBurnsImage: React.FC<{
  src: string;
  startFrame: number;
  endFrame: number;
  preset?: keyof typeof KenBurnsPresets;
}> = ({ src, startFrame, endFrame, preset = "mediumZoomIn" }) => {
  const resolvedSrc = src.startsWith("http") ? src : staticFile(src.replace(/^\//, ""));
  const frame = useCurrentFrame();
  const duration = endFrame - startFrame;
  const frameInScene = frame - startFrame;
  const presetConfig = KenBurnsPresets[preset];

  const easing = Easing.inOut(Easing.ease);

  const scale = interpolate(frameInScene, [0, duration], [presetConfig.startScale, presetConfig.endScale], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

  const translateX = interpolate(frameInScene, [0, duration], [presetConfig.startX, presetConfig.endX], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

  const translateY = interpolate(frameInScene, [0, duration], [presetConfig.startY, presetConfig.endY], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Img
        src={resolvedSrc}
        onError={(e) => console.error("Image failed to load:", resolvedSrc, e)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale}) translate(${translateX}%, ${translateY}%)`,
        }}
      />
    </AbsoluteFill>
  );
};
