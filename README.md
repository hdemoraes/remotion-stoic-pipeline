# Remotion Stoic Video Pipeline

A professional, modular video production pipeline built with **Remotion** for creating YouTube Shorts and long-form videos with a classical Stoic aesthetic. This system is designed for easy automation and high-quality cinematic output.

## 🎯 Project Overview

This pipeline enables you to:
- **Create YouTube Shorts** (9:16 vertical, 30-60 seconds) with professional cinematic effects
- **Produce long-form videos** (16:9 horizontal, 10-15 minutes) with consistent styling
- **Automate video generation** from JSON-based scripts
- **Sync voiceovers** with background music and automatic ducking
- **Apply cinematic effects** like Ken Burns zoom, text animations, and smooth transitions
- **Easily adapt themes** for different video styles in the future

## 📁 Project Structure

```
remotion-stoic-pipeline/
├── client/
│   ├── src/
│   │   ├── remotion/
│   │   │   ├── Root.tsx                 # Composition registry
│   │   │   ├── themes/
│   │   │   │   └── stoic.ts             # Stoic theme configuration
│   │   │   ├── components/
│   │   │   │   ├── ImageScene.tsx       # Image rendering with effects
│   │   │   │   ├── TextOverlay.tsx      # Text animations
│   │   │   │   └── AudioManager.tsx     # Audio handling & ducking
│   │   │   └── compositions/
│   │   │       ├── StoicShort.tsx       # Shorts composition (9:16)
│   │   │       └── StoicVideo.tsx       # Long-form composition (16:9)
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── public/
│   │   └── scripts/
│   │       ├── sample-short.json        # Example Shorts script
│   │       └── sample-video.json        # Example long-form script
│   └── index.html
├── shared/
│   └── types.ts                         # TypeScript types for scripts
├── remotion.config.ts                   # Remotion configuration
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Type check
pnpm check
```

### Development Server

The dev server runs on `http://localhost:3000`. You can preview your Remotion compositions and test scripts in real-time.

## 📝 Creating Videos with JSON Scripts

Videos are defined using JSON script files. Each script contains scenes, text overlays, and audio tracks.

### Script Structure

```json
{
  "name": "Video Title",
  "description": "Video description",
  "theme": "stoic",
  "format": "shorts",
  "fps": 30,
  "durationSeconds": 60,
  "scenes": [
    {
      "id": "intro",
      "type": "title",
      "duration": 90,
      "data": {
        "title": "Main Title",
        "subtitle": "Subtitle text",
        "background": "linear-gradient(...)",
        "textColor": "#F5F1ED"
      }
    },
    {
      "id": "scene-1",
      "type": "image",
      "duration": 450,
      "data": {
        "url": "https://example.com/image.jpg",
        "zoom": {
          "start": 1,
          "end": 1.15,
          "direction": "in"
        },
        "textOverlays": [
          {
            "content": "Quote text here",
            "startFrame": 0,
            "endFrame": 450,
            "fontSize": 36,
            "fontFamily": "Lora",
            "color": "#F5F1ED",
            "alignment": "center",
            "animation": "fade-in",
            "animationDuration": 30
          }
        ]
      }
    }
  ],
  "audioTracks": [
    {
      "url": "/audio/voiceover.mp3",
      "volume": 1,
      "startTime": 0,
      "fadeIn": 500,
      "fadeOut": 500
    },
    {
      "url": "/audio/background-music.mp3",
      "volume": 0.3,
      "startTime": 0,
      "fadeIn": 1000,
      "fadeOut": 1000
    }
  ]
}
```

### Scene Types

#### 1. **Title Scene**
Displays a centered title with optional subtitle on a background.

```json
{
  "type": "title",
  "duration": 90,
  "data": {
    "title": "The Stoic Mind",
    "subtitle": "Ancient Wisdom for Modern Times",
    "background": "linear-gradient(135deg, #8B7355 0%, #D4AF37 50%, #8B7355 100%)",
    "textColor": "#F5F1ED"
  }
}
```

