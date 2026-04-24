import { z } from "zod";

export const coverSlide = z.object({
  type: z.literal("cover"),
  hookText: z.string().min(1),
  topicLabel: z.string().min(1),
});

export const contentSlide = z.object({
  type: z.literal("content"),
  heading: z.string().min(1),
  body: z.string().min(1),
  bulletPoints: z.array(z.string()).optional(),
});

export const checklistSlide = z.object({
  type: z.literal("checklist"),
  heading: z.string().optional(),
  items: z.array(z.string()).min(1),
  variant: z.enum(["check", "x"]),
});

export const statSlide = z.object({
  type: z.literal("stat"),
  value: z.string().min(1),
  label: z.string().min(1),
  sublabel: z.string().optional(),
});

export const quoteSlide = z.object({
  type: z.literal("quote"),
  quoteText: z.string().min(1),
  attribution: z.string().min(1),
  role: z.string().optional(),
});

export const showcaseSlide = z.object({
  type: z.literal("showcase"),
  heading: z.string().min(1),
  body: z.string().min(1),
  mediaSource: z.string().min(1),
  mediaDuration: z.number().positive(),
  stepNumber: z.number().optional(),
  mediaStartTime: z.number().optional(),
  handle: z.string().optional(),
});

export const ctaSlide = z.object({
  type: z.literal("cta"),
  ctaText: z.string().min(1),
  ctaSubtext: z.string().optional(),
  handle: z.string().optional(),
});

export const slide = z.discriminatedUnion("type", [
  coverSlide,
  contentSlide,
  checklistSlide,
  statSlide,
  quoteSlide,
  showcaseSlide,
  ctaSlide,
]);

export const carousel = z.object({
  name: z.string().min(1),
  brandColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  backgroundStyle: z.enum(["dark", "light"]),
  slides: z.array(slide).min(3).max(10),
});

export type Slide = z.infer<typeof slide>;
export type Carousel = z.infer<typeof carousel>;

export const captions = z.object({
  instagram: z.string().min(1),
  facebook: z.string().min(1),
  linkedin: z.string().min(1),
  tiktok: z.string().min(1),
  youtube: z.string().min(1),
});

export type Captions = z.infer<typeof captions>;
