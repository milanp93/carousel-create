import { JSDOM } from "jsdom";
import { Readability } from "@mozilla/readability";

export interface FetchedPost {
  url: string;
  title: string;
  byline: string | null;
  text: string;
  excerpt: string | null;
}

export async function fetchBlog(url: string): Promise<FetchedPost> {
  const parsed = new URL(url);
  if (!parsed.hostname.includes("bezimenit")) {
    console.warn(
      `[warn] URL host "${parsed.hostname}" is not a BezimenIT domain. Extraction may be less accurate.`,
    );
  }

  const res = await fetch(url, {
    headers: { "user-agent": "bezimenit-carousel/0.1 (+https://bezimenit.com)" },
  });
  if (!res.ok) throw new Error(`Failed to fetch ${url}: HTTP ${res.status}`);
  const html = await res.text();

  const dom = new JSDOM(html, { url });
  const reader = new Readability(dom.window.document);
  const article = reader.parse();

  if (!article || !article.textContent || article.textContent.trim().length < 200) {
    throw new Error(
      `Could not extract a readable article from ${url}. Got ${article?.textContent?.length ?? 0} chars.`,
    );
  }

  return {
    url,
    title: article.title ?? "Untitled",
    byline: article.byline ?? null,
    text: article.textContent.trim(),
    excerpt: article.excerpt ?? null,
  };
}
