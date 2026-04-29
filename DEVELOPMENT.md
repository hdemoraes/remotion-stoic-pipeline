# Development Guide

This guide explains how to extend and customize the Remotion Stoic Pipeline for advanced use cases.

## Architecture Overview

The pipeline follows a modular, component-based architecture:

```
┌─────────────────────────────────────────────────────────┐
│                    Remotion Compositions                │
│            (StoicShort, StoicVideo, etc.)               │
└──────────────────────┬──────────────────────────────────┘
                       │
        ┌──────────────┼──────────────┐
        │              │              │
   ┌────▼────┐  ┌─────▼────┐  ┌─────▼────┐
   │  Scene  │  │   Text   │  │  Audio   │
   │Components│  │Components│  │Components│
   └────┬────┘  └─────┬────┘  └─────┬────┘
        │              │              │
        └──────────────┼──────────────┘
                       │
        ┌──────────────┴──────────────┐
        │                             │
   ┌────▼─────┐             ┌────────▼────┐
   │   Theme  │             │  JSON Script│
   │  Config  │             │   (Data)    │
   └──────────┘             └─────────────┘
```

## Component System

### Creating a New Component

1. **Create the component file** in `client/src/remotion/components/`:

```typescript
// client/src/remotion/components/CustomEffect.tsx
import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";

interface CustomEffectProps {
  startFrame: number;
  endFrame: number;
  children?: React.ReactNode;
}

export const CustomEffect: React.FC<CustomEffectProps> = ({
  startFrame,
  endFrame,
  children,
}) => {
  const frame = useCurrentFrame();
  const isActive = frame >= startFrame && frame < endFrame;

  if (!isActive) return null;

  const frameInScene = frame - startFrame;
  const progress = interpolate(
    frameInScene,
    [0, endFrame - startFrame],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }
  );

  return (
    <AbsoluteFill
      style={{
        opacity: progress,
        transform: `scale(${0.8 + progress * 0.2})`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
```

2. **Use in your composition**:

```typescript
import { CustomEffect } from "../components/CustomEffect";

export const StoicShortComposition: React.FC<Props> = ({ script }) => {
  return (
    <AbsoluteFill>
      <CustomEffect startFrame={0} endFrame={60}>
        {/* Your content */}
      </CustomEffect>
    </AbsoluteFill>
  );
};
```

## Theme System

### Creating a New Theme

1. **Create a theme file** in `client/src/remotion/themes/`:

```typescript
// client/src/remotion/themes/modern.ts
export const ModernTheme = {
  colors: {
    primary: "#1a1a1a",
    secondary: "#00ff00",
    accent: "#00cc00",
    dark: "#000000",
    light: "#ffffff",
    muted: "#666666",
  },
  fonts: {
    display: "Inter",
    body: "Inter",
    mono: "Courier New",
  },
  shadows: {
    soft: "0 2px 8px rgba(0, 0, 0, 0.1)",
    medium: "0 4px 16px rgba(0, 0, 0, 0.2)",
    deep: "0 8px 32px rgba(0, 0, 0, 0.3)",
  },
  animations: {
    fast: 15,
    normal: 30,
    slow: 60,
    verySlow: 120,
  },
};

export const ModernGradients = {
  background: "linear-gradient(135deg, #1a1a1a 0%, #333333 100%)",
  accent: "linear-gradient(90deg, #00ff00 0%, #00cc00 100%)",
};
```

2. **Create a composition using the theme**:

```typescript
// client/src/remotion/compositions/ModernShort.tsx
import { ModernTheme, ModernGradients } from "../themes/modern";

export const ModernShortComposition: React.FC<Props> = ({ script }) => {
  return (
    <AbsoluteFill style={{ background: ModernGradients.background }}>
      {/* Use ModernTheme colors and styles */}
    </AbsoluteFill>
  );
};
```

3. **Register in Root.tsx**:

```typescript
<Composition
  id="modern-short"
  component={ModernShortComposition}
  durationInFrames={1800}
  fps={30}
  width={1080}
  height={1920}
/>
```

## Advanced Animation Techniques

### Using Remotion's Easing Functions

```typescript
import { Easing, interpolate, useCurrentFrame } from "remotion";

const frame = useCurrentFrame();

// Linear
const linear = interpolate(frame, [0, 60], [0, 1], { easing: Easing.linear() });

// Cubic
const cubic = interpolate(frame, [0, 60], [0, 1], { easing: Easing.cubic() });

// Out
const out = interpolate(frame, [0, 60], [0, 1], { easing: Easing.out(Easing.cubic()) });

// In
const inEasing = interpolate(frame, [0, 60], [0, 1], { easing: Easing.in(Easing.cubic()) });

// InOut
const inOut = interpolate(frame, [0, 60], [0, 1], { easing: Easing.inOut(Easing.cubic()) });

// Spring
const spring = interpolate(frame, [0, 60], [0, 1], { easing: Easing.spring() });
```

### Creating Complex Animations

```typescript
import { AbsoluteFill, useCurrentFrame, interpolate, Easing, Sequence } from "remotion";

export const ComplexAnimation: React.FC = () => {
  const frame = useCurrentFrame();

  // Phase 1: Fade in (0-30 frames)
  const fadeIn = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Phase 2: Scale (30-60 frames)
  const scale = interpolate(frame, [30, 60], [1, 1.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic()),
  });

  // Phase 3: Rotate (60-90 frames)
  const rotate = interpolate(frame, [60, 90], [0, 360], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic()),
  });

  return (
    <AbsoluteFill
      style={{
        opacity: fadeIn,
        transform: `scale(${scale}) rotate(${rotate}deg)`,
      }}
    >
      {/* Content */}
    </AbsoluteFill>
  );
};
```

