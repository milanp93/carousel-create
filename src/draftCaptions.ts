import { completeJSON, loadPrompt } from "./anthropic";
import { captions, type Captions, type Carousel } from "./schema";
import type { FetchedPost } from "./fetchBlog";

export async function draftCaptions(
  post: FetchedPost,
  carouselDraft: Carousel,
): Promise<Captions> {
  const system = await loadPrompt("captions");
  const slidesSummary = carouselDraft.slides
    .map((s, i) => `Slide ${i + 1} [${s.type}]: ${JSON.stringify(s)}`)
    .join("\n");

  const user = [
    `Blog title: ${post.title}`,
    post.excerpt ? `Excerpt: ${post.excerpt}` : null,
    "",
    "Carousel we drafted:",
    slidesSummary,
    "",
    "Blog content:",
    post.text,
    "",
    "Now write the 5 platform captions. Return ONLY the JSON object.",
  ]
    .filter(Boolean)
    .join("\n");

  const raw = await completeJSON<unknown>({ system, user, maxTokens: 3072 });
  const result = captions.safeParse(raw);
  if (!result.success) {
    throw new Error(
      `Captions failed schema validation:\n${result.error.issues
        .map((i) => `  - ${i.path.join(".")}: ${i.message}`)
        .join("\n")}`,
    );
  }
  return result.data;
}
