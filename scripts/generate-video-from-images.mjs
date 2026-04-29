#!/usr/bin/env node

/**
 * Video Generation Script
 * Automatically generates Remotion video scripts from images in a folder
 * 
 * Usage:
 *   node scripts/generate-video-from-images.mjs --input ./images --output my-video --format shorts --text "Your quote here"
 * 
 * Options:
 *   --input      Path to folder with images (required)
 *   --output     Output video name without extension (default: "generated-video")
 *   --format     Video format: "shorts" or "video" (default: "shorts")
 *   --text       Text overlay for all scenes (optional)
 *   --duration   Duration per scene in seconds (default: 15)
 *   --render     Render to MP4 after generating script (default: false)
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { execSync } from "child_process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.join(__dirname, "..");

// Parse command line arguments
const args = process.argv.slice(2);
const options = {
  input: null,
  output: "generated-video",
  format: "shorts",
  text: null,
  duration: 15,
  render: false,
};

for (let i = 0; i < args.length; i++) {
  if (args[i] === "--input") options.input = args[++i];
  if (args[i] === "--output") options.output = args[++i];
  if (args[i] === "--format") options.format = args[++i];
  if (args[i] === "--text") options.text = args[++i];
  if (args[i] === "--duration") options.duration = parseInt(args[++i]);
  if (args[i] === "--render") options.render = true;
}

// Validate input
if (!options.input) {
  console.error("❌ Error: --input is required");
  console.error("Usage: node scripts/generate-video-from-images.mjs --input ./images --output my-video");
  process.exit(1);
}

const inputPath = path.resolve(options.input);
if (!fs.existsSync(inputPath)) {
  console.error(`❌ Error: Input folder not found: ${inputPath}`);
  process.exit(1);
}

// Get all image files
const imageExtensions = [".jpg", ".jpeg", ".png", ".webp", ".gif"];
const imageFiles = fs
  .readdirSync(inputPath)
  .filter((file) => imageExtensions.includes(path.extname(file).toLowerCase()))
  .sort();

if (imageFiles.length === 0) {
  console.error(`❌ Error: No images found in ${inputPath}`);
  process.exit(1);
}

console.log(`✅ Found ${imageFiles.length} images`);

// Calculate video parameters
const frameDuration = options.duration * 30; // 30 FPS
const totalFrames = imageFiles.length * frameDuration;
const totalSeconds = totalFrames / 30;

let width = 1080;
let height = 1920;
let compositionId = "stoic-short";

if (options.format === "video") {
  width = 1920;
  height = 1080;
  compositionId = "stoic-video";
}

console.log(`📹 Video format: ${options.format} (${width}×${height})`);
console.log(`⏱️  Duration per scene: ${options.duration}s`);
console.log(`📊 Total duration: ${totalSeconds}s (${totalFrames} frames)`);

// Generate scenes
const scenes = [];

// Add intro title
scenes.push({
  id: "intro-title",
  type: "title",
  duration: 90,
  data: {
    title: options.output.replace(/-/g, " ").toUpperCase(),
    subtitle: "Stoic Wisdom",
    background: "linear-gradient(135deg, #8B7355 0%, #D4AF37 50%, #8B7355 100%)",
    textColor: "#F5F1ED",
  },
});

// Add image scenes
imageFiles.forEach((file, index) => {
  const imagePath = path.join(inputPath, file);
  const imageUrl = `file://${imagePath.replace(/\\/g, "/")}`;

  scenes.push({
    id: `scene-${index + 1}`,
    type: "image",
    duration: frameDuration,
    data: {
      url: imageUrl,
      zoom: {
        start: 1,
        end: 1.15,
        direction: "in",
      },
      textOverlays: options.text
        ? [
            {
              content: options.text,
              startFrame: 0,
              endFrame: frameDuration,
              fontSize: 36,
              fontFamily: "Lora",
              color: "#F5F1ED",
              alignment: "center",
              animation: "fade-in",
              animationDuration: 30,
            },
          ]
        : [],
    },
  });
});

// Add outro title
scenes.push({
  id: "outro-title",
  type: "title",
  duration: 90,
  data: {
    title: "Thank You",
    subtitle: "Subscribe for more",
    background: "linear-gradient(135deg, #2C2416 0%, #8B7355 100%)",
    textColor: "#F5F1ED",
  },
});

// Create video script
const videoScript = {
  name: options.output.replace(/-/g, " "),
  description: `Auto-generated video from ${imageFiles.length} images`,
  theme: "stoic",
  format: options.format,
  fps: 30,
  durationSeconds: totalSeconds + 3, // +3 for intro/outro
  scenes,
  audioTracks: [],
  metadata: {
    author: "Auto-generated",
    createdAt: new Date().toISOString().split("T")[0],
    imageCount: imageFiles.length,
    generatedBy: "generate-video-from-images.mjs",
  },
};

// Save script
const scriptsDir = path.join(projectRoot, "client/public/scripts");
if (!fs.existsSync(scriptsDir)) {
  fs.mkdirSync(scriptsDir, { recursive: true });
}

const scriptPath = path.join(scriptsDir, `${options.output}.json`);
fs.writeFileSync(scriptPath, JSON.stringify(videoScript, null, 2));

console.log(`\n✅ Script generated: ${scriptPath}`);
console.log(`\n📝 To preview in Remotion Studio:`);
console.log(`   1. Open Remotion Studio (pnpm studio)`);
console.log(`   2. In the Props panel, set scriptPath to: /scripts/${options.output}.json`);
console.log(`   3. Click Reload to preview\n`);

// Render if requested
if (options.render) {
  console.log(`🎬 Rendering video...`);
  try {
    const outputPath = path.join(projectRoot, `${options.output}.mp4`);
    const command = `npx remotion render ${compositionId} "${outputPath}" --props '{"scriptPath":"/scripts/${options.output}.json"}'`;
    console.log(`Running: ${command}\n`);
    execSync(command, { stdio: "inherit", cwd: projectRoot });
    console.log(`\n✅ Video rendered: ${outputPath}`);
  } catch (error) {
    console.error(`\n❌ Rendering failed. You can render manually with:`);
    console.error(`   npx remotion render ${compositionId} output.mp4 --props '{"scriptPath":"/scripts/${options.output}.json"}'`);
  }
}

console.log(`\n📚 Next steps:`);
console.log(`   1. Add your voiceover audio to the audioTracks array in ${scriptPath}`);
console.log(`   2. Customize text overlays and animations`);
console.log(`   3. Render to MP4: npx remotion render ${compositionId} output.mp4`);