#### 2. **Image Scene**
Displays an image with optional Ken Burns zoom, pan, and text overlays.

```json
{
  "type": "image",
  "duration": 450,
  "data": {
    "url": "https://example.com/image.jpg",
    "zoom": {
      "start": 1,
      "end": 1.15,
      "direction": "in"
    },
    "pan": {
      "startX": -20,
      "startY": -10,
      "endX": 20,
      "endY": 10
    },
    "opacity": {
      "startOpacity": 1,
      "endOpacity": 0.8
    },
    "textOverlays": [...]
  }
}
```

### Text Overlay Properties

| Property | Type | Description |
|----------|------|-------------|
| `content` | string | The text to display |
| `startFrame` | number | When to start showing (0-based) |
| `endFrame` | number | When to stop showing |
| `fontSize` | number | Font size in pixels |
| `fontFamily` | string | Font family name |
| `color` | string | Text color (hex or rgb) |
| `alignment` | string | "left", "center", or "right" |
| `animation` | string | "fade-in", "slide-up", "scale", or "none" |
| `animationDuration` | number | Animation duration in frames |

### Audio Tracks

The system supports multiple audio tracks with automatic ducking:

- **Voiceover tracks**: Primary audio, automatically ducks background music
- **Background music**: Reduced volume when voiceover is playing

```json
{
  "url": "/audio/voiceover.mp3",
  "volume": 1,
  "startTime": 0,
  "fadeIn": 500,
  "fadeOut": 500
}
```

## 🎨 Stoic Theme

The Stoic theme features a classical Greek/Roman aesthetic with:

### Color Palette
- **Primary**: #8B7355 (Warm bronze/tan)
- **Secondary**: #D4AF37 (Gold accent)
- **Accent**: #C0A080 (Light bronze)
- **Dark**: #2C2416 (Deep charcoal)
- **Light**: #F5F1ED (Cream/off-white)

### Typography
- **Display**: Playfair Display (elegant serif for titles)
- **Body**: Lora (readable serif for body text)
- **Mono**: JetBrains Mono (monospace accents)

### Cinematic Effects

#### Ken Burns Zoom
Slow, cinematic zoom effect on images:

```json
"zoom": {
  "start": 1,      // Initial scale
  "end": 1.15,     // Final scale
  "direction": "in" // "in" or "out"
}
```

#### Text Animations
- **fade-in**: Smooth opacity transition
- **slide-up**: Slides up while fading in
- **scale**: Scales from 0.8 to 1 while fading in
- **none**: No animation

## 🔧 Customization

### Creating a New Theme

1. Create a new theme file in `client/src/remotion/themes/`:

```typescript
// client/src/remotion/themes/modern.ts
export const ModernTheme = {
  colors: {
    primary: "#1a1a1a",
    secondary: "#00ff00",
    // ... more colors
  },
  fonts: {
    display: "Inter",
    body: "Inter",
    // ... more fonts
  },
  // ... more theme properties
};
```

2. Create a new composition component:

```typescript
// client/src/remotion/compositions/ModernShort.tsx
export const ModernShortComposition: React.FC<Props> = ({ script }) => {
  // Use ModernTheme instead of StoicTheme
  return (
    <AbsoluteFill style={{ background: ModernTheme.colors.dark }}>
      {/* Render scenes */}
    </AbsoluteFill>
  );
};
```

3. Register in `Root.tsx`:

```typescript
<Composition
  id="modern-short"
  component={ModernShortComposition}
  // ... config
/>
```

### Adding Custom Effects

Create new components in `client/src/remotion/components/` and use Remotion's animation utilities:

```typescript
import { interpolate, useCurrentFrame, Easing } from "remotion";

export const CustomEffect: React.FC<Props> = ({ startFrame, endFrame }) => {
  const frame = useCurrentFrame();
  
  const value = interpolate(
    frame,
    [startFrame, endFrame],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }
  );
  
  return <div style={{ opacity: value }}>...</div>;
};
```

## 📊 Frame Calculations

