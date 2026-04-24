import "dotenv/config";
import { Command } from "commander";
import { runPipeline } from "./pipeline";

const program = new Command();

program
  .name("carousel")
  .description("Blog URL -> BezimenIT Instagram carousel + per-platform captions")
  .argument("<url>", "blog post URL")
  .option("-h, --handle <handle>", "Instagram handle for CTA slide", "@bezimeniit")
  .option("--skip-review", "skip the manual approval gate", false)
  .option("--skip-render", "only draft JSON + captions, don't render PNGs", false)
  .option("-o, --out <dir>", "override output directory")
  .action(async (url: string, opts) => {
    try {
      await runPipeline({
        url,
        handle: opts.handle,
        skipReview: opts.skipReview,
        skipRender: opts.skipRender,
        outDir: opts.out,
      });
    } catch (err) {
      console.error("\n[error]", err instanceof Error ? err.message : err);
      process.exit(1);
    }
  });

program.parseAsync(process.argv);
