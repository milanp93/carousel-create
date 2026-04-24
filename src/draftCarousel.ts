import { completeJSON, loadPrompt } from "./anthropic";
import { carousel, type Carousel } from "./schema";
import type { FetchedPost } from "./fetchBlog";

// BezimeniIT brand lock — do not let the LLM override the visual identity.
const BRAND_COLOR = "#CADD57";
const DEFAULT_BG: "light" | "dark" = "dark";

export async function draftCarousel(post: FetchedPost, handle?: string): Promise<Carousel> {
  const system = await loadPrompt("carousel");
  const user = [
    `Blog title: ${post.title}`,
    post.byline ? `Byline: ${post.byline}` : null,
    post.excerpt ? `Excerpt: ${post.excerpt}` : null,
    handle ? `Instagram handle to put on the CTA slide: ${handle}` : null,
    "",
    "Blog content:",
    post.text,
    "",
    "Draft the carousel now. Return ONLY the JSON object.",
  ]
    .filter(Boolean)
    .join("\n");

  const raw = await completeJSON<unknown>({ system, user, maxTokens: 4096 });
  const result = carousel.safeParse(raw);
  if (!result.success) {
    throw new Error(
      `Drafted carousel failed schema validation:\n${result.error.issues
        .map((i) => `  - ${i.path.join(".")}: ${i.message}`)
        .join("\n")}`,
    );
  }

  const data = result.data;
  // Enforce brand identity — the visual template is black + lime, always.
  data.brandColor = BRAND_COLOR;
  data.backgroundStyle = DEFAULT_BG;
  return data;
}
