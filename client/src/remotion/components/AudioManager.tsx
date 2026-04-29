import React from "react";
import { Audio, useCurrentFrame, interpolate } from "remotion";

interface AudioTrackProps {
  url: string;
  volume: number;
  startFrame: number;
  endFrame?: number;
  fadeIn?: number;
  fadeOut?: number;
}

/**
 * AudioTrack Component
 * Renders audio with optional fade in/out effects
 */
export const AudioTrack: React.FC<AudioTrackProps> = ({
  url,
  volume,
  startFrame,
  endFrame,
  fadeIn = 0,
  fadeOut = 0,
}) => {
  const frame = useCurrentFrame();

  // Calculate volume with fade effects
  let currentVolume = volume;

  if (fadeIn > 0 && frame < startFrame + fadeIn) {
    currentVolume = interpolate(
      frame,
      [startFrame, startFrame + fadeIn],
      [0, volume],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
  }

  if (endFrame && fadeOut > 0 && frame > endFrame - fadeOut) {
    currentVolume = interpolate(
      frame,
      [endFrame - fadeOut, endFrame],
      [volume, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
  }

  return (
    <Audio
      src={url}
      startFrom={startFrame}
      endAt={endFrame}
      volume={currentVolume}
    />
  );
};

/**
 * Utility function to create a ducked audio mix
 * Reduces voiceover volume when background music is playing
 */
export const calculateDuckedVolume = (
  baseVolume: number,
  isDuckingActive: boolean,
  duckAmount: number = 0.3
): number => {
  return isDuckingActive ? baseVolume * (1 - duckAmount) : baseVolume;
};

/**
 * Voiceover Component
 * Specialized component for voiceover tracks with built-in ducking support
 */
export const VoiceoverTrack: React.FC<{
  url: string;
  startFrame: number;
  endFrame?: number;
  volume?: number;
  isDuckingActive?: boolean;
  duckAmount?: number;
}> = ({
  url,
  startFrame,
  endFrame,
  volume = 1,
  isDuckingActive = false,
  duckAmount = 0.3,
}) => {
  const duckingVolume = calculateDuckedVolume(volume, isDuckingActive, duckAmount);

  return (
    <AudioTrack
      url={url}
      volume={duckingVolume}
      startFrame={startFrame}
      endFrame={endFrame}
      fadeIn={15}
      fadeOut={15}
    />
  );
};

/**
 * BackgroundMusic Component
 * Specialized component for background music with automatic volume ducking
 */
export const BackgroundMusicTrack: React.FC<{
  url: string;
  startFrame: number;
  endFrame?: number;
  volume?: number;
  voiceoverActive?: boolean;
  duckAmount?: number;
}> = ({
  url,
  startFrame,
  endFrame,
  volume = 0.4,
  voiceoverActive = false,
  duckAmount = 0.5,
}) => {
  const duckingVolume = calculateDuckedVolume(volume, voiceoverActive, duckAmount);

  return (
    <AudioTrack
      url={url}
      volume={duckingVolume}
      startFrame={startFrame}
      endFrame={endFrame}
      fadeIn={30}
      fadeOut={30}
    />
  );
};
