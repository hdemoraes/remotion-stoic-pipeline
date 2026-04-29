#!/usr/bin/env node

/**
 * Batch Render Script
 * Renders all video scripts in the scripts folder to MP4
 * 
 * Usage:
 *   node scripts/batch-render.mjs
 *   node scripts/batch-render.mjs --format shorts
 *   node scripts/batch-render.mjs --output-dir ./videos
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { execSync } from "child_process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.join(__dirname, "..");

// Parse arguments
const args = process.argv.slice(2);
const options = {
  format: "shorts",
  outputDir: path.join(projectRoot, "rendered-videos"),
};

for (let i = 0; i < args.length; i++) {
  if (args[i] === "--format") options.format = args[++i];
  if (args[i] === "--output-dir") options.outputDir = args[++i];
}

// Get all script files
const scriptsDir = path.join(projectRoot, "client/public/scripts");
const scripts = fs
  .readdirSync(scriptsDir)
  .filter((file) => file.endsWith(".json"))
  .map((file) => ({
    name: file.replace(".json", ""),
    path: path.join(scriptsDir, file),
  }));

if (scripts.length === 0) {
  console.error("❌ No scripts found in client/public/scripts/");
  process.exit(1);
}

console.log(`📹 Found ${scripts.length} scripts to render\n`);

// Create output directory
if (!fs.existsSync(options.outputDir)) {
  fs.mkdirSync(options.outputDir, { recursive: true });
}

// Determine composition ID
const compositionId = options.format === "video" ? "stoic-video" : "stoic-short";

// Render each script
let successCount = 0;
let failureCount = 0;

for (const script of scripts) {
  console.log(`🎬 Rendering: ${script.name}`);

  try {
    const outputPath = path.join(options.outputDir, `${script.name}.mp4`);
    const command = `npx remotion render ${compositionId} "${outputPath}" --props '{"scriptPath":"/scripts/${script.name}.json"}'`;

    execSync(command, { stdio: "pipe", cwd: projectRoot });

    console.log(`   ✅ Saved to: ${outputPath}\n`);
    successCount++;
  } catch (error) {
    console.log(`   ❌ Failed to render\n`);
    failureCount++;
  }
}

// Summary
console.log(`\n📊 Rendering Summary:`);
console.log(`   ✅ Successful: ${successCount}`);
console.log(`   ❌ Failed: ${failureCount}`);
console.log(`   📁 Output directory: ${options.outputDir}`);
