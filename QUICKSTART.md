# Quick Start Guide

Get your first Stoic video rendering in 5 minutes!

## 1. Start the Development Server

```bash
pnpm dev
```

Open `http://localhost:3000` in your browser.

## 2. Understand the Sample Script

The sample script is located at `client/public/scripts/sample-short.json`. It contains:

- **Intro Title Scene** (90 frames = 3 seconds)
- **Scene 1** with Ken Burns zoom and text overlay (450 frames = 15 seconds)
- **Scene 2** with slide-up text animation (450 frames = 15 seconds)
- **Outro Title Scene** (90 frames = 3 seconds)
- **Audio Tracks** for voiceover and background music

## 3. Create Your First Script

Copy the sample script and modify it:

```bash
cp client/public/scripts/sample-short.json client/public/scripts/my-video.json
```

Edit `my-video.json` and change:
- Scene content and text
- Image URLs (use your own images)
- Audio URLs (use your own audio files)

### Key Frame Durations (at 30 FPS)

| Duration | Frames |
|----------|--------|
| 1 second | 30 |
| 5 seconds | 150 |
| 15 seconds | 450 |
| 30 seconds | 900 |
| 60 seconds | 1800 |

## 4. Add Your Images

Place images in a publicly accessible location (e.g., cloud storage, CDN) and reference them in your script:

```json
"url": "https://your-domain.com/images/scene-01.jpg"
```

**Recommended dimensions:**
- Shorts: 1080×1920 (9:16)
- Videos: 1920×1080 (16:9)

## 5. Add Your Audio

Place audio files in a publicly accessible location and reference them:

```json
{
  "url": "https://your-domain.com/audio/voiceover.mp3",
  "volume": 1,
  "startTime": 0
}
```

## 6. Preview Your Video

1. In the browser, select the composition from the dropdown
2. Click "Play" to preview
3. Adjust timing and effects as needed

## 7. Render to MP4

```bash
npx remotion render stoic-short output.mp4
```

Your video will be saved as `output.mp4`.

## Common Customizations

### Change Text Animation

```json
"animation": "slide-up"  // Options: "fade-in", "slide-up", "scale", "none"
```

### Adjust Ken Burns Speed

```json
"zoom": {
  "start": 1,
  "end": 1.2,      // Larger = faster zoom
  "direction": "in"
}
```

### Change Text Color

```json
"color": "#D4AF37"  // Use hex colors
```

### Adjust Audio Volume

```json
"volume": 0.5  // 0 = silent, 1 = full volume
```

### Add Fade Effects to Audio

```json
"fadeIn": 500,   // Fade in over 500ms
"fadeOut": 500   // Fade out over 500ms
```

## Troubleshooting

### "Cannot find module" errors
- Run `pnpm install` to ensure all dependencies are installed
- Run `pnpm check` to verify TypeScript compilation

### Images not showing
- Check that image URLs are correct and accessible
- Use HTTPS URLs for security
- Ensure images are in supported formats (JPG, PNG, WebP)

### Audio not playing
- Verify audio URLs are correct
- Check audio format (MP3, WAV, OGG)
- Ensure audio files are accessible from the browser

### Text overlapping
- Adjust `fontSize` to make text smaller
- Increase scene `duration` to give more space
- Adjust text position using `position` property

## Next Steps

1. **Create multiple videos** using different scripts
2. **Experiment with themes** by creating new theme files
3. **Add custom components** for unique effects
4. **Automate script generation** from your content
5. **Set up batch rendering** for multiple videos

## Useful Commands

```bash
# Start development server
pnpm dev

# Type check
pnpm check

# Render a video
npx remotion render stoic-short output.mp4

# Render with custom settings
npx remotion render stoic-short output.mp4 --codec h264 --crf 18

# List available compositions
npx remotion compositions

# Preview in browser
pnpm dev
```

## Resources

- Full documentation: See `README.md`
- Remotion docs: https://www.remotion.dev/docs
- Sample script: `client/public/scripts/sample-short.json`

---

Happy video creating! 🎬
