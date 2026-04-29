#!/usr/bin/env node

/**
 * Quick Render Script
 * One-command video generation from images to MP4
 *
 * Usage:
 *   node scripts/quick-render.mjs --input ./images --output my-video.mp4
 *   node scripts/quick-render.mjs --input ./images --output my-video.mp4 --format shorts --duration 7
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { execSync } from "child_process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.join(__dirname, "..");

const args = process.argv.slice(2);
const options = {
  input: null,
  output: "output.mp4",
  format: "shorts",
  duration: 7,
  text: null,
};

for (let i = 0; i < args.length; i++) {
  if (args[i] === "--input") options.input = args[++i];
  if (args[i] === "--output") options.output = args[++i];
  if (args[i] === "--format") options.format = args[++i];
  if (args[i] === "--duration") options.duration = parseInt(args[++i]);
  if (args[i] === "--text") options.text = args[++i];
}

if (!options.input) {
  console.error("❌ Error: --input is required");
  console.error("Usage: node scripts/quick-render.mjs --input ./images --output my-video.mp4");
  process.exit(1);
}

const inputPath = path.resolve(options.input);
if (!fs.existsSync(inputPath)) {
  console.error(`❌ Error: Input folder not found: ${inputPath}`);
  process.exit(1);
}

const imageExtensions = [".jpg", ".jpeg", ".png", ".webp", ".gif"];
const imageFiles = fs
  .readdirSync(inputPath)
  .filter((file) => imageExtensions.includes(path.extname(file).toLowerCase()))
  .sort();

if (imageFiles.length === 0) {
  console.error(`❌ Error: No images found in ${inputPath}`);
  process.exit(1);
}

console.log(`\n🎬 Quick Video Renderer`);
console.log(`📁 Images: ${imageFiles.length}`);
console.log(`⏱️  Duration per image: ${options.duration}s`);
console.log(`📹 Format: ${options.format}`);

// Copy images to public folder so Remotion can serve them
const publicImagesDir = path.join(projectRoot, "client/public/images");
if (!fs.existsSync(publicImagesDir)) fs.mkdirSync(publicImagesDir, { recursive: true });
imageFiles.forEach((file) => {
  fs.copyFileSync(path.join(inputPath, file), path.join(publicImagesDir, file));
});
console.log(`📂 Images copied to public/images/`);

const frameDuration = options.duration * 30;
const zoomPresets = ["mediumZoomIn", "zoomOut", "zoomInPan", "subtleZoomIn", "gentlePanRight", "gentlePanLeft", "dramaticZoomIn"];
const scenes = [];

imageFiles.forEach((file, index) => {
  const preset = zoomPresets[index % zoomPresets.length];
  scenes.push({
    id: `scene-${index + 1}`,
    type: "image",
    duration: frameDuration,
    data: {
      url: `/images/${file}`,
      zoom: { start: 1, end: 1.08, direction: "in" },
      preset,
      textOverlays: options.text
        ? [{ content: options.text, startFrame: 0, endFrame: frameDuration, fontSize: 36, fontFamily: "Lora", color: "#F5F1ED", alignment: "center", animation: "fade-in", animationDuration: 30 }]
        : [],
    },
  });
});

const videoScript = {
  name: path.basename(options.output, ".mp4"),
  description: `Generated from ${imageFiles.length} images`,
  theme: "stoic",
  format: options.format,
  fps: 30,
  durationSeconds: (scenes.reduce((sum, s) => sum + s.duration, 0) / 30),
  scenes,
  audioTracks: [],
};

const tempScriptName = `temp-${Date.now()}`;
const scriptsDir = path.join(projectRoot, "client/public/scripts");
if (!fs.existsSync(scriptsDir)) fs.mkdirSync(scriptsDir, { recursive: true });

const scriptPath = path.join(scriptsDir, `${tempScriptName}.json`);
fs.writeFileSync(scriptPath, JSON.stringify(videoScript, null, 2));

console.log(`\n✅ Script generated`);
console.log(`🎬 Rendering video...`);

const compositionId = options.format === "video" ? "stoic-video" : "stoic-short";
const outputPath = path.resolve(options.output);

try {
  const command = `npx remotion render ${compositionId} "${outputPath}" --public-dir=./client/public --props '{"scriptPath":"/scripts/${tempScriptName}.json"}'`;
  execSync(command, { stdio: "inherit", cwd: projectRoot });

  console.log(`\n✅ Video rendered successfully!`);
  console.log(`📁 Output: ${outputPath}`);
  console.log(`\n🚀 Ready to upload to YouTube!\n`);

  setTimeout(() => {
    try { fs.unlinkSync(scriptPath); } catch (e) { /* ignore */ }
  }, 1000);
} catch (error) {
  console.error(`\n❌ Rendering failed`);
  console.error(`Make sure pnpm studio has been run at least once to build the bundle`);
  process.exit(1);
}