All durations in scripts are in **frames** (not seconds). At 30 FPS:

| Duration | Frames |
|----------|--------|
| 0.5s | 15 |
| 1s | 30 |
| 2s | 60 |
| 5s | 150 |
| 10s | 300 |
| 30s | 900 |
| 60s | 1800 |

## 🎬 Rendering Videos

### Preview in Development

1. Start the dev server: `pnpm dev`
2. Open `http://localhost:3000`
3. Select a composition from the dropdown
4. Preview in real-time

### Export to Video

Using Remotion CLI:

```bash
# Render a specific composition
npx remotion render stoic-short output.mp4

# With custom settings
npx remotion render stoic-short output.mp4 \
  --codec h264 \
  --crf 18 \
  --audio-codec aac
```

## 🔄 Workflow for Creating Videos

### Step 1: Prepare Assets
- Generate or collect images (9:16 for Shorts, 16:9 for videos)
- Record or generate voiceover audio (MP3 or WAV)
- Prepare background music (MP3 or WAV)

### Step 2: Create Script
- Write your script JSON based on the structure above
- Save to `client/public/scripts/your-video.json`
- Test with sample images/audio first

### Step 3: Preview
- Start dev server: `pnpm dev`
- Select composition and preview
- Adjust timing, text, and effects as needed

### Step 4: Render
- Use Remotion CLI to render the final video
- Adjust codec and quality settings as needed

### Step 5: Post-Production (Future)
- Add YouTube metadata
- Create thumbnails
- Schedule uploads

## 📚 Key Components Reference

### ImageScene Component
Renders images with Ken Burns effects, panning, and opacity animations.

**Props:**
- `scene`: SceneImage object with URL and effects
- `startFrame`: When to start rendering

### TextOverlay Component
Renders animated text with various entrance animations.

**Props:**
- `content`: Text to display
- `startFrame`, `endFrame`: Duration
- `fontSize`, `fontFamily`, `color`: Styling
- `animation`: "fade-in", "slide-up", "scale", or "none"

### AudioTrack Component
Renders audio with fade in/out effects.

**Props:**
- `url`: Audio file URL
- `volume`: Volume level (0-1)
- `startFrame`, `endFrame`: Duration
- `fadeIn`, `fadeOut`: Fade durations in frames

### VoiceoverTrack Component
Specialized audio component with automatic background music ducking.

### BackgroundMusicTrack Component
Specialized audio component that automatically reduces volume when voiceover plays.

## 🤖 Future Automation

This pipeline is designed for easy automation:

1. **Script Generation**: Create a script generator that takes text input and generates JSON
2. **Voiceover Generation**: Integrate text-to-speech APIs
3. **Image Generation**: Use AI image generation for scene backgrounds
4. **Batch Rendering**: Process multiple scripts automatically
5. **YouTube Upload**: Automate uploading to YouTube with metadata

## 🛠️ Troubleshooting

### Images Not Loading
- Ensure image URLs are accessible (CORS-enabled)
- Use absolute URLs, not relative paths
- Check browser console for 404 errors

### Audio Not Playing
- Verify audio file URLs are correct
- Check audio format (MP3, WAV, OGG supported)
- Ensure audio is not muted in browser

### Text Not Visible
- Check text color against background brightness
- Verify font is loaded (use web-safe fonts or Google Fonts)
- Ensure text overlay duration matches scene duration

### Performance Issues
- Reduce image resolution
- Lower frame rate if not needed
- Limit number of simultaneous effects
- Use compressed image formats (WebP, JPEG)

## 📖 Resources

- [Remotion Documentation](https://www.remotion.dev/docs)
- [Remotion API Reference](https://www.remotion.dev/api)
- [YouTube Shorts Specifications](https://support.google.com/youtube/answer/7127767)
- [YouTube Video Specifications](https://support.google.com/youtube/answer/1722171)

## 📝 License

MIT

## 🤝 Contributing

This is a personal project, but feel free to fork and customize for your needs!

---

**Built with ❤️ using Remotion, React, and TypeScript**