## Working with Audio

### Audio Synchronization

To sync text or effects with audio:

1. **Measure audio timing** using an audio editor
2. **Calculate frame numbers** at 30 FPS
3. **Set startFrame and endFrame** accordingly

```json
{
  "content": "Text that appears at specific audio point",
  "startFrame": 450,
  "endFrame": 900,
  "animation": "fade-in",
  "animationDuration": 30
}
```

### Audio Ducking

The system automatically ducks background music when voiceover plays:

```typescript
// VoiceoverTrack automatically ducks background music
<VoiceoverTrack
  url="/audio/voiceover.mp3"
  startFrame={0}
  volume={1}
  isDuckingActive={true}
  duckAmount={0.3}  // Reduce background to 30% volume
/>
```

## Performance Optimization

### Image Optimization

```typescript
// Use compressed formats
"url": "https://example.com/image.webp"  // Better than PNG

// Resize images to exact dimensions needed
// Shorts: 1080×1920
// Videos: 1920×1080

// Use CDN for faster loading
"url": "https://cdn.example.com/image.jpg"
```

### Reducing Render Time

1. **Lower frame rate** if not needed:
   ```typescript
   Config.setFps(24);  // Instead of 30
   ```

2. **Reduce resolution** during development:
   ```typescript
   Config.setDimensions(540, 960);  // Half resolution
   ```

3. **Limit effects**:
   - Use fewer simultaneous animations
   - Simplify Ken Burns effects
   - Reduce text shadow complexity

### Caching

Remotion automatically caches frames. To clear cache:

```bash
rm -rf .remotion_cache
```

## Scripting and Automation

### Generating Scripts Programmatically

```typescript
// scripts/generate-video.ts
import { VideoScript } from "@shared/types";

function generateScript(title: string, quotes: string[]): VideoScript {
  const scenes = quotes.map((quote, index) => ({
    id: `scene-${index}`,
    type: "image" as const,
    duration: 450,
    data: {
      url: `https://example.com/image-${index}.jpg`,
      zoom: { start: 1, end: 1.15, direction: "in" as const },
      textOverlays: [
        {
          content: quote,
          startFrame: 0,
          endFrame: 450,
          fontSize: 36,
          fontFamily: "Lora",
          color: "#F5F1ED",
          alignment: "center" as const,
          animation: "fade-in" as const,
          animationDuration: 30,
        },
      ],
    },
  }));

  return {
    name: title,
    description: `Generated video: ${title}`,
    theme: "stoic",
    format: "shorts",
    fps: 30,
    durationSeconds: 60,
    scenes,
    audioTracks: [
      {
        url: "/audio/voiceover.mp3",
        volume: 1,
        startTime: 0,
        fadeIn: 500,
        fadeOut: 500,
      },
    ],
  };
}

// Usage
const script = generateScript("My Video", [
  "Quote 1",
  "Quote 2",
  "Quote 3",
]);

console.log(JSON.stringify(script, null, 2));
```

## Type Safety

### Using TypeScript Types

All types are defined in `shared/types.ts`:

```typescript
import type { VideoScript, Scene, TextOverlay } from "@shared/types";

// Type-safe script creation
const script: VideoScript = {
  name: "My Video",
  description: "Description",
  theme: "stoic",
  format: "shorts",
  fps: 30,
  durationSeconds: 60,
  scenes: [],
  audioTracks: [],
};

// Type-safe scene creation
const scene: Scene = {
  id: "scene-1",
  type: "image",
  duration: 450,
  data: {
    url: "https://example.com/image.jpg",
    zoom: { start: 1, end: 1.15, direction: "in" },
    textOverlays: [],
  },
};
```

## Debugging

### Enable Debug Logging

```typescript
// In your component
console.log("Frame:", frame);
console.log("Progress:", progress);
console.log("Scene data:", scene);
```

### Use React DevTools

Install React DevTools browser extension to inspect component state and props.

### Check Remotion Logs

```bash
# Enable verbose logging
DEBUG=remotion:* pnpm dev
```

## Testing

### Unit Testing Components

```typescript
// client/src/remotion/components/__tests__/TextOverlay.test.tsx
import { render } from "@testing-library/react";
import { TextOverlay } from "../TextOverlay";

describe("TextOverlay", () => {
  it("renders text content", () => {
    const { getByText } = render(
      <TextOverlay
        content="Test text"
        startFrame={0}
        endFrame={60}
      />
    );
    expect(getByText("Test text")).toBeInTheDocument();
  });
});
```

## Deployment Considerations

### File Size

- Keep videos under 500MB for YouTube uploads
- Use H.264 codec for compatibility
- Aim for 1080p resolution for Shorts

### Format Specifications

**YouTube Shorts:**
- Resolution: 1080×1920 (9:16)
- Duration: 15-60 seconds
- Frame rate: 30fps
- Codec: H.264
- Audio: AAC

**YouTube Videos:**
- Resolution: 1920×1080 (16:9) or higher
- Duration: 10-15 minutes
- Frame rate: 30fps or 60fps
- Codec: H.264
- Audio: AAC

## Resources

- [Remotion Documentation](https://www.remotion.dev/docs)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Vite Documentation](https://vitejs.dev)

---

**Happy developing! 🚀**
