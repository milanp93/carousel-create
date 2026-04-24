#!/usr/bin/env node
// Render a carousel JSON file to PNGs (and MP4s for showcase slides).
// Usage: node scripts/render-carousel.mjs path/to/carousel.json --output ./out
import { bundle } from "@remotion/bundler";
import { renderStill, renderMedia, selectComposition } from "@remotion/renderer";
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function parseArgs(argv) {
  const args = argv.slice(2);
  let input = null;
  let output = null;
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--output" || a === "-o") {
      output = args[++i];
    } else if (!input) {
      input = a;
    }
  }
  if (!input) {
    console.error("Usage: render-carousel.mjs <carousel.json> --output <dir>");
    process.exit(1);
  }
  return { input: path.resolve(input), output: path.resolve(output ?? "./carousel-output") };
}

// BezimeniIT brand lock — identical to src/draftCarousel.ts
const BRAND_COLOR = "#CADD57";
const BG = "dark";

async function main() {
  const { input, output } = parseArgs(process.argv);
  const carousel = JSON.parse(await readFile(input, "utf8"));
  // Force brand identity regardless of what's stored in older JSON files.
  if (carousel.brandColor !== BRAND_COLOR) {
    console.log(`  · overriding brandColor ${carousel.brandColor} → ${BRAND_COLOR}`);
    carousel.brandColor = BRAND_COLOR;
  }
  if (carousel.backgroundStyle !== BG) {
    console.log(`  · overriding backgroundStyle ${carousel.backgroundStyle} → ${BG}`);
    carousel.backgroundStyle = BG;
  }
  await mkdir(output, { recursive: true });

  console.log(`Bundling Remotion project…`);
  const serveUrl = await bundle({
    entryPoint: path.join(ROOT, "remotion/Root.tsx"),
    webpackOverride: (c) => c,
  });

  const pad = (n) => String(n).padStart(2, "0");

  for (let i = 0; i < carousel.slides.length; i++) {
    const slide = carousel.slides[i];
    const base = `slide-${pad(i + 1)}-${slide.type}`;
    const inputProps = {
      slide,
      brandColor: carousel.brandColor,
      backgroundStyle: carousel.backgroundStyle,
      slideNumber: i + 1,
      totalSlides: carousel.slides.length,
    };

    if (slide.type === "showcase") {
      const out = path.join(output, `${base}.mp4`);
      const fps = 30;
      const durationInFrames = Math.max(1, Math.round((slide.mediaDuration ?? 3) * fps));
      const composition = await selectComposition({
        serveUrl,
        id: "Slide",
        inputProps,
      });
      await renderMedia({
        composition: { ...composition, durationInFrames, fps, width: 1080, height: 1350 },
        serveUrl,
        codec: "h264",
        outputLocation: out,
        inputProps,
      });
      console.log(`  ✓ ${path.relative(ROOT, out)}`);
    } else {
      const out = path.join(output, `${base}.png`);
      const composition = await selectComposition({
        serveUrl,
        id: "Slide",
        inputProps,
      });
      await renderStill({
        composition,
        serveUrl,
        output: out,
        inputProps,
        imageFormat: "png",
      });
      console.log(`  ✓ ${path.relative(ROOT, out)}`);
    }
  }

  console.log(`\nRendered ${carousel.slides.length} slides to ${path.relative(ROOT, output)}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
