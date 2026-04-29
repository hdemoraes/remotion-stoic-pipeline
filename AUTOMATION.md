# Automation Guide

This guide explains how to automatically generate videos from your images using the provided scripts.

## Quick Start

### 1. Generate a Video Script from Images

```bash
node scripts/generate-video-from-images.mjs --input ./my-images --output my-video
```

**Options:**
- `--input` (required): Path to folder containing your images
- `--output` (default: "generated-video"): Name for the output video
- `--format` (default: "shorts"): Video format - "shorts" (9:16) or "video" (16:9)
- `--text` (optional): Text overlay for all scenes
- `--duration` (default: 15): Seconds per image
- `--render` (optional): Automatically render to MP4 after generating script

### 2. Examples

**Generate a Shorts video from images:**
```bash
node scripts/generate-video-from-images.mjs --input ./images --output stoic-shorts --format shorts
```

**Generate with text overlay:**
```bash
node scripts/generate-video-from-images.mjs --input ./images --output my-video --text "Ancient Wisdom for Modern Times"
```

**Generate and immediately render to MP4:**
```bash
node scripts/generate-video-from-images.mjs --input ./images --output my-video --render
```

**Generate a long-form video (16:9):**
```bash
node scripts/generate-video-from-images.mjs --input ./images --output my-video --format video --duration 20
```

## Workflow

### Step 1: Prepare Your Images

Create a folder with your images:
```
my-images/
  ├── 01-scene.jpg
  ├── 02-scene.jpg
  ├── 03-scene.jpg
  └── 04-scene.jpg
```

Supported formats: JPG, PNG, WebP, GIF

**Image dimensions:**
- Shorts: 1080×1920 (9:16)
- Videos: 1920×1080 (16:9)

### Step 2: Generate Video Script

```bash
node scripts/generate-video-from-images.mjs --input ./my-images --output my-video --format shorts
```

This creates: `client/public/scripts/my-video.json`

### Step 3: Preview in Remotion Studio

```bash
pnpm studio
```

In Remotion Studio:
1. Select composition: **stoic-short** or **stoic-video**
2. In the **Props** panel on the right, change `scriptPath` to: `/scripts/my-video.json`
3. Click **Reload** to preview your video

### Step 4: Customize (Optional)

Edit `client/public/scripts/my-video.json` to:
- Change text overlays
- Adjust animation speeds
- Add audio tracks
- Modify colors and fonts

### Step 5: Render to MP4

```bash
npx remotion render stoic-short output.mp4
```

Or with custom props:
```bash
npx remotion render stoic-short output.mp4 --props '{"scriptPath":"/scripts/my-video.json"}'
```

## Batch Rendering

Render all scripts in `client/public/scripts/` to MP4:

```bash
node scripts/batch-render.mjs
```

**Options:**
- `--format` (default: "shorts"): "shorts" or "video"
- `--output-dir` (default: "./rendered-videos"): Output directory for MP4 files

**Examples:**

```bash
# Render all Shorts to ./rendered-videos
node scripts/batch-render.mjs --format shorts

# Render all videos to custom directory
node scripts/batch-render.mjs --format video --output-dir ./my-videos
```

## Advanced: Adding Audio

After generating the script, edit `client/public/scripts/my-video.json` and add audio:

```json
"audioTracks": [
  {
    "url": "https://your-storage.com/voiceover.mp3",
    "volume": 1,
    "startTime": 0,
    "fadeIn": 500,
    "fadeOut": 500
  },
  {
    "url": "https://your-storage.com/background-music.mp3",
    "volume": 0.3,
    "startTime": 0,
    "fadeIn": 1000,
    "fadeOut": 1000
  }
]
```

**Audio requirements:**
- Format: MP3, WAV, OGG
- Must be publicly accessible (use cloud storage like AWS S3, Google Cloud Storage, etc.)
- Volume: 0 (silent) to 1 (full volume)

## Customizing Generated Scripts

The generated JSON script can be customized:

### Change Text Overlay

```json
"textOverlays": [
  {
    "content": "Your custom text",
    "startFrame": 0,
    "endFrame": 450,
    "fontSize": 48,
    "fontFamily": "Playfair Display",
    "color": "#D4AF37",
    "alignment": "center",
    "animation": "fade-in",
    "animationDuration": 30
  }
]
```

### Animation Options

- `"fade-in"`: Fade in effect
- `"slide-up"`: Slide up from bottom
- `"scale"`: Scale up effect
- `"none"`: No animation

### Font Options

- `"Lora"`: Serif font (default)
- `"Playfair Display"`: Display font
- `"Inter"`: Sans-serif font
- `"Courier New"`: Monospace font

### Adjust Ken Burns Zoom

```json
"zoom": {
  "start": 1,
  "end": 1.2,      // Larger = faster zoom
  "direction": "in" // or "out"
}
```

## Troubleshooting

### "No images found"
- Check that your image folder path is correct
- Ensure images have supported extensions (.jpg, .png, .webp, .gif)

### "Script not loading in Remotion Studio"
- Make sure the script path starts with `/scripts/`
- Check that the JSON file is valid (use a JSON validator)
- Refresh the browser

### "Rendering fails"
- Ensure you have ffmpeg installed: `npm install ffmpeg-static`
- Check that image URLs are accessible
- Try rendering with a smaller resolution first

### "Audio not playing"
- Verify audio URLs are publicly accessible
- Check audio format (MP3 recommended)
- Ensure volume is not set to 0

## Complete Workflow Example

```bash
# 1. Create a folder with your images
mkdir my-stoic-video
cp ~/Desktop/scene-*.jpg my-stoic-video/

# 2. Generate video script
node scripts/generate-video-from-images.mjs --input ./my-stoic-video --output stoic-episode-1 --format shorts

# 3. Preview in Remotion Studio
pnpm studio
# Then in browser: set scriptPath to /scripts/stoic-episode-1.json

# 4. Render to MP4
npx remotion render stoic-short stoic-episode-1.mp4

# 5. Upload to YouTube!
```

## Next Steps

1. **Automate text generation**: Create a script that generates text overlays from a CSV or JSON file
2. **Add voiceover generation**: Integrate with Google Cloud TTS or ElevenLabs to auto-generate voiceovers
3. **Batch upload**: Create a script that uploads rendered videos directly to YouTube
4. **Custom themes**: Create additional themes for different video styles

---

**Questions?** Check the main README.md or DEVELOPMENT.md for more details.
