# 🚀 Super Simple Quick Start

**No Remotion Studio needed. Just images → MP4.**

## One-Command Video Generation

### Step 1: Put Your Images in a Folder

```
C:\Users\hugod\Desktop\my-images\
  ├── 01.jpg
  ├── 02.jpg
  ├── 03.jpg
  └── 04.jpg
```

### Step 2: Generate Video (One Command!)

```bash
node scripts/quick-render.mjs --input "C:\Users\hugod\Desktop\my-images" --output my-video.mp4
```

### Step 3: Done!

Your video is ready: `my-video.mp4` → Upload to YouTube!

---

## Examples

### Basic (15 seconds per image)
```bash
node scripts/quick-render.mjs --input ./images --output video.mp4
```

### Long-form video (20 seconds per image)
```bash
node scripts/quick-render.mjs --input ./images --output video.mp4 --format video --duration 20
```

### With text overlay on every scene
```bash
node scripts/quick-render.mjs --input ./images --output video.mp4 --text "Ancient Wisdom for Modern Times"
```

### Shorts (9:16, 15 seconds per image)
```bash
node scripts/quick-render.mjs --input ./images --output shorts.mp4 --format shorts --duration 15
```

---

## What You Get

✅ Intro title scene  
✅ All your images with Ken Burns zoom effect  
✅ Professional Stoic theme (bronze, gold, marble)  
✅ Outro title scene  
✅ MP4 file ready for YouTube  

---

## Customization

After rendering, you can:
- Add voiceover audio
- Change text overlays
- Adjust animations
- Add background music

See `AUTOMATION.md` for advanced options.

---

## Troubleshooting

**"No images found"**
- Check folder path is correct
- Images must be: .jpg, .png, .webp, or .gif

**"Rendering failed"**
- Make sure you're in the project folder
- Try: `npm install ffmpeg-static`

**"Command not found"**
- Make sure you're in: `C:\Users\hugod\Desktop\remotion-stoic-pipeline`
- Run: `pnpm install`

---

## That's It!

Images → MP4 → YouTube. Done! 🎬
