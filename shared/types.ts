/**
 * Core types for the Remotion video production pipeline
 * Defines the schema for video scripts, scenes, and composition data
 */

export interface AudioTrack {
  /** URL or path to the audio file */
  url: string;
  /** Volume level (0-1) */
  volume: number;
  /** Start time in milliseconds */
  startTime: number;
  /** Optional: fade in duration in milliseconds */
  fadeIn?: number;
  /** Optional: fade out duration in milliseconds */
  fadeOut?: number;
}

export interface TextOverlay {
  /** Text content */
  content: string;
  /** Start frame */
  startFrame: number;
  /** End frame */
  endFrame: number;
  /** Font size in pixels */
  fontSize: number;
  /** Font family */
  fontFamily: string;
  /** Text color (hex or rgb) */
  color: string;
  /** Text alignment */
  alignment: "left" | "center" | "right";
  /** Optional: animation type */
  animation?: "fade-in" | "slide-up" | "scale" | "none";
  /** Optional: animation duration in frames */
  animationDuration?: number;
}

export interface SceneImage {
  /** Image URL or path */
  url: string;
  /** Start frame */
  startFrame: number;
  /** End frame */
  endFrame: number;
  /** Optional: zoom effect (Ken Burns) */
  zoom?: {
    start: number;
    end: number;
    /** "in" or "out" */
    direction: "in" | "out";
  };
  /** Optional: pan effect */
  pan?: {
    startX: number;
    startY: number;
    endX: number;
    endY: number;
  };
  /** Optional: opacity animation */
  opacity?: {
    startOpacity: number;
    endOpacity: number;
  };
  /** Optional: text overlays on this image */
  textOverlays?: TextOverlay[];
}

export interface Scene {
  /** Unique scene identifier */
  id: string;
  /** Scene type */
  type: "image" | "title" | "transition";
  /** Duration in frames */
  duration: number;
  /** Scene-specific data */
  data: SceneImage | TitleScene | TransitionScene;
}

export interface TitleScene {
  /** Title text */
  title: string;
  /** Subtitle text */
  subtitle?: string;
  /** Background color or image URL */
  background: string;
  /** Font color */
  textColor: string;
  /** Optional: animation type */
  animation?: "fade" | "slide" | "scale";
}

export interface TransitionScene {
  /** Transition type */
  type: "fade" | "slide" | "wipe" | "dissolve";
  /** Transition color */
  color: string;
  /** Duration in frames */
  duration: number;
}

export interface VideoScript {
  /** Project name */
  name: string;
  /** Project description */
  description: string;
  /** Theme/style identifier */
  theme: "stoic" | "modern" | "cinematic" | string;
  /** Video format: "shorts" (9:16) or "video" (16:9) */
  format: "shorts" | "video";
  /** Frames per second */
  fps: number;
  /** Total duration in seconds */
  durationSeconds: number;
  /** Array of scenes */
  scenes: Scene[];
  /** Audio tracks */
  audioTracks: AudioTrack[];
  /** Optional: metadata */
  metadata?: {
    author?: string;
    createdAt?: string;
    tags?: string[];
  };
}

export interface CompositionConfig {
  /** Composition name */
  name: string;
  /** Component to render */
  component: React.ComponentType<any>;
  /** Duration in frames */
  durationInFrames: number;
  /** Frame rate */
  fps: number;
  /** Width in pixels */
  width: number;
  /** Height in pixels */
  height: number;
}
