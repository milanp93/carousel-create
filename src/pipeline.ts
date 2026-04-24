import { mkdir, writeFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import path from "node:path";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

import { fetchBlog } from "./fetchBlog";
import { draftCarousel } from "./draftCarousel";
import { draftCaptions } from "./draftCaptions";
import type { Captions, Carousel } from "./schema";

const ROOT = path.resolve(process.cwd());

export interface PipelineOpts {
  url: string;
  handle?: string;
  skipReview?: boolean;
  skipRender?: boolean;
  outDir?: string;
}

export async function runPipeline(opts: PipelineOpts): Promise<void> {
  console.log(`\nFetching ${opts.url}`);
  const post = await fetchBlog(opts.url);
  console.log(`  title: ${post.title}`);
  console.log(`  length: ${post.text.length} chars`);

  console.log(`\nDrafting carousel (claude-opus-4-7)`);
  const carousel = await draftCarousel(post, opts.handle);
  const slug = carousel.name;

  const carouselsDir = path.join(ROOT, "carousels");
  await mkdir(carouselsDir, { recursive: true });
  const jsonPath = path.join(carouselsDir, `${slug}.json`);
  await writeFile(jsonPath, JSON.stringify(carousel, null, 2), "utf8");
  console.log(`  wrote ${path.relative(ROOT, jsonPath)}`);

  printCarousel(carousel);

  if (!opts.skipReview) {
    const ok = await promptApproval();
    if (!ok) {
      console.log("Aborted before render. Edit the JSON and re-run with --skip-review.");
      return;
    }
  }

  const outputDir = opts.outDir ?? path.join(ROOT, "carousel-output", slug);
  await mkdir(outputDir, { recursive: true });

  if (!opts.skipRender) {
    console.log(`\nRendering slides to ${path.relative(ROOT, outputDir)}`);
    await renderCarousel(jsonPath, outputDir);
  }

  console.log(`\nDrafting platform captions`);
  const captions = await draftCaptions(post, carousel);
  const captionsPath = path.join(outputDir, "captions.md");
  await writeFile(captionsPath, formatCaptions(captions, post.url), "utf8");
  console.log(`  wrote ${path.relative(ROOT, captionsPath)}`);

  console.log(`\nDone. Output: ${path.relative(ROOT, outputDir)}`);
}

function printCarousel(c: Carousel): void {
  console.log(`\n— Draft: ${c.name} (${c.slides.length} slides, ${c.backgroundStyle}) —`);
  c.slides.forEach((s, i) => {
    console.log(`\nSlide ${i + 1} [${s.type}]`);
    console.log(JSON.stringify(s, null, 2));
  });
}

async function promptApproval(): Promise<boolean> {
  const rl = readline.createInterface({ input, output });
  try {
    const answer = (await rl.question("\nApprove and render? [y/N] ")).trim().toLowerCase();
    return answer === "y" || answer === "yes";
  } finally {
    rl.close();
  }
}

function renderCarousel(jsonPath: string, outputDir: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const child = spawn(
      "node",
      ["scripts/render-carousel.mjs", jsonPath, "--output", outputDir],
      { cwd: ROOT, stdio: "inherit" },
    );
    child.on("exit", (code) =>
      code === 0 ? resolve() : reject(new Error(`Render exited with code ${code}`)),
    );
  });
}

function formatCaptions(c: Captions, sourceUrl: string): string {
  const sections: Array<[string, string]> = [
    ["Instagram", c.instagram],
    ["Facebook", c.facebook],
    ["LinkedIn", c.linkedin],
    ["TikTok", c.tiktok],
    ["YouTube Shorts", c.youtube],
  ];
  const parts = [`# Captions\n\nSource: ${sourceUrl}\n`];
  for (const [name, body] of sections) {
    parts.push(`## ${name}\n\n${body}\n`);
  }
  return parts.join("\n");
}
