import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
  spring,
} from "remotion";
import { TypographyPresets, StoicTheme } from "../themes/stoic";

interface TextOverlayProps {
  content: string;
  startFrame: number;
  endFrame: number;
  fontSize?: number;
  fontFamily?: string;
  color?: string;
  alignment?: "left" | "center" | "right";
  animation?: "fade-in" | "slide-up" | "scale" | "none";
  animationDuration?: number;
  position?: {
    top?: number;
    bottom?: number;
    left?: number;
    right?: number;
  };
}

/**
 * TextOverlay Component
 * Renders animated text with various entrance animations
 */
export const TextOverlay: React.FC<TextOverlayProps> = ({
  content,
  startFrame,
  endFrame,
  fontSize = 32,
  fontFamily = StoicTheme.fonts.body,
  color = StoicTheme.colors.light,
  alignment = "center",
  animation = "fade-in",
  animationDuration = 30,
  position = { top: "50%", left: "50%", transform: "translate(-50%, -50%)" },
}) => {
  const frame = useCurrentFrame();
  const isActive = frame >= startFrame && frame < endFrame;

  if (!isActive) return null;

  const frameInScene = frame - startFrame;

  // Calculate animation values
  let opacity = 1;
  let translateY = 0;
  let scale = 1;

  if (animation === "fade-in") {
    opacity = interpolate(
      frameInScene,
      [0, animationDuration],
      [0, 1],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
  } else if (animation === "slide-up") {
    opacity = interpolate(
      frameInScene,
      [0, animationDuration],
      [0, 1],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    translateY = interpolate(
      frameInScene,
      [0, animationDuration],
      [30, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }
    );
  } else if (animation === "scale") {
    opacity = interpolate(
      frameInScene,
      [0, animationDuration],
      [0, 1],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    scale = interpolate(
      frameInScene,
      [0, animationDuration],
      [0.8, 1],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }
    );
  }

  // Calculate exit animation (fade out in last 15 frames)
  if (frameInScene > endFrame - startFrame - 15) {
    opacity = interpolate(
      frameInScene,
      [endFrame - startFrame - 15, endFrame - startFrame],
      [1, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
  }

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: alignment === "center" ? "center" : alignment === "left" ? "flex-start" : "flex-end",
        padding: `0 ${StoicTheme.spacing.lg}px`,
      }}
    >
      <div
        style={{
          fontSize,
          fontFamily,
          color,
          textAlign: alignment,
          opacity,
          transform: `translateY(${translateY}px) scale(${scale})`,
          maxWidth: "90%",
          lineHeight: 1.4,
          fontWeight: 400,
          textShadow: `0 2px 8px rgba(0, 0, 0, 0.3)`,
          ...(position as React.CSSProperties),
        }}
      >
        {content}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Title Component
 * Large, centered title with cinematic styling
 */
export const Title: React.FC<{
  text: string;
  startFrame: number;
  endFrame: number;
  subtitle?: string;
}> = ({ text, startFrame, endFrame, subtitle }) => {
  const frame = useCurrentFrame();
  const isActive = frame >= startFrame && frame < endFrame;

  if (!isActive) return null;

  const frameInScene = frame - startFrame;

  const titleOpacity = interpolate(
    frameInScene,
    [0, 30, endFrame - startFrame - 30, endFrame - startFrame],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const subtitleOpacity = interpolate(
    frameInScene,
    [15, 45, endFrame - startFrame - 30, endFrame - startFrame],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: `0 ${StoicTheme.spacing.lg}px`,
      }}
    >
      <h1
        style={{
          ...TypographyPresets.heroTitle,
          opacity: titleOpacity,
          margin: 0,
          marginBottom: subtitle ? StoicTheme.spacing.md : 0,
        }}
      >
        {text}
      </h1>
      {subtitle && (
        <h2
          style={{
            ...TypographyPresets.subtitle,
            opacity: subtitleOpacity,
            margin: 0,
          }}
        >
          {subtitle}
        </h2>
      )}
    </AbsoluteFill>
  );
};
